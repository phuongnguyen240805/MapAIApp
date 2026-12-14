import { expect, test } from '@playwright/test';

const viewports = [
  { width: 390, height: 844 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
];

for (const viewport of viewports) {
  test(`PF-01/PF-03 prototype walkthrough at ${viewport.width}×${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/docs/mapai-scrum/W2/prototype.html');
    const search = page.getByLabel('Tìm “ăn” hoặc “cà phê”');
    await search.fill('cà phê');
    await search.press('Enter');
    await page.getByRole('button', { name: 'Góc Xanh' }).click();
    await expect(page.getByRole('heading', { name: 'Góc Xanh' })).toBeVisible();
    await expect(page.getByText('Chưa có đánh giá', { exact: false })).toBeVisible();

    await page.getByRole('button', { name: 'Xem đường từ chỗ ở' }).click();
    await expect(page.getByText('Chỗ ở → Góc Xanh', { exact: false })).toBeVisible();
    await page.getByRole('button', { name: 'Quay lại' }).click();
    await expect(page.getByRole('heading', { name: 'Góc Xanh' })).toBeVisible();

    await search.fill('xyz');
    await search.press('Enter');
    await expect(page.getByText('Không tìm thấy.', { exact: false })).toBeVisible();
    const fitsViewport = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
    expect(fitsViewport).toBe(true);
  });
}
