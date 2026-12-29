// Warshty (ورشتي) — Node adapter (local/dev + legacy host).
// Production is the Cloudflare Worker (cloudflare/worker.js, no Render
// origin); both share lib/api-core.js + lib/login-page.js so auth, admin
// device binding, allowlist and Google OAuth behave identically.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import zlib from 'node:zlib';
import {createJsonStore, createStore} from './storage.js';
import {handleApi, sessionUserFor, pendingGoogleFor, ensureDb, createRateState, ROLES}
  from './lib/api-core.js';
import {loginPage} from './lib/login-page.js';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(ROOT, 'dist');
export {ROLES};

// Legacy sync scrypt helpers (kept for compatibility/tests). New hashes
// created through the API are PBKDF2 (see lib/api-core.js); legacy scrypt
// hashes still verify and are rehashed on login.
export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `scrypt$${salt}$${hash}`;
}
export function verifyPassword(password, stored) {
  try {
    const [scheme, salt, hash] = String(stored || '').split('$');
    if (scheme !== 'scrypt' || !salt || !hash) return false;
    const candidate = crypto.scryptSync(String(password), salt, 64);
    const expected = Buffer.from(hash, 'hex');
    return candidate.length === expected.length && crypto.timingSafeEqual(candidate, expected);
  } catch { return false; }
}
export function createDb(dataDir) { return createJsonStore(dataDir); }

