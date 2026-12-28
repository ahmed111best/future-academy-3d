// Warshty (ورشتي) — zero-dependency auth server.
// Serves the built app (dist/) only to authenticated users; everyone else
// sees only the login / first-run setup page. Users + bookings persist in a
// JSON DB under DATA_DIR with atomic writes. Passwords: scrypt + salt.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(ROOT, 'dist');
export const ROLES = ['admin', 'teacher', 'student', 'parent'];
const ROLE_AR = {admin: 'أدمن', teacher: 'معلم', student: 'طالب', parent: 'ولي أمر'};
const SESSION_DAYS = 7;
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
  let db = {users: [], bookings: [], sessions: {}, progress: {}, locked: false, setupDone: false};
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
  if (role === 'admin' && !isAdminSetup) errors.role = 'حساب الأدمن واحد فقط ولا يُنشأ من هنا';
  if (isAdminSetup && !validEmail(body.email)) errors.email = 'اكتب بريدًا إلكترونيًا صحيحًا للأدمن';
  return {errors, username, role};
}

export function createApp({dataDir = process.env.DATA_DIR || path.join(ROOT, 'data'), distDir = DIST} = {}) {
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
    return u && u.active !== false ? u : null;
  };
  const startSession = (req, res, user) => {
    const token = crypto.randomBytes(32).toString('hex');
    db.sessions[sha256(token)] = {userId: user.id, expires: Date.now() + SESSION_DAYS * 864e5};
    save();
    const secure = req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : '';
    res.setHeader('Set-Cookie',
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
        return sendJson(res, 403, {error: 'تم إعداد الأدمن بالفعل، والإعداد مقفل نهائيًا'});
      const body = await readBody(req);
      const {errors, username} = validateNewUser(db, body, {isAdminSetup: true});
      if (Object.keys(errors).length) return sendJson(res, 400, {errors});
      const admin = {id: uid(), username, email: normUsername(body.email),
        name: String(body.name).trim(), role: 'admin', active: true,
        passwordHash: hashPassword(body.password), createdAt: new Date().toISOString()};
      db.users.push(admin); db.setupDone = true; save();
      startSession(req, res, admin);
      return sendJson(res, 201, {user: publicUser(admin)});
    }
    if (p === '/api/auth/login' && req.method === 'POST') {
      const body = await readBody(req);
      const username = normUsername(body.username);
      const key = `${req.socket.remoteAddress}|${username}`;
      const f = fails.get(key);
      if (f && f.until > Date.now())
        return sendJson(res, 429, {error: 'محاولات كثيرة خاطئة، انتظر 15 دقيقة وحاول تاني'});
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
        return sendJson(res, 403, {error: 'الحساب مقفل من الأدمن، تواصل مع إدارة الورشة'});
      if (db.locked && u.role !== 'admin')
        return sendJson(res, 403, {error: 'الورشة مقفولة مؤقتًا من الأدمن', locked: true});
      fails.delete(key);
      startSession(req, res, u);
      return sendJson(res, 200, {user: publicUser(u), locked: !!db.locked});
    }
    if (p === '/api/auth/logout' && req.method === 'POST') {
      endSession(req, res); return sendJson(res, 200, {ok: true});
    }
    const me = sessionUser(req);
    if (!me) return sendJson(res, 401, {error: 'سجل الدخول أولًا'});
    if (db.locked && me.role !== 'admin')
      return sendJson(res, 403, {error: 'الورشة مقفولة مؤقتًا من الأدمن', locked: true});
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
      if (me.role !== 'admin') return sendJson(res, 403, {error: 'للأدمن فقط'});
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
            return sendJson(res, 400, {error: 'لا يمكن قفل حساب الأدمن أو تغيير دوره'});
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
            return sendJson(res, 400, {error: 'لا يمكن حذف حساب الأدمن'});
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
  function serveStatic(req, res, url) {
    let rel = decodeURIComponent(url.pathname);
    if (rel === '/') rel = '/index.html';
    const file = path.normalize(path.join(distDir, rel));
    if (!file.startsWith(distDir) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      // SPA fallback for app routes
      const index = path.join(distDir, 'index.html');
      if (!fs.existsSync(index)) { res.writeHead(503); return res.end('ابنِ المشروع أولًا: npm run build'); }
      res.writeHead(200, {'Content-Type': MIME['.html'], 'Cache-Control': 'no-store'});
      return res.end(fs.readFileSync(index));
    }
    res.writeHead(200, {'Content-Type': MIME[path.extname(file)] || 'application/octet-stream',
      'Cache-Control': rel.includes('/assets/') ? 'public, max-age=31536000, immutable' : 'no-store',
      'X-Content-Type-Options': 'nosniff'});
    res.end(fs.readFileSync(file));
  }

  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      if (url.pathname.startsWith('/api/')) return await api(req, res, url);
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
<title>Warshty | ورشتي — ${setup ? 'إعداد الأدمن' : 'تسجيل الدخول'}</title>
<link rel="icon" href="/icon.svg"><style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;
background:radial-gradient(900px 500px at 80% -10%,#123a5c,transparent),#0B1120;color:#fff;
font-family:system-ui,'Segoe UI',Tahoma,sans-serif;padding:16px}
.card{width:min(430px,100%);background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);
border-radius:26px;padding:30px;backdrop-filter:blur(18px);box-shadow:0 24px 70px rgba(0,0,0,.45)}
.logo{font-size:42px;font-weight:900;letter-spacing:.5px}.logo span{color:#00F0FF}
.sub{color:#b9c7d8;line-height:1.9}label{display:block;margin:14px 0 6px;color:#dbeafe;font-size:14px}
input{width:100%;padding:13px 14px;border-radius:14px;border:1px solid rgba(255,255,255,.2);
background:rgba(0,0,0,.35);color:#fff;font-size:16px}input:focus{outline:2px solid #00F0FF}
button{width:100%;margin-top:20px;padding:14px;border:0;border-radius:14px;cursor:pointer;
background:linear-gradient(135deg,#00F0FF,#0090ff);color:#00131f;font-weight:900;font-size:17px}
.err{display:none;margin-top:14px;padding:11px;border-radius:12px;background:rgba(244,63,94,.16);
border:1px solid rgba(244,63,94,.5);color:#fecdd3;line-height:1.8}
.note{font-size:13px;color:#93a7bd;line-height:1.9;margin-top:14px}
</style></head><body><main class="card">
<div class="logo">⚙️ Warshty <span>ورشتي</span></div>
<p class="sub">${locked ? '🔒 الورشة مقفولة مؤقتًا من الأدمن. حاول لاحقًا.' :
  setup ? 'أول تشغيل: أنشئ حساب الأدمن الوحيد بإيميلك وكلمة مرور قوية. بعدها يُقفل الإعداد نهائيًا، وانت وحدك من ينشئ حسابات المعلمين والطلاب وأولياء الأمور.' :
  'الورشة مقفولة للمستخدمين المسجلين فقط. سجل دخولك باسم المستخدم وكلمة المرور اللي الأدمن عملهملك.'}</p>
<form id="f">
${setup ? `<label>اسم الأدمن</label><input name="name" required autocomplete="name" placeholder="اسمك">
<label>إيميل الأدمن</label><input name="email" type="email" required autocomplete="email" dir="ltr" placeholder="you@example.com">`
: `<label>اسم المستخدم</label><input name="username" required autocomplete="username" dir="ltr" placeholder="username">`}
<label>كلمة المرور</label><input name="password" type="password" required minlength="8"
 autocomplete="${setup ? 'new-password' : 'current-password'}" placeholder="8 أحرف على الأقل">
<div class="err" id="e" role="alert"></div>
<button>${setup ? 'إنشاء حساب الأدمن ودخول ورشتي' : 'دخول ورشتي'}</button>
</form>
<p class="note">نسيت كلمة المرور؟ الأدمن وحده يقدر يعيد تعيينها من لوحة التحكم.</p>
</main><script>
const f=document.getElementById('f'),e=document.getElementById('e');
f.addEventListener('submit',async ev=>{ev.preventDefault();e.style.display='none';
const body=Object.fromEntries(new FormData(f));
try{const r=await fetch('${setup ? '/api/auth/setup' : '/api/auth/login'}',
{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
const d=await r.json().catch(()=>({}));
if(!r.ok){e.textContent=d.error||Object.values(d.errors||{}).join(' • ')||'حصل خطأ، حاول تاني';
e.style.display='block';return}
location.href='/';}catch{e.textContent='تعذر الاتصال بالسيرفر';e.style.display='block'}});
</script></body></html>`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = process.env.PORT || 3000;
  const {server} = createApp();
  server.listen(port, () => console.log(`Warshty listening on http://localhost:${port}`));
}
