import { Buffer } from 'node:buffer';
import { expect, test } from '@playwright/test';

const sampleUser = { id: 'fixture', fullName: 'Tài khoản thử', role: 'User' };
const accessToken = `fixture.${Buffer.from(JSON.stringify({ sub: sampleUser.id })).toString('base64url')}.fixture`;
const oldQuery = 'Bếp Nhà';
const newQuery = 'Góc Xanh';
const mockPlace = (display_name) => ({ display_name, lat: '16.06', lon: '108.22' });
const matchesSearch = (url, query) => url.pathname === '/api/v1/map/search' && url.searchParams.get('q') === query;

test.beforeEach(async ({ page, baseURL }) => {
  const fixtureOrigin = new URL(baseURL).origin;
  await page.route((url) => url.origin !== fixtureOrigin, (route) => {
    if (route.request().url() === 'https://demotiles.maplibre.org/style.json') {
      return route.fulfill({ json: { version: 8, sources: {}, layers: [] } });
    }
    return route.abort();
  });
  await page.route('**/api/v1/auth/login', (route) => {
    const { password } = route.request().postDataJSON();
    if (password !== 'fixture-password') {
      return route.fulfill({ status: 400, json: { detail: 'Thông tin thử không hợp lệ' } });
    }
    return route.fulfill({ json: { accessToken } });
  });
  await page.route('**/api/v1/auth/me', (route) => route.fulfill({ json: sampleUser }));
  await page.route('**/api/v1/location', (route) => route.fulfill({ json: [] }));
});

test('TC-07: shows login errors and returns to the intended map URL', async ({ page }) => {
  await page.goto('/map?lat=16.06&lng=108.22');
  await expect(page).toHaveURL(/\/login$/);
  await page.getByPlaceholder('Email', { exact: true }).fill('mapai-fixture@example.test');
  const password = page.getByPlaceholder('Mật khẩu', { exact: true });
  const submit = page.getByRole('button', { name: 'Truy cập Neural Map' });
  await password.fill('incorrect-fixture');
  await submit.click();
  await expect(page.getByRole('main').last().getByText('Thông tin thử không hợp lệ', { exact: true })).toBeVisible();
  await expect(page.getByPlaceholder('Email', { exact: true })).toHaveValue('mapai-fixture@example.test');

  await password.fill('fixture-password');
  await submit.click();
  await expect(page).toHaveURL(/\/map\?lat=16\.06&lng=108\.22$/);
  await expect(page.getByPlaceholder('Tìm địa điểm, địa chỉ...')).toBeVisible();
});

test('TC-03-B: ignores older suggestions after newer results arrive', async ({ page }) => {
  const orderGate = Promise.withResolvers();
  await page.route('**/api/v1/map/search?*', async (route) => {
    const isOld = matchesSearch(new URL(route.request().url()), oldQuery);
    if (isOld) await orderGate.promise;
    await route.fulfill({ json: [mockPlace(isOld ? 'Kết quả cũ' : 'Kết quả mới')] });
  });

  await page.goto('/map');
  await page.getByPlaceholder('Email', { exact: true }).fill('mapai-fixture@example.test');
  await page.getByPlaceholder('Mật khẩu', { exact: true }).fill('fixture-password');
  await page.getByRole('button', { name: 'Truy cập Neural Map' }).click();
  await expect(page).toHaveURL(/\/map$/);
  const search = page.getByPlaceholder('Tìm địa điểm, địa chỉ...');
  try {
    await Promise.all([
      page.waitForRequest((request) => matchesSearch(new URL(request.url()), oldQuery)),
      search.fill(oldQuery),
    ]);
    await search.fill(newQuery);
    await expect(page.getByText('Kết quả mới', { exact: true })).toBeVisible();

    const oldResponse = page.waitForResponse((response) => matchesSearch(new URL(response.url()), oldQuery));
    orderGate.resolve();
    await (await oldResponse).finished();
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    await expect(page.getByText('Kết quả mới', { exact: true })).toBeVisible();
    await expect(page.getByText('Kết quả cũ', { exact: true })).toHaveCount(0);
    await page.getByRole('button', { name: 'Xóa tìm kiếm' }).click();
    await expect(search).toHaveValue('');
    await expect(page.getByText('Kết quả mới', { exact: true })).toBeHidden();
  } finally {
    orderGate.resolve();
  }
});