export function createApp({dataDir = process.env.DATA_DIR || path.join(ROOT, 'data'),
  distDir = DIST, adminSetupToken = process.env.ADMIN_SETUP_TOKEN || '',
  store = null, google = null, googleConfig = null,
  fetchImpl = globalThis.fetch} = {}) {
  const {db, save} = store || createDb(dataDir);
  ensureDb(db);
  const rate = createRateState();
  const gCfg = google || googleConfig || {};
  const config = {
    adminSetupToken,
    googleClientId: gCfg.clientId || process.env.GOOGLE_CLIENT_ID || '',
    googleClientSecret: gCfg.clientSecret || process.env.GOOGLE_CLIENT_SECRET || '',
    googleRedirectUri: gCfg.redirectUri || process.env.GOOGLE_REDIRECT_URI || '',
  };
  const googleEnabled = !!(config.googleClientId && config.googleClientSecret);
  const server = http.createServer(async (req, res) => {
    try {
      const proto = String(req.headers['x-forwarded-proto'] || 'http').split(',')[0].trim();
      const host = String(req.headers['x-forwarded-host'] || req.headers.host || 'localhost')
        .split(',')[0].trim();
      const url = new URL(req.url, `${proto}://${host}`);
      if (url.pathname.startsWith('/api/')) {
        const chunks = [];
        for await (const c of req) chunks.push(c);
        const body = Buffer.concat(chunks);
        const request = new Request(url, {method: req.method,
          headers: req.headers,
          body: ['GET','HEAD'].includes(req.method) ? undefined : body});
        const {response, dirty} = await handleApi({request, db, config, fetchImpl,
          ip: req.socket.remoteAddress || '', rate});
        if (dirty) save();
        const headers = {};
        response.headers.forEach((v, k) => { if (k !== 'set-cookie') headers[k] = v; });
        const setCookies = response.headers.getSetCookie
          ? response.headers.getSetCookie() : [];
        if (setCookies.length) headers['Set-Cookie'] = setCookies;
        res.writeHead(response.status, headers);
        return res.end(Buffer.from(await response.arrayBuffer()));
      }
      if (['password','email','name','username','recoveryCode','code','state']
          .some(k => url.searchParams.has(k))) {
        res.writeHead(302, {Location: url.pathname, 'Cache-Control': 'no-store'});
        return res.end();
      }
      if (url.pathname === '/icon.svg' || url.pathname === '/manifest.json' ||
          url.pathname === '/sw.js')
        return serveStatic(req, res, url, distDir);
      const me = await sessionUserFor(db, req.headers.cookie);
      if (!me || (db.locked && me.role !== 'admin')) {
        if (/^\/(assets|engines|unity-build)\//.test(url.pathname)) {
          res.writeHead(401, {'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'no-store'});
          return res.end('unauthorized');
        }
        const pend = await pendingGoogleFor(db, req.headers.cookie);
        res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store'});
        return res.end(loginPage({setup: !db.users.some(u => u.role === 'admin'),
          locked: !!db.locked && !!me, googleEnabled,
          googleSetup: !!pend, googleEmail: pend?.email || ''}));
      }
      return serveStatic(req, res, url, distDir);
    } catch (e) {
      if (!res.headersSent) {
        res.writeHead(500, {'Content-Type': 'application/json; charset=utf-8'});
        res.end(JSON.stringify({error: 'خطأ في السيرفر'}));
      }
      console.error(e);
    }
  });
  return {server, db, save};
}

const MIME = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.wasm': 'application/wasm', '.png': 'image/png', '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8', '.data': 'application/octet-stream'};
let gzipCache;
function serveStatic(req, res, url, distDir) {
  let rel = decodeURIComponent(url.pathname);
  if (rel === '/') rel = '/index.html';
  const file = path.normalize(path.join(distDir, rel));
  // Unity WebGL: only the .gz variants may be deployed (raw build.wasm /
  // build.data exceed upload limits). Serve the gzip file at the raw URL
  // with Content-Encoding so the browser decompresses transparently and
  // the Unity loader sees the expected wasm/data content types.
  if (/\/unity-build\/build\.(wasm|data)$/.test(rel) &&
      file.startsWith(distDir) && !fs.existsSync(file) && fs.existsSync(`${file}.gz`)) {
    const gz = fs.readFileSync(`${file}.gz`);
    res.writeHead(200, {
      'Content-Type': rel.endsWith('.wasm') ? 'application/wasm' : 'application/octet-stream',
      'Content-Encoding': 'gzip',
      'Content-Length': gz.length,
      'Vary': 'Accept-Encoding',
      'Cache-Control': 'private, max-age=86400, stale-while-revalidate=604800',
      'X-Content-Type-Options': 'nosniff'});
    return res.end(req.method === 'HEAD' ? undefined : gz);
  }
  if (!file.startsWith(distDir) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    // SPA fallback for app routes
    const index = path.join(distDir, 'index.html');
    if (!fs.existsSync(index)) { res.writeHead(503); return res.end('ابنِ المشروع أولًا: npm run build'); }
    res.writeHead(200, {'Content-Type': MIME['.html'], 'Cache-Control': 'no-cache'});
    return res.end(req.method === 'HEAD' ? undefined : fs.readFileSync(index));
  }
  // Cache policy: hashed /assets immutable; engine/unity files (stable names)
  // cached a day with stale-while-revalidate + ETag; HTML never cached.
  const ext = path.extname(file);
  const stat = fs.statSync(file);
  const etag = '"' + stat.size + '-' + Math.floor(stat.mtimeMs) + '"';
  const cache = rel.includes('/assets/') ? 'public, max-age=31536000, immutable'
    : /\/(engines|unity-build)\//.test(rel) ? 'private, max-age=86400, stale-while-revalidate=604800'
    : ext === '.html' ? 'no-cache' : 'private, max-age=3600, stale-while-revalidate=86400';
  if (req.headers['if-none-match'] === etag) {
    res.writeHead(304, {'ETag': etag, 'Cache-Control': cache}); return res.end();
  }
  let body = fs.readFileSync(file);
  const headers = {'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': cache, 'ETag': etag, 'Vary': 'Accept-Encoding',
    'X-Content-Type-Options': 'nosniff'};
  // Precompressed sibling (.gz) wins; otherwise gzip text assets on the fly
  // (cached in memory by etag) — JS/CSS/HTML/SVG shrink ~70-80%.
  const compressible = ['.js', '.css', '.html', '.json', '.svg', '.txt'].includes(ext);
  if (compressible && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
    if (fs.existsSync(file + '.gz')) body = fs.readFileSync(file + '.gz');
    else {
      gzipCache ??= new Map();
      if (!gzipCache.has(etag)) {
        if (gzipCache.size > 64) gzipCache.clear();
        gzipCache.set(etag, zlib.gzipSync(body, {level: 9}));
      }
      body = gzipCache.get(etag);
    }
    headers['Content-Encoding'] = 'gzip';
  }
  headers['Content-Length'] = body.length;
  res.writeHead(200, headers);
  res.end(req.method === 'HEAD' ? undefined : body);
}


export async function createAppAsync(opts = {}) {
  const store = opts.store || await createStore({
    dataDir: opts.dataDir || process.env.DATA_DIR || path.join(ROOT, 'data'),
    databaseUrl: opts.databaseUrl ?? process.env.DATABASE_URL ?? ''});
  return {...createApp({...opts, store}), store};
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = process.env.PORT || 3000;
  const {server, store} = await createAppAsync();
  server.listen(port, () => console.log(
    `Warshty listening on http://localhost:${port} (storage: ${store.kind})`));
  for (const sig of ['SIGTERM', 'SIGINT'])
    process.on(sig, async () => { await store.flush().catch(() => {}); process.exit(0); });
}
