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
const {server} = createApp({dataDir: dir, distDir: dist});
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
  assert.ok(home.text.includes('Warshty') && home.text.includes('إعداد الأدمن'));
  assert.ok(!home.text.includes('Warshty app</title>'));
  assert.equal((await call('/api/me')).status, 401);
  assert.equal((await call('/api/auth/status')).json.setupRequired, true);
});
let adminCookie, studentCookie, teacherCookie, parentCookie, studentId, recoveryCodes, adminDeviceCookie;
await ta('first-run setup creates single admin + session', async () => {
  const r = await call('/api/auth/setup', {method: 'POST',
    body: {name: 'أحمد', email: 'admin@warshty.test', password: 'admin-pass-1'}});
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
server.close();
fs.rmSync(dir, {recursive: true, force: true});
fs.rmSync(dist, {recursive: true, force: true});
console.log(`\n${n}/${n} auth tests passed`);
