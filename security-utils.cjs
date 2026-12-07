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

  const api = Object.freeze({ escapeHTML, safeImageUrl });
  root.ArtVintSecurity = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(globalThis);
