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
export function createDb(dataDir) {
  fs.mkdirSync(dataDir, {recursive: true});
  const file = path.join(dataDir, 'db.json');
  let db = {users: [], bookings: [], sessions: {}, progress: {}, locked: false, setupDone: false,
    adminDevices: [], recoveryCodes: []};
  if (fs.existsSync(file)) {
    try { db = {...db, ...JSON.parse(fs.readFileSync(file, 'utf8'))}; }
    catch { throw new Error(`قاعدة البيانات تالفة: ${file}`); }
  }
  const save = () => {
    const tmp = `${file}.tmp-${process.pid}-${Date.now()}`;
    fs.writeFileSync(tmp, JSON.stringify(db, null, 2));
    fs.renameSync(tmp, file); // atomic on same filesystem
  };
  return {db, save, file};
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
  return {errors, username, role};
}

export function createApp({dataDir = process.env.DATA_DIR || path.join(ROOT, 'data'), distDir = DIST,
  adminSetupToken = process.env.ADMIN_SETUP_TOKEN || ''} = {}) {
  const {db, save} = createDb(dataDir);
  const fails = new Map(); // ip|username -> {count, until}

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
      const username = normUsername(body.username);
      const key = `${req.socket.remoteAddress}|${username}`;
      const f = fails.get(key);
      if (f && f.until > Date.now())
        return sendJson(res, 429, {error: 'محاولات كثيرة خاطئة، انتظر 15 دقيقة وحاول مرة أخرى'});
      const u = db.users.find(x => x.username === username);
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
      if (['password','email','name','username','recoveryCode'].some(k => url.searchParams.has(k))) {
        res.writeHead(302, {Location: url.pathname, 'Cache-Control': 'no-store'});
        return res.end();
      }
      if (url.pathname === '/icon.svg' || url.pathname === '/manifest.json')
        return serveStatic(req, res, url); // branding only, no app code
      const me = sessionUser(req);
      if (!me || (db.locked && me.role !== 'admin')) {
        res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store'});
        return res.end(loginPage({setup: !adminExists(), locked: !!db.locked && !!me}));
      }
      return serveStatic(req, res, url);
    } catch (e) {
      if (!res.headersSent) sendJson(res, 500, {error: 'خطأ في السيرفر'});
      console.error(e);
    }
  });
  return {server, db, save};
}

