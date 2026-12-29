// Warshty — full Cloudflare Worker (no Render origin).
// - Serves the built app (Workers Static Assets, dist/) ONLY to
//   authenticated users; everyone else gets the login/setup page.
// - API: auth, users, bookings, progress, Google allowlist + OAuth,
//   admin device binding + recovery codes (lib/api-core.js).
// - State: Neon Postgres via DATABASE_URL (one JSONB row, version-guarded).
// Secrets (wrangler secret put): DATABASE_URL, ADMIN_SETUP_TOKEN,
// GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET. Optional var GOOGLE_REDIRECT_URI
// (defaults to <origin>/api/auth/google/callback — update the Google OAuth
// client redirect to the workers.dev/custom domain after first deploy).
import {neon} from '@neondatabase/serverless';
import {handleApi, sessionUserFor, pendingGoogleFor, ensureDb, createRateState}
  from '../lib/api-core.js';
import {loginPage} from '../lib/login-page.js';

const rate = createRateState(); // per-isolate login rate limiting
let schemaReady = null;

async function loadState(sql) {
  schemaReady ??= sql`CREATE TABLE IF NOT EXISTS warshty_state (
    id INTEGER PRIMARY KEY, data JSONB NOT NULL,
    version INTEGER NOT NULL DEFAULT 0,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now())`
    .then(() => sql`ALTER TABLE warshty_state
      ADD COLUMN IF NOT EXISTS version INTEGER NOT NULL DEFAULT 0`);
  await schemaReady;
  const rows = await sql`SELECT data, version FROM warshty_state WHERE id = 1`;
  if (!rows.length) return {db: ensureDb({}), version: null};
  return {db: ensureDb(rows[0].data), version: rows[0].version};
}
async function saveState(sql, db, version) {
  const data = JSON.stringify(db);
  if (version === null) {
    const rows = await sql`INSERT INTO warshty_state (id, data, version, updated_at)
      VALUES (1, ${data}::jsonb, 1, now())
      ON CONFLICT (id) DO NOTHING RETURNING version`;
    return rows.length > 0;
  }
  const rows = await sql`UPDATE warshty_state
    SET data = ${data}::jsonb, version = version + 1, updated_at = now()
    WHERE id = 1 AND version = ${version} RETURNING version`;
  return rows.length > 0;
}

const configFromEnv = env => ({
  adminSetupToken: env.ADMIN_SETUP_TOKEN || '',
  googleClientId: env.GOOGLE_CLIENT_ID || '',
  googleClientSecret: env.GOOGLE_CLIENT_SECRET || '',
  googleRedirectUri: env.GOOGLE_REDIRECT_URI || '',
});

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const config = configFromEnv(env);
    const googleEnabled = !!(config.googleClientId && config.googleClientSecret);
    if (!env.DATABASE_URL && !env.WARSHTY_SQL) {
      // Fail closed: without Neon there is no durable state, so never serve
      // the app or allow admin setup to be claimed on ephemeral memory.
      return new Response(JSON.stringify({error: 'DATABASE_URL غير مضبوط على السيرفر'}),
        {status: 503, headers: {'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store'}});
    }
    const sql = env.WARSHTY_SQL || neon(env.DATABASE_URL); // WARSHTY_SQL: tests only
    const ip = request.headers.get('cf-connecting-ip') || '';

    if (url.pathname.startsWith('/api/')) {
      // Load fresh state per request; retry on version conflict (concurrent
      // write) except Google callback, whose code exchange is single-use.
      const retryable = url.pathname !== '/api/auth/google/callback';
      for (let attempt = 0; attempt < 3; attempt++) {
        const {db, version} = await loadState(sql);
        const {response, dirty} = await handleApi({request: request.clone(), db,
          config, ip, rate});
        if (!dirty) return response;
        if (await saveState(sql, db, version)) return response;
        if (!retryable) {
          const latest = await loadState(sql);
          await saveState(sql, db, latest.version);
          return response;
        }
      }
      return new Response(JSON.stringify({error: 'تعارض متزامن، حاول مرة أخرى'}),
        {status: 409, headers: {'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store'}});
    }

    if (['password','email','name','username','recoveryCode','code','state']
        .some(k => url.searchParams.has(k)))
      return Response.redirect(url.origin + url.pathname, 302);

    if (url.pathname === '/icon.svg' || url.pathname === '/manifest.json')
      return env.ASSETS.fetch(request);
    // sw.js must be reachable logged-out too, or a stale service worker
    // can never update itself (it would get login HTML instead of JS).
    if (url.pathname === '/sw.js') {
      const sw = await env.ASSETS.fetch(request);
      const headers = new Headers(sw.headers);
      headers.set('Cache-Control', 'no-cache');
      headers.set('Service-Worker-Allowed', '/');
      return new Response(sw.body, {status: sw.status, headers});
    }

    const {db} = await loadState(sql);
    const me = await sessionUserFor(db, request.headers.get('cookie'));
    if (!me || (db.locked && me.role !== 'admin')) {
      // Never answer an asset request with login HTML (200): browsers/SW
      // would cache HTML under a .js/.css URL and black-screen the app.
      if (/^\/(assets|engines|unity-build)\//.test(url.pathname))
        return new Response('unauthorized', {status: 401,
          headers: {'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'no-store'}});
      const pend = await pendingGoogleFor(db, request.headers.get('cookie'));
      return new Response(loginPage({
        setup: !db.users.some(u => u.role === 'admin'),
        locked: !!db.locked && !!me, googleEnabled,
        googleSetup: !!pend, googleEmail: pend?.email || ''}),
        {headers: {'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store'}});
    }

    // Unity WebGL: only .gz variants deployed. Serve gzip at raw URL.
    const unityGz = url.pathname.match(
      /^(\/unity-build\/(?:build\/Build\/)?build\.(?:wasm|data))$/);
    if (unityGz) {
      const gz = await env.ASSETS.fetch(
        new Request(url.origin + unityGz[1] + '.gz', request));
      if (gz.ok) {
        const headers = new Headers(gz.headers);
        headers.set('Content-Type', url.pathname.endsWith('.wasm')
          ? 'application/wasm' : 'application/octet-stream');
        headers.set('Content-Encoding', 'gzip');
        headers.set('Cache-Control', 'private, max-age=86400, stale-while-revalidate=604800');
        headers.set('X-Content-Type-Options', 'nosniff');
        return new Response(request.method === 'HEAD' ? null : gz.body,
          {status: 200, headers});
      }
    }

    let res = await env.ASSETS.fetch(request);
    if (res.status === 404 && !/\.[a-z0-9]+$/i.test(url.pathname))
      res = await env.ASSETS.fetch(new Request(url.origin + '/index.html', request));
    const headers = new Headers(res.headers);
    headers.set('X-Content-Type-Options', 'nosniff');
    if (url.pathname.includes('/assets/'))
      headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    else if (/\/(engines|unity-build)\//.test(url.pathname))
      headers.set('Cache-Control', 'private, max-age=86400, stale-while-revalidate=604800');
    else if (url.pathname.endsWith('.html') || url.pathname === '/')
      headers.set('Cache-Control', 'no-cache');
    else headers.set('Cache-Control', 'private, max-age=3600, stale-while-revalidate=86400');
    return new Response(res.body, {status: res.status, headers});
  },
};
