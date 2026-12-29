/* Warshty SW: repeat-visit cache for hashed assets + engine builds only.
   Never caches HTML, /api/, or the login page, so the auth lock stays intact
   (the app cannot boot from cache without a fresh authenticated index).
   v2: v1 could cache the login HTML (HTTP 200) under a JS/CSS asset URL
   when the session had expired, permanently black-screening the app.
   Only cache responses whose Content-Type matches the asset kind. */
const CACHE = 'warshty-static-v2';
const CACHEABLE = /\/(assets|engines|unity-build)\//;
const typeOk = (pathname, type) => {
  if (/\.m?js$/i.test(pathname)) return /javascript|ecmascript/.test(type);
  if (/\.css$/i.test(pathname)) return type.includes('text/css');
  if (/\.wasm$/i.test(pathname)) return type.includes('application/wasm');
  if (/\.html$/i.test(pathname)) return type.includes('text/html');
  return !type.includes('text/html');
};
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
      if (res.ok && typeOk(url.pathname, res.headers.get('content-type') || ''))
        cache.put(e.request, res.clone());
      return res;
    }).catch(() => hit);
    return hit || refresh; // stale-while-revalidate
  }));
});
