// Warshty API core — platform-agnostic (Cloudflare Workers + Node).
// Pure Web APIs only: Request/Response, WebCrypto, fetch. State (db) is a
// plain object loaded by the adapter (Neon JSONB on Workers, JSON/Postgres
// on Node); the handler mutates it and reports `dirty` so the adapter can
// persist. No Render origin, no filesystem, no Node builtins.
import {scryptAsync} from '@noble/hashes/scrypt.js';

export const ROLES = ['admin', 'teacher', 'student', 'parent'];
const ROLE_AR = {admin: 'مسؤول', teacher: 'معلم', student: 'طالب', parent: 'ولي أمر'};
const SESSION_DAYS = 7;
const DEVICE_DAYS = 400;
const MAX_FAILS = 5, LOCK_MS = 15 * 60 * 1000;
const PBKDF2_ITERATIONS = 100000; // Cloudflare Workers WebCrypto cap

// ---------- crypto helpers (WebCrypto) ----------
const enc = new TextEncoder();
const toHex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
const fromHex = hex => new Uint8Array((String(hex).match(/../g) || []).map(h => parseInt(h, 16)));
export const randomHex = (n = 32) => toHex(crypto.getRandomValues(new Uint8Array(n)));
const randomB64url = (n = 32) => btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(n))))
  .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export async function sha256Hex(s) {
  return toHex(await crypto.subtle.digest('SHA-256', enc.encode(String(s))));
}
async function timingEq(a, b) {
  const [ha, hb] = await Promise.all([sha256Hex(a), sha256Hex(b)]);
  let diff = 0;
  for (let i = 0; i < ha.length; i++) diff |= ha.charCodeAt(i) ^ hb.charCodeAt(i);
  return diff === 0;
}
const uid = () => crypto.randomUUID();

// Passwords: new hashes are PBKDF2-SHA256 via native WebCrypto (fast on
// Workers; pure-JS scrypt would burn the CPU budget). Legacy Node scrypt
// hashes (from the Render era) still verify via @noble/hashes and are
// transparently rehashed to PBKDF2 on successful login.
export async function hashPasswordAsync(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey('raw', enc.encode(String(password)), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    {name: 'PBKDF2', salt, iterations: PBKDF2_ITERATIONS, hash: 'SHA-256'}, key, 256);
  return `pbkdf2$${PBKDF2_ITERATIONS}$${toHex(salt)}$${toHex(bits)}`;
}
export async function verifyPasswordAsync(password, stored) {
  try {
    const parts = String(stored || '').split('$');
    if (parts[0] === 'pbkdf2') {
      const [, iter, saltHex, hashHex] = parts;
      const key = await crypto.subtle.importKey('raw', enc.encode(String(password)), 'PBKDF2', false, ['deriveBits']);
      const bits = await crypto.subtle.deriveBits(
        {name: 'PBKDF2', salt: fromHex(saltHex), iterations: Number(iter), hash: 'SHA-256'}, key, 256);
      return timingEq(toHex(bits), hashHex);
    }
    if (parts[0] === 'scrypt') {
      const [, salt, hashHex] = parts;
      const out = await scryptAsync(String(password), salt, {N: 16384, r: 8, p: 1, dkLen: 64});
      return timingEq(toHex(out), hashHex);
    }
    return false;
  } catch { return false; }
}
export const isLegacyHash = stored => String(stored || '').startsWith('scrypt$');

// ---------- db shape ----------
export function ensureDb(db) {
  db.users = db.users || []; db.bookings = db.bookings || [];
  db.sessions = db.sessions || {}; db.progress = db.progress || {};
  db.locked = !!db.locked; db.setupDone = !!db.setupDone;
  db.adminDevices = db.adminDevices || []; db.recoveryCodes = db.recoveryCodes || [];
  db.allowedEmails = db.allowedEmails || []; db.pendingGoogle = db.pendingGoogle || [];
  return db;
}
const publicUser = u => u && ({
  id: u.id, username: u.username, name: u.name, email: u.email || '',
  role: u.role, roleAr: ROLE_AR[u.role] || u.role, active: u.active !== false,
  school: u.school || '', department: u.department || '', workshop: u.workshop || '',
  grade: u.grade || '', phone: u.phone || '', createdAt: u.createdAt,
});
const normUsername = s => String(s || '').trim().toLowerCase();
const validEmail = s => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(s || '').trim());
const validUsername = s => /^[a-z0-9._@-]{3,40}$/.test(normUsername(s));

