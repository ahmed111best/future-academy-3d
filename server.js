// Warshty (ورشتي) — zero-dependency auth server.
// Serves the built app (dist/) only to authenticated users; everyone else
// sees only the login / first-run setup page. Users + bookings persist in a
// JSON DB under DATA_DIR with atomic writes. Passwords: scrypt + salt.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import zlib from 'node:zlib';
import {createJsonStore, createStore} from './storage.js';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(ROOT, 'dist');
export const ROLES = ['admin', 'teacher', 'student', 'parent'];
const ROLE_AR = {admin: 'مسؤول', teacher: 'معلم', student: 'طالب', parent: 'ولي أمر'};
const SESSION_DAYS = 7;
const DEVICE_DAYS = 400; // long-lived admin-device cookie (browser cap)
const MAX_FAILS = 5, LOCK_MS = 15 * 60 * 1000;

// ---------- password hashing (scrypt) ----------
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
const sha256 = s => crypto.createHash('sha256').update(String(s)).digest('hex');
const uid = () => crypto.randomUUID();

// ---------- DB ----------
// Storage: JSON file by default, Neon Postgres when DATABASE_URL is set
// (see storage.js). createDb kept for compatibility/tests.
export function createDb(dataDir) { return createJsonStore(dataDir); }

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

export function createApp({dataDir = process.env.DATA_DIR || path.join(ROOT, 'data'), distDir = DIST,
  adminSetupToken = process.env.ADMIN_SETUP_TOKEN || '', store = null,
  google = null, googleConfig = null, fetchImpl = globalThis.fetch} = {}) {
  const {db, save} = store || createDb(dataDir);
  const fails = new Map(); // ip|username -> {count, until}
  const regAttempts = new Map(); // ip|email -> {count, until} (google/complete rate limit)
  // Google OAuth 2.0 (authorization code + PKCE). Config from options (tests)
  // or env; no secrets in code. Disabled unless id+secret are both present.
  const gCfg = google || googleConfig || {};
  const googleClientId = gCfg.clientId || process.env.GOOGLE_CLIENT_ID || '';
  const googleClientSecret = gCfg.clientSecret || process.env.GOOGLE_CLIENT_SECRET || '';
  const googleRedirectUri = gCfg.redirectUri || process.env.GOOGLE_REDIRECT_URI || '';
  const googleEnabled = !!(googleClientId && googleClientSecret);
  const originOf = req => {
    const proto = String(req.headers['x-forwarded-proto'] || 'http').split(',')[0].trim();
    const host = String(req.headers['x-forwarded-host'] || req.headers.host || 'localhost')
      .split(',')[0].trim();
    return `${proto}://${host}`;
  };
  const googleRedirect = req => googleRedirectUri ||
    `${originOf(req)}/api/auth/google/callback`;
  const adminExists = () => db.users.some(u => u.role === 'admin');
  const sessionUser = req => {
    const cookie = String(req.headers.cookie || '');
    const m = cookie.match(/(?:^|;\s*)warshty_session=([^;]+)/);
    if (!m) return null;
    const s = db.sessions[sha256(decodeURIComponent(m[1]))];
    if (!s || s.expires < Date.now()) return null;
    const u = db.users.find(x => x.id === s.userId);
    if (!u || u.active === false) return null;
    if (u.role === 'admin') {
      // Admin session is valid ONLY on the bound device that created it:
      // request must present that device's cookie, matching the session.
      const tok = String(req.headers.cookie || '').match(/(?:^|;\s*)warshty_admin_device=([^;]+)/);
      if (!s.deviceHash || !tok) return null;
      const presented = sha256(decodeURIComponent(tok[1]));
      if (presented !== s.deviceHash) return null;
      if (!(db.adminDevices || []).some(d => d.tokenHash === s.deviceHash)) return null;
    }
    return u;
  };
  const startSession = (req, res, user, device = null) => {
    const token = crypto.randomBytes(32).toString('hex');
    db.sessions[sha256(token)] = {userId: user.id, expires: Date.now() + SESSION_DAYS * 864e5,
      ...(device ? {deviceHash: device.tokenHash} : {})};
    save();
    const secure = req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : '';
    addCookie(res,
      `warshty_session=${token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${SESSION_DAYS * 86400}${secure}`);
  };
  const endSession = (req, res) => {
    const m = String(req.headers.cookie || '').match(/(?:^|;\s*)warshty_session=([^;]+)/);
    if (m) { delete db.sessions[sha256(decodeURIComponent(m[1]))]; save(); }
    res.setHeader('Set-Cookie', 'warshty_session=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0');
  };
  const killUserSessions = userId => {
    for (const [k, s] of Object.entries(db.sessions)) if (s.userId === userId) delete db.sessions[k];
  };

  // ---------- admin device binding ----------
  // Admin login = password + a bound-device cookie. Only the SHA-256 hash of
  // the device token is stored; the token itself lives in an httpOnly cookie
  // on Ahmed's device. A new device is added with password + a one-time
  // recovery code (also stored hashed, shown once at setup).
  db.adminDevices = db.adminDevices || [];
  db.recoveryCodes = db.recoveryCodes || [];
  db.allowedEmails = db.allowedEmails || [];
  db.pendingGoogle = db.pendingGoogle || [];
  const allowedEntry = email => db.allowedEmails.find(a => a.email === email && a.active !== false);
  const publicAllowed = a => ({id:a.id,email:a.email,role:a.role,roleAr:ROLE_AR[a.role]||a.role,
    active:a.active!==false,used:!!a.usedAt,usedAt:a.usedAt||null,createdAt:a.createdAt,
    linkedUser:(()=>{const u=db.users.find(x=>(x.email||'')===a.email);return u?{id:u.id,username:u.username,name:u.name,role:u.role}:null})()});
  const pendingFromReq = req => {
    const tok = cookieVal(req, 'warshty_google_pending');
    if (!tok) return null;
    const rec = db.pendingGoogle.find(x => x.tokenHash === sha256(tok));
    return rec && rec.expires > Date.now() ? rec : null;
  };
  // Migration hardening: revoke any pre-existing admin session that is not
  // tied to a currently bound device (stolen/legacy sessions die on boot).
  {
    const adminIds = new Set(db.users.filter(u => u.role === 'admin').map(u => u.id));
    let changed = false;
    for (const [k, s] of Object.entries(db.sessions || {})) {
      if (adminIds.has(s.userId) &&
          (!s.deviceHash || !db.adminDevices.some(d => d.tokenHash === s.deviceHash))) {
        delete db.sessions[k]; changed = true;
      }
    }
    if (changed) save();
  }
  const cookieVal = (req, name) => {
    const m = String(req.headers.cookie || '').match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
    return m ? decodeURIComponent(m[1]) : null;
  };
  const deviceLabel = req => {
    const ua = String(req.headers['user-agent'] || '');
    const os = /Windows/.test(ua) ? 'Windows' : /Android/.test(ua) ? 'Android'
      : /iPhone|iPad/.test(ua) ? 'iOS' : /Mac/.test(ua) ? 'Mac' : /Linux/.test(ua) ? 'Linux' : 'جهاز';
    const br = /Edg\//.test(ua) ? 'Edge' : /Chrome\//.test(ua) ? 'Chrome'
      : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'متصفح';
    return `${br} على ${os}`;
  };
  const boundDevice = req => {
    const tok = cookieVal(req, 'warshty_admin_device');
    if (!tok) return null;
    return db.adminDevices.find(d => d.tokenHash === sha256(tok)) || null;
  };
  const addCookie = (res, cookie) => {
    const prev = res.getHeader('Set-Cookie');
    res.setHeader('Set-Cookie', prev ? [].concat(prev, cookie) : cookie);
  };
  const bindDevice = (req, res) => {
    const token = crypto.randomBytes(32).toString('hex');
    const dev = {id: uid(), tokenHash: sha256(token), label: deviceLabel(req),
      createdAt: new Date().toISOString(), lastSeenAt: new Date().toISOString()};
    db.adminDevices.push(dev);
    const secure = req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : '';
    addCookie(res, `warshty_admin_device=${token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${DEVICE_DAYS * 86400}${secure}`);
    return dev;
  };
  const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const makeRecoveryCodes = (count = 8) => {
    const codes = [];
    for (let i = 0; i < count; i++) {
      const raw = [...crypto.randomBytes(12)].map(b => CODE_ALPHABET[b % CODE_ALPHABET.length]).join('');
      codes.push(`${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8)}`);
    }
    db.recoveryCodes = codes.map(c => ({id: uid(), hash: sha256(normCode(c)), usedAt: null,
      createdAt: new Date().toISOString()}));
    return codes;
  };
  const normCode = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const consumeRecoveryCode = code => {
    if (!normCode(code)) return false;
    const entry = db.recoveryCodes.find(r => !r.usedAt && r.hash === sha256(normCode(code)));
    if (!entry) return false;
    entry.usedAt = new Date().toISOString();
    return true;
  };
  const publicDevice = (d, currentId) => ({id: d.id, label: d.label,
    createdAt: d.createdAt, lastSeenAt: d.lastSeenAt, current: d.id === currentId});

  const sendJson = (res, code, obj) => {
    const body = JSON.stringify(obj);
    res.writeHead(code, {'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'});
    res.end(body);
  };
  const readBody = req => new Promise((resolve, reject) => {
    let data = '';
    req.on('data', c => { data += c; if (data.length > 1e6) req.destroy(); });
    req.on('end', () => { try { resolve(data ? JSON.parse(data) : {}); } catch { reject(new Error('bad json')); } });
    req.on('error', reject);
  });

  async function api(req, res, url) {
    const p = url.pathname;
    // --- auth status / setup / login / logout / me ---
    if (p === '/api/auth/status' && req.method === 'GET') {
      const u = sessionUser(req);
      return sendJson(res, 200, {setupRequired: !adminExists(), locked: !!db.locked,
        googleEnabled, registrationEnabled: false, googleAllowlistOnly: true,
        authenticated: !!u, user: publicUser(u)});
    }
    if (p === '/api/auth/setup' && req.method === 'POST') {
      if (adminExists() || db.setupDone)
        return sendJson(res, 403, {error: 'تم إعداد المسؤول بالفعل، والإعداد مقفل نهائيًا'});
      const body = await readBody(req);
      // Fail closed: first-run setup needs the server-side ADMIN_SETUP_TOKEN
      // (set in the host's env, never in the DB). If the ephemeral DB is ever
      // wiped, a stranger who opens the site first cannot claim admin.
      const expected = String(adminSetupToken || '');
      const presented = String(body.setupToken || '');
      const tokenOk = expected.length >= 16 && presented.length > 0 &&
        crypto.timingSafeEqual(Buffer.from(sha256(presented)), Buffer.from(sha256(expected)));
      if (!tokenOk)
        return sendJson(res, 403, {error: 'رمز إعداد المسؤول غير صحيح أو غير مضبوط على السيرفر'});
      const {errors, username} = validateNewUser(db, body, {isAdminSetup: true});
      if (Object.keys(errors).length) return sendJson(res, 400, {errors});
      const admin = {id: uid(), username, email: normUsername(body.email),
        name: String(body.name).trim(), role: 'admin', active: true,
        passwordHash: hashPassword(body.password), createdAt: new Date().toISOString()};
      db.users.push(admin); db.setupDone = true;
      const device = bindDevice(req, res); // this device becomes Ahmed's admin device
      const recoveryCodes = makeRecoveryCodes();
      save();
      startSession(req, res, admin, device);
      return sendJson(res, 201, {user: publicUser(admin), recoveryCodes,
        device: publicDevice(device, device.id)});
    }
    if (p === '/api/auth/login' && req.method === 'POST') {
      const body = await readBody(req);
      const username = normUsername(body.username || body.email || body.identifier);
      const key = `${req.socket.remoteAddress}|${username}`;
      const f = fails.get(key);
      if (f && f.until > Date.now())
        return sendJson(res, 429, {error: 'محاولات كثيرة خاطئة، انتظر 15 دقيقة وحاول مرة أخرى'});
      // Sign in with username OR email (exact username wins over email match).
      const u = db.users.find(x => x.username === username) ||
        (username.includes('@')
          ? db.users.find(x => (x.email || '') === username) : null);
      const ok = u && verifyPassword(body.password || '', u.passwordHash);
      if (!ok) {
        const cur = f && (f.until > Date.now() || f.count > 0) ? f : {count: 0, until: 0};
        cur.count += 1;
        if (cur.count >= MAX_FAILS) { cur.until = Date.now() + LOCK_MS; cur.count = 0; }
        fails.set(key, cur);
        return sendJson(res, 401, {error: 'اسم المستخدم أو كلمة المرور غير صحيحة'});
      }
      if (u.active === false)
        return sendJson(res, 403, {error: 'الحساب مقفل من المسؤول، تواصل مع إدارة الورشة'});
      if (db.locked && u.role !== 'admin')
        return sendJson(res, 403, {error: 'الورشة مقفولة مؤقتًا من المسؤول', locked: true});
      let device = null, recoveryCodes = null;
      if (u.role === 'admin') {
        device = boundDevice(req);
        if (!device) {
          // NEVER auto-bind after initial setup. If no device is bound
          // (legacy/migrated DB), password alone must not bind this device:
          // only a one-time recovery code can add a device.
          if (!consumeRecoveryCode(body.recoveryCode)) {
            const cur = f && (f.until > Date.now() || f.count > 0) ? f : {count: 0, until: 0};
            cur.count += 1;
            if (cur.count >= MAX_FAILS) { cur.until = Date.now() + LOCK_MS; cur.count = 0; }
            fails.set(key, cur); save();
            return sendJson(res, 403, {deviceRequired: true,
              error: 'دخول المسؤول مسموح من جهاز أحمد المرتبط فقط. هذا الجهاز غير مرتبط — اكتب كود استرداد لمرة واحدة لإضافته، أو ادخل من جهازك الأصلي.'});
          }
          device = bindDevice(req, res); // recovery code consumed: add this device
        }
        device.lastSeenAt = new Date().toISOString();
      }
      fails.delete(key);
      save();
      startSession(req, res, u, device);
      return sendJson(res, 200, {user: publicUser(u), locked: !!db.locked,
        ...(recoveryCodes ? {recoveryCodes} : {})});
    }
    if (p === '/api/auth/register' && req.method === 'POST') {
      // No open self-registration: the admin creates accounts, or allowlists
      // an email for Google sign-in (then /api/auth/google/complete).
      return sendJson(res, 403, {error: 'إنشاء الحساب بالبريد فقط لمن سمح له المسؤول عبر جوجل، أو بحساب ينشئه المسؤول'});
    }
    if (p === '/api/auth/google' && req.method === 'GET') {
      if (!googleEnabled)
        return sendJson(res, 503, {googleEnabled: false,
          error: 'تسجيل الدخول بجوجل غير مفعّل على السيرفر'});
      if (!adminExists() || db.locked) {
        res.writeHead(302, {Location: `/?authError=${db.locked ? 'locked' : 'setup'}`,
          'Cache-Control': 'no-store'});
        return res.end();
      }
      const state = crypto.randomBytes(32).toString('base64url');
      const nonce = crypto.randomBytes(32).toString('base64url');
      const verifier = crypto.randomBytes(32).toString('base64url');
      const challenge = crypto.createHash('sha256').update(verifier)
        .digest('base64url');
      const secure = req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : '';
      for (const [name, val] of [['warshty_oauth_state', state],
          ['warshty_oauth_nonce', nonce], ['warshty_oauth_verifier', verifier]])
        addCookie(res, `${name}=${val}; HttpOnly; Path=/api/auth/google; ` +
          `SameSite=Lax; Max-Age=600${secure}`);
      const authUrl = 'https://accounts.google.com/o/oauth2/v2/auth?' +
        new URLSearchParams({client_id: googleClientId,
          redirect_uri: googleRedirect(req), response_type: 'code',
          scope: 'openid email profile', state, nonce,
          code_challenge: challenge, code_challenge_method: 'S256',
          prompt: 'select_account'});
      res.writeHead(302, {Location: authUrl, 'Cache-Control': 'no-store'});
      return res.end();
    }
    if (p === '/api/auth/google/callback' && req.method === 'GET') {
      const fail = code => {
        for (const name of ['warshty_oauth_state', 'warshty_oauth_nonce',
            'warshty_oauth_verifier'])
          addCookie(res, `${name}=; HttpOnly; Path=/api/auth/google; SameSite=Lax; Max-Age=0`);
        res.writeHead(302, {Location: `/?authError=${code}`,
          'Cache-Control': 'no-store'});
        return res.end();
      };
      if (!googleEnabled)
        return sendJson(res, 503, {googleEnabled: false,
          error: 'تسجيل الدخول بجوجل غير مفعّل على السيرفر'});
      if (url.searchParams.get('error')) return fail('google_denied');
      const state = url.searchParams.get('state') || '';
      const cookieState = cookieVal(req, 'warshty_oauth_state') || '';
      const nonce = cookieVal(req, 'warshty_oauth_nonce') || '';
      const verifier = cookieVal(req, 'warshty_oauth_verifier') || '';
      const stateOk = state.length > 0 && cookieState.length > 0 &&
        crypto.timingSafeEqual(Buffer.from(sha256(state)),
          Buffer.from(sha256(cookieState)));
      if (!stateOk || !nonce || !verifier) return fail('state');
      const code = url.searchParams.get('code') || '';
      if (!code) return fail('google');
      let claims;
      try {
        // Exchange the code server-side (client secret never leaves server).
        const tokRes = await fetchImpl('https://oauth2.googleapis.com/token', {
          method: 'POST',
          headers: {'Content-Type': 'application/x-www-form-urlencoded'},
          body: new URLSearchParams({code, client_id: googleClientId,
            client_secret: googleClientSecret,
            redirect_uri: googleRedirect(req),
            grant_type: 'authorization_code', code_verifier: verifier})});
        const tok = await tokRes.json().catch(() => ({}));
        if (!tokRes.ok || !tok.id_token) return fail('google');
        // Verify the id_token with Google's tokeninfo endpoint (no new
        // deps) and check audience / issuer / expiry / verified email.
        const infoRes = await fetchImpl(
          'https://oauth2.googleapis.com/tokeninfo?id_token=' +
          encodeURIComponent(tok.id_token));
        claims = await infoRes.json().catch(() => ({}));
        if (!infoRes.ok) return fail('google');
      } catch { return fail('google'); }
      const email = normUsername(claims.email);
      const emailVerified = claims.email_verified === true ||
        claims.email_verified === 'true';
      if (claims.aud !== googleClientId ||
          !['accounts.google.com', 'https://accounts.google.com'].includes(claims.iss) ||
          !(Number(claims.exp) > Date.now() / 1000) ||
          !claims.sub || !validEmail(email) || !emailVerified ||
          (claims.nonce && claims.nonce !== nonce))
        return fail('google');
      if (!adminExists()) return fail('setup');
      // Link by Google subject first, then by verified email. Google can
      // NEVER create or sign in the admin: admin keeps password + bound
      // device, even if the Google email matches the admin email.
      let user = db.users.find(u => u.googleSub && u.googleSub === claims.sub) ||
        db.users.find(u => (u.email || '') === email || u.username === email);
      if (user && user.role === 'admin') return fail('admin_google');
      const allow = allowedEntry(email);
      if (!allow) return fail('not_allowed');
      if (user && user.active === false) return fail('inactive');
      if (db.locked) return fail('locked');
      // First allowed Google login (or legacy Google-only account): user must
      // choose own username/password before entering. Pending token is
      // httpOnly, hashed at rest, short-lived, single-use.
      if (!user || user.needsCredentialSetup) {
        db.pendingGoogle = db.pendingGoogle.filter(x => x.expires > Date.now() && x.email !== email);
        const tok = crypto.randomBytes(32).toString('hex');
        db.pendingGoogle.push({id: uid(), tokenHash: sha256(tok), email,
          sub: claims.sub, name: String(claims.name || '').trim() || email.split('@')[0],
          role: allow.role, userId: user?.id || null, expires: Date.now() + 15*60*1000});
        save();
        for (const name of ['warshty_oauth_state', 'warshty_oauth_nonce','warshty_oauth_verifier'])
          addCookie(res, `${name}=; HttpOnly; Path=/api/auth/google; SameSite=Lax; Max-Age=0`);
        const secure = req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : '';
        addCookie(res, `warshty_google_pending=${tok}; HttpOnly; Path=/; SameSite=Lax; Max-Age=900${secure}`);
        res.writeHead(302, {Location: '/?googleSetup=1', 'Cache-Control': 'no-store'});
        return res.end();
      }
      user.googleSub = claims.sub;
      if (!user.email) user.email = email;
      allow.usedAt = allow.usedAt || new Date().toISOString();
      save();
      for (const name of ['warshty_oauth_state', 'warshty_oauth_nonce',
          'warshty_oauth_verifier'])
        addCookie(res, `${name}=; HttpOnly; Path=/api/auth/google; SameSite=Lax; Max-Age=0`);
      startSession(req, res, user);
      res.writeHead(302, {Location: '/', 'Cache-Control': 'no-store'});
      return res.end();
    }
    if (p === '/api/auth/google/complete' && req.method === 'POST') {
      const rec = pendingFromReq(req);
      if (!rec) return sendJson(res, 401, {error: 'انتهت جلسة إكمال حساب جوجل، سجّل الدخول بجوجل مرة أخرى'});
      const allow = allowedEntry(rec.email);
      if (!allow) return sendJson(res, 403, {error: 'هذا البريد غير مسموح له بالدخول من المسؤول'});
      if (db.locked) return sendJson(res, 403, {error: 'الورشة مقفولة مؤقتًا من المسؤول', locked:true});
      const rlKey = `${req.socket.remoteAddress}|${rec.email}`;
      const ra = regAttempts.get(rlKey);
      if (ra && ra.until > Date.now() && ra.count >= 10)
        return sendJson(res, 429, {error: 'محاولات كثيرة، انتظر 15 دقيقة وحاول مرة أخرى'});
      if (!ra || ra.until <= Date.now())
        regAttempts.set(rlKey, {count: 1, until: Date.now() + LOCK_MS});
      else ra.count += 1;
      const body = await readBody(req);
      const username = normUsername(body.username);
      const errors = {};
      if (!validUsername(username)) errors.username = 'اسم المستخدم 3-40 حرفًا إنجليزيًا/أرقام دون مسافات';
      else if (db.users.some(u => u.username === username && u.id !== rec.userId)) errors.username = 'اسم المستخدم مستخدم بالفعل';
      if (String(body.password || '').length < 8) errors.password = 'كلمة المرور 8 أحرف على الأقل';
      if (Object.keys(errors).length) return sendJson(res, 400, {errors});
      let user = rec.userId ? db.users.find(u => u.id === rec.userId) : db.users.find(u => (u.email||'')===rec.email);
      if (user && user.role === 'admin') return sendJson(res, 403, {error: 'حساب المسؤول لا يدخل بجوجل'});
      if (!user) {
        user = {id: uid(), email: rec.email, name: rec.name, role: allow.role,
          active: true, authProvider: 'google-allowlist', createdAt: new Date().toISOString()};
        db.users.push(user);
      }
      user.username = username; user.passwordHash = hashPassword(body.password);
      user.googleSub = rec.sub; user.email = rec.email; user.role = allow.role;
      user.needsCredentialSetup = false; user.active = true;
      allow.usedAt = new Date().toISOString();
      db.pendingGoogle = db.pendingGoogle.filter(x => x.id !== rec.id);
      save();
      addCookie(res, 'warshty_google_pending=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0');
      startSession(req, res, user);
      return sendJson(res, 201, {user: publicUser(user)});
    }
    if (p === '/api/auth/logout' && req.method === 'POST') {
      endSession(req, res); return sendJson(res, 200, {ok: true});
    }
    const me = sessionUser(req);
    if (!me) return sendJson(res, 401, {error: 'سجل الدخول أولًا'});
    if (db.locked && me.role !== 'admin')
      return sendJson(res, 403, {error: 'الورشة مقفولة مؤقتًا من المسؤول', locked: true});
    if (p === '/api/me' && req.method === 'GET')
      return sendJson(res, 200, {user: publicUser(me), locked: !!db.locked});

    // --- workshop progress / skill badges (per user, server-persisted) ---
    if (p === '/api/progress' && req.method === 'GET')
      return sendJson(res, 200, {progress: db.progress?.[me.id] || {}});
    if (p === '/api/progress' && req.method === 'POST') {
      const body = await readBody(req);
      const IDS = ['software','ai','fashion','automotive','robotics','jewelry','energy','culinary','logistics','agri'];
      const clean = {};
      for (const id of IDS) {
        const steps = [...new Set((body.progress?.[id]?.steps || [])
          .filter(x => Number.isInteger(x) && x >= 0 && x < 4))].sort((a,b)=>a-b);
        // merge with stored progress so badges are never lost
        const prev = db.progress?.[me.id]?.[id]?.steps || [];
        const merged = [...new Set([...prev, ...steps])].sort((a,b)=>a-b);
        clean[id] = {steps: merged, points: merged.length * 25, badge: merged.length >= 4};
      }
      db.progress = db.progress || {};
      db.progress[me.id] = clean; save();
      return sendJson(res, 200, {progress: clean});
    }

    // --- bookings ---
    if (p === '/api/bookings' && req.method === 'GET') {
      let list = db.bookings;
      if (me.role === 'student') list = list.filter(b => b.createdBy === me.id);
      else if (me.role === 'parent')
        list = list.filter(b => b.createdBy === me.id ||
          (me.phone && b.pass?.guardianPhone === me.phone));
      return sendJson(res, 200, {bookings: [...list].reverse()});
    }
    if (p === '/api/bookings' && req.method === 'POST') {
      if (me.role === 'parent') return sendJson(res, 403, {error: 'ولي الأمر للمتابعة فقط'});
      const body = await readBody(req);
      if (!body.pass?.code || !body.pass?.name)
        return sendJson(res, 400, {error: 'بيانات الحجز ناقصة'});
      const booking = {id: uid(), createdBy: me.id, createdByName: me.name,
        pass: body.pass, createdAt: new Date().toISOString()};
      db.bookings.push(booking); save();
      return sendJson(res, 201, {booking});
    }

    // --- admin ---
    if (p.startsWith('/api/admin/')) {
      if (me.role !== 'admin') return sendJson(res, 403, {error: 'للمسؤول فقط'});
      if (p === '/api/admin/users' && req.method === 'GET') {
        const q = String(url.searchParams.get('q') || '').toLowerCase();
        const role = url.searchParams.get('role') || '';
        const users = db.users
          .filter(u => (!role || u.role === role) &&
            (!q || `${u.username} ${u.name} ${u.school || ''} ${u.department || ''}`.toLowerCase().includes(q)))
          .map(publicUser);
        return sendJson(res, 200, {users, locked: !!db.locked,
          counts: Object.fromEntries(ROLES.map(r => [r, db.users.filter(u => u.role === r).length]))});
      }
      if (p === '/api/admin/users' && req.method === 'POST') {
        const body = await readBody(req);
        const {errors, username, role} = validateNewUser(db, body);
        if (Object.keys(errors).length) return sendJson(res, 400, {errors});
        const user = {id: uid(), username, name: String(body.name).trim(), role,
          email: normUsername(body.email || ''), active: body.active !== false,
          school: String(body.school || ''), department: String(body.department || ''),
          workshop: String(body.workshop || ''), grade: String(body.grade || ''),
          phone: String(body.phone || '').replace(/[\s-]/g, ''),
          passwordHash: hashPassword(body.password), createdAt: new Date().toISOString()};
        db.users.push(user); save();
        return sendJson(res, 201, {user: publicUser(user)});
      }
      if (p === '/api/admin/allowed-emails' && req.method === 'GET')
        return sendJson(res, 200, {allowedEmails: db.allowedEmails.map(publicAllowed)});
      if (p === '/api/admin/allowed-emails' && req.method === 'POST') {
        const body = await readBody(req);
        const email = normUsername(body.email);
        const role = body.role || 'student';
        const errors = {};
        if (!validEmail(email)) errors.email = 'اكتب بريدًا إلكترونيًا صحيحًا';
        if (!['teacher','student','parent'].includes(role)) errors.role = 'اختر الدور: معلم أو طالب أو ولي أمر';
        const admin = db.users.find(u => u.role === 'admin');
        if (admin && (admin.email === email || admin.username === email)) errors.email = 'بريد المسؤول لا يُضاف لقائمة جوجل';
        if (Object.keys(errors).length) return sendJson(res, 400, {errors});
        let entry = db.allowedEmails.find(a => a.email === email);
        if (entry) { entry.role = role; entry.active = true; }
        else { entry = {id: uid(), email, role, active: true, usedAt: null, createdAt: new Date().toISOString()}; db.allowedEmails.push(entry); }
        save();
        return sendJson(res, 201, {allowedEmail: publicAllowed(entry)});
      }
      const am = p.match(/^\/api\/admin\/allowed-emails\/([^/]+)$/);
      if (am && (req.method === 'PATCH' || req.method === 'DELETE')) {
        const entry = db.allowedEmails.find(a => a.id === decodeURIComponent(am[1]));
        if (!entry) return sendJson(res, 404, {error: 'البريد غير موجود في القائمة'});
        if (req.method === 'DELETE') {
          db.allowedEmails = db.allowedEmails.filter(a => a.id !== entry.id);
          db.pendingGoogle = db.pendingGoogle.filter(x => x.email !== entry.email);
          const linked = db.users.find(u => (u.email||'') === entry.email && u.authProvider === 'google-allowlist');
          if (linked) killUserSessions(linked.id);
          save(); return sendJson(res, 200, {ok:true});
        }
        const body = await readBody(req);
        if (body.role !== undefined) {
          if (!['teacher','student','parent'].includes(body.role)) return sendJson(res,400,{errors:{role:'دور غير صحيح'}});
          entry.role = body.role;
          const linked = db.users.find(u => (u.email||'') === entry.email && u.authProvider === 'google-allowlist');
          if (linked) linked.role = body.role;
        }
        if (body.active !== undefined) {
          entry.active = !!body.active;
          if (!entry.active) {
            db.pendingGoogle = db.pendingGoogle.filter(x => x.email !== entry.email);
            const linked = db.users.find(u => (u.email||'') === entry.email && u.authProvider === 'google-allowlist');
            if (linked) killUserSessions(linked.id);
          }
        }
        save(); return sendJson(res, 200, {allowedEmail: publicAllowed(entry)});
      }
      if (p === '/api/admin/devices' && req.method === 'GET') {
        const cur = boundDevice(req);
        return sendJson(res, 200, {
          devices: db.adminDevices.map(d => publicDevice(d, cur?.id)),
          recoveryCodesRemaining: db.recoveryCodes.filter(r => !r.usedAt).length});
      }
      if (p === '/api/admin/devices/recovery-codes' && req.method === 'POST') {
        const body = await readBody(req);
        if (!verifyPassword(body.password || '', me.passwordHash))
          return sendJson(res, 401, {error: 'كلمة مرور المسؤول غير صحيحة'});
        const recoveryCodes = makeRecoveryCodes(); save();
        return sendJson(res, 200, {recoveryCodes});
      }
      const dm = p.match(/^\/api\/admin\/devices\/([^/]+)$/);
      if (dm && req.method === 'DELETE') {
        const target = db.adminDevices.find(d => d.id === decodeURIComponent(dm[1]));
        if (!target) return sendJson(res, 404, {error: 'الجهاز غير موجود'});
        const cur = boundDevice(req);
        if (cur && target.id === cur.id)
          return sendJson(res, 400, {error: 'هذا جهازك الحالي، ولا يمكنك إلغاء ارتباطه وأنت داخل منه. أضف جهازًا آخر بكود استرداد أولًا ثم ألغِ هذا الجهاز منه.'});
        db.adminDevices = db.adminDevices.filter(d => d.id !== target.id);
        for (const [k, s2] of Object.entries(db.sessions))
          if (s2.deviceHash === target.tokenHash) delete db.sessions[k];
        save();
        return sendJson(res, 200, {ok: true});
      }
      if (p === '/api/admin/lock' && req.method === 'POST') {
        const body = await readBody(req);
        db.locked = !!body.locked; save();
        return sendJson(res, 200, {locked: db.locked});
      }
      const m = p.match(/^\/api\/admin\/users\/([^/]+)(\/reset-password)?$/);
      if (m) {
        const target = db.users.find(u => u.id === decodeURIComponent(m[1]));
        if (!target) return sendJson(res, 404, {error: 'المستخدم غير موجود'});
        if (m[2] && req.method === 'POST') {
          const body = await readBody(req);
          if (String(body.password || '').length < 8)
            return sendJson(res, 400, {errors: {password: 'كلمة المرور 8 أحرف على الأقل'}});
          target.passwordHash = hashPassword(body.password);
          killUserSessions(target.id); save();
          return sendJson(res, 200, {ok: true});
        }
        if (req.method === 'PATCH') {
          const body = await readBody(req);
          if (target.role === 'admin' && (body.active === false || (body.role && body.role !== 'admin')))
            return sendJson(res, 400, {error: 'لا يمكن قفل حساب المسؤول أو تغيير دوره'});
          for (const k of ['name', 'school', 'department', 'workshop', 'grade', 'phone', 'email'])
            if (body[k] !== undefined) target[k] = String(body[k]).trim();
          if (body.role !== undefined) {
            if (!['teacher', 'student', 'parent'].includes(body.role))
              return sendJson(res, 400, {errors: {role: 'دور غير صحيح'}});
            target.role = body.role;
          }
          if (body.active !== undefined) {
            target.active = !!body.active;
            if (!target.active) killUserSessions(target.id);
          }
          save();
          return sendJson(res, 200, {user: publicUser(target)});
        }
        if (req.method === 'DELETE') {
          if (target.role === 'admin')
            return sendJson(res, 400, {error: 'لا يمكن حذف حساب المسؤول'});
          db.users = db.users.filter(u => u.id !== target.id);
          killUserSessions(target.id); save();
          return sendJson(res, 200, {ok: true});
        }
      }
      return sendJson(res, 404, {error: 'غير موجود'});
    }
    return sendJson(res, 404, {error: 'غير موجود'});
  }

  const MIME = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript',
    '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml',
    '.wasm': 'application/wasm', '.png': 'image/png', '.ico': 'image/x-icon',
    '.txt': 'text/plain; charset=utf-8', '.data': 'application/octet-stream'};
  let gzipCache;
  function serveStatic(req, res, url) {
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

  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      if (url.pathname.startsWith('/api/')) return await api(req, res, url);
      if (['password','email','name','username','recoveryCode','code','state'].some(k => url.searchParams.has(k))) {
        res.writeHead(302, {Location: url.pathname, 'Cache-Control': 'no-store'});
        return res.end();
      }
      if (url.pathname === '/icon.svg' || url.pathname === '/manifest.json')
        return serveStatic(req, res, url); // branding only, no app code
      const me = sessionUser(req);
      if (!me || (db.locked && me.role !== 'admin')) {
        res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store'});
        const pend = pendingFromReq(req); return res.end(loginPage({setup: !adminExists(), locked: !!db.locked && !!me, googleEnabled, googleSetup: !!pend, googleEmail: pend?.email || ''}));
      }
      return serveStatic(req, res, url);
    } catch (e) {
      if (!res.headersSent) sendJson(res, 500, {error: 'خطأ في السيرفر'});
      console.error(e);
    }
  });
  return {server, db, save};
}

