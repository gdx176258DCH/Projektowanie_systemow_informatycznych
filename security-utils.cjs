/*
 * Small browser/Node shared security helpers.
 * Treat localStorage and user-supplied profile/catalog fields as untrusted.
 */
(function attachArtVintSecurity(root) {
  'use strict';

  function escapeHTML(value) {
    const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return String(value ?? '').replace(/[&<>"']/g, character => entities[character]);
  }

  function safeImageUrl(value, fallback = '/artist-avatar.svg') {
    if (typeof value !== 'string') return fallback;
    const candidate = value.trim();
    if (!candidate || candidate.length > 3_000_000 || candidate.startsWith('//') || candidate.includes('\\')) {
      return fallback;
    }

    // Accept only raster data URLs. SVG data URLs are deliberately not allowed.
    if (/^data:image\/(?:png|jpe?g|gif|webp|avif);base64,[a-z0-9+/]+={0,2}$/i.test(candidate)) {
      return candidate;
    }

    try {
      const parsed = new URL(candidate, 'https://artvint.invalid');
      if (!['https:', 'http:'].includes(parsed.protocol) || parsed.username || parsed.password) return fallback;
      return candidate;
    } catch {
      return fallback;
    }
  }

  function filterArtworkItems(items, filters = {}, context = {}) {
    if (!Array.isArray(items)) return [];

    const query = typeof filters.query === 'string' ? filters.query.trim().toLowerCase() : '';
    const parsedMin = Number.parseInt(String(filters.minPrice ?? ''), 10);
    const minPrice = Number.isFinite(parsedMin) ? Math.max(0, parsedMin) : 0;
    const rawMax = filters.maxPrice;
    const parsedMax = rawMax === '' || rawMax === null || rawMax === undefined ? Infinity : Number(rawMax);
    const maxPrice = Number.isFinite(parsedMax) && parsedMax >= 0 ? parsedMax : Infinity;
    const saleType = filters.saleType || 'all';
    const feature = filters.feature || 'all';
    const availability = filters.availability || 'available';
    const sortBy = filters.sortBy || 'popular';
    const activeCategory = context.activeCategory || 'Wszystkie';
    const currentTab = context.currentTab || 'all';
    const currentUserHandle = context.currentUserHandle || null;
    const artistProfiles = context.artistProfiles && typeof context.artistProfiles === 'object'
      ? context.artistProfiles : {};
    const isLiked = typeof context.isLiked === 'function' ? context.isLiked : () => false;
    const agreedPrice = typeof context.agreedPrice === 'function' ? context.agreedPrice : () => null;

    const filtered = items.filter(item => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) return false;
      const agreed = agreedPrice(item);
      const effectivePrice = Number(agreed ?? item.price);
      if (!Number.isFinite(effectivePrice) || effectivePrice < 0) return false;
      if (activeCategory !== 'Wszystkie' && item.category !== activeCategory) return false;
      if (currentTab === 'favorites' && !isLiked(item)) return false;
      if (currentTab === 'my-studio' && (!currentUserHandle || item.author !== currentUserHandle)) return false;
      if (availability === 'available' && item.sold) return false;
      if (effectivePrice < minPrice || effectivePrice > maxPrice) return false;

      if (saleType === 'negotiable' && !item.negotiable) return false;
      if (saleType === 'custom' && !item.custom) return false;
      if (saleType === 'buynow' && item.negotiable) return false;

      if (feature === 'framed' && !item.framed) return false;
      if (feature === 'unframed' && item.framed) return false;
      if (feature === 'unique' && !item.unique) return false;

      if (query) {
        const profile = artistProfiles[item.author] || {};
        const haystack = [item.title, item.description, item.author, profile.name, profile.city,
          item.technique, item.category, item.dimensions]
          .filter(value => typeof value === 'string')
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    const numberOrZero = value => {
      const number = Number(value);
      return Number.isFinite(number) ? number : 0;
    };
    if (sortBy === 'popular') filtered.sort((a, b) => numberOrZero(b.likes) - numberOrZero(a.likes));
    if (sortBy === 'newest') filtered.sort((a, b) => numberOrZero(b.id) - numberOrZero(a.id));
    if (sortBy === 'price-asc') filtered.sort((a, b) =>
      numberOrZero(agreedPrice(a) ?? a.price) - numberOrZero(agreedPrice(b) ?? b.price));
    if (sortBy === 'price-desc') filtered.sort((a, b) =>
      numberOrZero(agreedPrice(b) ?? b.price) - numberOrZero(agreedPrice(a) ?? a.price));
    return filtered;
  }

  function findPickupPoint(points, code, expectedType) {
    if (!Array.isArray(points) || typeof code !== 'string' || !code ||
        typeof expectedType !== 'string' || !expectedType) return null;
    return points.find(point => point && point.code === code && point.type === expectedType) || null;
  }

  const api = Object.freeze({ escapeHTML, safeImageUrl, filterArtworkItems, findPickupPoint });
  root.ArtVintSecurity = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(globalThis);