function loginPage({setup, locked}) {
  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#12002e">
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
overflow-x:hidden;background:#12002e;color:#F4F8FF;padding:28px 16px;
font-family:'Cairo',system-ui,'Segoe UI',Tahoma,sans-serif}
body::before{content:"";position:fixed;inset:-40%;z-index:0;pointer-events:none;
background:
 radial-gradient(560px 380px at 82% 12%,rgba(255,79,216,.5),transparent 65%),
 radial-gradient(620px 420px at 12% 88%,rgba(46,107,255,.55),transparent 65%),
 radial-gradient(420px 300px at 55% 55%,rgba(224,33,138,.45),transparent 65%),
 linear-gradient(135deg,#12002e,#2a0057 45%,#3d0066);
animation:bgShift 16s ease-in-out infinite alternate}
body::after{content:"";position:fixed;inset:0;z-index:0;pointer-events:none;opacity:.35;
background-image:repeating-linear-gradient(112deg,transparent 0 170px,rgba(56,200,255,.16) 170px 173px,transparent 173px 390px),repeating-linear-gradient(112deg,transparent 0 260px,rgba(255,79,216,.15) 260px 263px,transparent 263px 580px),linear-gradient(rgba(255,79,216,.10) 1px,transparent 1px),
linear-gradient(90deg,rgba(255,79,216,.10) 1px,transparent 1px);
background-size:44px 44px;
-webkit-mask-image:radial-gradient(ellipse 90% 80% at 50% 40%,#000 30%,transparent 100%);
mask-image:radial-gradient(ellipse 90% 80% at 50% 40%,#000 30%,transparent 100%)}
@keyframes bgShift{from{transform:translate3d(-2%,-1%,0) scale(1)}to{transform:translate3d(2%,2%,0) scale(1.06)}}
@keyframes cardIn{from{opacity:0;transform:translateY(18px) scale(.985)}to{opacity:1;transform:none}}
@keyframes spinSlow{to{transform:rotate(360deg)}}
@keyframes pulseGlow{0%,100%{box-shadow:0 0 0 0 rgba(255,79,216,.45),0 10px 34px rgba(224,33,138,.45)}
50%{box-shadow:0 0 0 7px rgba(255,79,216,0),0 10px 34px rgba(224,33,138,.45)}}
@keyframes errIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
.card{position:relative;z-index:1;width:min(460px,100%);padding:34px 32px 28px;border-radius:28px;
background:linear-gradient(160deg,rgba(255,255,255,.10),rgba(255,255,255,.045) 55%,rgba(255,79,216,.08));
border:1px solid rgba(255,79,216,.42);
box-shadow:0 30px 80px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.18),0 0 60px rgba(224,33,138,.22);
backdrop-filter:blur(20px) saturate(150%);-webkit-backdrop-filter:blur(20px) saturate(150%);
animation:cardIn .55s cubic-bezier(.22,1,.36,1) both}
.brand{display:flex;align-items:center;gap:14px}
.gearWrap{flex:0 0 auto;width:64px;height:64px;border-radius:19px;display:grid;place-items:center;
background:linear-gradient(145deg,rgba(255,79,216,.28),rgba(46,107,255,.28));
border:1px solid rgba(255,79,216,.55);box-shadow:0 10px 30px rgba(224,33,138,.4),inset 0 1px 0 rgba(255,255,255,.25)}
.gear{width:40px;height:40px;animation:spinSlow 22s linear infinite;filter:drop-shadow(0 0 7px rgba(255,79,216,.8))}
.logo{font-size:clamp(34px,8vw,44px);line-height:1.15;font-weight:900;letter-spacing:.4px}
.logo span{background:linear-gradient(90deg,#38c8ff,#7c5cff,#ff4fd8);
-webkit-background-clip:text;background-clip:text;color:transparent}
.tagline{margin:2px 0 0;color:#d9b8ff;font-size:13.5px;font-weight:600}
.pill{display:inline-flex;align-items:center;gap:7px;margin-top:18px;padding:5px 13px;border-radius:999px;
font-size:12.5px;font-weight:800;color:#ffd6f2;background:rgba(255,79,216,.14);
border:1px solid rgba(255,79,216,.45)}
.pill i{width:7px;height:7px;border-radius:50%;background:#ff4fd8;box-shadow:0 0 12px #ff4fd8}
.sub{color:#e6d5ff;line-height:1.95;font-size:15px;margin:14px 0 4px}
.features{list-style:none;margin:16px 0 4px;padding:14px 16px;border-radius:18px;
background:rgba(18,0,46,.45);border:1px solid rgba(255,79,216,.25)}
.features li{display:flex;align-items:center;gap:10px;padding:5px 0;color:#f3e8ff;
font-size:14px;font-weight:700;line-height:1.7}
.features svg{flex:0 0 auto}
label{display:block;margin:16px 0 7px;color:#f7ecff;font-size:14px;font-weight:800}
input{width:100%;padding:14px 16px;border-radius:15px;border:1px solid rgba(185,242,255,.35);
background:rgba(18,0,46,.6);color:#fff;font:inherit;font-size:16px;font-weight:600;
transition:border-color .18s,box-shadow .18s,background .18s}
input::placeholder{color:#b79ad9;font-weight:500}
input:hover{border-color:rgba(255,79,216,.6)}
input:focus{outline:none;border-color:#ff4fd8;background:rgba(42,0,87,.75);
box-shadow:0 0 0 4px rgba(255,79,216,.2),0 0 24px rgba(56,200,255,.25)}
input:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff;
-webkit-box-shadow:0 0 0 60px #2a0057 inset;box-shadow:0 0 0 60px #2a0057 inset}
button{width:100%;margin-top:22px;padding:15px 18px;border:0;border-radius:15px;cursor:pointer;
font:inherit;font-weight:900;font-size:17px;color:#fff;
background:linear-gradient(120deg,#38c8ff,#2e6bff 45%,#e0218a);
transition:transform .15s,filter .15s,opacity .15s;animation:pulseGlow 2.8s ease-in-out infinite}
button:hover:not(:disabled){filter:brightness(1.1);transform:translateY(-1px)}
button:active:not(:disabled){transform:translateY(0) scale(.99)}
button:focus-visible{outline:3px solid rgba(255,79,216,.6);outline-offset:3px}
button:disabled{opacity:.65;cursor:wait;animation:none}
.err{display:none;margin-top:16px;padding:12px 15px;border-radius:14px;font-weight:700;
background:rgba(244,63,94,.15);border:1px solid rgba(251,113,133,.55);color:#FFE4E6;
line-height:1.85;animation:errIn .25s ease both}
.langBtn{width:auto;margin:0;margin-inline-start:auto;padding:8px 14px;border-radius:999px;font-size:14px;animation:none;background:rgba(255,255,255,.08);color:#ffe4f7;border:1px solid rgba(255,79,216,.5);box-shadow:none}
.note{font-size:13px;color:#c4a3e8;line-height:1.9;margin:18px 0 0;text-align:center;font-weight:600}
#codes{display:none;margin-top:18px;padding:18px;border-radius:18px;line-height:2;
background:linear-gradient(160deg,rgba(255,79,216,.16),rgba(46,107,255,.14));
border:1px solid rgba(255,79,216,.55);box-shadow:0 16px 44px rgba(0,0,0,.35)}
#codes b{font-size:15.5px;line-height:1.9}
#codes p{margin:6px 0;color:#e0ccff;font-size:13px;line-height:1.9;font-weight:600}
#codesList{font-family:ui-monospace,'Cascadia Mono',Consolas,monospace;font-size:16.5px;font-weight:700;
letter-spacing:1.5px;line-height:2.05;margin:10px 0;padding:12px 14px;border-radius:13px;text-align:center;
background:rgba(18,0,46,.7);border:1px dashed rgba(255,79,216,.55);color:#ffd6f2;
user-select:all;overflow-x:auto;white-space:pre}
#copyCodes{margin-top:8px;background:rgba(255,255,255,.08);color:#ffe4f7;animation:none;
border:1px solid rgba(255,79,216,.5);box-shadow:none;font-size:15.5px;padding:13px}
#copyCodes:hover:not(:disabled){background:rgba(255,79,216,.2)}
#enterBtn{margin-top:12px}
@media (max-width:480px){
 body{padding:16px 12px}
 .card{padding:26px 20px 22px;border-radius:24px}
 .gearWrap{width:54px;height:54px;border-radius:16px}
 .gear{width:34px;height:34px}
 .features{padding:11px 13px}
 .features li{font-size:13.5px}
 button{font-size:16px}
 #codesList{font-size:14.5px;letter-spacing:1px}
}
@media (prefers-reduced-motion:reduce){
 body::before,.gear,button,.card,.err{animation:none}
}
</style></head><body><main class="card">
<div class="brand">
<div class="gearWrap" aria-hidden="true"><svg class="gear" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="gearGrad" x1="0" y1="0" x2="100" y2="100"><stop stop-color="#38c8ff"/><stop offset=".55" stop-color="#7c5cff"/><stop offset="1" stop-color="#ff4fd8"/></linearGradient></defs><g fill="url(#gearGrad)"><rect x="44" y="4" width="12" height="20" rx="4"/><rect x="44" y="4" width="12" height="20" rx="4" transform="rotate(45 50 50)"/><rect x="44" y="4" width="12" height="20" rx="4" transform="rotate(90 50 50)"/><rect x="44" y="4" width="12" height="20" rx="4" transform="rotate(135 50 50)"/><rect x="44" y="4" width="12" height="20" rx="4" transform="rotate(180 50 50)"/><rect x="44" y="4" width="12" height="20" rx="4" transform="rotate(225 50 50)"/><rect x="44" y="4" width="12" height="20" rx="4" transform="rotate(270 50 50)"/><rect x="44" y="4" width="12" height="20" rx="4" transform="rotate(315 50 50)"/><circle cx="50" cy="50" r="27"/></g><circle cx="50" cy="50" r="12" fill="#2a0057"/><circle cx="50" cy="50" r="12" fill="none" stroke="#ff4fd8" stroke-width="2.5"/></svg></div>
<div><div class="logo">Warshty <span>ورشتي</span></div>
<p class="tagline">منصة الورش الافتراضية 3D</p></div>
<button type="button" class="langBtn" id="langBtn" aria-label="Switch language to English">EN</button>
</div>
<span class="pill"><i></i>${locked ? 'الورشة مقفولة مؤقتًا' : setup ? 'إعداد أول مرة — حساب المسؤول' : 'دخول آمن للمستخدمين المسجلين'}</span>
<p class="sub">${locked ? '🔒 الورشة مقفولة مؤقتًا من المسؤول. حاول لاحقًا.' :
  setup ? 'أول تشغيل: أنشئ حساب المسؤول الوحيد ببريدك الإلكتروني وكلمة مرور قوية. سيصبح الجهاز الذي تستخدمه الآن جهاز المسؤول المرتبط، وسيكون دخول المسؤول بعد ذلك من هذا الجهاز فقط. بعدها يُقفل الإعداد نهائيًا، وأنت وحدك من ينشئ حسابات المعلمين والطلاب وأولياء الأمور.' :
  'الورشة مقفولة للمستخدمين المسجلين فقط. سجّل دخولك باسم المستخدم وكلمة المرور اللذين أنشأهما لك المسؤول.'}</p>
<ul class="features">
<li><svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="rgba(255,79,216,.2)"/><path d="M8 12.5l2.6 2.6L16 9.5" stroke="#ff4fd8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>ورش افتراضية ثلاثية الأبعاد تفاعلية</li>
<li><svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="rgba(255,79,216,.2)"/><path d="M8 12.5l2.6 2.6L16 9.5" stroke="#ff4fd8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>حسابات آمنة للمعلمين والطلاب وأولياء الأمور</li>
<li><svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="rgba(255,79,216,.2)"/><path d="M8 12.5l2.6 2.6L16 9.5" stroke="#ff4fd8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>متابعة وتقييم داخل الورشة من أي جهاز</li>
</ul>
<form id="f" method="post" action="${setup ? '/api/auth/setup' : '/api/auth/login'}" onsubmit="return false">
${setup ? `<label>اسم المسؤول</label><input name="name" required autocomplete="name" placeholder="اسمك">
<label>البريد الإلكتروني للمسؤول</label><input name="email" type="email" required autocomplete="email" dir="ltr" placeholder="you@example.com">`
: `<label>اسم المستخدم</label><input name="username" required autocomplete="username" dir="ltr" placeholder="username">`}
<label>كلمة المرور</label><input name="password" type="password" required minlength="8"
 autocomplete="${setup ? 'new-password' : 'current-password'}" placeholder="8 أحرف على الأقل">
${setup ? `<label>رمز إعداد المسؤول (من إعدادات السيرفر)</label><input name="setupToken" type="password" required dir="ltr" autocomplete="off" placeholder="ADMIN_SETUP_TOKEN">` : `<div id="rec" style="display:none"><label>كود الاسترداد (لإضافة هذا الجهاز كجهاز مسؤول)</label>
<input name="recoveryCode" dir="ltr" autocomplete="off" placeholder="XXXX-XXXX-XXXX"></div>`}
<div class="err" id="e" role="alert"></div>
<button id="btn">${setup ? 'إنشاء حساب المسؤول وربط جهازي' : 'دخول ورشتي'}</button>
</form>
<div id="codes">
<b>🔑 أكواد الاسترداد — احفظها في مكان آمن الآن، فلن تظهر مرة أخرى.</b>
<p>يُستخدم كل كود مرة واحدة لإضافة جهاز مسؤول جديد إذا غيّرت جهازك أو حذفت ملفات تعريف الارتباط.</p>
<pre id="codesList" dir="ltr"></pre>
<button type="button" id="copyCodes">نسخ الأكواد</button>
<button type="button" id="enterBtn">حفظتها، ادخل إلى ورشتي</button></div>
<p class="note">نسيت كلمة المرور؟ المسؤول وحده يستطيع إعادة تعيينها من لوحة التحكم.</p>
</main><script>
if(location.search){history.replaceState(null,'',location.pathname)}
const f=document.getElementById('f'),e=document.getElementById('e'),btn=document.getElementById('btn');
f.addEventListener('submit',async ev=>{ev.preventDefault();e.style.display='none';btn.disabled=true;const oldBtn=btn.textContent;btn.textContent='⏳ جارٍ التنفيذ...';
const body=Object.fromEntries(new FormData(f));
try{const r=await fetch('${setup ? '/api/auth/setup' : '/api/auth/login'}',
{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
const d=await r.json().catch(()=>({}));
if(!r.ok){btn.disabled=false;btn.textContent=oldBtn;e.textContent=d.error||Object.values(d.errors||{}).join(' • ')||'حدث خطأ، حاول مرة أخرى';
e.style.display='block';
if(d.deviceRequired){const rec=document.getElementById('rec');if(rec){rec.style.display='block';
rec.querySelector('input').focus()}}
return}
if(d.recoveryCodes&&d.recoveryCodes.length){
document.getElementById('codesList').textContent=d.recoveryCodes.join(String.fromCharCode(10));
document.getElementById('codes').style.display='block';
f.style.display='none';e.style.display='block';e.style.background='rgba(34,197,94,.16)';e.style.borderColor='rgba(34,197,94,.5)';e.style.color='#bbf7d0';document.querySelector('#codes b').textContent='✅ تم إنشاء حساب المسؤول وربط جهازك بنجاح — أكواد الاسترداد، احفظها الآن، فلن تظهر مرة أخرى.';return}
location.href='/';}catch{btn.disabled=false;btn.textContent=oldBtn;e.textContent='تعذر الاتصال بالسيرفر، حاول مرة أخرى';e.style.display='block'}});
const enterBtn=document.getElementById('enterBtn');
if(enterBtn)enterBtn.onclick=()=>{location.href='/'};
const copyCodes=document.getElementById('copyCodes');
if(copyCodes)copyCodes.onclick=async()=>{try{await navigator.clipboard.writeText(
document.getElementById('codesList').textContent);copyCodes.textContent='✅ تم النسخ'}catch{}};
</script>
<script>
// Language toggle: Arabic (Fusha, RTL) default, English (LTR). Same
// localStorage key as the main app so the choice carries over after login.
(function(){
var EN={'ورشتي':'Warshty','منصة الورش الافتراضية 3D':'3D Virtual Workshops Platform',
'الورشة مقفولة مؤقتًا':'Workshop temporarily locked',
'إعداد أول مرة — حساب المسؤول':'First-time setup — admin account',
'دخول آمن للمستخدمين المسجلين':'Secure sign-in for registered users',
'🔒 الورشة مقفولة مؤقتًا من المسؤول. حاول لاحقًا.':'🔒 The workshop is temporarily locked by the admin. Please try later.',
'أول تشغيل: أنشئ حساب المسؤول الوحيد ببريدك الإلكتروني وكلمة مرور قوية. سيصبح الجهاز الذي تستخدمه الآن جهاز المسؤول المرتبط، وسيكون دخول المسؤول بعد ذلك من هذا الجهاز فقط. بعدها يُقفل الإعداد نهائيًا، وأنت وحدك من ينشئ حسابات المعلمين والطلاب وأولياء الأمور.':'First run: create the sole admin account with your email and a strong password. This device becomes the linked admin device, and admin sign-in will only work from it afterwards. Setup then locks permanently, and only you create teacher, student and parent accounts.',
'الورشة مقفولة للمستخدمين المسجلين فقط. سجّل دخولك باسم المستخدم وكلمة المرور اللذين أنشأهما لك المسؤول.':'The workshop is locked to registered users only. Sign in with the username and password the admin created for you.',
'ورش افتراضية ثلاثية الأبعاد تفاعلية':'Interactive 3D virtual workshops',
'حسابات آمنة للمعلمين والطلاب وأولياء الأمور':'Secure accounts for teachers, students and parents',
'متابعة وتقييم داخل الورشة من أي جهاز':'Follow-up and assessment inside the workshop from any device',
'اسم المسؤول':'Admin name','اسمك':'Your name','البريد الإلكتروني للمسؤول':'Admin email',
'اسم المستخدم':'Username','كلمة المرور':'Password','8 أحرف على الأقل':'At least 8 characters',
'كود الاسترداد (لإضافة هذا الجهاز كجهاز مسؤول)':'Recovery code (to add this device as an admin device)',
'إنشاء حساب المسؤول وربط جهازي':'Create admin account & link my device','دخول ورشتي':'Enter Warshty',
'🔑 أكواد الاسترداد — احفظها في مكان آمن الآن، فلن تظهر مرة أخرى.':'🔑 Recovery codes — save them somewhere safe now; they will not be shown again.',
'يُستخدم كل كود مرة واحدة لإضافة جهاز مسؤول جديد إذا غيّرت جهازك أو حذفت ملفات تعريف الارتباط.':'Each code is used once to add a new admin device if you change device or clear cookies.',
'نسخ الأكواد':'Copy codes','حفظتها، ادخل إلى ورشتي':'Saved — enter Warshty',
'نسيت كلمة المرور؟ المسؤول وحده يستطيع إعادة تعيينها من لوحة التحكم.':'Forgot your password? Only the admin can reset it from the control panel.',
'حدث خطأ، حاول مرة أخرى':'Something went wrong, please try again',
'تعذّر الاتصال بالخادم، حاول مرة أخرى':'Could not reach the server, please try again',
'تم النسخ':'Copied','جارٍ التنفيذ...':'Working...',
'✅ تم إنشاء حساب المسؤول وربط جهازك بنجاح — أكواد الاسترداد، احفظها الآن، فلن تظهر مرة أخرى.':'✅ Admin account created and your device linked — save the recovery codes now; they will not be shown again.',
'محاولات كثيرة خاطئة، انتظر 15 دقيقة وحاول مرة أخرى':'Too many failed attempts; wait 15 minutes and try again',
'الحساب مقفل من المسؤول، تواصل مع إدارة الورشة':'Account locked by the admin; contact workshop management',
'الورشة مقفولة مؤقتًا من المسؤول':'Workshop temporarily locked by the admin',
'للمسؤول فقط':'Admin only','كلمة مرور المسؤول غير صحيحة':'Incorrect admin password',
'تم إعداد المسؤول بالفعل، والإعداد مقفل نهائيًا':'Admin already set up; setup is permanently locked',
'خطأ في الخادم':'Server error'};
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

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = process.env.PORT || 3000;
  const {server} = createApp();
  server.listen(port, () => console.log(`Warshty listening on http://localhost:${port}`));
}
