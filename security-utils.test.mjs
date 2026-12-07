import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { Script } from 'node:vm';

const require = createRequire(import.meta.url);
const { escapeHTML, safeImageUrl, filterArtworkItems, findPickupPoint } = require('./security-utils.cjs');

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
  assert.equal(safeImageUrl(''), '/artist-avatar.svg');
  assert.equal(safeImageUrl(null), '/artist-avatar.svg');
  assert.equal(safeImageUrl('a'.repeat(3_000_001)), '/artist-avatar.svg');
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
  const renderItemsStart = html.indexOf('function renderItems() {');
  const renderItemsEnd = html.indexOf('\n    /* ===', renderItemsStart);
  const renderItemsSource = html.slice(renderItemsStart, renderItemsEnd > renderItemsStart ? renderItemsEnd : undefined);
  assert.match(renderItemsSource, /ArtVintSecurity\.filterArtworkItems/);
  assert.match(html, /ArtVintSecurity\.findPickupPoint\(availablePickupPoints, code, type\)/);
});


test('US-01: category and phrase filters return available matching artworks from title or description', () => {
  const artworks = [
    { id: 1, title: 'Wazon z pracowni', description: 'Ręcznie szkliwiona ceramika.', category: 'Ceramika i Szkło', author: '@pracownia', price: 180, sold: false, likes: 3 },
    { id: 2, title: 'Miska morska', description: 'Dekoracyjny wazon z motywem fal.', category: 'Ceramika i Szkło', author: '@pracownia', price: 140, sold: false, likes: 2 },
    { id: 3, title: 'Wazon sprzedany', description: 'Archiwalna oferta.', category: 'Ceramika i Szkło', author: '@pracownia', price: 120, sold: true, likes: 8 },
    { id: 4, title: 'Wazon malowany', description: 'Praca na płótnie.', category: 'Malarstwo', author: '@inna', price: 250, sold: false, likes: 9 }
  ];

  const result = filterArtworkItems(artworks, {
    query: 'wazon', minPrice: '', maxPrice: '', saleType: 'all',
    feature: 'all', availability: 'available', sortBy: 'newest'
  }, {
    activeCategory: 'Ceramika i Szkło', currentTab: 'all', artistProfiles: {}
  });

  assert.deepEqual(result.map(item => item.id), [2, 1]);
});

test('catalogue filters handle empty, invalid and very large values without returning malformed prices', () => {
  const artworks = [
    { id: 1, title: 'Zwykła praca', category: 'Malarstwo', price: 150, sold: false, likes: 1 },
    { id: 2, title: 'Duża praca', category: 'Malarstwo', price: 1e250, sold: false, likes: 2 },
    { id: 3, title: 'Overflow', category: 'Malarstwo', price: Infinity, sold: false, likes: 3 },
    { id: 4, title: 'Ujemna cena', category: 'Malarstwo', price: -10, sold: false, likes: 4 },
    null
  ];

  const emptyQuery = filterArtworkItems(artworks, {
    query: '', minPrice: 'nie-liczba', maxPrice: '1e300', availability: 'all', sortBy: 'price-asc'
  }, { activeCategory: 'Malarstwo', currentTab: 'all' });
  assert.deepEqual(emptyQuery.map(item => item.id), [1, 2]);
  assert.deepEqual(filterArtworkItems(null, {}, {}), []);

  const largeRange = filterArtworkItems(artworks, {
    query: '', minPrice: '1000000000000000000000000000000', maxPrice: '1e300', availability: 'all'
  }, { activeCategory: 'Malarstwo', currentTab: 'all' });
  assert.deepEqual(largeRange.map(item => item.id), [2]);
});

test('catalogue filtering keeps a 10,000-item search below the 1.5-second local regression budget', () => {
  const artworks = Array.from({ length: 10_000 }, (_, index) => ({
    id: index + 1,
    title: index % 2 === 0 ? `Wazon ${index}` : `Obraz ${index}`,
    description: 'Rękodzieło testowe',
    category: 'Ceramika i Szkło',
    price: 100 + (index % 500),
    sold: false,
    likes: index % 50
  }));
  const started = performance.now();
  const result = filterArtworkItems(artworks, {
    query: 'wazon', minPrice: '', maxPrice: '', availability: 'available', sortBy: 'price-asc'
  }, { activeCategory: 'Ceramika i Szkło', currentTab: 'all' });
  const elapsed = performance.now() - started;

  assert.equal(result.length, 5_000);
  assert.ok(elapsed < 1_500, `10k item filter took ${elapsed.toFixed(1)} ms`);
});

test('US-03: pickup point can only be selected from current provider results', () => {
  const results = [
    { code: 'GDG01A', city: 'Gdańsk', address: 'ul. Długa 1', type: 'InPost' },
    { code: 'GDG01A', city: 'Gdańsk', address: 'ul. Długa 1', type: 'DPD Pickup' }
  ];

  assert.equal(findPickupPoint(results, 'GDG01A', 'InPost'), results[0]);
  assert.equal(findPickupPoint(results, 'GDG01A', 'ORLEN Paczka'), null);
  assert.equal(findPickupPoint(results, '', 'InPost'), null);
  assert.equal(findPickupPoint([], 'GDG01A', 'InPost'), null);
});

test('important dynamic images and login/search feedback keep accessible text alternatives', async () => {
  const html = await readFile(new URL('./index.html', import.meta.url), 'utf8');
  const imageTags = [...html.matchAll(/<img\b[^>]*>/g)].map(match => match[0]);
  assert.ok(imageTags.length > 0);
  assert.ok(imageTags.every(tag => /\balt\s*=/.test(tag)), 'every image tag must declare an alt attribute');
  assert.match(html, /id="search-input"[^>]*aria-label="Szukaj w katalogu"/);
  assert.match(html, /id="login-feedback"[^>]*role="status"/);
  assert.match(html, /id="toast-container"[^>]*aria-live="polite"/);
});


test('embedded application script is syntactically valid JavaScript', async () => {
  const html = await readFile(new URL('./index.html', import.meta.url), 'utf8');
  const inlineScripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)];
  assert.equal(inlineScripts.length, 1, 'expected one main inline application script');
  assert.doesNotThrow(() => new Script(inlineScripts[0][1]), 'main inline script must parse');
});
