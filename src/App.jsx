import {useEffect,useMemo,useRef,useState,lazy,Suspense} from 'react';
const Background3D=lazy(()=>import('./components/Background3D.jsx'));
const CityLab=lazy(()=>import('./components/CityLab.jsx'));
const LobbyHero=lazy(()=>import('./components/LobbyHero.jsx'));
/* Mount heavy 3D only when the browser is idle (or after a short cap), so first
   paint / interaction is never blocked by Three.js parsing. */
function Deferred({delay=1200,children,fallback=null}){
 const [ready,setReady]=useState(false);
 useEffect(()=>{let t;const go=()=>setReady(true);
  if('requestIdleCallback' in window){const id=requestIdleCallback(go,{timeout:delay});
   return()=>cancelIdleCallback(id)}
  t=setTimeout(go,Math.min(delay,600));return()=>clearTimeout(t)},[delay]);
 return ready?children:fallback}
const Skeleton=({label,h='480px'})=><div className="skeleton-panel" style={{minHeight:h}}
 role="status" aria-label={label}><span className="skeleton-shimmer"/><b>{label}</b></div>;
import {SCHOOLS,WORKSHOPS,DEPARTMENTS,GRADES,filterSchools,eligibility,nextSlots,validateBooking,buildPass} from './lib/logic.js';
import {getStoredLang,storeLang,setDocumentLang,localeFor,observeTranslations,t as tr} from './lib/i18n.js';
import {detectTier,deviceSignals,adaptTier,getStoredQuality,storeQuality,nextQualityMode,qualityModeLabel} from './lib/quality.js';
const GOVS=['القاهرة','الجيزة','الإسكندرية','المنوفية','مطروح','العاشر من رمضان','أخرى'];
const GUIDE=[
['نظام الدراسة','gradCap','3 سنوات • 70% تدريب عملي بالمصانع • 30% نظري • مصروفات رمزية 100-200 جنيه'],
['شروط القبول','clipboard','شهادة إعدادية بتنسيق 190-260 درجة • السن أقل من 18 • اختبارات إنجليزي ورياضيات وعلوم • مقابلة شخصية'],
['المميزات','trophy','دبلوم دولي • مكافآت مالية أثناء التدريب • أولوية التعيين بالشركات الشريكة'],
['المسارات الجامعية','rocket','الجامعات التكنولوجية • المعاهد الفنية • كليات الهندسة والحاسبات بالمعادلة']];

/* ---------- Inline SVG icon set (stroke, currentColor) ---------- */
const PATHS={
 gear:<><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/></>,
 bolt:<path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z"/>,
 compass:<><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/></>,
 shield:<><path d="M12 3l7 2.5V11c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V5.5L12 3Z"/><path d="m9 11.5 2 2 4-4.5"/></>,
 lock:<><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></>,
 unlock:<><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.8-1.3"/></>,
 logout:<><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 8l-4 4 4 4M6 12h11"/></>,
 city:<><path d="M4 21V8l6-4v17M10 21V11l6-3v13M16 21V13l4-2v10M2.5 21h19"/><path d="M7 9h.01M7 13h.01M7 17h.01M13 13h.01M13 17h.01"/></>,
 book:<><path d="M5 4a2 2 0 0 1 2-2h13v18H7a2 2 0 0 0-2 2V4Z"/><path d="M5 18a2 2 0 0 1 2-2h13"/></>,
 map:<><path d="m9 4-5 2v14l5-2 6 2 5-2V4l-5 2-6-2ZM9 4v14M15 6v14"/></>,
 ticket:<><path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2.5 2.5 0 0 0 0 5v1a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1a2.5 2.5 0 0 0 0-5V8Z"/><path d="M14 6v2M14 11v2M14 16v2"/></>,
 check:<path d="m4.5 12.5 5 5 10-11"/>,
 checkCircle:<><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 5-5.5"/></>,
 trophy:<><path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"/><path d="M8 5H5a3 3 0 0 0 3.2 4M16 5h3a3 3 0 0 1-3.2 4M12 13v3M8.5 20h7M10 16h4l.7 4H9.3L10 16Z"/></>,
 rocket:<><path d="M12 15c5-3.5 7-8.5 7-12-3.5 0-8.5 2-12 7l-2.5 6L12 15Z"/><circle cx="14.5" cy="8.5" r="1.8"/><path d="M5 13c-1.5.5-2.5 2-3 4 2-.5 3.5-1.5 4-3M9 17c-.5 1.5-2 2.5-4 3 .5-2 1.5-3.5 3-4"/></>,
 clipboard:<><rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4a3 3 0 0 1 6 0M9.5 11h5M9.5 15h5"/></>,
 gradCap:<><path d="m12 4 10 4.5L12 13 2 8.5 12 4Z"/><path d="M6.5 10.8V16c0 1.7 2.5 3 5.5 3s5.5-1.3 5.5-3v-5.2M22 8.5V15"/></>,
 spark:<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>,
 pin:<><path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11Z"/><circle cx="12" cy="10" r="2.6"/></>,
 users:<><circle cx="9" cy="8.5" r="3.5"/><path d="M3 20c.6-3.4 3-5 6-5s5.4 1.6 6 5M16 5.6a3.5 3.5 0 0 1 0 5.9M17.5 15.3c2 .6 3.2 2.1 3.6 4.7"/></>,
 target:<><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/></>,
 wrench:<path d="M14.7 6.3a4.5 4.5 0 0 0-6 5.6L3 17.6V21h3.4l5.7-5.7a4.5 4.5 0 0 0 5.6-6l-3 3-2.4-.6-.6-2.4 3-3Z"/>,
 school:<><path d="M4 21V10l8-6 8 6v11"/><path d="M2.5 21h19M10 21v-5h4v5M12 4V2.5"/></>,
 puzzle:<path d="M10 4a2.2 2.2 0 1 1 4 0h4v6a2.2 2.2 0 1 0 0 4v6h-6a2.2 2.2 0 1 0-4 0H4v-6a2.2 2.2 0 1 1 0-4V4h6Z"/>,
 presentation:<><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v3M8.5 21l3.5-2 3.5 2M8 12l2.5-3 2 2L16 7"/></>,
 phone:<><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></>,
 clock:<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></>,
 calendar:<><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></>,
 printer:<><path d="M7 8V3h10v5M7 17H4V8h16v9h-3"/><rect x="7" y="14" width="10" height="7" rx="1"/></>,
 share:<><circle cx="6" cy="12" r="2.8"/><circle cx="17.5" cy="5.5" r="2.8"/><circle cx="17.5" cy="18.5" r="2.8"/><path d="m8.5 10.8 6.5-3.8M8.5 13.2l6.5 3.8"/></>,
 medal:<><circle cx="12" cy="14.5" r="5.5"/><path d="m8.8 10-3-6.5h4l2.2 4 2.2-4h4l-3 6.5"/><path d="m10.2 14.5 1.4 1.4 2.4-2.7"/></>,
 star:<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5Z"/>,
 search:<><circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.6-4.6"/></>,
 scale:<><path d="M12 3v18M7 21h10M12 6H5m7 0h7"/><path d="m5 6-2.5 6a3.6 3.6 0 0 0 5 0L5 6Zm14 0-2.5 6a3.6 3.6 0 0 0 5 0L19 6Z"/></>,
 alert:<><path d="M12 3.5 2.8 20h18.4L12 3.5Z"/><path d="M12 10v4.5M12 17.4h.01"/></>,
 plus:<path d="M12 5v14M5 12h14"/>,
 rotate:<><path d="M20 12a8 8 0 1 1-2.3-5.6M20 3v4.5h-4.5"/></>,
 chart:<path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/>,
 key:<><circle cx="8" cy="15.5" r="4.5"/><path d="m11.2 12.3 8.3-8.3M16 7.5l3 3M13.5 10l2.5 2.5"/></>,
 monitor:<><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/></>,
 edit:<><path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17v3Z"/><path d="m14.5 6.5 3 3"/></>,
 trash:<><path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v5M14 11v5"/></>,
 userPlus:<><circle cx="10" cy="8.5" r="3.5"/><path d="M4 20c.6-3.4 3-5 6-5 1.6 0 3 .5 4 1.4M18.5 14v6M15.5 17h6"/></>,
 eye:<><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/></>,
 gamepad:<><path d="M7 8h10a5 5 0 0 1 5 5c0 2.8-2.2 5-4.8 5-1.5 0-2.7-.7-3.7-1.8H10.5C9.5 17.3 8.3 18 6.8 18 4.2 18 2 15.8 2 13a5 5 0 0 1 5-5Z"/><path d="M7.5 11v4M5.5 13h4M16.5 11h.01M18.5 13.5h.01"/></>,
 home:<><path d="m4 11 8-7 8 7"/><path d="M6 9.5V20h12V9.5M10 20v-5h4v5"/></>,
 close:<path d="m6 6 12 12M18 6 6 18"/>,
 flame:<path d="M12 3c.8 3.2-.6 5-2 6.6C8.7 11 8 12.3 8 14a4.5 4.5 0 0 0 9 0c0-1.2-.5-2.4-1.2-3.4-.4 1-1 1.7-1.8 2.1.3-3-.6-6.7-2-9.7Z"/>,
 crown:<path d="m4 8 4 3.5L12 5l4 6.5L20 8l-1.6 10H5.6L4 8Z"/>,
 cpu:<><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="10" y="10" width="4" height="4"/><path d="M9 6V3M15 6V3M9 21v-3M15 21v-3M6 9H3M6 15H3M21 9h-3M21 15h-3"/></>,
 layers:<><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/></>,
 globe:<><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></>,
};
function Icon({n,size=18,className=''}){
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
  strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
  className={'shrink-0 '+className}>{PATHS[n]||PATHS.spark}</svg>}
function IconBadge({n,size=22,className=''}){
 return <span className={'icon-badge '+className}><Icon n={n} size={size}/></span>}
