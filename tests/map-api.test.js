import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import { createServer } from 'vite';

describe('map service and HTTP client', { concurrency: false }, () => {
  let server;
  let mapApi;
  let aiApi;
  let storageDescriptor;

  before(async () => {
    storageDescriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      value: { getItem: () => null },
    });
    server = await createServer({
      configFile: false,
      server: { middlewareMode: true, ws: false, watch: null },
      optimizeDeps: { noDiscovery: true },
    });
    mapApi = await server.ssrLoadModule('/src/services/mapServices.js');
    aiApi = await server.ssrLoadModule('/src/services/aiService.js');
  });

  after(async () => {
    try {
      await server?.close();
    } finally {
      if (storageDescriptor) Object.defineProperty(globalThis, 'localStorage', storageDescriptor);
      else delete globalThis.localStorage;
    }
  });

  it('encodes a Vietnamese search term and returns backend suggestions', async (t) => {
    const places = [{ display_name: 'Góc Xanh', lat: '16.06', lon: '108.22' }];
    const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json(places));

    const result = await mapApi.searchLocations('cà phê & bánh');

    const [url, options] = fetch.mock.calls[0].arguments;
    const request = new URL(url);
    assert.match(request.pathname, /\/map\/search$/);
    assert.equal(request.searchParams.get('q'), 'cà phê & bánh');
    assert.equal(options.method ?? 'GET', 'GET');
    assert.deepEqual(result, places);
  });

  it('sends coordinates and travel mode in the route payload', async (t) => {
    const route = { distance: 1250, duration: 980 };
    const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json(route));

    const result = await mapApi.fetchRoute({ lat: 16.06, lng: 108.22 }, { lat: 16.07, lng: 108.23 }, 'foot');

    const [url, options] = fetch.mock.calls[0].arguments;
    assert.match(new URL(url).pathname, /\/map\/direction$/);
    assert.equal(options.method, 'POST');
    assert.deepEqual(JSON.parse(options.body), {
      startLat: 16.06, startLng: 108.22, endLat: 16.07, endLng: 108.23, mode: 'foot',
    });
    assert.deepEqual(result, route);
  });

  it('reports route and AI errors instead of returning successful fixture data', async (t) => {
    t.mock.method(globalThis, 'fetch', async () => Response.json({ message: 'Dịch vụ không sẵn sàng' }, { status: 503 }));
    t.mock.method(console, 'error', () => {});

    await assert.rejects(mapApi.fetchRoute({ lat: 16, lng: 108 }, { lat: 17, lng: 109 }), {
      message: 'Dịch vụ không sẵn sàng',
    });
    const answer = await aiApi.askMapAI('Tìm quán gần chỗ ở');
    assert.equal(answer.error, true);
    assert.equal(answer.location, undefined);
  });
});
