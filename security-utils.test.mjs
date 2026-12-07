import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const require = createRequire(import.meta.url);
const { escapeHTML, safeImageUrl } = require('./security-utils.cjs');

test('HTML escaping neutralizes markup and quote characters from localStorage', () => {
  assert.equal(escapeHTML(`test');alert('nick');//`), 'test&#39;);alert(&#39;nick&#39;);//');
  assert.equal(escapeHTML('<img src=x onerror=alert(1)>'), '&lt;img src=x onerror=alert(1)&gt;');
});

test('image URL validator allows HTTP(S), local paths and raster data URLs only', () => {
  assert.equal(safeImageUrl('https://images.example.test/art.jpg'), 'https://images.example.test/art.jpg');
  assert.equal(safeImageUrl('/artist-avatar.svg'), '/artist-avatar.svg');
  assert.match(safeImageUrl('data:image/png;base64,AAAA'), /^data:image\/png;base64,/);
  assert.equal(safeImageUrl('javascript:alert(1)'), '/artist-avatar.svg');
  assert.equal(safeImageUrl('data:image/svg+xml,<svg onload=alert(1)>'), '/artist-avatar.svg');
  assert.equal(safeImageUrl('//evil.example/x.png'), '/artist-avatar.svg');
});

test('artwork cards pass author handles as escaped data, not executable JS source', async () => {
  const html = await readFile(new URL('./index.html', import.meta.url), 'utf8');
  const start = html.indexOf('function renderArtworkCardHTML(item) {');
  const end = html.indexOf('\n    function renderItems() {', start);
  assert.ok(start >= 0 && end > start, 'renderArtworkCardHTML must exist');
  const renderer = html.slice(start, end);
  assert.match(renderer, /data-artist-handle="\$\{authorAttribute\}"/);
  assert.match(renderer, /safeImageURL\(item\.image\)/);
  assert.match(renderer, /safeImageURL\(prof\?\.avatar\)/);
  assert.doesNotMatch(renderer, /onclick="openArtistPortfolio\('\$\{item\.author\}'\)"/);
  assert.doesNotMatch(renderer, /src="\$\{item\.image\}"/);
});
