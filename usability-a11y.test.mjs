import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');

test('USAB-01: logo prowadzące do katalogu jest przyciskiem dostępnym z klawiatury', () => {
  assert.match(html, /<button[^>]*type="button"[^>]*onclick="switchTab\('all'\)"[^>]*aria-label="ArtVint — wróć do katalogu dzieł"/);
});

test('USAB-02: zdjęcie pracy otwiera szczegóły przez przycisk z dostępną nazwą', () => {
  const cardStart = html.indexOf('function renderArtworkCardHTML(item)');
  const cardEnd = html.indexOf('/* WIDOK DOMYŚLNY: SIATKA OGŁOSZEŃ */', cardStart);
  assert.notEqual(cardStart, -1);
  assert.notEqual(cardEnd, -1);
  const cardTemplate = html.slice(cardStart, cardEnd);
  assert.match(cardTemplate, /<button type="button" onclick="openDetailModal\(\$\{itemId\}\)" aria-label="Otwórz szczegóły dzieła:/);
  assert.doesNotMatch(cardTemplate, /<div onclick="openDetailModal\(\$\{itemId\}\)"/);
});

test('USAB-03: filtr ceny i pola wyboru mają etykiety dostępne dla czytników ekranu', () => {
  assert.match(html, /id="filter-min-price" aria-label="Cena minimalna w złotych"/);
  assert.match(html, /id="filter-max-price" aria-label="Cena maksymalna w złotych"/);
  for (const id of ['filter-sale-type', 'filter-feature', 'filter-availability', 'filter-sort']) {
    assert.match(html, new RegExp(`<label for="${id}"`));
  }
});

test('USAB-04: okno logowania ma semantykę dialogu, tytuł i nazwany przycisk zamknięcia', () => {
  assert.match(html, /id="login-modal" role="dialog" aria-modal="true" aria-labelledby="login-modal-title"/);
  assert.match(html, /id="login-modal-title"/);
  assert.match(html, /aria-label="Zamknij okno logowania"/);
});

test('USAB-05: licznik wyników ogłasza aktualizacje technologii asystujących', () => {
  assert.match(html, /id="results-counter" role="status" aria-live="polite" aria-atomic="true"/);
});

test('USAB-06: wszystkie obrazy w znacznikach img mają atrybut alt', () => {
  const imageTags = html.match(/<img\b[^>]*>/g) ?? [];
  assert.ok(imageTags.length > 0, 'Oczekiwano obrazów w aplikacji');
  const withoutAlt = imageTags.filter(tag => !/\balt\s*=/.test(tag));
  assert.deepEqual(withoutAlt, [], `Obrazy bez alt: ${withoutAlt.join('\n')}`);
});
