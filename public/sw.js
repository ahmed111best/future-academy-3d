/* Warshty SW: repeat-visit cache for hashed assets + engine builds only.
   Never caches HTML, /api/, or the login page, so the auth lock stays intact
   (the app cannot boot from cache without a fresh authenticated index). */
const CACHE = 'warshty-static-v1';
const CACHEABLE = /\/(assets|engines|unity-build)\//;
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin ||
      !CACHEABLE.test(url.pathname)) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(e.request);
    const refresh = fetch(e.request).then(res => {
      if (res.ok) cache.put(e.request, res.clone());
      return res;
    }).catch(() => hit);
    return hit || refresh; // stale-while-revalidate
  }));
});
