/* Shared verse-text loader — fetches the full text of a scripture reference
   (e.g. "Exodus 1:11") from bible-api.com (KJV, public domain, no API key,
   CORS enabled). Immutable content: results are cached in localStorage so
   repeat views and offline visits show the text instantly. Every failure
   mode (offline, timeout, unsupported reference) resolves to null and the
   caller falls back to the existing external link. */
(function () {
  'use strict';
  var CACHE_PREFIX = 'bible-verse:v1:';
  var ENDPOINT = 'https://bible-api.com/';

  function cacheKey(cite) { return CACHE_PREFIX + cite.toLowerCase().replace(/\s+/g, ' ').trim(); }

  function readCache(cite) {
    try {
      var raw = localStorage.getItem(cacheKey(cite));
      if (!raw) return null;
      var entry = JSON.parse(raw);
      return entry && entry.text ? entry : null;
    } catch (_) { return null; }
  }

  function writeCache(cite, entry) {
    try {
      localStorage.setItem(cacheKey(cite), JSON.stringify(entry));
      /* keep the cache bounded: drop oldest entries past 200 */
      var keys = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(CACHE_PREFIX) === 0) keys.push(k);
      }
      if (keys.length > 200) {
        keys.sort();
        keys.slice(0, keys.length - 200).forEach(function (k) { localStorage.removeItem(k); });
      }
    } catch (_) { /* private mode / quota: uncached is fine */ }
  }

  /* Accepts the project's citation style ("Genesis 12:1–3", "Exodus 1:11",
     "Exodus 1:11,15-20"). bible-api.com understands en dashes, commas and
     hyphen ranges directly once URL-encoded. Returns null on any failure. */
  function fetchVerse(cite, options) {
    var opts = options || {};
    var translation = opts.translation || 'kjv';
    var ref = String(cite || '').trim();
    if (!ref) return Promise.resolve(null);
    var cached = readCache(ref);
    if (cached && !opts.skipCache) return Promise.resolve(cached);
    if (!navigator.onLine && !opts.force) return Promise.resolve(null);
    var url = ENDPOINT + encodeURIComponent(ref) + '?translation=' + translation;
    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, opts.timeoutMs || 6000) : null;
    return fetch(url, controller ? { signal: controller.signal } : undefined)
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (data) {
        if (timer) clearTimeout(timer);
        if (!data || !data.text || !data.reference) return null;
        var entry = {
          text: data.text.trim(),
          reference: data.reference,
          translation: data.translation_name || translation.toUpperCase()
        };
        writeCache(ref, entry);
        return entry;
      })
      .catch(function () {
        if (timer) clearTimeout(timer);
        return null;
      });
  }

  window.StoryVerseText = { fetch: fetchVerse, cacheKey: cacheKey };
})();