function SectionHead({icon,kicker,title,sub}){
 return <div className="section-head">
  <IconBadge n={icon} size={26} className="section-head-badge"/>
  <div className="min-w-0">
   {kicker&&<p className="section-kicker">{kicker}</p>}
   <h2 className="h2">{title}</h2>
   {sub&&<p className="sub">{sub}</p>}
  </div></div>}
function Detail({icon,label,value}){
 return <div className="detail-row">
  <span className="detail-icon"><Icon n={icon} size={16}/></span>
  <span className="min-w-0"><small className="block text-[11px] tracking-wide text-slate-400">{label}</small>
  <b className="block leading-6 break-words">{value}</b></span></div>}


/* ---------- Game HUD trainee character (inline SVG) ---------- */
function TraineeAvatar({size=54}){
 return <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="شخصية المتدرب"
  className="hud-avatar-char shrink-0">
  <circle cx="32" cy="32" r="30" fill="#0e2a3f"/>
  <circle cx="32" cy="32" r="30" fill="none" stroke="#22d3ee" strokeOpacity=".45" strokeWidth="2"/>
  <path d="M14 58c2-9 9-13 18-13s16 4 18 13Z" fill="#f59e0b"/>
  <path d="M26 46l6 8 6-8-2.5-1.6h-7L26 46Z" fill="#0f766e"/>
  <path d="M20 58l5-11M44 58l-5-11" stroke="#b45309" strokeWidth="3" strokeLinecap="round"/>
  <circle cx="32" cy="31" r="12" fill="#f2c79b"/>
  <path d="M19 29a13 13 0 0 1 26 0Z" fill="#fbbf24"/>
  <rect x="17" y="28" width="30" height="4.5" rx="2.2" fill="#d97706"/>
  <rect x="29" y="15.5" width="6" height="8" rx="2" fill="#f59e0b"/>
  <circle cx="27.5" cy="34" r="1.7" fill="#1f2937"/><circle cx="36.5" cy="34" r="1.7" fill="#1f2937"/>
  <path d="M28 39.5c1.2 1.4 2.6 2 4 2s2.8-.6 4-2" fill="none" stroke="#92400e" strokeWidth="2" strokeLinecap="round"/>
  <circle cx="23.5" cy="37.5" r="2" fill="#f59e0b" opacity=".45"/><circle cx="40.5" cy="37.5" r="2" fill="#f59e0b" opacity=".45"/>
 </svg>}
const ENGINES=[
 ['Godot','محرك Godot — نسخة الورشة','engines/godot/index.html','gamepad'],
 ['PlayCanvas','محرك PlayCanvas — نسخة الويب','engines/playcanvas/index.html','cpu'],
 ['Unity','محرك Unity WebGL — البناء الكامل','unity-build/build/index.html','puzzle']];
const VIEW_HASH={city:'lab',guide:'guide',schools:'schools',booking:'booking',bookings:'bookings',admin:'admin'};
const HASH_VIEW={lab:'city',guide:'guide',schools:'schools',booking:'booking',bookings:'bookings',admin:'admin'};

