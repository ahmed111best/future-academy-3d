// Cloudflare Worker port tests: fake Neon SQL (tagged-template), fake
// ASSETS binding, fake Google token endpoints. No network, no Render.
import assert from 'node:assert';
import worker from '../cloudflare/worker.js';

let n = 0; const ta = async (name, fn) => { await fn(); n++; console.log('✓', name); };

// In-memory warshty_state row emulating Neon tagged-template queries.
function fakeSql() {
  let row = null;
  return async (strings, ...values) => {
    const q = strings.join('?');
    if (/CREATE TABLE|ALTER TABLE/.test(q)) return [];
    if (/SELECT data, version/.test(q))
      return row ? [{data: JSON.parse(row.data), version: row.version}] : [];
    if (/INSERT INTO warshty_state/.test(q)) {
      if (row) return [];
      row = {data: values[0], version: 1}; return [{version: 1}];
    }
    if (/UPDATE warshty_state/.test(q)) {
      if (!row || row.version !== values[1]) return [];
      row = {data: values[0], version: row.version + 1};
      return [{version: row.version}];
    }
    throw new Error('unexpected SQL: ' + q);
  };
}
const assets = {fetch: async req => {
  const {pathname} = new URL(req.url);
  if (pathname === '/index.html')
    return new Response('<title>Warshty app</title>', {headers: {'Content-Type': 'text/html'}});
  if (pathname === '/unity-build/build.wasm.gz')
    return new Response('GZBYTES', {headers: {'Content-Type': 'application/gzip'}});
  if (pathname === '/icon.svg') return new Response('<svg/>');
  if (pathname === '/sw.js') return new Response('/* sw */', {headers: {'Content-Type': 'text/javascript'}});
  return new Response('not found', {status: 404});
}};
const env = {WARSHTY_SQL: fakeSql(), ASSETS: assets,
  ADMIN_SETUP_TOKEN: 'test-setup-token-123456',
  GOOGLE_CLIENT_ID: 'cid.apps.googleusercontent.com', GOOGLE_CLIENT_SECRET: 'secret'};
const call = async (p, {method = 'GET', body, cookie} = {}) => {
  const r = await worker.fetch(new Request('https://warshty.example' + p, {
    method, redirect: 'manual',
    headers: {'Content-Type': 'application/json', 'cf-connecting-ip': '1.2.3.4',
      ...(cookie ? {Cookie: cookie} : {})},
    body: body ? JSON.stringify(body) : undefined}), env, {});
  const text = await r.text();
  let json = null; try { json = JSON.parse(text); } catch {}
  const setCookies = r.headers.getSetCookie ? r.headers.getSetCookie() : [];
  return {status: r.status, json, text, setCookies, headers: r.headers,
    cookie: setCookies.map(c => c.split(';')[0]).join('; ')};
};