function validateNewUser(db, body, {isAdminSetup = false} = {}) {
  const errors = {};
  const username = normUsername(body.username || body.email);
  if (!validUsername(username)) errors.username = 'اسم المستخدم 3-40 حرفًا إنجليزيًا/أرقام';
  if (db.users.some(u => u.username === username)) errors.username = 'اسم المستخدم مستخدم بالفعل';
  if (!String(body.name || '').trim()) errors.name = 'اكتب الاسم';
  if (String(body.password || '').length < 8) errors.password = 'كلمة المرور 8 أحرف على الأقل';
  const role = isAdminSetup ? 'admin' : body.role;
  if (!ROLES.includes(role)) errors.role = 'اختر الدور: معلم أو طالب أو ولي أمر';
  if (role === 'admin' && !isAdminSetup) errors.role = 'حساب المسؤول واحد فقط ولا يُنشأ من هنا';
  if (isAdminSetup && !validEmail(body.email)) errors.email = 'اكتب بريدًا إلكترونيًا صحيحًا للمسؤول';
  if (!isAdminSetup && body.email) {
    if (!validEmail(body.email)) errors.email = 'اكتب بريدًا إلكترونيًا صحيحًا';
    else if (db.users.some(u => (u.email || '') === normUsername(body.email) ||
        u.username === normUsername(body.email)))
      errors.email = 'البريد الإلكتروني مستخدم بالفعل';
  }
  return {errors, username, role};
}

export function createRateState() { return {fails: new Map(), regAttempts: new Map()}; }