export default function App(){
 const [lang,setLang]=useState(getStoredLang);
 const toggleLang=()=>setLang(l=>l==='en'?'ar':'en');
 useEffect(()=>{storeLang(lang);setDocumentLang(lang);
  return observeTranslations(document.getElementById('root'),()=>lang)},[lang]);
 const [labTotals,setLabTotals]=useState({steps:0,total:40,points:0,badges:0,percent:0});
 const [role,setRole]=useState(localStorage.getItem('warshty-role')||'فني متدرب');
 const [qualityMode,setQualityMode]=useState(()=>localStorage.getItem('warshty-perf')==='1'?'low':getStoredQuality());
 const autoCap=useMemo(()=>detectTier(deviceSignals()),[]);
 const [autoTier,setAutoTier]=useState(autoCap);
 const goodWindows=useRef(0);
 const tier=qualityMode==='auto'?autoTier:qualityMode;
 const perf=tier==='low';
 const cycleQuality=()=>setQualityMode(m=>nextQualityMode(m));
 const onFps=fps=>{if(qualityMode!=='auto')return;
  goodWindows.current=fps>57?goodWindows.current+1:0;
  setAutoTier(cur=>adaptTier(cur,fps,goodWindows.current,autoCap))};
 const [reduced,setReduced]=useState(matchMedia('(prefers-reduced-motion: reduce)').matches);
 const [cat,setCat]=useState('الكل'),[q,setQ]=useState(''),[gov,setGov]=useState('');
 const [compare,setCompare]=useState([]);
 const [score,setScore]=useState(''),[age,setAge]=useState(''),[elig,setElig]=useState(null);
 const [form,setForm]=useState(()=>({name:'',school:'',department:DEPARTMENTS[0],workshop:WORKSHOPS.software.name,grade:GRADES[0],gov:'القاهرة',device:'موبايل',supervisors:'',guardianName:'',guardianPhone:'',slot:'',...JSON.parse(localStorage.getItem('warshty-booking-form')||'{}')}));
 const [formErrors,setFormErrors]=useState({});
 const [pass,setPass]=useState(()=>JSON.parse(localStorage.getItem('warshty-pass')||'null'));
 const [tour,setTour]=useState(0);
 const [me,setMe]=useState(null),[locked,setLocked]=useState(false),[bookings,setBookings]=useState([]);
 useEffect(()=>{fetch('/api/me').then(async r=>{if(!r.ok){location.href='/login';return}
   const d=await r.json();setMe(d.user);setLocked(!!d.locked);
   if(d.user.role==='teacher')setRole('مهندس متدرب');if(d.user.role==='parent')setRole('ولي أمر');
   const b=await fetch('/api/bookings').then(x=>x.ok?x.json():{bookings:[]}).catch(()=>({bookings:[]}));
   setBookings(b.bookings||[])}).catch(()=>{location.href='/login'})},[]);
 const logout=async()=>{await fetch('/api/auth/logout',{method:'POST'}).catch(()=>{});location.href='/login'};
 const slots=useMemo(nextSlots,[]);
 const totalDone=labTotals.steps,totalTasks=labTotals.total,overall=labTotals.percent;
 useEffect(()=>{localStorage.setItem('warshty-role',role)},[role]);
 useEffect(()=>{storeQuality(qualityMode);localStorage.removeItem('warshty-perf')},[qualityMode]);
 useEffect(()=>{localStorage.setItem('warshty-booking-form',JSON.stringify(form))},[form]);
 const schools=filterSchools({cat,q,gov});
 const book=async e=>{e.preventDefault();const r=buildPass(form,role,slots);
   if(!r.ok){setFormErrors(r.errors);return}setFormErrors({});
   const res=await fetch('/api/bookings',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({pass:r.pass})}).catch(()=>null);
   if(res&&res.ok){const d=await res.json();setBookings(b=>[d.booking,...b])}
   setPass(r.pass);localStorage.setItem('warshty-pass',JSON.stringify(r.pass))};
 const setF=(k,v)=>{setForm(f=>({...f,[k]:v}));setFormErrors(e=>({...e,[k]:undefined}))};
 const sharePass=async()=>{if(!pass)return;const text=lang==='en'
   ?`Warshty workshop entry pass\nStudent: ${pass.name} • ${pass.grade||''}\nSchool: ${pass.school||'—'} • Department: ${pass.department||'—'}\nWorkshop: ${pass.workshop||pass.spec}\nSupervising teachers: ${(pass.supervisors||[]).join(', ')||'—'}\nParent: ${pass.guardianName||'—'} ${pass.guardianPhone||''}\nCode: ${pass.code}`
   :`بطاقة دخول ورشة Warshty ورشتي\nالطالب: ${pass.name} • ${pass.grade||''}\nالمدرسة: ${pass.school||'—'} • القسم: ${pass.department||'—'}\nالورشة: ${pass.workshop||pass.spec}\nالمدرسون القائمون: ${(pass.supervisors||[]).join('، ')||'—'}\nولي الأمر: ${pass.guardianName||'—'} ${pass.guardianPhone||''}\nالكود: ${pass.code}`;
   if(navigator.share)await navigator.share({title:tr('بطاقة دخول 3D','3D entry pass',lang),text}).catch(()=>{});else await navigator.clipboard?.writeText(text)};
 const [view,setView]=useState(()=>HASH_VIEW[location.hash.replace('#','')]||'city');
 const [enginesOpen,setEnginesOpen]=useState(false);
 const go=v=>{setView(v);setEnginesOpen(false);
   history.replaceState(null,'','#'+VIEW_HASH[v]);
   window.scrollTo({top:0,behavior:reduced?'auto':'smooth'})};
 useEffect(()=>{const onHash=()=>{const v=HASH_VIEW[location.hash.replace('#','')];if(v)setView(v)};
   addEventListener('hashchange',onHash);return()=>removeEventListener('hashchange',onHash)},[]);
 useEffect(()=>{if(!me)return;
   if(view==='admin'&&me.role!=='admin')setView('city');
   if(view==='bookings'&&me.role==='student')setView('city')},[me,view]);
 const level=Math.floor(labTotals.points/250)+1;
 const xpInLevel=labTotals.points%250,xpPct=Math.round(xpInLevel/250*100),xpToNext=250-xpInLevel;
 const tourSteps=[['city','هذه مدينة الورش — موطنك في اللعبة، اختر دورك من الشريط الجانبي'],
  ['city','ادخل أي ورشة واضغط العناصر المضيئة واجمع النقاط والشارات'],
  ['guide','اقلب البطاقات لتعرف نظام الدراسة وافحص أهليتك'],
  ['schools','صفِّ المدارس وقارن بينها قبل أن تختار'],
  ['booking','احجز ورشتك وأصدر بطاقتك وشهادتك']];
 const startTour=()=>{setTour(1);go('city')};
 const navItems=[['city','مدينة الورش','city'],['guide','الدليل','book'],['schools','المدارس','map'],['booking','الحجز','ticket'],
  ...(me&&me.role!=="student"?[['bookings','الحجوزات','layers']]:[]),
  ...(me?.role==="admin"?[['admin','المسؤول','shield']]:[])];
 const viewCls=(v,extra='')=>'view-panel '+(view===v?'view-enter view-active block ':'view-hidden hidden ')+extra;
 return <div className="game-shell min-h-screen text-white">
 <Deferred delay={2500}><Suspense fallback={null}><Background3D performance={perf} reduced={reduced} quality={tier}/></Suspense></Deferred>

 {/* ===== Side dock (RTL: right) ===== */}
 <aside className="dock dock-side fixed right-3 top-3 bottom-3 z-50 w-[92px] max-lg:hidden print:hidden
   flex flex-col items-center gap-1.5 py-3 px-2 rounded-[1.75rem] backdrop-blur-xl bg-slate-900/65
   border border-white/10 shadow-2xl" aria-label="شريط التنقل">
  <button onClick={()=>go('city')} className="dock-logo flex flex-col items-center gap-1 mb-1 group relative"
   aria-label="Warshty ورشتي — مدينة الورش">
   <span className="logo-mark"><Icon n="gear" size={24}/></span>
   <span className="leading-none text-center">
    <span className="block font-black text-[13px]" dir="ltr">Warshty</span>
    <span className="block text-[11px] gradient-text font-bold mt-0.5">ورشتي</span></span>
   <span className="dock-tooltip pointer-events-none absolute right-full top-1/2 -translate-y-1/2 mr-3 whitespace-nowrap rounded-xl bg-slate-900/95 border border-white/15 px-2.5 py-1.5 text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition z-[60] shadow-xl">مدينة الورش — الرئيسية</span>
  </button>
  <span className="dock-divider w-10 border-t border-white/10 my-1" aria-hidden/>
  <nav className="dock-nav flex flex-col items-stretch gap-1 w-full" aria-label="التنقل الرئيسي">
   {navItems.map(([v,label,icon])=>
   <button key={v} onClick={()=>go(v)} aria-current={view===v?'page':undefined}
    className={'dock-btn group relative flex flex-col items-center gap-1 py-2 px-1 rounded-2xl text-[11px] font-bold transition '+
     (view===v?'dock-btn-on bg-cyan-400/20 text-cyan-100 ring-1 ring-cyan-300/50':'text-slate-300 hover:bg-white/10 hover:text-white')}>
    {view===v&&<span className="dock-indicator absolute -right-2 top-1/2 -translate-y-1/2 w-1 h-8 rounded-full bg-cyan-300" aria-hidden/>}
    <Icon n={icon} size={21}/><span className="dock-label leading-none">{label}</span>
    <span className="dock-tooltip pointer-events-none absolute right-full top-1/2 -translate-y-1/2 mr-3 whitespace-nowrap rounded-xl bg-slate-900/95 border border-white/15 px-2.5 py-1.5 text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition z-[60] shadow-xl">{label}</span>
   </button>)}
   <button onClick={()=>setEnginesOpen(o=>!o)} aria-expanded={enginesOpen} aria-haspopup="menu"
    className={'dock-btn dock-btn-engines group relative flex flex-col items-center gap-1 py-2 px-1 rounded-2xl text-[11px] font-bold transition '+
     (enginesOpen?'dock-btn-on bg-amber-400/20 text-amber-100 ring-1 ring-amber-300/50':'text-slate-300 hover:bg-white/10 hover:text-white')}>
    <Icon n="gamepad" size={21}/><span className="dock-label leading-none">المحركات</span>
    <span className="dock-tooltip pointer-events-none absolute right-full top-1/2 -translate-y-1/2 mr-3 whitespace-nowrap rounded-xl bg-slate-900/95 border border-white/15 px-2.5 py-1.5 text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition z-[60] shadow-xl">Godot • PlayCanvas • Unity</span>
   </button>
  </nav>
  <div className="dock-controls mt-auto flex flex-col items-stretch gap-1.5 w-full">
   <span className="dock-divider w-10 border-t border-white/10 my-1 self-center" aria-hidden/>
   <select aria-label="الدور" title="اختر دورك" value={role} onChange={e=>setRole(e.target.value)}
    className="input dock-role !w-full !py-1.5 !px-1 !text-[11px] text-center">
    <option>فني متدرب</option><option>مهندس متدرب</option><option>ولي أمر</option></select>
   <button className={'dock-toggle btn-ghost !py-1.5 !px-1 !text-[11px] justify-center '+(qualityMode!=='auto'?'toggle-on':'')}
    aria-label={qualityModeLabel(qualityMode,tier)} title={qualityModeLabel(qualityMode,tier)+' — اضغط للتبديل'} onClick={cycleQuality}>
    <Icon n="bolt" size={14}/>{qualityMode==='auto'?'جودة تلقائية':qualityModeLabel(qualityMode,tier).replace('الجودة: ','')}</button>
   <button className={'dock-toggle btn-ghost !py-1.5 !px-1 !text-[11px] justify-center '+(reduced?'toggle-on':'')}
    aria-pressed={reduced} title="تقليل الحركة" onClick={()=>setReduced(!reduced)}>
    <Icon n="eye" size={14}/>{reduced?'حركة أقل':'الحركة'}</button>
   <button className="dock-toggle btn-ghost !py-1.5 !px-1 !text-[11px] justify-center" title="جولة تعريفية" onClick={startTour}>
    <Icon n="compass" size={14}/>جولة</button>
   {me&&<div className="dock-user flex flex-col items-center gap-1 pt-1" title={me.name+' — '+me.roleAr+(locked?' • الورشة مقفولة':'')}>
    <span className="avatar-dot" aria-hidden>{(me.name||'؟').trim().charAt(0)}</span>
    <small className="block text-[10px] text-slate-400 leading-none max-w-full truncate">{me.roleAr}</small>
    {locked&&<Icon n="lock" size={13} className="text-rose-300"/>}
   </div>}
   <button className="dock-lang btn-ghost !py-1.5 !px-1 !text-[11px] justify-center" onClick={toggleLang}
    aria-label={lang==='en'?'تبديل اللغة إلى العربية':'تبديل اللغة إلى الإنجليزية'}
    title={lang==='en'?'العربية':'English'}>
    <Icon n="globe" size={14}/><span dir="ltr">{lang==='en'?'عربي':'EN'}</span></button>
   <button className="dock-logout btn-ghost !py-1.5 !px-1 !text-[11px] justify-center !text-rose-200" title="تسجيل الخروج" onClick={logout}>
    <Icon n="logout" size={14}/>خروج</button>
  </div>
 </aside>

 {/* ===== Game HUD (floating top) ===== */}
 <div className="hud hud-top fixed top-3 left-3 right-3 lg:right-[116px] z-40 print:hidden" role="region" aria-label="شريط حالة اللاعب">
  <div className="hud-bar flex items-center gap-3 px-3 py-2 rounded-[1.5rem] backdrop-blur-xl bg-slate-900/60 border border-white/10 shadow-2xl">
   <span className="hud-avatar relative shrink-0">
    <TraineeAvatar size={52}/>
    <span className="hud-level absolute -bottom-1 -left-1 flex items-center gap-0.5 text-[11px] font-black
     bg-amber-400 text-slate-900 rounded-full px-1.5 py-px ring-2 ring-slate-900" title={'المستوى '+level}>
     <Icon n="star" size={11}/>{level}</span>
   </span>
   <span className="hud-identity min-w-0 leading-tight shrink max-w-[180px] max-sm:max-w-[104px]">
    <b className="block truncate">{me?me.name:role}</b>
    <small className="block text-[11px] text-cyan-200 truncate">
     {role}{me?' • '+me.roleAr:''}{locked?' • الورشة مقفولة':''}</small>
    <small className="hud-level-label block text-[11px] text-amber-200 max-sm:hidden">المستوى {level} — باقي {xpToNext} نقطة للمستوى {level+1}</small>
   </span>
   <span className="hud-xp flex-1 min-w-[56px]">
    <span className="flex justify-between text-[10px] text-slate-300 mb-1">
     <span className="flex items-center gap-1"><Icon n="bolt" size={11} className="text-amber-300"/>XP</span>
     <span dir="ltr">{xpInLevel} / 250</span></span>
    <span className="hud-xp-track progress-track progress-gold block" role="progressbar"
     aria-valuenow={xpPct} aria-valuemin="0" aria-valuemax="100" aria-label="تقدم المستوى">
     <i className="hud-xp-fill" style={{width:xpPct+'%'}}/></span>
   </span>
   <span className="hud-stats flex items-center gap-1.5 shrink-0">
    <span className="hud-stat chip" title="النقاط"><Icon n="star" size={13} className="text-amber-300"/><b dir="ltr">{labTotals.points}</b><span className="max-md:hidden">نقطة</span></span>
    <span className="hud-stat chip max-sm:hidden" title="شارات الإتقان"><Icon n="medal" size={13} className="text-amber-300"/><b dir="ltr">{labTotals.badges}/10</b><span className="max-md:hidden">شارة</span></span>
    <span className="hud-stat chip max-sm:hidden" title="الإنجاز الكلي"><Icon n="target" size={13} className="text-cyan-300"/><b dir="ltr">{overall}%</b></span>
    <span className="hud-stat chip max-lg:hidden" title="المهام المنجزة"><Icon n="checkCircle" size={13} className="text-emerald-300"/><b dir="ltr">{totalDone}/{totalTasks}</b><span>مهمة</span></span>
   </span>
   <button className="hud-engines btn-ghost !py-2 !px-2.5 shrink-0" aria-expanded={enginesOpen} aria-haspopup="menu"
    title="محركات اللعبة: Godot وPlayCanvas وUnity" onClick={()=>setEnginesOpen(o=>!o)}>
    <Icon n="gamepad" size={17}/><span className="max-md:hidden">المحركات</span></button>
   <button className="hud-lang btn-ghost !py-2 !px-2.5 shrink-0" onClick={toggleLang}
    aria-label={lang==='en'?'تبديل اللغة إلى العربية':'تبديل اللغة إلى الإنجليزية'}
    title={lang==='en'?'العربية':'English'}>
    <Icon n="globe" size={17}/><span dir="ltr" className="font-black">{lang==='en'?'عربي':'EN'}</span></button>
   <button className="hud-tour btn-ghost !py-2 !px-2.5 shrink-0 lg:hidden" title="جولة تعريفية" onClick={startTour}>
    <Icon n="compass" size={17}/></button>
   <button className="hud-logout btn-ghost !py-2 !px-2.5 shrink-0 lg:hidden !text-rose-200" title="تسجيل الخروج" onClick={logout}>
    <Icon n="logout" size={17}/></button>
  </div>
  {/* mobile role/perf/reduced strip */}
  <div className="hud-mobile-controls lg:hidden flex gap-1.5 mt-1.5">
   <select aria-label="الدور" value={role} onChange={e=>setRole(e.target.value)}
    className="input !w-auto flex-1 !py-1.5 !text-xs backdrop-blur-xl bg-slate-900/60">
    <option>فني متدرب</option><option>مهندس متدرب</option><option>ولي أمر</option></select>
   <button className={'btn-ghost !py-1.5 !text-xs backdrop-blur-xl bg-slate-900/60 '+(qualityMode!=='auto'?'toggle-on':'')}
    aria-label={qualityModeLabel(qualityMode,tier)} onClick={cycleQuality}><Icon n="bolt" size={13}/>{qualityModeLabel(qualityMode,tier)}</button>
   <button className={'btn-ghost !py-1.5 !text-xs backdrop-blur-xl bg-slate-900/60 '+(reduced?'toggle-on':'')}
    aria-pressed={reduced} onClick={()=>setReduced(!reduced)}><Icon n="eye" size={13}/>حركة أقل</button>
  </div>
 </div>

 {/* ===== Engines menu ===== */}
 {enginesOpen&&<div className="engines-menu portal-panel fixed z-[60] bottom-24 inset-x-4 sm:inset-x-auto sm:left-4 sm:w-80
   lg:left-auto lg:right-[116px] lg:bottom-4 rounded-[1.75rem] p-4 backdrop-blur-xl bg-slate-900/85
   border border-amber-300/30 shadow-2xl view-enter" role="menu" aria-label="محركات اللعبة">
  <div className="flex items-center gap-2.5 mb-3">
   <IconBadge n="gamepad" size={20}/>
   <div className="leading-tight"><b className="block">محركات اللعبة</b>
   <small className="block text-slate-400 text-xs">افتح نسخة الورشة على المحرك الذي تفضّله</small></div>
   <button className="btn-ghost !p-1.5 mr-auto" aria-label="إغلاق قائمة المحركات" onClick={()=>setEnginesOpen(false)}>
    <Icon n="close" size={16}/></button>
  </div>
  <div className="space-y-2">{ENGINES.map(([name,desc,href,icon])=>
   <a key={name} href={href} target="_blank" rel="noreferrer" role="menuitem"
    className="engine-link flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-cyan-400/15 hover:border-cyan-300/40 transition">
    <IconBadge n={icon} size={20}/>
    <span className="leading-tight min-w-0"><b className="block" dir="ltr">{name}</b>
     <small className="block text-slate-400 text-xs mt-0.5">{desc}</small></span>
    <Icon n="rocket" size={16} className="mr-auto text-cyan-300"/>
   </a>)}</div>
 </div>}

 {/* ===== Stage: one view at a time ===== */}
 <main className="game-stage relative z-10 px-3 sm:px-5 lg:pr-[116px] pt-[176px] lg:pt-[104px] pb-32 lg:pb-8">
  <div aria-hidden={view!=='city'} className={viewCls('city','city-stage portal-city w-full')}>
   <Suspense fallback={<Skeleton label="جارٍ تجهيز الردهة…" h="520px"/>}><LobbyHero navItems={navItems} view={view} go={go} totals={labTotals}
    level={level} role={role} reduced={reduced} quality={tier}/></Suspense>
   <Deferred delay={1800} fallback={<Skeleton label="جارٍ تجهيز مدينة الورش…"/>}><Suspense fallback={<Skeleton label="جارٍ تجهيز مدينة الورش…"/>}><CityLab performance={perf} reduced={reduced} onProgress={setLabTotals} quality={tier} onFps={onFps}/></Suspense></Deferred>
  </div>
 <section id="guide" aria-hidden={view!=='guide'} className={viewCls('guide','portal-panel portal-glass relative rounded-[2rem] p-4 sm:p-7 backdrop-blur-xl bg-slate-900/55 border border-white/10 shadow-2xl max-w-6xl mx-auto w-full')}>
  <SectionHead icon="book" kicker="قبل أن تختار" title="الدليل الشامل لمدارس التكنولوجيا التطبيقية"
   sub="أربع بطاقات تلخص الصورة كلها — اضغط أي بطاقة لقلبها وقراءة التفاصيل."/>
  <div className="grid md:grid-cols-4 max-md:grid-cols-1 sm:grid-cols-2 gap-4">
   {GUIDE.map(g=><Flip key={g[0]} {...{title:g[0],icon:g[1],body:g[2]}}/>)}</div>
  <div className="glass panel-card rounded-[2rem] p-6 mt-6">
   <div className="flex items-center gap-3 flex-wrap">
    <IconBadge n="checkCircle" size={22}/>
    <div><h3 className="font-black text-xl leading-7">فاحص الأهلية السريع</h3>
    <p className="text-slate-400 text-sm">أدخل مجموعك وسنّك وسنعرض لك المدارس المناسبة استرشاديًا.</p></div>
   </div>
   <div className="flex gap-3 flex-wrap mt-5 items-end">
    <Field label="مجموع الإعدادية"><input className="input !w-44" type="number" placeholder="مثال: 240" value={score} onChange={e=>setScore(e.target.value)}/></Field>
    <Field label="السن"><input className="input !w-32" type="number" placeholder="مثال: 15" value={age} onChange={e=>setAge(e.target.value)}/></Field>
    <button className="btn-primary !py-3" onClick={()=>setElig(eligibility(score,age))}><Icon n="search" size={16}/>افحص أهليتي</button></div>
   {elig&&<div className={'result-panel mt-5 '+(elig.ok?'result-ok':'result-warn')} role="status">
    <p className={'flex items-center gap-2 font-bold '+(elig.ok?'text-emerald-200':'text-amber-200')}>
     <Icon n={elig.ok?'checkCircle':'alert'} size={19}/>{elig.msg}</p>
    {elig.schools.length>0&&<div className="flex gap-2 flex-wrap mt-3">{elig.schools.map(s=>
     <span key={s.id} className="chip"><Icon n="school" size={14} className="text-cyan-300"/>{s.name}</span>)}</div>}
    <p className="text-xs text-slate-400 mt-3">حدود استرشادية من محتوى المنصة، والتنسيق الرسمي يتغير كل سنة.</p></div>}
  </div></section>

 <section id="schools" aria-hidden={view!=='schools'} className={viewCls('schools','portal-panel portal-glass relative rounded-[2rem] p-4 sm:p-7 backdrop-blur-xl bg-slate-900/55 border border-white/10 shadow-2xl max-w-6xl mx-auto w-full')}>
  <SectionHead icon="map" kicker="اختر طريقك" title="خريطة التخصصات والمدارس"
   sub="صفِّ حسب القطاع أو المحافظة، وقارن بين مدرستين أو ثلاث قبل ما تحجز ورشتك."/>
  <div className="glass panel-card rounded-[2rem] p-4 mb-5 flex gap-2 flex-wrap items-center">
   <div className="flex gap-2 flex-wrap" role="group" aria-label="تصنيف المدارس">
    {['الكل','اتصالات','صناعة','تجارة','متخصصة'].map(c=>
     <button key={c} onClick={()=>setCat(c)} aria-pressed={cat===c}
      className={'filter-chip '+(cat===c?'filter-chip-on':'')}>{c}</button>)}
   </div>
   <span className="search-wrap mr-auto max-md:mr-0 max-md:w-full">
    <Icon n="search" size={16} className="search-icon"/>
    <input className="input !w-64 max-md:!w-full" placeholder="ابحث مدرسة أو تخصص…" value={q} onChange={e=>setQ(e.target.value)}/></span>
   <select className="input !w-44 max-md:!w-full" aria-label="المحافظة" value={gov} onChange={e=>setGov(e.target.value)}>
    <option value="">كل المحافظات</option>{GOVS.map(g=><option key={g}>{g}</option>)}</select>
   <span className="chip"><Icon n="school" size={14} className="text-cyan-300"/>{schools.length} مدرسة</span>
  </div>
  {schools.length===0?<div className="glass panel-card rounded-[2rem] p-10 text-center">
    <IconBadge n="search" size={28} className="mx-auto"/>
    <p className="font-bold text-lg mt-4">لا نتائج مطابقة</p>
    <p className="text-slate-400 text-sm mt-1">جرّب كلمة أخرى أو أعد ضبط عوامل التصفية.</p></div>:
  <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-4">{schools.map(s=>{
    const picked=compare.includes(s.id);
    return <article key={s.id} className={'glass card3d school-card rounded-[1.75rem] p-5 '+(picked?'school-card-on':'')}>
    <div className="flex items-center justify-between gap-2">
     <span className="chip chip-accent">{s.cat}</span>
     <span className="chip" title="حد استرشادي"><Icon n="target" size={14} className="text-amber-300"/>{s.min} درجة</span></div>
    <h3 className="font-black text-lg mt-4 leading-8">{s.name}</h3>
    <div className="mt-3 space-y-2.5 text-sm text-slate-300">
     <p className="meta-row"><Icon n="wrench" size={15} className="text-cyan-300"/><span><small className="meta-label">التخصص</small>{s.spec}</span></p>
     <p className="meta-row"><Icon n="pin" size={15} className="text-cyan-300"/><span><small className="meta-label">المكان</small>{s.gov}</span></p>
     <p className="meta-row"><Icon n="users" size={15} className="text-cyan-300"/><span><small className="meta-label">الشريك الصناعي</small>{s.partner}</span></p>
    </div>
    <button aria-pressed={picked}
     className={(picked?'btn-primary':'btn-ghost')+' mt-5 w-full'}
     onClick={()=>setCompare(c=>c.includes(s.id)?c.filter(x=>x!==s.id):[...c.slice(-2),s.id])}>
     <Icon n={picked?'check':'scale'} size={16}/>{picked?'في المقارنة — اضغط للإزالة':'أضف للمقارنة'}</button>
   </article>})}</div>}
  {compare.length>1&&<div className="glass panel-card rounded-[2rem] p-5 mt-6 overflow-x-auto">
   <div className="flex items-center gap-3 mb-4"><IconBadge n="scale" size={20}/>
    <h3 className="font-black text-lg">مقارنة المدارس</h3>
    <span className="chip mr-auto">{compare.length} مدارس</span></div>
   <table className="w-full text-sm compare-table"><thead><tr><th className="th">وجه المقارنة</th>
    {compare.map(id=><th className="th" key={id}>{SCHOOLS.find(s=>s.id===id).name}</th>)}</tr></thead>
   <tbody>{[['التخصص','spec'],['المكان','gov'],['الشريك','partner'],['الحد الاسترشادي','min']].map(r=>
    <tr key={r[1]}><td className="td font-bold text-slate-300">{r[0]}</td>
     {compare.map(id=><td className="td" key={id}>{SCHOOLS.find(s=>s.id===id)[r[1]]}</td>)}</tr>)}</tbody></table></div>}
 </section>

 <section id="booking" aria-hidden={view!=='booking'} className={viewCls('booking','portal-panel portal-glass relative rounded-[2rem] p-4 sm:p-7 backdrop-blur-xl bg-slate-900/55 border border-white/10 shadow-2xl max-w-6xl mx-auto w-full')}>
  <SectionHead icon="ticket" kicker="خطوتك التالية" title="حجز الورشة وإصدار الشهادة التجريبية"
   sub="نموذج تسجيل الورشة نفسه: بيانات الطالب والمدرسة والقسم والورشة والمدرسين القائمين وولي الأمر، وتظهر كلها على بطاقة الدخول والشهادة."/>
  <div className="grid lg:grid-cols-2 gap-5 items-start">
   <form onSubmit={book} noValidate className="glass panel-card rounded-[2rem] p-6 space-y-4">
    <div className="flex items-center gap-3 pb-4 border-b border-white/10">
     <IconBadge n="clipboard" size={22}/>
     <div><h3 className="font-black text-lg leading-7">بيانات تسجيل الورشة</h3>
     <p className="text-slate-400 text-sm">الحقول المعلّمة بـ * إلزامية لإصدار البطاقة.</p></div>
     <span className="chip mr-auto"><Icon n="lock" size={13} className="text-emerald-300"/>على جهازك فقط</span>
    </div>
    <Field label="اسم الطالب *" error={formErrors.name}><input className="input" placeholder="اسم الطالب بالكامل" value={form.name} onChange={e=>setF('name',e.target.value)}/></Field>
    <Field label="اسم المدرسة *" error={formErrors.school}><input className="input" placeholder="اسم المدرسة" value={form.school} onChange={e=>setF('school',e.target.value)}/></Field>
    <div className="grid md:grid-cols-2 gap-3">
     <Field label="القسم *" error={formErrors.department}><select className="input" value={form.department} onChange={e=>setF('department',e.target.value)}>{DEPARTMENTS.map(d=><option key={d}>{d}</option>)}</select></Field>
     <Field label="الورشة *" error={formErrors.workshop}><select className="input" value={form.workshop} onChange={e=>setF('workshop',e.target.value)}>
      {Object.values(WORKSHOPS).map(w=><option key={w.id} value={w.name}>{w.name}</option>)}</select></Field>
     <Field label="الصف الدراسي *" error={formErrors.grade}><select className="input" value={form.grade} onChange={e=>setF('grade',e.target.value)}>{GRADES.map(g=><option key={g}>{g}</option>)}</select></Field>
     <Field label="المحافظة *" error={formErrors.gov}><select className="input" value={form.gov} onChange={e=>setF('gov',e.target.value)}>{GOVS.map(g=><option key={g}>{g}</option>)}</select></Field>
    </div>
    <Field label="المدرسون القائمون على الورشة *" error={formErrors.supervisors}>
     <textarea className="input" rows="2" placeholder="اسم مدرس أو أكثر، افصل بينهم بفاصلة" value={form.supervisors} onChange={e=>setF('supervisors',e.target.value)}/></Field>
    <div className="grid md:grid-cols-2 gap-3">
     <Field label="اسم ولي الأمر *" error={formErrors.guardianName}><input className="input" placeholder="اسم ولي الأمر" value={form.guardianName} onChange={e=>setF('guardianName',e.target.value)}/></Field>
     <Field label="هاتف ولي الأمر *" error={formErrors.guardianPhone}><input className="input" dir="ltr" inputMode="tel" placeholder="01012345678" value={form.guardianPhone} onChange={e=>setF('guardianPhone',e.target.value)}/></Field>
    </div>
    <div className="grid md:grid-cols-2 gap-3">
     <Field label="نوع الجهاز" error={formErrors.device}><select className="input" value={form.device} onChange={e=>setF('device',e.target.value)}>
      <option>موبايل</option><option>تابلت</option><option>كمبيوتر</option><option>نظارة VR</option></select></Field>
     <Field label="موعد الورشة القادم"><select className="input" value={form.slot} onChange={e=>setF('slot',e.target.value)}>
      <option value="">أقرب موعد</option>{slots.map(s=><option key={s} value={s}>{new Date(s).toLocaleString(localeFor(lang))}</option>)}</select></Field>
    </div>
    {me?.role==="parent"
     ?<p className="result-panel result-warn flex items-center gap-2 text-amber-200 text-sm">
       <Icon n="users" size={17}/>حساب ولي الأمر للمتابعة فقط: تظهر بطاقات وحجوزات ابنك في قسم الحجوزات بالأسفل.</p>
     :<button className="btn-primary w-full !py-3.5 !text-base"><Icon n="ticket" size={19}/>أصدر بطاقة دخول الورشة الرقمية 3D</button>}
    <p className="text-xs text-slate-400 flex items-center gap-1.5"><Icon n="shield" size={13}/>تُحفظ بيانات الحجز والبطاقة على جهازك فقط.</p>
   </form>
   <div>{pass?<div className="space-y-4">
     <div className="pass3d pass-card rounded-[2rem] p-6 border border-cyan-300/40 relative overflow-hidden">
      <div className="pass-glow" aria-hidden/>
      <div className="relative">
       <div className="flex items-center justify-between gap-3 flex-wrap">
        <span className="flex items-center gap-2.5">
         <span className="logo-mark logo-mark-sm"><Icon n="gear" size={18}/></span>
         <span className="leading-tight"><b className="block text-sm" dir="ltr">3D WORKSHOP PASS</b>
         <small className="block text-cyan-200 text-xs">Warshty ورشتي • بطاقة دخول الورشة</small></span></span>
        <span className="chip chip-accent"><Icon n="checkCircle" size={14}/>بطاقة صالحة</span>
       </div>
       <h3 className="text-4xl font-black mt-6 leading-tight">{pass.name}</h3>
       <p className="text-cyan-100/90 mt-1 flex items-center gap-2 flex-wrap">
        <span className="chip">{pass.role}</span><span className="chip">{pass.grade||'—'}</span>
        <span className="chip"><Icon n="wrench" size={13}/>{pass.workshop||pass.spec}</span></p>
       <div className="grid sm:grid-cols-2 gap-x-5 gap-y-3.5 mt-6">
        <Detail icon="school" label="المدرسة" value={pass.school||'—'}/>
        <Detail icon="puzzle" label="القسم" value={pass.department||'—'}/>
        <Detail icon="presentation" label="المدرسون القائمون" value={(pass.supervisors||[]).join('، ')||'—'}/>
        <Detail icon="users" label="ولي الأمر" value={<>{pass.guardianName||'—'}{pass.guardianPhone?<span dir="ltr"> • {pass.guardianPhone}</span>:null}</>}/>
        <Detail icon="pin" label="المحافظة والجهاز" value={`${pass.gov} • ${pass.device}`}/>
        <Detail icon="clock" label="موعد الورشة" value={new Date(pass.slot).toLocaleString(localeFor(lang))}/>
       </div>
       <div className="pass-perforation" aria-hidden/>
       <div className="flex items-end justify-between gap-4 flex-wrap">
        <div><small className="block text-[11px] tracking-widest text-slate-400">كود الدخول</small>
         <p className="font-mono text-3xl font-bold tracking-[.2em] mt-1" dir="ltr">{pass.code}</p></div>
        <div className="qr" aria-hidden>{Array.from({length:81}).map((_,i)=><span key={i} className={(i*7+pass.code.charCodeAt(i%pass.code.length))%3?'bg-white':'bg-transparent'}/>)}</div>
       </div>
      </div>
     </div>
     <div className="certificate glass rounded-[2rem] p-7 text-center relative overflow-hidden">
      <span className="cert-corner cert-corner-a" aria-hidden/><span className="cert-corner cert-corner-b" aria-hidden/>
      <IconBadge n="medal" size={34} className="icon-badge-gold mx-auto"/>
      <p className="section-kicker mt-4">Warshty ورشتي</p>
      <h3 className="font-black text-2xl mt-1">شهادة إتمام ورشة تجريبية</h3>
      <div className="cert-rule" aria-hidden/>
      <p className="text-slate-300 leading-9">تشهد Warshty ورشتي بأن <b className="text-white">{pass.name}</b> ({pass.grade||'—'}) من <b className="text-white">{pass.school||'—'}</b>، {pass.department||'—'}، أنجز {totalDone} من {totalTasks} مهمة في مدينة الورش وحقق {labTotals.badges} شارة إتقان ({overall}%)، وورشته المحجوزة {pass.workshop||pass.spec}، بإشراف {(pass.supervisors||[]).join('، ')||'المدرسين القائمين على الورشة'}، وولي أمره {pass.guardianName||'—'}.</p>
      <div className="max-w-md mx-auto mt-5">
       <div className="flex justify-between text-xs text-slate-400 mb-1.5"><span>إنجاز مهام مدينة الورش</span><b className="text-amber-200">{overall}%</b></div>
       <div className="progress-track progress-gold"><i style={{width:overall+'%'}}/></div>
      </div>
      {overall<100
       ?<p className="text-amber-300 text-sm mt-4 flex items-center justify-center gap-2"><Icon n="spark" size={15}/>أكمل باقي المهام داخل المختبر لتصل الشهادة إلى 100%.</p>
       :<p className="text-emerald-300 text-sm mt-4 flex items-center justify-center gap-2"><Icon n="trophy" size={15}/>أنجزت كل المهام — شهادة كاملة 100%.</p>}
     </div>
     <div className="flex gap-2">
      <button className="btn-primary flex-1 !py-3" onClick={sharePass}><Icon n="share" size={17}/>مشاركة / نسخ البطاقة</button>
      <button className="btn-ghost flex-1 !py-3" onClick={()=>print()}><Icon n="printer" size={17}/>طباعة</button></div>
    </div>:<div className="glass panel-card rounded-[2rem] p-8 text-center">
     <IconBadge n="ticket" size={34} className="mx-auto"/>
     <h3 className="font-black text-xl mt-5">ستظهر بطاقتك وشهادتك هنا</h3>
     <p className="text-slate-300 leading-8 mt-2 max-w-md mx-auto">املأ نموذج الورشة وستظهر بطاقة الدخول ثلاثية الأبعاد وشهادتك هنا فورًا ببيانات المدرسة والقسم والورشة والمدرسين القائمين وولي الأمر.</p>
     <ol className="text-right max-w-sm mx-auto mt-6 space-y-2.5 text-sm text-slate-300">
      {['اكتب بيانات الطالب والمدرسة والقسم','اختر الورشة وموعدها والمدرسين القائمين','اضغط إصدار البطاقة وشاركها أو اطبعها'].map((t,i)=>
      <li key={t} className="flex items-center gap-3">
       <span className="step-dot">{i+1}</span>{t}</li>)}
     </ol></div>}
   </div></div></section>

 {me&&me.role!=='student'&&<section id="bookings" aria-hidden={view!=='bookings'} className={viewCls('bookings','portal-panel portal-glass relative rounded-[2rem] p-4 sm:p-7 backdrop-blur-xl bg-slate-900/55 border border-white/10 shadow-2xl max-w-6xl mx-auto w-full')}>
  <SectionHead icon="layers" kicker="متابعة الحجوزات"
   title={me.role==='parent'?'بطاقات وحجوزات ابني':'حجوزات الورشة'}
   sub={bookings.length?`لديك ${bookings.length} حجز مسجل ببطاقات دخول جاهزة.`:'سيظهر كل حجز جديد هنا ببطاقته وبياناته كاملة.'}/>
  {bookings.length===0?<div className="glass panel-card rounded-[2rem] p-10 text-center">
    <IconBadge n="ticket" size={28} className="mx-auto"/>
    <p className="font-bold text-lg mt-4">لا حجوزات بعد</p>
    <p className="text-slate-400 text-sm mt-1">ستظهر أول بطاقة دخول تصدرها هنا فورًا.</p></div>:
  <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-4">{bookings.map(b=>
   <article key={b.id} className="glass card3d booking-card rounded-[1.75rem] p-5">
    <div className="flex items-center gap-3">
     <span className="avatar-dot avatar-lg" aria-hidden>{(b.pass.name||'؟').trim().charAt(0)}</span>
     <div className="min-w-0"><b className="block truncate">{b.pass.name}</b>
      <small className="block text-slate-400">{b.pass.grade||''}{b.pass.school?' • '+b.pass.school:''}</small></div>
     <span className="chip chip-accent mr-auto"><Icon n="ticket" size={13}/>محجوز</span></div>
    <div className="mt-4 space-y-2.5 text-sm text-slate-300">
     <p className="meta-row"><Icon n="puzzle" size={15} className="text-cyan-300"/><span><small className="meta-label">القسم</small>{b.pass.department||'—'}</span></p>
     <p className="meta-row"><Icon n="wrench" size={15} className="text-cyan-300"/><span><small className="meta-label">الورشة</small>{b.pass.workshop||b.pass.spec}</span></p>
     <p className="meta-row"><Icon n="presentation" size={15} className="text-cyan-300"/><span><small className="meta-label">المدرسون القائمون</small>{(b.pass.supervisors||[]).join('، ')||'—'}</span></p>
     <p className="meta-row"><Icon n="users" size={15} className="text-cyan-300"/><span><small className="meta-label">ولي الأمر</small>{b.pass.guardianName||'—'} {b.pass.guardianPhone||''}</span></p>
     <p className="meta-row"><Icon n="clock" size={15} className="text-cyan-300"/><span><small className="meta-label">الموعد</small>{new Date(b.pass.slot).toLocaleString(localeFor(lang))}</span></p>
    </div>
    <div className="pass-perforation" aria-hidden/>
    <p className="flex items-center justify-between"><small className="text-[11px] tracking-widest text-slate-400">كود الدخول</small>
     <span className="font-mono font-bold tracking-[.18em] text-cyan-200" dir="ltr">{b.pass.code}</span></p>
   </article>)}</div>}
 </section>}

  {me?.role==='admin'&&<div aria-hidden={view!=='admin'}
   className={viewCls('admin','portal-panel portal-glass relative rounded-[2rem] p-4 sm:p-7 backdrop-blur-xl bg-slate-900/55 border border-white/10 shadow-2xl max-w-6xl mx-auto w-full')}>
   <AdminPanel locked={locked} setLocked={setLocked} lang={lang}/></div>}
 </main>

 {/* ===== Mobile bottom nav ===== */}
 <nav className="mobile-nav fixed bottom-3 inset-x-3 z-50 lg:hidden print:hidden flex items-stretch justify-around gap-1
  px-2 py-2 rounded-[1.5rem] backdrop-blur-xl bg-slate-900/75 border border-white/10 shadow-2xl" aria-label="التنقل الرئيسي">
  {navItems.map(([v,label,icon])=>
  <button key={v} onClick={()=>go(v)} aria-current={view===v?'page':undefined}
   className={'mobile-nav-btn flex flex-col items-center gap-0.5 flex-1 py-1.5 px-1 rounded-2xl text-[11px] font-bold transition '+
    (view===v?'mobile-nav-btn-on bg-cyan-400/20 text-cyan-100 ring-1 ring-cyan-300/50':'text-slate-300')}>
   <Icon n={icon} size={20}/><span className="leading-none">{label}</span>
  </button>)}
  <button onClick={()=>setEnginesOpen(o=>!o)} aria-expanded={enginesOpen} aria-haspopup="menu"
   className={'mobile-nav-btn flex flex-col items-center gap-0.5 flex-1 py-1.5 px-1 rounded-2xl text-[11px] font-bold transition '+
    (enginesOpen?'mobile-nav-btn-on bg-amber-400/20 text-amber-100 ring-1 ring-amber-300/50':'text-slate-300')}>
   <Icon n="gamepad" size={20}/><span className="leading-none">المحركات</span>
  </button>
 </nav>

 {tour>0&&<div className="tour-card fixed bottom-24 lg:bottom-6 inset-x-4 z-[70] max-w-md mx-auto glass panel-card rounded-[1.75rem] p-5 text-center shadow-2xl view-enter" role="dialog" aria-label="جولة تعريفية">
   <IconBadge n="compass" size={22} className="mx-auto"/>
   <p className="font-bold text-lg mt-3">{tourSteps[tour-1][1]}</p>
   <div className="flex justify-center gap-1.5 mt-3" aria-hidden>
    {tourSteps.map((_,i)=><span key={i} className={'tour-dot '+(i===tour-1?'tour-dot-on':'')}/>)}</div>
   <p className="text-xs text-slate-400 mt-2">{tour} / {tourSteps.length}</p>
   <div className="flex gap-2 mt-4"><button className="btn-ghost flex-1" onClick={()=>setTour(0)}>إنهاء</button>
   <button className="btn-primary flex-1" onClick={()=>{if(tour>=tourSteps.length)setTour(0);else{go(tourSteps[tour][0]);setTour(tour+1)}}}>
     {tour>=tourSteps.length?'انتهينا':'التالي'}</button></div></div>}
 </div>
}
function Flip({title,icon,body}){const [f,setF]=useState(false);
 return <button onClick={()=>setF(!f)} aria-pressed={f} aria-label={title+' — اضغط للقلب'} className="flip h-60 text-right w-full">
  <span className={'flip-inner '+(f?'flipped':'')}>
   <span className="flip-face glass guide-card">
    <IconBadge n={icon} size={32} className="guide-badge"/>
    <b className="text-2xl mt-5 leading-9">{title}</b>
    <small className="chip mt-4"><Icon n="rotate" size={13} className="text-cyan-300"/>اضغط للقلب</small></span>
   <span className="flip-face flip-back glass guide-card">
    <span className="flex items-center gap-2.5 self-start">
     <span className="detail-icon"><Icon n={icon} size={16}/></span>
     <b className="text-cyan-200 text-lg">{title}</b></span>
    <span className="mt-4 space-y-2.5 self-stretch text-right">
     {body.split(' • ').map(part=><span key={part} className="flex items-start gap-2 leading-7">
      <Icon n="check" size={15} className="text-emerald-300 mt-1.5"/>{part}</span>)}
    </span>
    <small className="chip mt-auto"><Icon n="rotate" size={13}/>اضغط للرجوع</small></span>
  </span></button>}

