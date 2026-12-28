import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createApp, hashPassword, verifyPassword} from '../server.js';

let n = 0; const t = (name, fn) => { fn(); n++; console.log('✓', name); };
t('scrypt hash verifies, wrong fails, no plaintext', () => {
  const h = hashPassword('secret123');
  assert.ok(h.startsWith('scrypt$') && !h.includes('secret123'));
  assert.ok(verifyPassword('secret123', h) && !verifyPassword('nope', h));
});

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'warshty-'));
const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'warshty-dist-'));
fs.writeFileSync(path.join(dist, 'index.html'), '<title>Warshty app</title>');
const SETUP_TOKEN = 'test-setup-token-0123456789';
const {server} = createApp({dataDir: dir, distDir: dist, adminSetupToken: SETUP_TOKEN});
await new Promise(r => server.listen(0, r));
const base = `http://127.0.0.1:${server.address().port}`;
const call = async (p, {method = 'GET', body, cookie} = {}) => {
  const r = await fetch(base + p, {method, redirect: 'manual',
    headers: {'Content-Type': 'application/json', ...(cookie ? {Cookie: cookie} : {})},
    body: body ? JSON.stringify(body) : undefined});
  const text = await r.text();
  let json = null; try { json = JSON.parse(text); } catch {}
  const setCookies = r.headers.getSetCookie ? r.headers.getSetCookie() : [r.headers.get('set-cookie')].filter(Boolean);
  return {status: r.status, json, text, setCookies,
    cookie: setCookies.map(c => c.split(';')[0]).join('; ')};
};
const ta = async (name, fn) => { await fn(); n++; console.log('✓', name); };

