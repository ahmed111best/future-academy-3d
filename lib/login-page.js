// Shared login/setup page (Node server + Cloudflare Worker).
export function loginPage({setup, locked, googleEnabled=false, googleSetup=false, googleEmail=""}) {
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