// config: {adminSetupToken, googleClientId, googleClientSecret, googleRedirectUri}
export async function handleApi({request, db, config = {}, fetchImpl = globalThis.fetch,
    ip = '', rate = createRateState()}) {
  ensureDb(db);
  const url = new URL(request.url);
  const p = url.pathname;
  const method = request.method;
  const cookies = [];
  let dirty = false;
  const save = () => { dirty = true; };
  const googleClientId = config.googleClientId || '';
  const googleClientSecret = config.googleClientSecret || '';
  const googleEnabled = !!(googleClientId && googleClientSecret);
  const secure = url.protocol === 'https:' ? '; Secure' : '';
  const googleRedirect = () => config.googleRedirectUri || `${url.origin}/api/auth/google/callback`;
  const adminExists = () => db.users.some(u => u.role === 'admin');

  const json = (code, obj) => {
    const headers = new Headers({'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'});
    for (const c of cookies) headers.append('Set-Cookie', c);
    return {response: new Response(JSON.stringify(obj), {status: code, headers}), dirty};
  };
  const redirect = location => {
    const headers = new Headers({Location: location, 'Cache-Control': 'no-store'});
    for (const c of cookies) headers.append('Set-Cookie', c);
    return {response: new Response(null, {status: 302, headers}), dirty};
  };
  const cookieVal = name => {
    const m = String(request.headers.get('cookie') || '')
      .match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
    return m ? decodeURIComponent(m[1]) : null;
  };
  async function sessionUser() {
    const tok = cookieVal('warshty_session');
    if (!tok) return null;
    const s = db.sessions[await sha256Hex(tok)];
    if (!s || s.expires < Date.now()) return null;
    const u = db.users.find(x => x.id === s.userId);
    if (!u || u.active === false) return null;
    if (u.role === 'admin') {
      // Admin session valid ONLY on the bound device that created it.
      const devTok = cookieVal('warshty_admin_device');
      if (!s.deviceHash || !devTok) return null;
      if ((await sha256Hex(devTok)) !== s.deviceHash) return null;
      if (!db.adminDevices.some(d => d.tokenHash === s.deviceHash)) return null;
    }
    return u;
  }
  async function startSession(user, device = null) {
    const token = randomHex(32);
    db.sessions[await sha256Hex(token)] = {userId: user.id,
      expires: Date.now() + SESSION_DAYS * 864e5,
      ...(device ? {deviceHash: device.tokenHash} : {})};
    save();
    cookies.push(`warshty_session=${token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${SESSION_DAYS * 86400}${secure}`);
  }
  async function endSession() {
    const tok = cookieVal('warshty_session');
    if (tok) { delete db.sessions[await sha256Hex(tok)]; save(); }
    cookies.push('warshty_session=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0');
  }
  const killUserSessions = userId => {
    for (const [k, s] of Object.entries(db.sessions)) if (s.userId === userId) delete db.sessions[k];
  };
  // Revoke legacy/stolen admin sessions not tied to a bound device.
  {
    const adminIds = new Set(db.users.filter(u => u.role === 'admin').map(u => u.id));
    for (const [k, s] of Object.entries(db.sessions)) {
      if (adminIds.has(s.userId) &&
          (!s.deviceHash || !db.adminDevices.some(d => d.tokenHash === s.deviceHash))) {
        delete db.sessions[k]; save();
      }
    }
  }
  const allowedEntry = email => db.allowedEmails.find(a => a.email === email && a.active !== false);
  const publicAllowed = a => ({id: a.id, email: a.email, role: a.role,
    roleAr: ROLE_AR[a.role] || a.role, active: a.active !== false, used: !!a.usedAt,
    usedAt: a.usedAt || null, createdAt: a.createdAt,
    linkedUser: (() => { const u = db.users.find(x => (x.email || '') === a.email);
      return u ? {id: u.id, username: u.username, name: u.name, role: u.role} : null; })()});
  async function pendingFromReq() {
    const tok = cookieVal('warshty_google_pending');
    if (!tok) return null;
    const hash = await sha256Hex(tok);
    const rec = db.pendingGoogle.find(x => x.tokenHash === hash);
    return rec && rec.expires > Date.now() ? rec : null;
  }
  const deviceLabel = () => {
    const ua = String(request.headers.get('user-agent') || '');
    const os = /Windows/.test(ua) ? 'Windows' : /Android/.test(ua) ? 'Android'
      : /iPhone|iPad/.test(ua) ? 'iOS' : /Mac/.test(ua) ? 'Mac' : /Linux/.test(ua) ? 'Linux' : 'جهاز';
    const br = /Edg\//.test(ua) ? 'Edge' : /Chrome\//.test(ua) ? 'Chrome'
      : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'متصفح';
    return `${br} على ${os}`;
  };
  async function boundDevice() {
    const tok = cookieVal('warshty_admin_device');
    if (!tok) return null;
    const hash = await sha256Hex(tok);
    return db.adminDevices.find(d => d.tokenHash === hash) || null;
  }
  async function bindDevice() {
    const token = randomHex(32);
    const dev = {id: uid(), tokenHash: await sha256Hex(token), label: deviceLabel(),
      createdAt: new Date().toISOString(), lastSeenAt: new Date().toISOString()};
    db.adminDevices.push(dev);
    cookies.push(`warshty_admin_device=${token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${DEVICE_DAYS * 86400}${secure}`);
    return dev;
  }
  const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const normCode = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  async function makeRecoveryCodes(count = 8) {
    const codes = [];
    for (let i = 0; i < count; i++) {
      const raw = [...crypto.getRandomValues(new Uint8Array(12))]
        .map(b => CODE_ALPHABET[b % CODE_ALPHABET.length]).join('');
      codes.push(`${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8)}`);
    }
    db.recoveryCodes = await Promise.all(codes.map(async c => ({id: uid(),
      hash: await sha256Hex(normCode(c)), usedAt: null, createdAt: new Date().toISOString()})));
    return codes;
  }
  async function consumeRecoveryCode(code) {
    if (!normCode(code)) return false;
    const hash = await sha256Hex(normCode(code));
    const entry = db.recoveryCodes.find(r => !r.usedAt && r.hash === hash);
    if (!entry) return false;
    entry.usedAt = new Date().toISOString();
    return true;
  }
  const publicDevice = (d, currentId) => ({id: d.id, label: d.label,
    createdAt: d.createdAt, lastSeenAt: d.lastSeenAt, current: d.id === currentId});
  const readBody = async () => {
    const text = await request.text();
    if (text.length > 1e6) throw new Error('too large');
    return text ? JSON.parse(text) : {};
  };
  const noteFail = (map, key) => {
    const f = map.get(key);
    const cur = f && (f.until > Date.now() || f.count > 0) ? f : {count: 0, until: 0};
    cur.count += 1;
    if (cur.count >= MAX_FAILS) { cur.until = Date.now() + LOCK_MS; cur.count = 0; }
    map.set(key, cur);
  };

  // --- auth status / setup / login / logout ---
  if (p === '/api/auth/status' && method === 'GET') {
    const u = await sessionUser();
    return json(200, {setupRequired: !adminExists(), locked: !!db.locked,
      googleEnabled, registrationEnabled: false, googleAllowlistOnly: true,
      authenticated: !!u, user: publicUser(u)});
  }
  if (p === '/api/auth/setup' && method === 'POST') {
    if (adminExists() || db.setupDone)
      return json(403, {error: 'تم إعداد المسؤول بالفعل، والإعداد مقفل نهائيًا'});
    const body = await readBody();
    // Fail closed: first-run setup needs the server-side ADMIN_SETUP_TOKEN
    // secret (Worker secret, never in the DB). A wiped DB cannot be claimed.
    const expected = String(config.adminSetupToken || '');
    const presented = String(body.setupToken || '');
    const tokenOk = expected.length >= 16 && presented.length > 0 &&
      await timingEq(presented, expected);
    if (!tokenOk)
      return json(403, {error: 'رمز إعداد المسؤول غير صحيح أو غير مضبوط على السيرفر'});
    const {errors, username} = validateNewUser(db, body, {isAdminSetup: true});
    if (Object.keys(errors).length) return json(400, {errors});
    const admin = {id: uid(), username, email: normUsername(body.email),
      name: String(body.name).trim(), role: 'admin', active: true,
      passwordHash: await hashPasswordAsync(body.password), createdAt: new Date().toISOString()};
    db.users.push(admin); db.setupDone = true;
    const device = await bindDevice();
    const recoveryCodes = await makeRecoveryCodes();
    save();
    await startSession(admin, device);
    return json(201, {user: publicUser(admin), recoveryCodes,
      device: publicDevice(device, device.id)});
  }
  if (p === '/api/auth/login' && method === 'POST') {
    const body = await readBody();
    const username = normUsername(body.username || body.email || body.identifier);
    const key = `${ip}|${username}`;
    const f = rate.fails.get(key);
    if (f && f.until > Date.now())
      return json(429, {error: 'محاولات كثيرة خاطئة، انتظر 15 دقيقة وحاول مرة أخرى'});
    const u = db.users.find(x => x.username === username) ||
      (username.includes('@') ? db.users.find(x => (x.email || '') === username) : null);
    const ok = u && await verifyPasswordAsync(body.password || '', u.passwordHash);
    if (!ok) {
      noteFail(rate.fails, key);
      return json(401, {error: 'اسم المستخدم أو كلمة المرور غير صحيحة'});
    }
    if (u.active === false)
      return json(403, {error: 'الحساب مقفل من المسؤول، تواصل مع إدارة الورشة'});
    if (db.locked && u.role !== 'admin')
      return json(403, {error: 'الورشة مقفولة مؤقتًا من المسؤول', locked: true});
    let device = null;
    if (u.role === 'admin') {
      device = await boundDevice();
      if (!device) {
        // NEVER auto-bind after initial setup: password alone from an
        // unbound device is refused; only a one-time recovery code adds it.
        if (!await consumeRecoveryCode(body.recoveryCode)) {
          noteFail(rate.fails, key); save();
          return json(403, {deviceRequired: true,
            error: 'دخول المسؤول مسموح من جهاز أحمد المرتبط فقط. هذا الجهاز غير مرتبط — اكتب كود استرداد لمرة واحدة لإضافته، أو ادخل من جهازك الأصلي.'});
        }
        device = await bindDevice();
      }
      device.lastSeenAt = new Date().toISOString();
    }
    if (isLegacyHash(u.passwordHash)) u.passwordHash = await hashPasswordAsync(body.password);
    rate.fails.delete(key);
    save();
    await startSession(u, device);
    return json(200, {user: publicUser(u), locked: !!db.locked});
  }
  if (p === '/api/auth/register' && method === 'POST') {
    return json(403, {error: 'إنشاء الحساب بالبريد فقط لمن سمح له المسؤول عبر جوجل، أو بحساب ينشئه المسؤول'});
  }
  if (p === '/api/auth/google' && method === 'GET') {
    if (!googleEnabled)
      return json(503, {googleEnabled: false, error: 'تسجيل الدخول بجوجل غير مفعّل على السيرفر'});
    if (!adminExists() || db.locked)
      return redirect(`/?authError=${db.locked ? 'locked' : 'setup'}`);
    const state = randomB64url(), nonce = randomB64url(), verifier = randomB64url();
    const challenge = btoa(String.fromCharCode(
      ...new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(verifier)))))
      .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    for (const [name, val] of [['warshty_oauth_state', state],
        ['warshty_oauth_nonce', nonce], ['warshty_oauth_verifier', verifier]])
      cookies.push(`${name}=${val}; HttpOnly; Path=/api/auth/google; SameSite=Lax; Max-Age=600${secure}`);
    const authUrl = 'https://accounts.google.com/o/oauth2/v2/auth?' +
      new URLSearchParams({client_id: googleClientId, redirect_uri: googleRedirect(),
        response_type: 'code', scope: 'openid email profile', state, nonce,
        code_challenge: challenge, code_challenge_method: 'S256', prompt: 'select_account'});
    return redirect(authUrl);
  }
  if (p === '/api/auth/google/callback' && method === 'GET') {
    const fail = code => {
      for (const name of ['warshty_oauth_state', 'warshty_oauth_nonce', 'warshty_oauth_verifier'])
        cookies.push(`${name}=; HttpOnly; Path=/api/auth/google; SameSite=Lax; Max-Age=0`);
      return redirect(`/?authError=${code}`);
    };
    if (!googleEnabled)
      return json(503, {googleEnabled: false, error: 'تسجيل الدخول بجوجل غير مفعّل على السيرفر'});
    if (url.searchParams.get('error')) return fail('google_denied');
    const state = url.searchParams.get('state') || '';
    const cookieState = cookieVal('warshty_oauth_state') || '';
    const nonce = cookieVal('warshty_oauth_nonce') || '';
    const verifier = cookieVal('warshty_oauth_verifier') || '';
    if (!state || !cookieState || !await timingEq(state, cookieState) || !nonce || !verifier)
      return fail('state');
    const code = url.searchParams.get('code') || '';
    if (!code) return fail('google');
    let claims;
    try {
      const tokRes = await fetchImpl('https://oauth2.googleapis.com/token', {
        method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded'},
        body: new URLSearchParams({code, client_id: googleClientId,
          client_secret: googleClientSecret, redirect_uri: googleRedirect(),
          grant_type: 'authorization_code', code_verifier: verifier})});
      const tok = await tokRes.json().catch(() => ({}));
      if (!tokRes.ok || !tok.id_token) return fail('google');
      const infoRes = await fetchImpl('https://oauth2.googleapis.com/tokeninfo?id_token=' +
        encodeURIComponent(tok.id_token));
      claims = await infoRes.json().catch(() => ({}));
      if (!infoRes.ok) return fail('google');
    } catch { return fail('google'); }
    const email = normUsername(claims.email);
    const emailVerified = claims.email_verified === true || claims.email_verified === 'true';
    if (claims.aud !== googleClientId ||
        !['accounts.google.com', 'https://accounts.google.com'].includes(claims.iss) ||
        !(Number(claims.exp) > Date.now() / 1000) ||
        !claims.sub || !validEmail(email) || !emailVerified ||
        (claims.nonce && claims.nonce !== nonce))
      return fail('google');
    if (!adminExists()) return fail('setup');
    let user = db.users.find(u => u.googleSub && u.googleSub === claims.sub) ||
      db.users.find(u => (u.email || '') === email || u.username === email);
    if (user && user.role === 'admin') return fail('admin_google');
    const allow = allowedEntry(email);
    if (!allow) return fail('not_allowed');
    if (user && user.active === false) return fail('inactive');
    if (db.locked) return fail('locked');
    if (!user || user.needsCredentialSetup) {
      db.pendingGoogle = db.pendingGoogle.filter(x => x.expires > Date.now() && x.email !== email);
      const tok = randomHex(32);
      db.pendingGoogle.push({id: uid(), tokenHash: await sha256Hex(tok), email,
        sub: claims.sub, name: String(claims.name || '').trim() || email.split('@')[0],
        role: allow.role, userId: user?.id || null, expires: Date.now() + 15 * 60 * 1000});
      save();
      for (const name of ['warshty_oauth_state', 'warshty_oauth_nonce', 'warshty_oauth_verifier'])
        cookies.push(`${name}=; HttpOnly; Path=/api/auth/google; SameSite=Lax; Max-Age=0`);
      cookies.push(`warshty_google_pending=${tok}; HttpOnly; Path=/; SameSite=Lax; Max-Age=900${secure}`);
      return redirect('/?googleSetup=1');
    }
    user.googleSub = claims.sub;
    if (!user.email) user.email = email;
    allow.usedAt = allow.usedAt || new Date().toISOString();
    save();
    for (const name of ['warshty_oauth_state', 'warshty_oauth_nonce', 'warshty_oauth_verifier'])
      cookies.push(`${name}=; HttpOnly; Path=/api/auth/google; SameSite=Lax; Max-Age=0`);
    await startSession(user);
    return redirect('/');
  }
  if (p === '/api/auth/google/complete' && method === 'POST') {
    const rec = await pendingFromReq();
    if (!rec) return json(401, {error: 'انتهت جلسة إكمال حساب جوجل، سجّل الدخول بجوجل مرة أخرى'});
    const allow = allowedEntry(rec.email);
    if (!allow) return json(403, {error: 'هذا البريد غير مسموح له بالدخول من المسؤول'});
    if (db.locked) return json(403, {error: 'الورشة مقفولة مؤقتًا من المسؤول', locked: true});
    const rlKey = `${ip}|${rec.email}`;
    const ra = rate.regAttempts.get(rlKey);
    if (ra && ra.until > Date.now() && ra.count >= 10)
      return json(429, {error: 'محاولات كثيرة، انتظر 15 دقيقة وحاول مرة أخرى'});
    if (!ra || ra.until <= Date.now()) rate.regAttempts.set(rlKey, {count: 1, until: Date.now() + LOCK_MS});
    else ra.count += 1;
    const body = await readBody();
    const username = normUsername(body.username);
    const errors = {};
    if (!validUsername(username)) errors.username = 'اسم المستخدم 3-40 حرفًا إنجليزيًا/أرقام دون مسافات';
    else if (db.users.some(u => u.username === username && u.id !== rec.userId))
      errors.username = 'اسم المستخدم مستخدم بالفعل';
    if (String(body.password || '').length < 8) errors.password = 'كلمة المرور 8 أحرف على الأقل';
    if (Object.keys(errors).length) return json(400, {errors});
    let user = rec.userId ? db.users.find(u => u.id === rec.userId)
      : db.users.find(u => (u.email || '') === rec.email);
    if (user && user.role === 'admin') return json(403, {error: 'حساب المسؤول لا يدخل بجوجل'});
    if (!user) {
      user = {id: uid(), email: rec.email, name: rec.name, role: allow.role,
        active: true, authProvider: 'google-allowlist', createdAt: new Date().toISOString()};
      db.users.push(user);
    }
    user.username = username;
    user.passwordHash = await hashPasswordAsync(body.password);
    user.googleSub = rec.sub; user.email = rec.email; user.role = allow.role;
    user.needsCredentialSetup = false; user.active = true;
    allow.usedAt = new Date().toISOString();
    db.pendingGoogle = db.pendingGoogle.filter(x => x.id !== rec.id);
    save();
    cookies.push('warshty_google_pending=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0');
    await startSession(user);
    return json(201, {user: publicUser(user)});
  }
  if (p === '/api/auth/logout' && method === 'POST') {
    await endSession();
    return json(200, {ok: true});
  }

  const me = await sessionUser();
  if (!me) return json(401, {error: 'سجل الدخول أولًا'});
  if (db.locked && me.role !== 'admin')
    return json(403, {error: 'الورشة مقفولة مؤقتًا من المسؤول', locked: true});
  if (p === '/api/me' && method === 'GET')
    return json(200, {user: publicUser(me), locked: !!db.locked});

  if (p === '/api/progress' && method === 'GET')
    return json(200, {progress: db.progress?.[me.id] || {}});
  if (p === '/api/progress' && method === 'POST') {
    const body = await readBody();
    const IDS = ['software','ai','fashion','automotive','robotics','jewelry','energy','culinary','logistics','agri'];
    const clean = {};
    for (const id of IDS) {
      const steps = [...new Set((body.progress?.[id]?.steps || [])
        .filter(x => Number.isInteger(x) && x >= 0 && x < 4))].sort((a, b) => a - b);
      const prev = db.progress?.[me.id]?.[id]?.steps || [];
      const merged = [...new Set([...prev, ...steps])].sort((a, b) => a - b);
      clean[id] = {steps: merged, points: merged.length * 25, badge: merged.length >= 4};
    }
    db.progress[me.id] = clean; save();
    return json(200, {progress: clean});
  }

  if (p === '/api/bookings' && method === 'GET') {
    let list = db.bookings;
    if (me.role === 'student') list = list.filter(b => b.createdBy === me.id);
    else if (me.role === 'parent')
      list = list.filter(b => b.createdBy === me.id ||
        (me.phone && b.pass?.guardianPhone === me.phone));
    return json(200, {bookings: [...list].reverse()});
  }
  if (p === '/api/bookings' && method === 'POST') {
    if (me.role === 'parent') return json(403, {error: 'ولي الأمر للمتابعة فقط'});
    const body = await readBody();
    if (!body.pass?.code || !body.pass?.name)
      return json(400, {error: 'بيانات الحجز ناقصة'});
    const booking = {id: uid(), createdBy: me.id, createdByName: me.name,
      pass: body.pass, createdAt: new Date().toISOString()};
    db.bookings.push(booking); save();
    return json(201, {booking});
  }

  if (p.startsWith('/api/admin/')) {
    if (me.role !== 'admin') return json(403, {error: 'للمسؤول فقط'});
    if (p === '/api/admin/users' && method === 'GET') {
      const q = String(url.searchParams.get('q') || '').toLowerCase();
      const role = url.searchParams.get('role') || '';
      const users = db.users
        .filter(u => (!role || u.role === role) &&
          (!q || `${u.username} ${u.name} ${u.school || ''} ${u.department || ''}`.toLowerCase().includes(q)))
        .map(publicUser);
      return json(200, {users, locked: !!db.locked,
        counts: Object.fromEntries(ROLES.map(r => [r, db.users.filter(u => u.role === r).length]))});
    }
    if (p === '/api/admin/users' && method === 'POST') {
      const body = await readBody();
      const {errors, username, role} = validateNewUser(db, body);
      if (Object.keys(errors).length) return json(400, {errors});
      const user = {id: uid(), username, name: String(body.name).trim(), role,
        email: normUsername(body.email || ''), active: body.active !== false,
        school: String(body.school || ''), department: String(body.department || ''),
        workshop: String(body.workshop || ''), grade: String(body.grade || ''),
        phone: String(body.phone || '').replace(/[\s-]/g, ''),
        passwordHash: await hashPasswordAsync(body.password), createdAt: new Date().toISOString()};
      db.users.push(user); save();
      return json(201, {user: publicUser(user)});
    }
    if (p === '/api/admin/allowed-emails' && method === 'GET')
      return json(200, {allowedEmails: db.allowedEmails.map(publicAllowed)});
    if (p === '/api/admin/allowed-emails' && method === 'POST') {
      const body = await readBody();
      const email = normUsername(body.email);
      const role = body.role || 'student';
      const errors = {};
      if (!validEmail(email)) errors.email = 'اكتب بريدًا إلكترونيًا صحيحًا';
      if (!['teacher','student','parent'].includes(role)) errors.role = 'اختر الدور: معلم أو طالب أو ولي أمر';
      const admin = db.users.find(u => u.role === 'admin');
      if (admin && (admin.email === email || admin.username === email))
        errors.email = 'بريد المسؤول لا يُضاف لقائمة جوجل';
      if (Object.keys(errors).length) return json(400, {errors});
      let entry = db.allowedEmails.find(a => a.email === email);
      if (entry) { entry.role = role; entry.active = true; }
      else {
        entry = {id: uid(), email, role, active: true, usedAt: null, createdAt: new Date().toISOString()};
        db.allowedEmails.push(entry);
      }
      save();
      return json(201, {allowedEmail: publicAllowed(entry)});
    }
    const am = p.match(/^\/api\/admin\/allowed-emails\/([^/]+)$/);
    if (am && (method === 'PATCH' || method === 'DELETE')) {
      const entry = db.allowedEmails.find(a => a.id === decodeURIComponent(am[1]));
      if (!entry) return json(404, {error: 'البريد غير موجود في القائمة'});
      if (method === 'DELETE') {
        db.allowedEmails = db.allowedEmails.filter(a => a.id !== entry.id);
        db.pendingGoogle = db.pendingGoogle.filter(x => x.email !== entry.email);
        const linked = db.users.find(u => (u.email || '') === entry.email && u.authProvider === 'google-allowlist');
        if (linked) killUserSessions(linked.id);
        save(); return json(200, {ok: true});
      }
      const body = await readBody();
      if (body.role !== undefined) {
        if (!['teacher','student','parent'].includes(body.role))
          return json(400, {errors: {role: 'دور غير صحيح'}});
        entry.role = body.role;
        const linked = db.users.find(u => (u.email || '') === entry.email && u.authProvider === 'google-allowlist');
        if (linked) linked.role = body.role;
      }
      if (body.active !== undefined) {
        entry.active = !!body.active;
        if (!entry.active) {
          db.pendingGoogle = db.pendingGoogle.filter(x => x.email !== entry.email);
          const linked = db.users.find(u => (u.email || '') === entry.email && u.authProvider === 'google-allowlist');
          if (linked) killUserSessions(linked.id);
        }
      }
      save(); return json(200, {allowedEmail: publicAllowed(entry)});
    }
    if (p === '/api/admin/devices' && method === 'GET') {
      const cur = await boundDevice();
      return json(200, {devices: db.adminDevices.map(d => publicDevice(d, cur?.id)),
        recoveryCodesRemaining: db.recoveryCodes.filter(r => !r.usedAt).length});
    }
    if (p === '/api/admin/devices/recovery-codes' && method === 'POST') {
      const body = await readBody();
      if (!await verifyPasswordAsync(body.password || '', me.passwordHash))
        return json(401, {error: 'كلمة مرور المسؤول غير صحيحة'});
      const recoveryCodes = await makeRecoveryCodes(); save();
      return json(200, {recoveryCodes});
    }
    const dm = p.match(/^\/api\/admin\/devices\/([^/]+)$/);
    if (dm && method === 'DELETE') {
      const target = db.adminDevices.find(d => d.id === decodeURIComponent(dm[1]));
      if (!target) return json(404, {error: 'الجهاز غير موجود'});
      const cur = await boundDevice();
      if (cur && target.id === cur.id)
        return json(400, {error: 'هذا جهازك الحالي، ولا يمكنك إلغاء ارتباطه وأنت داخل منه. أضف جهازًا آخر بكود استرداد أولًا ثم ألغِ هذا الجهاز منه.'});
      db.adminDevices = db.adminDevices.filter(d => d.id !== target.id);
      for (const [k, s2] of Object.entries(db.sessions))
        if (s2.deviceHash === target.tokenHash) delete db.sessions[k];
      save();
      return json(200, {ok: true});
    }
    if (p === '/api/admin/lock' && method === 'POST') {
      const body = await readBody();
      db.locked = !!body.locked; save();
      return json(200, {locked: db.locked});
    }
    const m = p.match(/^\/api\/admin\/users\/([^/]+)(\/reset-password)?$/);
    if (m) {
      const target = db.users.find(u => u.id === decodeURIComponent(m[1]));
      if (!target) return json(404, {error: 'المستخدم غير موجود'});
      if (m[2] && method === 'POST') {
        const body = await readBody();
        if (String(body.password || '').length < 8)
          return json(400, {errors: {password: 'كلمة المرور 8 أحرف على الأقل'}});
        target.passwordHash = await hashPasswordAsync(body.password);
        killUserSessions(target.id); save();
        return json(200, {ok: true});
      }
      if (method === 'PATCH') {
        const body = await readBody();
        if (target.role === 'admin' && (body.active === false || (body.role && body.role !== 'admin')))
          return json(400, {error: 'لا يمكن قفل حساب المسؤول أو تغيير دوره'});
        for (const k of ['name', 'school', 'department', 'workshop', 'grade', 'phone', 'email'])
          if (body[k] !== undefined) target[k] = String(body[k]).trim();
        if (body.role !== undefined) {
          if (!['teacher', 'student', 'parent'].includes(body.role))
            return json(400, {errors: {role: 'دور غير صحيح'}});
          target.role = body.role;
        }
        if (body.active !== undefined) {
          target.active = !!body.active;
          if (!target.active) killUserSessions(target.id);
        }
        save();
        return json(200, {user: publicUser(target)});
      }
      if (method === 'DELETE') {
        if (target.role === 'admin')
          return json(400, {error: 'لا يمكن حذف حساب المسؤول'});
        db.users = db.users.filter(u => u.id !== target.id);
        killUserSessions(target.id); save();
        return json(200, {ok: true});
      }
    }
    return json(404, {error: 'غير موجود'});
  }
  return json(404, {error: 'غير موجود'});
}