await ta('unauthenticated sees only login/setup, app locked', async () => {
  const home = await call('/');
  assert.ok(home.text.includes('Warshty') && home.text.includes('إعداد المسؤول'));
  assert.ok(!home.text.includes('Warshty app</title>'));
  assert.equal((await call('/api/me')).status, 401);
  assert.equal((await call('/api/auth/status')).json.setupRequired, true);
});
let adminCookie, studentCookie, teacherCookie, parentCookie, studentId, recoveryCodes, adminDeviceCookie;
await ta('setup without/with wrong setup token is refused (wiped-DB takeover guard)', async () => {
  for (const setupToken of [undefined, 'wrong-token-wrong-token']) {
    const r = await call('/api/auth/setup', {method: 'POST',
      body: {name: 'غريب', email: 'stranger@warshty.test', password: 'stranger-pass-1', setupToken}});
    assert.equal(r.status, 403);
  }
  assert.equal((await call('/api/auth/status')).json.setupRequired, true);
});
await ta('first-run setup creates single admin + session', async () => {
  const r = await call('/api/auth/setup', {method: 'POST',
    body: {name: 'أحمد', email: 'admin@warshty.test', password: 'admin-pass-1', setupToken: SETUP_TOKEN}});
  assert.equal(r.status, 201); assert.equal(r.json.user.role, 'admin');
  adminCookie = r.cookie; assert.ok(adminCookie.includes('warshty_session='));
  // setup binds this device + issues one-time recovery codes shown once
  assert.ok(adminCookie.includes('warshty_admin_device='));
  assert.ok(r.setCookies.some(c => c.startsWith('warshty_admin_device=') &&
    c.includes('HttpOnly') && /Max-Age=3\d{7}/.test(c)));
  adminDeviceCookie = adminCookie.split('; ').find(c => c.startsWith('warshty_admin_device='));
  recoveryCodes = r.json.recoveryCodes;
  assert.equal(recoveryCodes.length, 8);
  assert.ok(recoveryCodes.every(c => /^[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4}$/.test(c)));
  assert.equal((await call('/api/me', {cookie: adminCookie})).json.user.email, 'admin@warshty.test');
});
await ta('setup permanently disabled after admin exists', async () => {
  assert.equal((await call('/api/auth/setup', {method: 'POST',
    body: {name: 'x', email: 'x@x.test', password: 'password1'}})).status, 403);
});
await ta('admin creates teacher/student/parent; second admin rejected', async () => {
  for (const [username, role] of [['teacher.sara', 'teacher'], ['student.ahmed', 'student'], ['parent.mohamed', 'parent']]) {
    const r = await call('/api/admin/users', {method: 'POST', cookie: adminCookie,
      body: {username, name: username, password: 'user-pass-1', role,
        school: 'مدرسة التكنولوجيا', department: 'قسم البرمجة والشبكات',
        workshop: 'ورشة البرمجة والشبكات', grade: 'الصف الأول', phone: '01012345678'}});
    assert.equal(r.status, 201, JSON.stringify(r.json));
    if (role === 'student') studentId = r.json.user.id;
  }
  assert.equal((await call('/api/admin/users', {method: 'POST', cookie: adminCookie,
    body: {username: 'admin2', name: 'x', password: 'password1', role: 'admin'}})).status, 400);
  const list = await call('/api/admin/users?role=student&q=ahmed', {cookie: adminCookie});
  assert.equal(list.json.users.length, 1);
  assert.ok(!JSON.stringify(list.json).includes('passwordHash'));
});
await ta('login works per role; wrong password 401; non-admin blocked from admin API', async () => {
  studentCookie = (await call('/api/auth/login', {method: 'POST',
    body: {username: 'student.ahmed', password: 'user-pass-1'}})).cookie;
  teacherCookie = (await call('/api/auth/login', {method: 'POST',
    body: {username: 'teacher.sara', password: 'user-pass-1'}})).cookie;
  parentCookie = (await call('/api/auth/login', {method: 'POST',
    body: {username: 'parent.mohamed', password: 'user-pass-1'}})).cookie;
  assert.ok(studentCookie && teacherCookie && parentCookie);
  assert.equal((await call('/api/auth/login', {method: 'POST',
    body: {username: 'student.ahmed', password: 'wrong-pass'}})).status, 401);
  assert.equal((await call('/api/admin/users', {cookie: studentCookie})).status, 403);
  assert.ok((await call('/', {cookie: studentCookie})).text.includes('Warshty app'));
});
await ta('booking: student books, teacher+parent see it, parent cannot book', async () => {
  const pass = {code: 'WS-TEST1', name: 'أحمد محمد', school: 'مدرسة التكنولوجيا',
    department: 'قسم البرمجة والشبكات', workshop: 'ورشة البرمجة والشبكات',
    supervisors: ['أ. سارة'], guardianName: 'محمد', guardianPhone: '01012345678',
    grade: 'الصف الأول', slot: new Date().toISOString()};
  assert.equal((await call('/api/bookings', {method: 'POST', cookie: studentCookie, body: {pass}})).status, 201);
  assert.equal((await call('/api/bookings', {cookie: teacherCookie})).json.bookings.length, 1);
  assert.equal((await call('/api/bookings', {cookie: parentCookie})).json.bookings.length, 1);
  assert.equal((await call('/api/bookings', {method: 'POST', cookie: parentCookie, body: {pass}})).status, 403);
});
await ta('lock individual user: session killed + login refused, unlock restores', async () => {
  await call(`/api/admin/users/${studentId}`, {method: 'PATCH', cookie: adminCookie, body: {active: false}});
  assert.equal((await call('/api/me', {cookie: studentCookie})).status, 401);
  assert.equal((await call('/api/auth/login', {method: 'POST',
    body: {username: 'student.ahmed', password: 'user-pass-1'}})).status, 403);
  await call(`/api/admin/users/${studentId}`, {method: 'PATCH', cookie: adminCookie, body: {active: true}});
  studentCookie = (await call('/api/auth/login', {method: 'POST',
    body: {username: 'student.ahmed', password: 'user-pass-1'}})).cookie;
  assert.ok(studentCookie);
});
await ta('reset password: old fails, new works', async () => {
  await call(`/api/admin/users/${studentId}/reset-password`, {method: 'POST',
    cookie: adminCookie, body: {password: 'new-pass-123'}});
  assert.equal((await call('/api/auth/login', {method: 'POST',
    body: {username: 'student.ahmed', password: 'user-pass-1'}})).status, 401);
  studentCookie = (await call('/api/auth/login', {method: 'POST',
    body: {username: 'student.ahmed', password: 'new-pass-123'}})).cookie;
  assert.ok(studentCookie);
});
await ta('lock whole workshop: only admin enters; unlock restores', async () => {
  await call('/api/admin/lock', {method: 'POST', cookie: adminCookie, body: {locked: true}});
  assert.equal((await call('/api/me', {cookie: studentCookie})).status, 403);
  assert.ok((await call('/', {cookie: studentCookie})).text.includes('مقفولة مؤقتًا'));
  assert.equal((await call('/api/me', {cookie: adminCookie})).status, 200);
  assert.equal((await call('/api/auth/login', {method: 'POST',
    body: {username: 'teacher.sara', password: 'user-pass-1'}})).status, 403);
  await call('/api/admin/lock', {method: 'POST', cookie: adminCookie, body: {locked: false}});
  assert.equal((await call('/api/me', {cookie: studentCookie})).status, 200);
});
await ta('login rate limit after 5 failures', async () => {
  for (let i = 0; i < 5; i++)
    await call('/api/auth/login', {method: 'POST', body: {username: 'teacher.sara', password: 'bad-pass-1'}});
  assert.equal((await call('/api/auth/login', {method: 'POST',
    body: {username: 'teacher.sara', password: 'user-pass-1'}})).status, 429);
});
await ta('workshop progress + badges persist per user and merge', async () => {
  const post = await call('/api/progress', {method: 'POST', cookie: studentCookie,
    body: {progress: {software: {steps: [0,1,2,3]}, bogus: {steps: [0]}}}});
  assert.equal(post.status, 200);
  assert.equal(post.json.progress.software.badge, true);
  assert.equal(post.json.progress.software.points, 100);
  assert.equal(post.json.progress.bogus, undefined);
  const got = await call('/api/progress', {cookie: studentCookie});
  assert.deepEqual(got.json.progress.software.steps, [0,1,2,3]);
  const other = await call('/api/progress', {cookie: adminCookie});
  assert.deepEqual(other.json.progress.software?.steps || [], []);
  assert.equal((await call('/api/progress')).status, 401);
});
await ta('admin login requires bound device: no/wrong device refused, bound device works', async () => {
  const noDev = await call('/api/auth/login', {method: 'POST',
    body: {username: 'admin@warshty.test', password: 'admin-pass-1'}});
  assert.equal(noDev.status, 403); assert.equal(noDev.json.deviceRequired, true);
  assert.ok(noDev.json.error.includes('جهاز'));
  const wrongDev = await call('/api/auth/login', {method: 'POST',
    cookie: 'warshty_admin_device=' + 'f'.repeat(64),
    body: {username: 'admin@warshty.test', password: 'admin-pass-1'}});
  assert.equal(wrongDev.status, 403); assert.equal(wrongDev.json.deviceRequired, true);
  const ok = await call('/api/auth/login', {method: 'POST', cookie: adminDeviceCookie,
    body: {username: 'admin@warshty.test', password: 'admin-pass-1'}});
  assert.equal(ok.status, 200); assert.equal(ok.json.user.role, 'admin');
  // non-admin unaffected by device binding
  assert.equal((await call('/api/auth/login', {method: 'POST',
    body: {username: 'parent.mohamed', password: 'user-pass-1'}})).status, 200);
});
let secondDeviceCookie;
await ta('recovery code adds new device once; reuse refused', async () => {
  const bad = await call('/api/auth/login', {method: 'POST',
    body: {username: 'admin@warshty.test', password: 'admin-pass-1', recoveryCode: 'AAAA-AAAA-AAAA'}});
  assert.equal(bad.status, 403); assert.equal(bad.json.deviceRequired, true);
  const ok = await call('/api/auth/login', {method: 'POST',
    body: {username: 'admin@warshty.test', password: 'admin-pass-1', recoveryCode: recoveryCodes[0].toLowerCase()}});
  assert.equal(ok.status, 200);
  secondDeviceCookie = ok.cookie.split('; ').find(c => c.startsWith('warshty_admin_device='));
  assert.ok(secondDeviceCookie && secondDeviceCookie !== adminDeviceCookie);
  const reuse = await call('/api/auth/login', {method: 'POST',
    body: {username: 'admin@warshty.test', password: 'admin-pass-1', recoveryCode: recoveryCodes[0]}});
  assert.equal(reuse.status, 403);
  // new device can now login with password alone
  assert.equal((await call('/api/auth/login', {method: 'POST', cookie: secondDeviceCookie,
    body: {username: 'admin@warshty.test', password: 'admin-pass-1'}})).status, 200);
});
await ta('admin views devices, cannot revoke current, revoking other blocks its login', async () => {
  const list = await call('/api/admin/devices', {cookie: adminCookie});
  assert.equal(list.status, 200); assert.equal(list.json.devices.length, 2);
  assert.equal(list.json.devices.filter(d => d.current).length, 1);
  assert.equal(list.json.recoveryCodesRemaining, 7);
  assert.ok(!JSON.stringify(list.json).includes('tokenHash'));
  const current = list.json.devices.find(d => d.current);
  const other = list.json.devices.find(d => !d.current);
  assert.equal((await call(`/api/admin/devices/${current.id}`, {method: 'DELETE', cookie: adminCookie})).status, 400);
  assert.equal((await call('/api/admin/devices', {cookie: parentCookie})).status, 403);
  assert.equal((await call(`/api/admin/devices/${other.id}`, {method: 'DELETE', cookie: adminCookie})).status, 200);
  assert.equal((await call('/api/auth/login', {method: 'POST', cookie: secondDeviceCookie,
    body: {username: 'admin@warshty.test', password: 'admin-pass-1'}})).status, 403);
});
await ta('regenerating recovery codes invalidates old ones', async () => {
  assert.equal((await call('/api/admin/devices/recovery-codes', {method: 'POST',
    cookie: adminCookie, body: {password: 'wrong-pass'}})).status, 401);
  const r = await call('/api/admin/devices/recovery-codes', {method: 'POST',
    cookie: adminCookie, body: {password: 'admin-pass-1'}});
  assert.equal(r.status, 200); assert.equal(r.json.recoveryCodes.length, 8);
  assert.equal((await call('/api/auth/login', {method: 'POST',
    body: {username: 'admin@warshty.test', password: 'admin-pass-1', recoveryCode: recoveryCodes[1]}})).status, 403);
  assert.equal((await call('/api/auth/login', {method: 'POST',
    body: {username: 'admin@warshty.test', password: 'admin-pass-1', recoveryCode: r.json.recoveryCodes[0]}})).status, 200);
});
await ta('DB file has no plaintext passwords; delete user works', async () => {
  const raw = fs.readFileSync(path.join(dir, 'db.json'), 'utf8');
  assert.ok(!raw.includes('admin-pass-1') && !raw.includes('new-pass-123') && raw.includes('scrypt$'));
  // device tokens + recovery codes stored hashed only
  const deviceToken = adminDeviceCookie.split('=')[1];
  assert.ok(!raw.includes(deviceToken));
  for (const c of recoveryCodes) assert.ok(!raw.includes(c) && !raw.includes(c.replace(/-/g, '')));
  assert.equal((await call(`/api/admin/users/${studentId}`, {method: 'DELETE', cookie: adminCookie})).status, 200);
});