function loginPage({setup, locked, googleEnabled=false, googleSetup=false, googleEmail=""}) {
  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#08090a">
<meta name="color-scheme" content="dark">
<meta name="description" content="Warshty ورشتي — منصة الورش الافتراضية 3D لمدارس التكنولوجيا التطبيقية">
<title>Warshty | ورشتي — ${setup ? 'إعداد المسؤول' : 'تسجيل الدخول'}</title>
<link rel="icon" href="/icon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;min-height:100vh;min-height:100dvh;display:grid;place-items:center;position:relative;
overflow-x:hidden;background:#08090a;color:#f7f8f8;padding:28px 16px;
font-family:'Cairo',system-ui,'Segoe UI',Tahoma,sans-serif}
body::before{content:"";position:fixed;inset:0;z-index:0;pointer-events:none;
background:radial-gradient(720px 420px at 50% -8%,rgba(94,106,210,.16),transparent 65%)}
body::after{content:"";position:fixed;inset:0;z-index:0;pointer-events:none;
background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),
linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);
background-size:44px 44px;
-webkit-mask-image:radial-gradient(ellipse 90% 80% at 50% 38%,#000 25%,transparent 100%);
mask-image:radial-gradient(ellipse 90% 80% at 50% 38%,#000 25%,transparent 100%)}
@keyframes cardIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes errIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
.card{position:relative;z-index:1;width:min(460px,100%);padding:32px 32px 26px;border-radius:16px;
background:#0f1011;border:1px solid rgba(255,255,255,.09);
box-shadow:0 24px 64px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.05);
animation:cardIn .45s cubic-bezier(.22,1,.36,1) both}
.brand{display:flex;align-items:center;gap:14px}
.gearWrap{flex:0 0 auto;width:56px;height:56px;border-radius:14px;display:grid;place-items:center;
background:#191a1b;border:1px solid rgba(255,255,255,.1)}
.gear{width:34px;height:34px}
.logo{font-size:clamp(30px,7vw,38px);line-height:1.15;font-weight:900;letter-spacing:.2px}
.logo span{color:#939be0}
.tagline{margin:2px 0 0;color:#8a8f98;font-size:13.5px;font-weight:600}
.pill{display:inline-flex;align-items:center;gap:7px;margin-top:18px;padding:5px 12px;border-radius:999px;
font-size:12.5px;font-weight:700;color:#b7bcf2;background:rgba(94,106,210,.12);
border:1px solid rgba(94,106,210,.38)}
.pill i{width:7px;height:7px;border-radius:50%;background:#5e6ad2}
.sub{color:#c9ccd4;line-height:1.95;font-size:15px;margin:14px 0 4px}
.features{list-style:none;margin:16px 0 4px;padding:12px 16px;border-radius:12px;
background:#191a1b;border:1px solid rgba(255,255,255,.07)}
.features li{display:flex;align-items:center;gap:10px;padding:5px 0;color:#e6e8ec;
font-size:14px;font-weight:600;line-height:1.7}
.features svg{flex:0 0 auto}
.tabs{display:flex;gap:4px;margin-top:20px;padding:4px;border-radius:11px;
background:#191a1b;border:1px solid rgba(255,255,255,.07)}
.tabs button{flex:1;margin:0;padding:10px 8px;border-radius:8px;background:transparent;
color:#8a8f98;font-size:15px;font-weight:800;box-shadow:none}
.tabs button:hover:not(:disabled){color:#f7f8f8;filter:none;transform:none}
.tabs button[aria-selected="true"]{background:#26272b;color:#f7f8f8;
box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 1px 4px rgba(0,0,0,.35)}
label{display:block;margin:16px 0 7px;color:#e6e8ec;font-size:14px;font-weight:700}
input{width:100%;padding:13px 15px;border-radius:10px;border:1px solid rgba(255,255,255,.1);
background:#191a1b;color:#f7f8f8;font:inherit;font-size:16px;font-weight:600;
transition:border-color .15s,box-shadow .15s}
input::placeholder{color:#62666e;font-weight:500}
input:hover{border-color:rgba(255,255,255,.2)}
input:focus{outline:none;border-color:#5e6ad2;box-shadow:0 0 0 3px rgba(94,106,210,.28)}
input:-webkit-autofill{-webkit-text-fill-color:#f7f8f8;caret-color:#f7f8f8;
-webkit-box-shadow:0 0 0 60px #191a1b inset;box-shadow:0 0 0 60px #191a1b inset}
button{width:100%;margin-top:20px;padding:13px 18px;border:0;border-radius:10px;cursor:pointer;
font:inherit;font-weight:800;font-size:16px;color:#fff;background:#5e6ad2;
transition:background .15s,opacity .15s}
button:hover:not(:disabled){background:#6e7ae0}
button:active:not(:disabled){background:#525fc4}
button:focus-visible{outline:2px solid #5e6ad2;outline-offset:2px}
button:disabled{opacity:.55;cursor:not-allowed}
.googleBtn{display:flex;align-items:center;justify-content:center;gap:11px;margin-top:0;
background:#191a1b;color:#f7f8f8;border:1px solid rgba(255,255,255,.12);font-weight:700}
.googleBtn:hover:not(:disabled){background:#202124;border-color:rgba(255,255,255,.22)}
.googleNote{margin:9px 0 0;text-align:center;font-size:12.5px;color:#8a8f98;font-weight:600}
.divider{display:flex;align-items:center;gap:14px;margin:20px 0 2px;color:#62666e;
font-size:13px;font-weight:700}
.divider::before,.divider::after{content:"";flex:1;height:1px;background:rgba(255,255,255,.09)}
.err{display:none;margin-top:16px;padding:12px 15px;border-radius:10px;font-weight:700;
background:rgba(244,63,94,.1);border:1px solid rgba(244,63,94,.42);color:#fda4af;
line-height:1.85;animation:errIn .25s ease both}
.langBtn{width:auto;margin:0;margin-inline-start:auto;padding:7px 14px;border-radius:999px;
font-size:14px;background:#191a1b;color:#c9ccd4;border:1px solid rgba(255,255,255,.12)}
.langBtn:hover:not(:disabled){background:#202124;color:#f7f8f8}
.note{font-size:13px;color:#8a8f98;line-height:1.9;margin:16px 0 0;text-align:center;font-weight:600}
#codes{display:none;margin-top:18px;padding:18px;border-radius:12px;line-height:2;
background:#191a1b;border:1px solid rgba(94,106,210,.5)}
#codes b{font-size:15.5px;line-height:1.9}
#codes p{margin:6px 0;color:#a0a5ae;font-size:13px;line-height:1.9;font-weight:600}
#codesList{font-family:ui-monospace,'Cascadia Mono',Consolas,monospace;font-size:16.5px;font-weight:700;
letter-spacing:1.5px;line-height:2.05;margin:10px 0;padding:12px 14px;border-radius:10px;text-align:center;
background:#08090a;border:1px dashed rgba(94,106,210,.55);color:#b7bcf2;
user-select:all;overflow-x:auto;white-space:pre}
#copyCodes{margin-top:8px;background:#26272b;color:#f7f8f8;
border:1px solid rgba(255,255,255,.12);font-size:15.5px;padding:12px}
#copyCodes:hover:not(:disabled){background:#2e2f34}
#enterBtn{margin-top:12px}
[hidden]{display:none!important}
@media (max-width:480px){
 body{padding:16px 12px}
 .card{padding:24px 20px 20px}
 .gearWrap{width:48px;height:48px;border-radius:12px}
 .gear{width:29px;height:29px}
 .features{padding:10px 13px}
 .features li{font-size:13.5px}
 #codesList{font-size:14.5px;letter-spacing:1px}
}
@media (prefers-reduced-motion:reduce){.card,.err{animation:none}}
</style></head><body><main class="card">
<div class="brand">
<div class="gearWrap" aria-hidden="true"><svg class="gear" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><g fill="#5e6ad2"><rect x="44" y="4" width="12" height="20" rx="4"/><rect x="44" y="4" width="12" height="20" rx="4" transform="rotate(45 50 50)"/><rect x="44" y="4" width="12" height="20" rx="4" transform="rotate(90 50 50)"/><rect x="44" y="4" width="12" height="20" rx="4" transform="rotate(135 50 50)"/><rect x="44" y="4" width="12" height="20" rx="4" transform="rotate(180 50 50)"/><rect x="44" y="4" width="12" height="20" rx="4" transform="rotate(225 50 50)"/><rect x="44" y="4" width="12" height="20" rx="4" transform="rotate(270 50 50)"/><rect x="44" y="4" width="12" height="20" rx="4" transform="rotate(315 50 50)"/><circle cx="50" cy="50" r="27"/></g><circle cx="50" cy="50" r="12" fill="#191a1b"/><circle cx="50" cy="50" r="12" fill="none" stroke="#939be0" stroke-width="2.5"/></svg></div>
<div><div class="logo">Warshty <span>ورشتي</span></div>
<p class="tagline">منصة الورش الافتراضية 3D</p></div>
<button type="button" class="langBtn" id="langBtn" aria-label="Switch language to English">EN</button>
</div>
<span class="pill"><i></i>${locked ? 'الورشة مقفولة مؤقتًا' : setup ? 'إعداد أول مرة — حساب المسؤول' : 'دخول آمن للمستخدمين المسجلين'}</span>
<p class="sub">${locked ? 'الورشة مقفولة مؤقتًا من المسؤول. حاول لاحقًا.' :
  setup ? 'أول تشغيل: أنشئ حساب المسؤول الوحيد ببريدك الإلكتروني وكلمة مرور قوية. سيصبح الجهاز الذي تستخدمه الآن جهاز المسؤول المرتبط، وسيكون دخول المسؤول بعد ذلك من هذا الجهاز فقط. بعدها يُقفل الإعداد نهائيًا. أنت وحدك من ينشئ الحسابات، أو يسمح لبريد إلكتروني بالدخول بجوجل ويحدد دوره.' :
  'سجّل الدخول باسم المستخدم وكلمة المرور اللذين أنشأهما المسؤول، أو بجوجل إذا كان بريدك مسموحًا من المسؤول.'}</p>
<ul class="features">
<li><svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="rgba(94,106,210,.18)"/><path d="M8 12.5l2.6 2.6L16 9.5" stroke="#939be0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>ورش افتراضية ثلاثية الأبعاد تفاعلية</li>
<li><svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="rgba(94,106,210,.18)"/><path d="M8 12.5l2.6 2.6L16 9.5" stroke="#939be0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>حسابات آمنة للمعلمين والطلاب وأولياء الأمور</li>
<li><svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="rgba(94,106,210,.18)"/><path d="M8 12.5l2.6 2.6L16 9.5" stroke="#939be0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>متابعة وتقييم داخل الورشة من أي جهاز</li>
</ul>
${googleSetup ? `<form id="gf" method="post" action="/api/auth/google/complete" onsubmit="return false">
<p class="sub">تم التحقق من بريدك المسموح <b dir="ltr">${googleEmail.replace(/[<>&"]/g,'')}</b>. أنشئ الآن اسم مستخدم وكلمة مرور للدخول العادي أيضًا.</p>
<label>اسم المستخدم الجديد</label><input name="username" required dir="ltr" autocomplete="username" placeholder="username">
<label>كلمة المرور الجديدة</label><input name="password" type="password" required minlength="8" autocomplete="new-password" placeholder="8 أحرف على الأقل">
<div class="err" id="ge" role="alert"></div><button id="gbtn">إنشاء اسم المستخدم وكلمة المرور والدخول</button></form>
<script>document.getElementById('gf').addEventListener('submit',async ev=>{ev.preventDefault();const b=document.getElementById('gbtn'),e=document.getElementById('ge');b.disabled=true;try{const r=await fetch('/api/auth/google/complete',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(ev.target)))});const d=await r.json().catch(()=>({}));if(!r.ok){b.disabled=false;e.textContent=d.error||Object.values(d.errors||{}).join(' • ');e.style.display='block';return}location.href='/'}catch{b.disabled=false;e.textContent='تعذر الاتصال بالسيرفر';e.style.display='block'}});</script>` : ''}
${setup || googleSetup ? '' : `<div class="tabs" role="tablist">
<button type="button" role="tab" id="tabIn" aria-selected="true">تسجيل الدخول</button>
<button type="button" role="tab" id="tabUp" aria-selected="false">إنشاء حساب</button>
</div>
<div style="margin-top:18px">
<button type="button" class="googleBtn" id="googleBtn"${googleEnabled ? '' : ' disabled'}>
<svg width="19" height="19" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.6 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>
المتابعة بجوجل (للبريد المسموح فقط)</button>
<p class="googleNote" id="googleNote"${googleEnabled ? ' hidden' : ''}>تسجيل الدخول بجوجل غير مفعّل على السيرفر بعد.</p>
</div>
<div class="divider">أو</div>`}
<form id="f" ${googleSetup?'hidden':''} method="post" action="${setup ? '/api/auth/setup' : '/api/auth/login'}"
 data-endpoint="${setup ? '/api/auth/setup' : '/api/auth/login'}" onsubmit="return false">
${setup ? `<label>اسم المسؤول</label><input name="name" required autocomplete="name" placeholder="اسمك">
<label>البريد الإلكتروني للمسؤول</label><input name="email" type="email" required autocomplete="email" dir="ltr" placeholder="you@example.com">`
: `<label>البريد الإلكتروني أو اسم المستخدم</label><input name="username" required autocomplete="username" dir="ltr" placeholder="you@example.com">`}
<label>كلمة المرور</label><input name="password" type="password" required minlength="8"
 autocomplete="${setup ? 'new-password' : 'current-password'}" placeholder="8 أحرف على الأقل">
${setup ? `<label>رمز إعداد المسؤول (من إعدادات السيرفر)</label><input name="setupToken" type="password" required dir="ltr" autocomplete="off" placeholder="ADMIN_SETUP_TOKEN">` : `<div id="rec" style="display:none"><label>كود الاسترداد (لإضافة هذا الجهاز كجهاز مسؤول)</label>
<input name="recoveryCode" dir="ltr" autocomplete="off" placeholder="XXXX-XXXX-XXXX"></div>`}
<button id="btn">${setup ? 'إنشاء حساب المسؤول وربط جهازي' : 'دخول ورشتي'}</button>
</form>
${setup || googleSetup ? '' : `<div id="rf" hidden>
<p class="sub">إنشاء حساب جديد لا يتم بالبريد وكلمة المرور مباشرة. يضيف المسؤول بريدك الإلكتروني إلى قائمة جوجل المسموحة ويحدد دورك، ثم تتابع بجوجل وتختار اسم مستخدم وكلمة مرور لحسابك. أو ينشئ المسؤول حسابك بنفسه من لوحة التحكم.</p>
<button type="button" class="googleBtn" id="googleBtn2"${googleEnabled ? '' : ' disabled'}>المتابعة بجوجل (للبريد المسموح فقط)</button>
</div>`}
<div class="err" id="e" role="alert"></div>
<div id="codes">
<b>أكواد الاسترداد — احفظها في مكان آمن الآن، فلن تظهر مرة أخرى.</b>
<p>يُستخدم كل كود مرة واحدة لإضافة جهاز مسؤول جديد إذا غيّرت جهازك أو حذفت ملفات تعريف الارتباط.</p>
<pre id="codesList" dir="ltr"></pre>
<button type="button" id="copyCodes">نسخ الأكواد</button>
<button type="button" id="enterBtn">حفظتها، ادخل إلى ورشتي</button></div>
<p class="note">نسيت كلمة المرور؟ المسؤول وحده يستطيع إعادة تعيينها من لوحة التحكم.</p>
${setup ? '' : `<p class="note">دخول جوجل متاح فقط للبريد الذي سمح له المسؤول، وبالدور الذي حدده له.</p>`}
</main><script>
var AUTH_ERRORS={
google_denied:'أُلغي تسجيل الدخول بجوجل، حاول مرة أخرى',
state:'انتهت جلسة تسجيل الدخول بجوجل أو لم تتطابق، حاول مرة أخرى',
google:'تعذر التحقق من حساب جوجل، حاول مرة أخرى',
not_allowed:'هذا البريد غير مسموح له بالدخول بجوجل من المسؤول. تواصل مع إدارة الورشة للسماح ببريدك أولًا',
admin_google:'حساب المسؤول لا يدخل بجوجل؛ سجّل الدخول بكلمة المرور من جهاز المسؤول المرتبط',
inactive:'الحساب مقفل من المسؤول، تواصل مع إدارة الورشة',
locked:'الورشة مقفولة مؤقتًا من المسؤول',
setup:'إعداد المسؤول لم يكتمل بعد'};
var e=document.getElementById('e');
function showErr(msg){e.textContent=msg;e.style.display='block'}
try{var ae=new URLSearchParams(location.search).get('authError');
if(ae&&AUTH_ERRORS[ae])showErr(AUTH_ERRORS[ae])}catch(x){}
if(location.search){history.replaceState(null,'',location.pathname)}
var tabIn=document.getElementById('tabIn'),tabUp=document.getElementById('tabUp');
var f=document.getElementById('f'),rf=document.getElementById('rf');
function setTab(up){
 if(!tabIn||!rf)return;
 tabIn.setAttribute('aria-selected',up?'false':'true');
 tabUp.setAttribute('aria-selected',up?'true':'false');
 f.hidden=up;rf.hidden=!up;e.style.display='none'}
if(tabIn)tabIn.onclick=function(){setTab(false)};
if(tabUp)tabUp.onclick=function(){setTab(true)};
var googleBtn=document.getElementById('googleBtn');
if(googleBtn)googleBtn.onclick=function(){
 if(!googleBtn.disabled)location.href='/api/auth/google'};
fetch('/api/auth/status').then(function(r){return r.json()}).then(function(d){
 var note=document.getElementById('googleNote');
 if(googleBtn)googleBtn.disabled=!d.googleEnabled||!!d.locked||!!d.setupRequired;
 var gb2=document.getElementById('googleBtn2');
 if(gb2)gb2.disabled=!d.googleEnabled||!!d.locked||!!d.setupRequired;
 if(note)note.hidden=!!d.googleEnabled;
}).catch(function(){});
function bindForm(form){
 if(!form)return;
 form.addEventListener('submit',async function(ev){
  ev.preventDefault();e.style.display='none';
  var btn=form.querySelector('button[type="submit"],button:not([type])')||form.querySelector('button');
  var oldBtn=btn.textContent;btn.disabled=true;btn.textContent='جارٍ التنفيذ...';
  var body=Object.fromEntries(new FormData(form));
  try{
   var r=await fetch(form.getAttribute('data-endpoint'),
    {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
   var d=await r.json().catch(function(){return{}});
   if(!r.ok){btn.disabled=false;btn.textContent=oldBtn;
    showErr(d.error||Object.values(d.errors||{}).join(' • ')||'حدث خطأ، حاول مرة أخرى');
    if(d.deviceRequired){var rec=document.getElementById('rec');
     if(rec){rec.style.display='block';rec.querySelector('input').focus()}}
    return}
   if(d.recoveryCodes&&d.recoveryCodes.length){
    document.getElementById('codesList').textContent=d.recoveryCodes.join(String.fromCharCode(10));
    document.getElementById('codes').style.display='block';
    f.style.display='none';if(rf)rf.style.display='none';
    e.style.display='block';e.style.background='rgba(34,197,94,.12)';
    e.style.borderColor='rgba(34,197,94,.45)';e.style.color='#86efac';
    e.textContent='تم إنشاء حساب المسؤول وربط جهازك بنجاح.';
    document.querySelector('#codes b').textContent=
     'أكواد الاسترداد — احفظها في مكان آمن الآن، فلن تظهر مرة أخرى.';
    return}
   location.href='/';
  }catch(x){btn.disabled=false;btn.textContent=oldBtn;
   showErr('تعذر الاتصال بالسيرفر، حاول مرة أخرى')}})}
bindForm(f);
var googleBtn2=document.getElementById('googleBtn2');
if(googleBtn2)googleBtn2.onclick=function(){if(!googleBtn2.disabled)location.href='/api/auth/google'};
var enterBtn=document.getElementById('enterBtn');
if(enterBtn)enterBtn.onclick=function(){location.href='/'};
var copyCodes=document.getElementById('copyCodes');
if(copyCodes)copyCodes.onclick=async function(){try{
 await navigator.clipboard.writeText(document.getElementById('codesList').textContent);
 copyCodes.textContent='تم النسخ'}catch(x){}};
</script>
<script>
// Language toggle: Arabic (Fusha, RTL) default, English (LTR). Same
// localStorage key as the main app so the choice carries over after login.
(function(){
var EN={'ورشتي':'Warshty','منصة الورش الافتراضية 3D':'3D Virtual Workshops Platform',
'الورشة مقفولة مؤقتًا':'Workshop temporarily locked',
'إعداد أول مرة — حساب المسؤول':'First-time setup — admin account',
'دخول آمن للمستخدمين المسجلين':'Secure sign-in for registered users',
'الورشة مقفولة مؤقتًا من المسؤول. حاول لاحقًا.':'The workshop is temporarily locked by the admin. Please try later.',
'أول تشغيل: أنشئ حساب المسؤول الوحيد ببريدك الإلكتروني وكلمة مرور قوية. سيصبح الجهاز الذي تستخدمه الآن جهاز المسؤول المرتبط، وسيكون دخول المسؤول بعد ذلك من هذا الجهاز فقط. بعدها يُقفل الإعداد نهائيًا. أنت وحدك من ينشئ الحسابات، أو يسمح لبريد إلكتروني بالدخول بجوجل ويحدد دوره.':'First run: create the sole admin account with your email and a strong password. This device becomes the linked admin device, and admin sign-in will only work from it afterwards. Setup then locks permanently. Only you create accounts, or allow an email to sign in with Google and set its role.',
'سجّل الدخول باسم المستخدم وكلمة المرور اللذين أنشأهما المسؤول، أو بجوجل إذا كان بريدك مسموحًا من المسؤول.':'Sign in with the username and password the admin created, or with Google if the admin has allowed your email.',
'ورش افتراضية ثلاثية الأبعاد تفاعلية':'Interactive 3D virtual workshops',
'حسابات آمنة للمعلمين والطلاب وأولياء الأمور':'Secure accounts for teachers, students and parents',
'متابعة وتقييم داخل الورشة من أي جهاز':'Follow-up and assessment inside the workshop from any device',
'تسجيل الدخول':'Sign in','إنشاء حساب':'Create account',
'المتابعة بجوجل':'Continue with Google',
'تسجيل الدخول بجوجل غير مفعّل على السيرفر بعد.':'Google sign-in is not enabled on the server yet.',
'أو':'or',
'اسم المسؤول':'Admin name','اسمك':'Your name','البريد الإلكتروني للمسؤول':'Admin email',
'البريد الإلكتروني أو اسم المستخدم':'Email or username',
'الاسم الكامل':'Full name','البريد الإلكتروني':'Email',
'كلمة المرور':'Password','8 أحرف على الأقل':'At least 8 characters',
'رمز إعداد المسؤول (من إعدادات السيرفر)':'Admin setup token (from server settings)',
'كود الاسترداد (لإضافة هذا الجهاز كجهاز مسؤول)':'Recovery code (to add this device as an admin device)',
'إنشاء حساب المسؤول وربط جهازي':'Create admin account & link my device',
'دخول ورشتي':'Enter Warshty','إنشاء حساب طالب':'Create student account',
'أكواد الاسترداد — احفظها في مكان آمن الآن، فلن تظهر مرة أخرى.':'Recovery codes — save them somewhere safe now; they will not be shown again.',
'يُستخدم كل كود مرة واحدة لإضافة جهاز مسؤول جديد إذا غيّرت جهازك أو حذفت ملفات تعريف الارتباط.':'Each code is used once to add a new admin device if you change device or clear cookies.',
'نسخ الأكواد':'Copy codes','حفظتها، ادخل إلى ورشتي':'Saved — enter Warshty',
'نسيت كلمة المرور؟ المسؤول وحده يستطيع إعادة تعيينها من لوحة التحكم.':'Forgot your password? Only the admin can reset it from the control panel.',
'الحسابات المنشأة هنا أو بجوجل تكون حسابات طالب، ويستطيع المسؤول تغيير الدور لاحقًا من لوحة التحكم.':'Accounts created here or with Google are student accounts; the admin can change the role later from the control panel.',
'اسم المستخدم الجديد':'New username','كلمة المرور الجديدة':'New password',
'إنشاء اسم المستخدم وكلمة المرور والدخول':'Create username & password and enter',
'المتابعة بجوجل (للبريد المسموح فقط)':'Continue with Google (allowed emails only)',
'دخول جوجل متاح فقط للبريد الذي سمح له المسؤول، وبالدور الذي حدده له.':'Google sign-in is only for emails the admin has allowed, with the role the admin set.',
'إنشاء حساب جديد لا يتم بالبريد وكلمة المرور مباشرة. يضيف المسؤول بريدك الإلكتروني إلى قائمة جوجل المسموحة ويحدد دورك، ثم تتابع بجوجل وتختار اسم مستخدم وكلمة مرور لحسابك. أو ينشئ المسؤول حسابك بنفسه من لوحة التحكم.':'New accounts are not created directly with email and password. The admin adds your email to the allowed Google list and sets your role; then you continue with Google and choose a username and password. Or the admin creates your account from the control panel.',
'هذا البريد غير مسموح له بالدخول بجوجل من المسؤول. تواصل مع إدارة الورشة للسماح ببريدك أولًا':'This email is not allowed by the admin for Google sign-in. Contact workshop management to allow your email first',
'حدث خطأ، حاول مرة أخرى':'Something went wrong, please try again',
'تعذر الاتصال بالسيرفر، حاول مرة أخرى':'Could not reach the server, please try again',
'تم النسخ':'Copied','جارٍ التنفيذ...':'Working...',
'تم إنشاء حساب المسؤول وربط جهازك بنجاح.':'Admin account created and your device linked successfully.',
'أُلغي تسجيل الدخول بجوجل، حاول مرة أخرى':'Google sign-in was cancelled; please try again',
'انتهت جلسة تسجيل الدخول بجوجل أو لم تتطابق، حاول مرة أخرى':'The Google sign-in session expired or did not match; please try again',
'تعذر التحقق من حساب جوجل، حاول مرة أخرى':'Could not verify the Google account; please try again',
'حساب المسؤول لا يدخل بجوجل؛ سجّل الدخول بكلمة المرور من جهاز المسؤول المرتبط':'The admin account cannot sign in with Google; sign in with the password from the linked admin device',
'الحساب مقفل من المسؤول، تواصل مع إدارة الورشة':'Account locked by the admin; contact workshop management',
'الورشة مقفولة مؤقتًا من المسؤول':'Workshop temporarily locked by the admin',
'إعداد المسؤول لم يكتمل بعد':'Admin setup is not complete yet',
'محاولات كثيرة خاطئة، انتظر 15 دقيقة وحاول مرة أخرى':'Too many failed attempts; wait 15 minutes and try again',
'محاولات إنشاء حساب كثيرة، انتظر 15 دقيقة وحاول مرة أخرى':'Too many account-creation attempts; wait 15 minutes and try again',
'البريد الإلكتروني مستخدم بالفعل، سجّل الدخول':'Email already in use; sign in instead',
'اكتب بريدًا إلكترونيًا صحيحًا':'Enter a valid email',
'اكتب الاسم':'Enter your name',
'كلمة المرور 8 أحرف على الأقل':'Password must be at least 8 characters',
'اسم المستخدم أو كلمة المرور غير صحيحة':'Incorrect username or password',
'تسجيل الدخول بجوجل غير مفعّل على السيرفر':'Google sign-in is not enabled on the server',
'للمسؤول فقط':'Admin only','كلمة مرور المسؤول غير صحيحة':'Incorrect admin password',
'تم إعداد المسؤول بالفعل، والإعداد مقفل نهائيًا':'Admin already set up; setup is permanently locked',
'خطأ في السيرفر':'Server error'};
var orig=new WeakMap();
function tr(s){var m=s.match(/^(\s*)([\s\S]*?)(\s*)$/);if(!m||!EN[m[2]])return s;return m[1]+EN[m[2]]+m[3]}
function walk(n,lang){
 if(n.nodeType===3){if(!orig.has(n))orig.set(n,n.nodeValue);
  var o=orig.get(n),v=lang==='en'?tr(o):o;if(n.nodeValue!==v)n.nodeValue=v;return}
 if(n.nodeType!==1||n.tagName==='SCRIPT'||n.tagName==='STYLE')return;
 ['placeholder','aria-label'].forEach(function(a){
  if(n.hasAttribute&&n.hasAttribute(a)){
   var k=n;if(!orig.has(k))orig.set(k,{});
   var saved=orig.get(k);if(!(a in saved))saved[a]=n.getAttribute(a);
   var v=lang==='en'?tr(saved[a]):saved[a];
   if(n.getAttribute(a)!==v)n.setAttribute(a,v)}});
 for(var i=0;i<n.childNodes.length;i++)walk(n.childNodes[i],lang)}
var lang='ar';try{if(localStorage.getItem('warshty-lang')==='en')lang='en'}catch(e){}
var btn=document.getElementById('langBtn');
function apply(){
 document.documentElement.lang=lang;
 document.documentElement.dir=lang==='en'?'ltr':'rtl';
 document.title=lang==='en'?'Warshty | Sign in':'Warshty | ورشتي';
 walk(document.body,lang);
 if(btn){btn.textContent=lang==='en'?'عربي':'EN';
  btn.setAttribute('aria-label',lang==='en'?'تبديل اللغة إلى العربية':'Switch language to English')}
 try{localStorage.setItem('warshty-lang',lang)}catch(e){}}
if(btn)btn.onclick=function(){lang=lang==='en'?'ar':'en';apply()};
apply();
// translate server error text when it appears
var e=document.getElementById('e');
if(e&&window.MutationObserver)new MutationObserver(function(){
 if(lang==='en'&&e.textContent&&EN[e.textContent.trim()])e.textContent=EN[e.textContent.trim()]
}).observe(e,{childList:true,characterData:true,subtree:true});
})();
</script>
</body></html>`;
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