await ta('fail closed without DATABASE_URL', async () => {
  const r = await worker.fetch(new Request('https://warshty.example/'),
    {ASSETS: assets}, {});
  assert.equal(r.status, 503);
});
await ta('unauthenticated gets login/setup, never app assets', async () => {
  const home = await call('/');
  assert.ok(home.text.includes('إعداد المسؤول') && !home.text.includes('Warshty app</title>'));
  assert.equal((await call('/api/me')).status, 401);
  // Asset requests must never get login HTML (SW would cache it as JS).
  const asset = await call('/assets/index-abc.js');
  assert.equal(asset.status, 401);
  assert.ok(!asset.text.includes('<html'));
  // sw.js stays reachable logged-out so a stale SW can update itself.
  const sw = await call('/sw.js');
  assert.equal(sw.status, 200); assert.ok(sw.text.includes('/* sw */'));
  assert.equal((await call('/api/auth/status')).json.googleEnabled, true);
});
let adminCookie, recoveryCodes;
await ta('setup token guard + admin setup binds device, issues codes', async () => {
  assert.equal((await call('/api/auth/setup', {method: 'POST', body: {
    name: 'x', email: 'x@x.test', password: 'password1'}})).status, 403);
  const r = await call('/api/auth/setup', {method: 'POST', body: {
    name: 'أحمد', email: 'admin@warshty.test', password: 'admin-pass-1',
    setupToken: env.ADMIN_SETUP_TOKEN}});
  assert.equal(r.status, 201, JSON.stringify(r.json));
  adminCookie = r.cookie; recoveryCodes = r.json.recoveryCodes;
  assert.ok(adminCookie.includes('warshty_admin_device='));
  assert.equal(recoveryCodes.length, 8);
  assert.ok((await call('/', {cookie: adminCookie})).text.includes('Warshty app'));
});
await ta('admin password alone from unbound device refused; recovery code adds device', async () => {
  const bad = await call('/api/auth/login', {method: 'POST',
    body: {username: 'admin@warshty.test', password: 'admin-pass-1'}});
  assert.equal(bad.status, 403); assert.equal(bad.json.deviceRequired, true);
  // stolen session cookie without device cookie is useless
  const sessionOnly = adminCookie.split('; ').find(c => c.startsWith('warshty_session='));
  assert.equal((await call('/api/me', {cookie: sessionOnly})).status, 401);
  const ok = await call('/api/auth/login', {method: 'POST', body: {
    username: 'admin@warshty.test', password: 'admin-pass-1',
    recoveryCode: recoveryCodes[0]}});
  assert.equal(ok.status, 200, JSON.stringify(ok.json));
  assert.ok(ok.cookie.includes('warshty_admin_device='));
});
let studentCookie;
await ta('admin creates student; student login + booking + progress', async () => {
  const r = await call('/api/admin/users', {method: 'POST', cookie: adminCookie, body: {
    username: 'student.ahmed', name: 'أحمد', password: 'user-pass-1', role: 'student'}});
  assert.equal(r.status, 201, JSON.stringify(r.json));
  studentCookie = (await call('/api/auth/login', {method: 'POST',
    body: {username: 'student.ahmed', password: 'user-pass-1'}})).cookie;
  assert.ok(studentCookie.includes('warshty_session='));
  assert.equal((await call('/api/admin/users', {cookie: studentCookie})).status, 403);
  const b = await call('/api/bookings', {method: 'POST', cookie: studentCookie,
    body: {pass: {code: 'WS-1', name: 'أحمد'}}});
  assert.equal(b.status, 201);
  assert.equal((await call('/api/bookings', {cookie: studentCookie})).json.bookings.length, 1);
  const pr = await call('/api/progress', {method: 'POST', cookie: studentCookie,
    body: {progress: {software: {steps: [0, 1, 2, 3]}}}});
  assert.equal(pr.json.progress.software.badge, true);
});
await ta('unity raw wasm served from .gz asset with gzip encoding (auth only)', async () => {
  assert.ok(!(await call('/unity-build/build.wasm')).text.includes('GZBYTES'));
  const r = await call('/unity-build/build.wasm', {cookie: studentCookie});
  assert.equal(r.text, 'GZBYTES');
  assert.equal(r.headers.get('content-encoding'), 'gzip');
  assert.equal(r.headers.get('content-type'), 'application/wasm');
});
await ta('google allowlist: non-allowed refused, allowed completes username/password', async () => {
  const realFetch = globalThis.fetch;
  let claimsEmail = 'stranger@gmail.com';
  globalThis.fetch = async url => {
    if (String(url).endsWith('oauth2.googleapis.com/token'))
      return Response.json({id_token: 'fake'});
    if (String(url).includes('tokeninfo'))
      return Response.json({aud: env.GOOGLE_CLIENT_ID, iss: 'https://accounts.google.com',
        exp: Math.floor(Date.now() / 1000) + 3600, sub: 'sub-' + claimsEmail,
        email: claimsEmail, email_verified: 'true', name: 'طالب جوجل'});
    return realFetch(url);
  };
  try {
    const start = await call('/api/auth/google');
    assert.equal(start.status, 302);
    const oauthCookies = start.cookie;
    const state = new URL(start.headers.get('location')).searchParams.get('state');
    const cb = await call(`/api/auth/google/callback?code=x&state=${state}`,
      {cookie: oauthCookies});
    assert.ok(cb.headers.get('location').includes('authError=not_allowed'));
    // admin allowlists the email, then Google login -> pending -> complete
    claimsEmail = 'allowed@gmail.com';
    const add = await call('/api/admin/allowed-emails', {method: 'POST',
      cookie: adminCookie, body: {email: claimsEmail, role: 'student'}});
    assert.equal(add.status, 201, JSON.stringify(add.json));
    const start2 = await call('/api/auth/google');
    const state2 = new URL(start2.headers.get('location')).searchParams.get('state');
    const cb2 = await call(`/api/auth/google/callback?code=x&state=${state2}`,
      {cookie: start2.cookie});
    assert.ok(cb2.headers.get('location').includes('googleSetup=1'));
    const done = await call('/api/auth/google/complete', {method: 'POST',
      cookie: cb2.cookie, body: {username: 'google.student', password: 'google-pass-1'}});
    assert.equal(done.status, 201, JSON.stringify(done.json));
    assert.equal(done.json.user.email, 'allowed@gmail.com');
    // normal username/password login works afterwards
    const login = await call('/api/auth/login', {method: 'POST',
      body: {username: 'google.student', password: 'google-pass-1'}});
    assert.equal(login.status, 200);
  } finally { globalThis.fetch = realFetch; }
});
console.log(`\nworker: ${n} tests passed`);