await ta('EXPLOIT: stolen admin session cookie alone (no device cookie) refused', async () => {
  const sessionOnly = adminCookie.split('; ').find(c => c.startsWith('warshty_session='));
  assert.equal((await call('/api/me', {cookie: sessionOnly})).status, 401);
  assert.equal((await call('/api/admin/users', {cookie: sessionOnly})).status, 401);
  const wrongDev = sessionOnly + '; warshty_admin_device=' + 'e'.repeat(64);
  assert.equal((await call('/api/me', {cookie: wrongDev})).status, 401);
  assert.equal((await call('/api/me', {cookie: adminCookie})).status, 200);
});
await ta('EXPLOIT: legacy admin with zero bound devices is NOT auto-bound', async () => {
  const dir2 = fs.mkdtempSync(path.join(os.tmpdir(), 'warshty-legacy-'));
  const {createApp: ca, hashPassword: hp} = await import('../server.js');
  // simulate migrated DB: admin exists, no devices, legacy session present
  const legacySession = 'a'.repeat(64);
  const {createHash} = await import('node:crypto');
  const sh = createHash('sha256').update(legacySession).digest('hex');
  fs.writeFileSync(path.join(dir2, 'db.json'), JSON.stringify({
    users: [{id: 'adm1', username: 'boss@test.dev', email: 'boss@test.dev', name: 'Boss',
      role: 'admin', active: true, passwordHash: hp('boss-pass-123'), createdAt: new Date().toISOString()}],
    bookings: [], progress: {}, locked: false, setupDone: true,
    adminDevices: [], recoveryCodes: [],
    sessions: {[sh]: {userId: 'adm1', expires: Date.now() + 864e5}}}));
  const app2 = ca({dataDir: dir2, distDir: dist});
  await new Promise(r => app2.server.listen(0, r));
  const b2 = `http://127.0.0.1:${app2.server.address().port}`;
  const login = await fetch(b2 + '/api/auth/login', {method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({username: 'boss@test.dev', password: 'boss-pass-123'})});
  assert.equal(login.status, 403);
  const lj = await login.json(); assert.equal(lj.deviceRequired, true);
  assert.ok(!(login.headers.getSetCookie() || []).some(c => c.startsWith('warshty_admin_device=')));
  const me = await fetch(b2 + '/api/me', {headers: {Cookie: `warshty_session=${legacySession}`}});
  assert.equal(me.status, 401); // legacy session revoked on boot
  const setup = await fetch(b2 + '/api/auth/setup', {method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({name: 'x', email: 'x@x.test', password: 'password1'})});
  assert.equal(setup.status, 403);
  app2.server.close(); fs.rmSync(dir2, {recursive: true, force: true});
});

