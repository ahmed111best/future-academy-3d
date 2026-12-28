// Cloudflare Worker: edge proxy/cache in front of the Warshty origin
// (Node server + Neon). Auth stays on the origin; this worker never serves
// app code itself, so the login lock cannot be bypassed at the edge.
// Set ORIGIN_URL secret/var to the origin (e.g. https://warshty.onrender.com).
export default {
  async fetch(request, env, ctx) {
    const origin = new URL(env.ORIGIN_URL);
    const url = new URL(request.url);
    url.protocol = origin.protocol; url.host = origin.host;
    const isStatic = /\.(js|css|png|svg|ico|wasm|gz|pck|data|json)$/.test(url.pathname)
      && !url.pathname.startsWith('/api/');
    const req = new Request(url, request);
    if (isStatic && request.method === 'GET') {
      const cache = caches.default;
      const hit = await cache.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) ctx.waitUntil(cache.put(req, res.clone()));
      return res;
    }
    return fetch(req, {redirect: 'manual'});
  },
};