// Session check for static-asset gating (adapters). Returns user or null.
export async function sessionUserFor(db, cookieHeader) {
  ensureDb(db);
  const get = name => {
    const m = String(cookieHeader || '').match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
    return m ? decodeURIComponent(m[1]) : null;
  };
  const tok = get('warshty_session');
  if (!tok) return null;
  const s = db.sessions[await sha256Hex(tok)];
  if (!s || s.expires < Date.now()) return null;
  const u = db.users.find(x => x.id === s.userId);
  if (!u || u.active === false) return null;
  if (u.role === 'admin') {
    const devTok = get('warshty_admin_device');
    if (!s.deviceHash || !devTok) return null;
    if ((await sha256Hex(devTok)) !== s.deviceHash) return null;
    if (!db.adminDevices.some(d => d.tokenHash === s.deviceHash)) return null;
  }
  return u;
}
export async function pendingGoogleFor(db, cookieHeader) {
  ensureDb(db);
  const m = String(cookieHeader || '').match(/(?:^|;\s*)warshty_google_pending=([^;]+)/);
  if (!m) return null;
  const hash = await sha256Hex(decodeURIComponent(m[1]));
  const rec = db.pendingGoogle.find(x => x.tokenHash === hash);
  return rec && rec.expires > Date.now() ? rec : null;
}