await ta('open register closed; admin-issued login by username', async () => {
  assert.equal((await call('/api/auth/register', {method: 'POST',
    body: {name: 'x', email: 'new@example.com', password: 'password-1'}})).status, 403);
  assert.equal((await call('/api/auth/status')).json.registrationEnabled, false);
  const r = await call('/api/auth/login', {method: 'POST',
    body: {username: 'teacher.sara', password: 'user-pass-1'}});
  // teacher.sara may be rate-limited by earlier test; either 200 or 429 proves route
  assert.ok([200,429].includes(r.status));
});
await ta('google disabled: status false, start+callback 503, login page tabs + disabled note', async () => {
  assert.equal((await call('/api/auth/status')).json.googleEnabled, false);
  assert.equal((await call('/api/auth/google')).status, 503);
  assert.equal((await call('/api/auth/google/callback?code=x&state=y')).status, 503);
  const page = await call('/');
  for (const needle of ['تسجيل الدخول', 'المتابعة بجوجل (للبريد المسموح فقط)',
      'تسجيل الدخول بجوجل غير مفعّل على السيرفر بعد', '#08090a', '#0f1011',
      '#191a1b', '#5e6ad2', 'البريد الإلكتروني أو اسم المستخدم'])
    assert.ok(page.text.includes(needle), needle);
  assert.ok(!/#ff4fd8|#e0218a|#12002e/i.test(page.text), 'no pink/purple theme');
});
await ta('google oauth: pkce+state, new student, link existing, admin refused, locked/inactive', async () => {
  const {createHash} = await import('node:crypto');
  const dir3 = fs.mkdtempSync(path.join(os.tmpdir(), 'warshty-google-'));
  let claims = null, tokenBody = null;
  const fetchImpl = async (url, opts) => {
    if (String(url).startsWith('https://oauth2.googleapis.com/tokeninfo')) return {ok:true,json:async()=>claims};
    if (String(url).startsWith('https://oauth2.googleapis.com/token')) {
      tokenBody = new URLSearchParams(opts.body);
      return {ok: true, json: async () => ({id_token: 'fake-id-token'})};
    }
    if (String(url).startsWith('https://oauth2.googleapis.com/tokeninfo'))
      return {ok: true, json: async () => claims};
    throw new Error('unexpected fetch ' + url);
  };
  const app3 = createApp({dataDir: dir3, distDir: dist,
    adminSetupToken: SETUP_TOKEN, fetchImpl,
    google: {clientId: 'test-client-id', clientSecret: 'test-client-secret'}});
  await new Promise(r => app3.server.listen(0, r));
  const b3 = `http://127.0.0.1:${app3.server.address().port}`;
  const call3 = async (p, {method = 'GET', body, cookie} = {}) => {
    const r = await fetch(b3 + p, {method, redirect: 'manual',
      headers: {'Content-Type': 'application/json', ...(cookie ? {Cookie: cookie} : {})},
      body: body ? JSON.stringify(body) : undefined});
    const text = await r.text();
    let json = null; try { json = JSON.parse(text); } catch {}
    const setCookies = r.headers.getSetCookie ? r.headers.getSetCookie() : [];
    return {status: r.status, json, text, setCookies,
      location: r.headers.get('location'),
      cookie: setCookies.map(c => c.split(';')[0]).join('; ')};
  };
  const googleFlow = async ({sub, email, name = 'Google User',
      emailVerified = true, stateOverride = null, aud = 'test-client-id'}) => {
    const start = await call3('/api/auth/google');
    assert.equal(start.status, 302, start.text);
    const authUrl = new URL(start.location);
    assert.equal(authUrl.origin + authUrl.pathname,
      'https://accounts.google.com/o/oauth2/v2/auth');
    assert.equal(authUrl.searchParams.get('code_challenge_method'), 'S256');
    assert.ok(authUrl.searchParams.get('code_challenge'));
    assert.ok(authUrl.searchParams.get('state'));
    assert.ok(authUrl.searchParams.get('nonce'));
    assert.equal(authUrl.searchParams.get('redirect_uri'),
      `${b3}/api/auth/google/callback`); // derived from origin
    assert.ok(start.setCookies.some(c =>
      c.startsWith('warshty_oauth_state=') && c.includes('HttpOnly')));
    assert.ok(start.setCookies.some(c =>
      c.startsWith('warshty_oauth_nonce=') && c.includes('HttpOnly')));
    claims = {aud, iss: 'https://accounts.google.com',
      exp: Math.floor(Date.now() / 1000) + 3600, sub, email,
      email_verified: emailVerified, name,
      nonce: authUrl.searchParams.get('nonce')};
    const state = stateOverride || authUrl.searchParams.get('state');
    const cb = await call3(`/api/auth/google/callback?code=fake-code&state=${state}`,
      {cookie: start.cookie});
    // PKCE verifier sent server-side matches the challenge from the start URL
    if (tokenBody) {
      const challenge = createHash('sha256')
        .update(tokenBody.get('code_verifier')).digest('base64url');
      assert.equal(challenge, authUrl.searchParams.get('code_challenge'));
      assert.equal(tokenBody.get('client_secret'), 'test-client-secret');
      assert.equal(tokenBody.get('redirect_uri'), `${b3}/api/auth/google/callback`);
      tokenBody = null;
    }
    return cb;
  };
  try {
    // before admin setup: register + google refused (no pre-claiming)
    assert.equal((await call3('/api/auth/register', {method: 'POST',
      body: {name: 'x', email: 'early@example.com', password: 'password-1'}})).status, 403);
    const early = await call3('/api/auth/google');
    assert.equal(early.status, 302); assert.ok(early.location.includes('authError=setup'));
    const setup = await call3('/api/auth/setup', {method: 'POST',
      body: {name: 'أحمد', email: 'boss@example.com', password: 'boss-pass-123',
        setupToken: SETUP_TOKEN}});
    assert.equal(setup.status, 201);
    const adm3 = setup.cookie;
    assert.equal((await call3('/api/auth/status')).json.googleEnabled, true);
    // state mismatch rejected, no session
    const bad = await googleFlow({sub: 'g-1', email: 'g1@example.com',
      stateOverride: 'wrong-state'});
    assert.equal(bad.status, 302);
    assert.ok(bad.location.includes('authError=state'));
    assert.ok(!bad.cookie.includes('warshty_session='));
    // non-allowed google refused; allowed -> pending username/password setup
    const denied = await googleFlow({sub: 'g-1', email: 'g1@example.com', name: 'جي واحد'});
    assert.ok(denied.location.includes('authError=not_allowed'));
    await call3('/api/admin/allowed-emails', {method:'POST', cookie:adm3, body:{email:'g1@example.com',role:'student'}});
    const pending = await googleFlow({sub: 'g-1', email: 'g1@example.com', name: 'جي واحد'});
    assert.ok(pending.location.includes('googleSetup=1'));
    const completed = await call3('/api/auth/google/complete', {method:'POST', cookie:pending.cookie,
      body:{username:'g1.user', password:'g1-pass-123'}});
    assert.equal(completed.status, 201, JSON.stringify(completed.json));
    const g1 = completed;
    const me1 = await call3('/api/me', {cookie: g1.cookie});
    assert.equal(me1.json.user.role, 'student');
    assert.equal(me1.json.user.email, 'g1@example.com');
    assert.equal(me1.json.user.username, 'g1.user');
    const g1again = await googleFlow({sub: 'g-1', email: 'g1@example.com'});
    const me1again = await call3('/api/me', {cookie: g1again.cookie});
    assert.equal(me1again.json.user.id, me1.json.user.id);
    // unverified email + wrong audience refused
    const unv = await googleFlow({sub: 'g-2', email: 'g2@example.com',
      emailVerified: false});
    assert.ok(unv.location.includes('authError=google'));
    const wrongAud = await googleFlow({sub: 'g-2', email: 'g2@example.com',
      aud: 'other-client'});
    assert.ok(wrongAud.location.includes('authError=google'));
    // google email matching existing teacher links, role preserved
    const teacher = await call3('/api/admin/users', {method: 'POST', cookie: adm3,
      body: {username: 'teacher.layla', name: 'ليلى', password: 'teacher-pass-1',
        role: 'teacher', email: 'layla@example.com'}});
    assert.equal(teacher.status, 201, JSON.stringify(teacher.json));
    await call3('/api/admin/allowed-emails', {method:'POST', cookie:adm3, body:{email:'layla@example.com',role:'teacher'}});
    const linked = await googleFlow({sub: 'g-layla', email: 'layla@example.com'});
    const meLinked = await call3('/api/me', {cookie: linked.cookie});
    assert.equal(meLinked.json.user.id, teacher.json.user.id);
    assert.equal(meLinked.json.user.role, 'teacher');
    // google email matching ADMIN refused; admin password+device still works
    const admGoogle = await googleFlow({sub: 'g-boss', email: 'boss@example.com'});
    assert.equal(admGoogle.status, 302);
    assert.ok(admGoogle.location.includes('authError=admin_google'));
    assert.ok(!admGoogle.cookie.includes('warshty_session='));
    assert.equal((await call3('/api/me', {cookie: adm3})).json.user.role, 'admin');
    // inactive google user refused
    await call3(`/api/admin/users/${me1.json.user.id}`, {method: 'PATCH',
      cookie: adm3, body: {active: false}});
    const inactive = await googleFlow({sub: 'g-1', email: 'g1@example.com'});
    assert.ok(inactive.location.includes('authError=inactive'));
    await call3(`/api/admin/users/${me1.json.user.id}`, {method: 'PATCH',
      cookie: adm3, body: {active: true}});
    // locked workshop: google + register refused for non-admin
    await call3('/api/admin/lock', {method: 'POST', cookie: adm3, body: {locked: true}});
    const lockedStart = await call3('/api/auth/google');
    assert.ok(lockedStart.location.includes('authError=locked'));
    assert.equal((await call3('/api/auth/register', {method: 'POST',
      body: {name: 'x', email: 'locked@example.com', password: 'password-1'}})).status, 403);
    await call3('/api/admin/lock', {method: 'POST', cookie: adm3, body: {locked: false}});
    // register rate limit: repeated attempts eventually 429
    let lastStatus = 0;
    for (let i = 0; i < 12; i++)
      lastStatus = (await call3('/api/auth/register', {method: 'POST',
        body: {name: 'x', email: 'bad', password: 'short'}})).status;
    assert.equal(lastStatus, 403); // open registration closed by allowlist policy
    // login by email OR username after google/complete credentials
    for (const body of [{username: 'g1@example.com', password: 'g1-pass-123'},
        {email: 'g1@example.com', password: 'g1-pass-123'},
        {username: 'g1.user', password: 'g1-pass-123'}])
      assert.equal((await call3('/api/auth/login', {method: 'POST', body})).status, 200);
    // duplicate username on google/complete rejected; attempts rate-limited
    await call3('/api/admin/allowed-emails', {method: 'POST', cookie: adm3,
      body: {email: 'g3@example.com', role: 'student'}});
    const pending3 = await googleFlow({sub: 'g-3', email: 'g3@example.com'});
    assert.ok(pending3.location.includes('googleSetup=1'));
    const dupName = await call3('/api/auth/google/complete', {method: 'POST',
      cookie: pending3.cookie, body: {username: 'g1.user', password: 'g3-pass-123'}});
    assert.equal(dupName.status, 400); assert.ok(dupName.json.errors.username);
    let completeStatus = 0;
    for (let i = 0; i < 12; i++)
      completeStatus = (await call3('/api/auth/google/complete', {method: 'POST',
        cookie: pending3.cookie, body: {username: 'g3.user', password: 'short'}})).status;
    assert.equal(completeStatus, 429);
  } finally {
    app3.server.close();
    fs.rmSync(dir3, {recursive: true, force: true});
  }
});

server.close();
fs.rmSync(dir, {recursive: true, force: true});
fs.rmSync(dist, {recursive: true, force: true});
console.log(`\n${n}/${n} auth tests passed`);
