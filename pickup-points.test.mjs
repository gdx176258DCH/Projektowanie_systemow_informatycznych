import assert from 'node:assert/strict';
import { once } from 'node:events';
import test from 'node:test';
import { createArtVintServer } from './server.mjs';

test('US-03: buyer can search available InPost pickup points by city and street', async t => {
  const originalFetch = globalThis.fetch;
  let providerCalls = 0;
  globalThis.fetch = async (input, options) => {
    const url = new URL(input);
    if (url.hostname !== 'api-pl-points.easypack24.net') return originalFetch(input, options);
    providerCalls++;
    return new Response(JSON.stringify({
      total_pages: 1,
      items: [
        {
          name: 'GDG01A',
          address: { line1: 'ul. Długa 1', line2: 'Śródmieście' },
          address_details: {
            city: 'Gdańsk', post_code: '80-831', province: 'pomorskie', street: 'Długa', building_number: '1'
          }
        },
        {
          name: 'GDG02B',
          address: { line1: 'ul. Morska 5', line2: '' },
          address_details: {
            city: 'Gdynia', post_code: '81-001', province: 'pomorskie', street: 'Morska', building_number: '5'
          }
        }
      ]
    }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };
  t.after(() => { globalThis.fetch = originalFetch; });

  const server = await createArtVintServer({ logger: { error() {} } });
  t.after(() => new Promise(resolve => server.close(resolve)));
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const origin = `http://127.0.0.1:${server.address().port}`;

  const started = performance.now();
  const response = await fetch(`${origin}/api/pickup-points/inpost?q=dluga%20gdansk&page=1`);
  const elapsed = performance.now() - started;
  assert.ok(elapsed < 1_500, `cached/test-provider pickup search took ${elapsed.toFixed(1)} ms`);
  assert.equal(response.status, 200);
  const result = await response.json();
  assert.equal(result.count, 1);
  assert.equal(result.totalPages, 1);
  assert.deepEqual(result.points[0], {
    code: 'GDG01A', city: 'Gdańsk', address: 'ul. Długa 1, 80-831'
  });

  const noMatches = await fetch(`${origin}/api/pickup-points/inpost?q=nieistniejacy`);
  assert.equal(noMatches.status, 200);
  assert.equal((await noMatches.json()).count, 0);

  assert.equal((await fetch(`${origin}/api/pickup-points/inpost?q=${'x'.repeat(81)}`)).status, 400);
  assert.equal((await fetch(`${origin}/api/pickup-points/inpost?page=0`)).status, 400);
  assert.equal((await fetch(`${origin}/api/pickup-points/inpost?page=10001`)).status, 400);
  assert.equal(providerCalls, 1, 'cached provider catalogue should be reused for subsequent searches');
});