function Field({label,error,children}){
 return <label className="block">
  <span className="field-label">{label}</span>{children}
  {error&&<span className="field-error" role="alert"><Icon n="alert" size={14}/>{error}</span>}
 </label>}

const ROLE_OPTS=[['teacher','معلم'],['student','طالب'],['parent','ولي أمر']];
function AdminPanel({locked,setLocked,lang='ar'}){
 const [users,setUsers]=useState([]),[counts,setCounts]=useState({}),[q,setQ]=useState(''),[roleF,setRoleF]=useState('');
 const [form,setForm]=useState({username:'',name:'',password:'',role:'student',school:'',department:'',workshop:'',grade:'',phone:'',email:''});
 const [msg,setMsg]=useState(null),[edit,setEdit]=useState(null);
 const [formErrors,setFormErrors]=useState({}),[creating,setCreating]=useState(false);
 const [devices,setDevices]=useState([]),[codesLeft,setCodesLeft]=useState(0),[newCodes,setNewCodes]=useState(null);
 const [allowed,setAllowed]=useState([]),[allowForm,setAllowForm]=useState({email:'',role:'student'});
 const loadAllowed=async()=>{const d=await fetch('/api/admin/allowed-emails').then(r=>r.json()).catch(()=>({}));setAllowed(d.allowedEmails||[])};
 useEffect(()=>{loadAllowed()},[]);
 const loadDevices=async()=>{const d=await fetch('/api/admin/devices').then(r=>r.json()).catch(()=>({}));
   setDevices(d.devices||[]);setCodesLeft(d.recoveryCodesRemaining||0)};
 useEffect(()=>{loadDevices()},[]);
 const load=async()=>{const d=await fetch(`/api/admin/users?q=${encodeURIComponent(q)}&role=${roleF}`).then(r=>r.json()).catch(()=>({}));
   setUsers(d.users||[]);setCounts(d.counts||{});if(d.locked!==undefined)setLocked(d.locked)};
 useEffect(()=>{load()},[q,roleF]);
 const api=async(url,method,body)=>{try{
   const r=await fetch(url,{method,headers:{'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
   const d=await r.json().catch(()=>({}));
   if(!r.ok){setMsg({ok:false,text:d.error||Object.values(d.errors||{}).join(' • ')||'حدث خطأ، حاول مرة أخرى'});
     if(d.errors)setFormErrors(d.errors);return null}
   setMsg({ok:true,text:'تم بنجاح'});return d}
  catch{setMsg({ok:false,text:'تعذّر الاتصال بالخادم، تحقق من الإنترنت وحاول مرة أخرى'});return null}};
 const create=async e=>{e.preventDefault();if(creating)return;
   const payload={...form,username:form.username.trim().toLowerCase(),name:form.name.trim()};
   const errs={};
   if(!/^[a-z0-9._@-]{3,40}$/.test(payload.username))
     errs.username='اسم المستخدم من 3 إلى 40 حرفًا إنجليزيًا صغيرًا أو أرقامًا أو . _ - فقط، دون مسافات أو حروف عربية';
   if(!payload.name)errs.name='اكتب اسم صاحب الحساب';
   if(form.password.length<8)errs.password='كلمة المرور 8 أحرف على الأقل';
   setFormErrors(errs);
   if(Object.keys(errs).length){setMsg({ok:false,text:'راجع الحقول المعلّمة بالأحمر بالأسفل'});return}
   setCreating(true);
   const d=await api('/api/admin/users','POST',payload);
   setCreating(false);
   if(d){setFormErrors({});
     setMsg({ok:true,text:`تم إنشاء حساب ${d.user.name} (@${d.user.username}) بدور ${d.user.roleAr} بنجاح`});
     setForm(f=>({...f,username:'',name:'',password:'',phone:'',email:''}));
     setQ('');setRoleF('');load()}};
 const toggleLock=async()=>{const d=await api('/api/admin/lock','POST',{locked:!locked});if(d)setLocked(d.locked)};
 const setF=(k,v)=>{setForm(f=>({...f,[k]:v}));setFormErrors(e=>({...e,[k]:undefined}))};
 return <section id="admin" className="scroll-mt-32">
  <SectionHead icon="shield" kicker="تحكم كامل" title="لوحة المسؤول — حسابات Warshty"
   sub="أنت وحدك من ينشئ حسابات المستخدمين ويختار المعلم أو الطالب أو ولي الأمر، ويمكنك قفل أي حساب أو الورشة كلها في أي وقت."/>
  <div className="grid grid-cols-4 max-md:grid-cols-2 gap-3 mb-5">
   {[['shield',counts.admin||0,'مسؤول'],['presentation',counts.teacher||0,'معلمون'],
     ['gradCap',counts.student||0,'طلاب'],['users',counts.parent||0,'أولياء أمور']].map(([icon,value,label])=>
   <div key={label} className="stat-card glass">
    <div className="flex items-center justify-between gap-2"><IconBadge n={icon} size={20}/>
     <b className="stat-value" dir="ltr">{value}</b></div>
    <p className="text-slate-300 text-sm mt-3">{label}</p></div>)}
  </div>
  <div className={'glass panel-card rounded-[2rem] p-5 mb-5 flex items-center gap-4 flex-wrap '+(locked?'lock-banner-on':'')}>
   <IconBadge n={locked?'lock':'unlock'} size={24} className={locked?'icon-badge-rose':'icon-badge-green'}/>
   <div className="min-w-0">
    <b className={'block text-lg '+(locked?'text-rose-200':'text-emerald-200')}>
     {locked?'الورشة مقفولة — المسؤول فقط يدخل':'الورشة مفتوحة للمستخدمين'}</b>
    <small className="block text-slate-400">{locked?'لن تتمكن بقية الحسابات من الدخول حتى تفتح الورشة.':'يمكن لجميع الحسابات المفعّلة الدخول والعمل بصورة طبيعية.'}</small>
   </div>
   <span className={'status-pill '+(locked?'status-off':'status-on')}><span className="status-dot" aria-hidden/>{locked?'مقفولة':'مفتوحة'}</span>
   <button className={(locked?'btn-primary':'btn-ghost')+' mr-auto'} onClick={toggleLock}>
    <Icon n={locked?'unlock':'lock'} size={16}/>{locked?'فتح الورشة':'قفل الورشة كلها'}</button>
   {msg&&<span className={'chip '+(msg.ok?'chip-ok':'chip-err')} role="status">
    <Icon n={msg.ok?'checkCircle':'alert'} size={15}/>{msg.text}</span>}
  </div>
  <div className="glass panel-card rounded-[2rem] p-6 mb-5">
   <div className="flex items-center gap-3 flex-wrap">
    <IconBadge n="phone" size={22}/>
    <div><b className="block text-lg">أجهزة المسؤول المرتبطة</b>
    <p className="text-slate-400 text-sm leading-7">دخول المسؤول من أجهزتك المرتبطة فقط، حتى لو عرف أحد كلمة المرور.</p></div>
    <span className="chip mr-auto"><Icon n="key" size={14} className="text-amber-300"/>
     أكواد الاسترداد المتبقية: {codesLeft} (كل كود مرة واحدة لإضافة جهاز جديد)</span>
   </div>
   <div className="space-y-2.5 mt-5">{devices.map(d=>
    <div key={d.id} className={'device-row '+(d.current?'device-row-current':'')}>
     <span className="detail-icon"><Icon n={d.current?'checkCircle':'monitor'} size={17}/></span>
     <span className="min-w-0"><b className="block truncate">{d.label}</b>
      <small className="block text-slate-400">اتربط {new Date(d.createdAt).toLocaleDateString(localeFor(lang))} • آخر دخول {new Date(d.lastSeenAt).toLocaleString(localeFor(lang))}</small></span>
     {d.current
      ?<span className="chip chip-ok mr-auto"><span className="live-dot" aria-hidden/>جهازك الحالي</span>
      :<button className="btn-ghost !py-1.5 !text-rose-300 mr-auto" onClick={async()=>{
        if(confirm(tr(`إلغاء ربط ${d.label}؟ لن يتمكن من الدخول كمسؤول مرة أخرى.`,`Unlink ${d.label}? It will no longer be able to sign in as admin.`,lang))){
          const r=await api(`/api/admin/devices/${d.id}`,'DELETE');if(r)loadDevices()}}}>
        <Icon n="trash" size={15}/>إلغاء ربط الجهاز</button>}
    </div>)}</div>
   <button className="btn-ghost mt-5" onClick={async()=>{
     const pw=prompt(tr('كلمة مرور المسؤول لتوليد أكواد استرداد جديدة (ستُلغى القديمة)','Admin password to generate new recovery codes (old ones will be revoked)',lang));
     if(!pw)return;const d=await api('/api/admin/devices/recovery-codes','POST',{password:pw});
     if(d){setNewCodes(d.recoveryCodes);loadDevices()}}}>
    <Icon n="key" size={16}/>توليد أكواد استرداد جديدة</button>
   {newCodes&&<div className="result-panel result-ok mt-5">
     <b className="flex items-center gap-2 text-cyan-100"><Icon n="key" size={17}/>احفظ هذه الأكواد الآن، فلن تظهر مرة أخرى:</b>
     <pre dir="ltr" className="text-left font-mono leading-8 mt-3 p-4 rounded-2xl bg-black/40 overflow-x-auto">{newCodes.join('\n')}</pre>
     <button className="btn-primary !py-2 mt-4" onClick={()=>setNewCodes(null)}><Icon n="check" size={15}/>حفظتها</button></div>}
  </div>
  <div className="glass panel-card rounded-[2rem] p-6 mb-5">
   <div className="flex items-center gap-3 flex-wrap"><IconBadge n="shield" size={22}/>
    <div><b className="block text-lg">البريد المسموح له بالدخول بجوجل</b>
    <p className="text-slate-400 text-sm leading-7">لا يدخل بجوجل إلا بريد تضيفه هنا بنفسك. بعد أول دخول ينشئ صاحب البريد اسم مستخدم وكلمة مرور، ويبقى الدخول العادي بالحساب الذي تنشئه أنت متاحًا.</p></div></div>
   <form className="grid md:grid-cols-3 gap-3 mt-5" onSubmit={async e=>{e.preventDefault();
     const d=await api('/api/admin/allowed-emails','POST',{email:allowForm.email.trim().toLowerCase(),role:allowForm.role});
     if(d){setAllowForm({email:'',role:'student'});setMsg({ok:true,text:`تم السماح لبريد ${d.allowedEmail.email} بالدخول بجوجل`});loadAllowed()}}}>
    <Field label="البريد الإلكتروني المسموح *"><input className="input" dir="ltr" type="email" required value={allowForm.email} onChange={e=>setAllowForm({...allowForm,email:e.target.value})} placeholder="student@gmail.com"/></Field>
    <Field label="الدور عند الدخول"><select className="input" value={allowForm.role} onChange={e=>setAllowForm({...allowForm,role:e.target.value})}>
     {ROLE_OPTS.map(r=><option key={r[0]} value={r[0]}>{r[1]}</option>)}</select></Field>
    <button className="btn-primary self-end !py-3"><Icon n="check" size={16}/>السماح لهذا البريد</button></form>
   <div className="space-y-2.5 mt-5">{allowed.length===0&&<p className="text-slate-400 text-sm">لا يوجد بريد مسموح بعد — دخول جوجل مغلق على الجميع.</p>}
    {allowed.map(a=><div key={a.id} className="device-row">
     <span className="min-w-0"><b className="block truncate" dir="ltr">{a.email}</b>
      <small className="block text-slate-400">{a.roleAr} • {a.active?'مسموح':'موقوف'} • {a.used?'دخل وأنشأ حسابه':'لم يدخل بعد'}{a.linkedUser?` • @${a.linkedUser.username}`:''}</small></span>
     <select className="input !w-36 mr-auto" value={a.role} onChange={async e=>{await api(`/api/admin/allowed-emails/${a.id}`,'PATCH',{role:e.target.value});loadAllowed();load()}}>
      {ROLE_OPTS.map(r=><option key={r[0]} value={r[0]}>{r[1]}</option>)}</select>
     <button className="btn-ghost !py-1.5" onClick={async()=>{await api(`/api/admin/allowed-emails/${a.id}`,'PATCH',{active:!a.active});loadAllowed()}}>
      <Icon n={a.active?'lock':'unlock'} size={15}/>{a.active?'إيقاف السماح':'إعادة السماح'}</button>
     <button className="btn-ghost !py-1.5 !text-rose-300" onClick={async()=>{
       if(confirm(tr(`حذف سماح ${a.email} نهائيًا؟`,`Permanently remove allowance for ${a.email}?`,lang))){
         await api(`/api/admin/allowed-emails/${a.id}`,'DELETE');loadAllowed()}}}>
      <Icon n="trash" size={15}/>حذف السماح</button>
    </div>)}</div>
  </div>
  <form onSubmit={create} noValidate className="glass panel-card rounded-[2rem] p-6 mb-6">
   <div className="flex items-center gap-3 pb-4 mb-5 border-b border-white/10">
    <IconBadge n="userPlus" size={22}/>
    <div><h3 className="font-black text-lg leading-7">إنشاء حساب جديد</h3>
    <p className="text-slate-400 text-sm">اختر الدور: معلمًا أو طالبًا أو ولي أمر، واربطه بمدرسته وورشته.</p></div>
   </div>
   <div className="grid md:grid-cols-3 gap-3">
   <Field label="اسم المستخدم * (إنجليزي)" error={formErrors.username}><input className="input" dir="ltr" autoComplete="off" value={form.username} onChange={e=>setF('username',e.target.value)} placeholder="student.ahmed"/></Field>
   <Field label="الاسم *" error={formErrors.name}><input className="input" autoComplete="off" value={form.name} onChange={e=>setF('name',e.target.value)} placeholder="اسم الطالب أو المعلم"/></Field>
   <Field label="كلمة المرور * (8 أحرف على الأقل)" error={formErrors.password}><input className="input" dir="ltr" type="password" autoComplete="new-password" value={form.password} onChange={e=>setF('password',e.target.value)}/></Field>
   <Field label="الدور *"><select className="input" value={form.role} onChange={e=>setF('role',e.target.value)}>
    {ROLE_OPTS.map(r=><option key={r[0]} value={r[0]}>{r[1]}</option>)}</select></Field>
   <Field label="اسم المدرسة"><input className="input" value={form.school} onChange={e=>setF('school',e.target.value)}/></Field>
   <Field label="القسم"><select className="input" value={form.department} onChange={e=>setF('department',e.target.value)}>
    <option value="">—</option>{DEPARTMENTS.map(d=><option key={d}>{d}</option>)}</select></Field>
   <Field label="الورشة"><select className="input" value={form.workshop} onChange={e=>setF('workshop',e.target.value)}>
    <option value="">—</option>{Object.values(WORKSHOPS).map(w=><option key={w.id} value={w.name}>{w.name}</option>)}</select></Field>
   <Field label="الصف الدراسي"><select className="input" value={form.grade} onChange={e=>setF('grade',e.target.value)}>
    <option value="">—</option>{GRADES.map(g=><option key={g}>{g}</option>)}</select></Field>
   <Field label="الهاتف (لربط ولي الأمر بحجوزات ابنه)"><input className="input" dir="ltr" value={form.phone} onChange={e=>setF('phone',e.target.value)} placeholder="01012345678"/></Field>
   </div>
   {msg&&<div className={'result-panel mt-5 '+(msg.ok?'result-ok':'result-err')} role="alert">
    <b className="flex items-center gap-2"><Icon n={msg.ok?'checkCircle':'alert'} size={17}/>{msg.text}</b></div>}
   <button type="submit" disabled={creating} className="btn-primary w-full !py-3.5 mt-5 disabled:opacity-60">
    <Icon n="userPlus" size={18}/>{creating?'جارٍ إنشاء الحساب…':'إنشاء الحساب'}</button></form>
  <div className="glass panel-card rounded-[2rem] p-4 flex gap-2 flex-wrap items-center mb-4">
   <span className="search-wrap max-md:w-full"><Icon n="search" size={16} className="search-icon"/>
    <input className="input !w-72 max-md:!w-full" placeholder="ابحث باسم المستخدم أو الاسم أو المدرسة…" value={q} onChange={e=>setQ(e.target.value)}/></span>
   <select className="input !w-44" aria-label="تصفية حسب الدور" value={roleF} onChange={e=>setRoleF(e.target.value)}>
    <option value="">كل الأدوار</option><option value="admin">مسؤول</option>{ROLE_OPTS.map(r=><option key={r[0]} value={r[0]}>{r[1]}</option>)}</select>
   <span className="chip mr-auto"><Icon n="users" size={14} className="text-cyan-300"/>{users.length} حساب ظاهر</span>
  </div>
  <div className="space-y-3">{users.map(u=><article key={u.id} className="glass panel-card user-card rounded-[1.75rem] p-4">
   <div className="flex gap-3 flex-wrap items-center">
    <span className="avatar-dot avatar-lg" aria-hidden>{(u.name||'؟').trim().charAt(0)}</span>
    <span className="min-w-0 leading-tight"><b className="block truncate">{u.name}</b>
     <small className="block text-cyan-300" dir="ltr">@{u.username}</small></span>
    <span className="chip chip-accent">{u.roleAr}</span>
    <span className={'status-pill '+(u.active?'status-on':'status-off')}>
     <span className="status-dot" aria-hidden/>{u.active?'مفعّل':'مقفل'}</span>
    <span className="text-slate-400 text-sm">{[u.school,u.department,u.workshop,u.grade].filter(Boolean).join(' • ')}</span>
    <span className="mr-auto flex gap-2 flex-wrap">
     <button className="btn-ghost !py-1.5" onClick={()=>setEdit(edit?.id===u.id?null:{...u})}>
      <Icon n="edit" size={15}/>تعديل</button>
     {u.role!=='admin'&&<button className="btn-ghost !py-1.5" onClick={async()=>{await api(`/api/admin/users/${u.id}`,'PATCH',{active:!u.active});load()}}>
      <Icon n={u.active?'lock':'unlock'} size={15}/>{u.active?'قفل الحساب':'فتح الحساب'}</button>}
     <button className="btn-ghost !py-1.5" onClick={async()=>{const pw=prompt(tr(`كلمة مرور جديدة لـ ${u.name} (8 أحرف على الأقل)`,`New password for ${u.name} (at least 8 characters)`,lang));
       if(pw){await api(`/api/admin/users/${u.id}/reset-password`,'POST',{password:pw});load()}}}>
      <Icon n="key" size={15}/>إعادة تعيين كلمة المرور</button>
     {u.role!=='admin'&&<button className="btn-ghost !py-1.5 !text-rose-300" onClick={async()=>{
       if(confirm(tr(`حذف حساب ${u.name} نهائيًا؟`,`Permanently delete ${u.name}’s account?`,lang))){await api(`/api/admin/users/${u.id}`,'DELETE');load()}}}>
      <Icon n="trash" size={15}/>حذف</button>}
    </span></div>
   {edit?.id===u.id&&<form className="grid md:grid-cols-3 gap-3 mt-5 pt-5 border-t border-white/10" onSubmit={async e=>{e.preventDefault();
     const d=await api(`/api/admin/users/${u.id}`,'PATCH',edit);if(d){setEdit(null);load()}}}>
    <Field label="الاسم"><input className="input" value={edit.name} onChange={e=>setEdit({...edit,name:e.target.value})}/></Field>
    {u.role!=='admin'&&<Field label="الدور"><select className="input" value={edit.role} onChange={e=>setEdit({...edit,role:e.target.value})}>
     {ROLE_OPTS.map(r=><option key={r[0]} value={r[0]}>{r[1]}</option>)}</select></Field>}
    <Field label="المدرسة"><input className="input" value={edit.school} onChange={e=>setEdit({...edit,school:e.target.value})}/></Field>
    <Field label="القسم"><input className="input" value={edit.department} onChange={e=>setEdit({...edit,department:e.target.value})}/></Field>
    <Field label="الورشة"><input className="input" value={edit.workshop} onChange={e=>setEdit({...edit,workshop:e.target.value})}/></Field>
    <Field label="الصف"><input className="input" value={edit.grade} onChange={e=>setEdit({...edit,grade:e.target.value})}/></Field>
    <Field label="الهاتف"><input className="input" dir="ltr" value={edit.phone} onChange={e=>setEdit({...edit,phone:e.target.value})}/></Field>
    <button className="btn-primary self-end !py-3"><Icon n="check" size={16}/>حفظ التعديل</button></form>}
  </article>)}</div></section>}
