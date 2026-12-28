import {useEffect,useMemo,useRef,useState} from 'react';
import Background3D from './components/Background3D.jsx';
import CityLab from './components/CityLab.jsx';
import {SCHOOLS,WORKSHOPS,DEPARTMENTS,GRADES,filterSchools,eligibility,nextSlots,validateBooking,buildPass} from './lib/logic.js';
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
 layers:<><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/></>,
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

export default function App(){
 const [labTotals,setLabTotals]=useState({steps:0,total:40,points:0,badges:0,percent:0});
 const [role,setRole]=useState(localStorage.getItem('warshty-role')||'فني متدرب');
 const [perf,setPerf]=useState(localStorage.getItem('warshty-perf')==='1');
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
 useEffect(()=>{localStorage.setItem('warshty-perf',perf?'1':'0')},[perf]);
 useEffect(()=>{localStorage.setItem('warshty-booking-form',JSON.stringify(form))},[form]);
 const schools=filterSchools({cat,q,gov});
 const book=async e=>{e.preventDefault();const r=buildPass(form,role,slots);
   if(!r.ok){setFormErrors(r.errors);return}setFormErrors({});
   const res=await fetch('/api/bookings',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({pass:r.pass})}).catch(()=>null);
   if(res&&res.ok){const d=await res.json();setBookings(b=>[d.booking,...b])}
   setPass(r.pass);localStorage.setItem('warshty-pass',JSON.stringify(r.pass))};
 const setF=(k,v)=>{setForm(f=>({...f,[k]:v}));setFormErrors(e=>({...e,[k]:undefined}))};
 const sharePass=async()=>{if(!pass)return;const text=`بطاقة دخول ورشة Warshty ورشتي\nالطالب: ${pass.name} • ${pass.grade||''}\nالمدرسة: ${pass.school||'—'} • القسم: ${pass.department||'—'}\nالورشة: ${pass.workshop||pass.spec}\nالمدرسون القائمون: ${(pass.supervisors||[]).join('، ')||'—'}\nولي الأمر: ${pass.guardianName||'—'} ${pass.guardianPhone||''}\nالكود: ${pass.code}`;
   if(navigator.share)await navigator.share({title:'بطاقة دخول 3D',text}).catch(()=>{});else await navigator.clipboard?.writeText(text)};
 const tourSteps=[['#hero','ابدأ من هنا واختر دورك'],['#lab','ادخل الورشة واضغط العناصر المضيئة'],['#guide','اقلب البطاقات لتعرف نظام الدراسة'],['#schools','فلتر المدارس وقارن بينها'],['#booking','احجز واصدر بطاقتك وشهادتك']];
 const navItems=[['#lab','مدينة الورش','city'],['#guide','الدليل','book'],['#schools','المدارس','map'],['#booking','الحجز','ticket'],
  ...(me&&me.role!=="student"?[['#bookings','الحجوزات','layers']]:[]),
  ...(me?.role==="admin"?[['#admin','الأدمن','shield']]:[])];
 return <div className="min-h-screen text-white">
 <Background3D performance={perf} reduced={reduced}/>
 <header className="site-header fixed top-0 inset-x-0 z-40 backdrop-blur-xl bg-[#0B1120]/70 border-b border-white/10">
  <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3 flex-wrap">
   <a href="#hero" className="flex items-center gap-3 group">
    <span className="logo-mark"><Icon n="gear" size={24}/></span>
    <span className="leading-tight">
     <span className="block font-black text-lg tracking-tight" dir="ltr">Warshty <span className="gradient-text">ورشتي</span></span>
     <span className="block text-[11px] text-slate-400">مدارس التكنولوجيا التطبيقية • 3D</span>
    </span></a>
   <nav className="flex gap-1 text-sm max-lg:hidden" aria-label="التنقل الرئيسي">
    {navItems.map(([href,label,icon])=><a key={href} href={href} className="nav-link"><Icon n={icon} size={15}/>{label}</a>)}
   </nav>
   <div className="mr-auto flex gap-2 flex-wrap items-center">
    <select aria-label="الدور" value={role} onChange={e=>setRole(e.target.value)} className="input !w-auto !py-1.5">
     <option>فني متدرب</option><option>مهندس متدرب</option><option>ولي أمر</option></select>
    <button className={'btn-ghost !py-1.5 '+(perf?'toggle-on':'')} aria-pressed={perf} onClick={()=>setPerf(!perf)}>
     <Icon n="bolt" size={15}/>{perf?'وضع الأداء: يعمل':'وضع الأداء'}</button>
    <button className={'btn-ghost !py-1.5 '+(reduced?'toggle-on':'')} aria-pressed={reduced} onClick={()=>setReduced(!reduced)}>
     <Icon n="eye" size={15}/>{reduced?'الحركة: مخفضة':'تقليل الحركة'}</button>
    <button className="btn-ghost !py-1.5" onClick={()=>{setTour(1);document.querySelector('#hero')?.scrollIntoView({behavior:'smooth'})}}>
     <Icon n="compass" size={15}/>جولة</button>
    {me?.role==='admin'&&<a href="#admin" className="btn-primary !py-1.5"><Icon n="shield" size={15}/>لوحة الأدمن</a>}
    {me&&<span className="user-chip glass">
     <span className="avatar-dot" aria-hidden>{(me.name||'؟').trim().charAt(0)}</span>
     <span className="leading-tight"><b className="block text-[13px]">{me.name}</b>
     <small className="block text-[11px] text-slate-400">{me.roleAr}{locked?' • الورشة مقفولة':''}</small></span>
     {locked&&<Icon n="lock" size={14} className="text-rose-300"/>}</span>}
    <button className="btn-ghost !py-1.5" onClick={logout}><Icon n="logout" size={15}/>تسجيل الخروج</button>
   </div>
   <nav className="hidden max-lg:flex gap-1 text-sm w-full overflow-x-auto pb-1" aria-label="التنقل">
    {navItems.map(([href,label,icon])=><a key={href} href={href} className="nav-link whitespace-nowrap"><Icon n={icon} size={15}/>{label}</a>)}
   </nav>
  </div></header>

 <main className="max-w-7xl mx-auto px-4 pt-32 max-lg:pt-44 pb-20 space-y-24">
 <section id="hero" className="hero relative text-center py-16 px-4 rounded-[2.5rem] overflow-hidden">
  <div className="hero-orb hero-orb-a" aria-hidden/><div className="hero-orb hero-orb-b" aria-hidden/>
  <div className="hero-grid" aria-hidden/>
  <div className="relative">
  <p className="chip hero-chip"><span className="live-dot" aria-hidden/>
   مصنع ومختبر افتراضي ثلاثي الأبعاد
   <span className="text-slate-400" dir="ltr">Virtual Industrial Metaverse</span></p>
  <h1 className="hero-title text-6xl max-md:text-4xl font-black leading-[1.15] mt-7">
   عِش تجربة التدريب العملي<br/>
   <span className="gradient-text">ثلاثي الأبعاد</span> لمدارس<br className="max-md:hidden"/>
   التكنولوجيا التطبيقية</h1>
  <p className="text-slate-300 text-lg max-w-2xl mx-auto mt-6 leading-9">
   ادخل كـ<b className="text-cyan-200">{role}</b> إلى ورش حقيقية من منزلك: جرّب المعدات بيدك،
   أنجز مهام تفاعلية، واحصل على بطاقة دخول وشهادة تجريبية.</p>
  <div className="flex gap-3 justify-center mt-9 flex-wrap">
   <a href="#lab" className="btn-primary hero-cta"><Icon n="city" size={19}/>ادخل مدينة الورش التفاعلية</a>
   <a href="#schools" className="btn-ghost hero-cta"><Icon n="map" size={19}/>استكشف المدارس والتخصصات</a></div>
  <div className="flex gap-2 justify-center mt-7 flex-wrap">
   {[['gradCap','دبلوم دولي'],['trophy','مكافآت أثناء التدريب'],['users','أولوية التعيين بالشركات الشريكة'],['wrench','70% تدريب عملي بالمصانع']].map(([icon,label])=>
   <span key={label} className="chip"><Icon n={icon} size={15} className="text-cyan-300"/>{label}</span>)}
  </div>
  <div className="grid grid-cols-4 max-md:grid-cols-2 gap-3 mt-12 text-right max-w-4xl mx-auto">
   {[['wrench','70%','تدريب عملي بالمصانع',70],['city','10','ورش تفاعلية ثلاثية الأبعاد',100],
     ['chart',overall+'%','تقدمك الكلي في المدينة',overall],['medal',labTotals.badges+'/10','شارات إتقان حصلت عليها',labTotals.badges*10]].map(([icon,value,label,pct])=>
   <div key={label} className="stat-card glass">
    <div className="flex items-center justify-between gap-2">
     <IconBadge n={icon} size={20}/><b className="stat-value" dir="ltr">{value}</b></div>
    <p className="text-slate-300 text-sm mt-3">{label}</p>
    <div className="progress-track mt-3"><i style={{width:Math.min(100,Math.max(0,pct))+'%'}}/></div>
   </div>)}
  </div>
  </div></section>

 <CityLab performance={perf} reduced={reduced} onProgress={setLabTotals}/>

 <section id="guide" className="scroll-mt-32">
  <SectionHead icon="book" kicker="قبل ما تختار" title="الدليل الشامل لمدارس التكنولوجيا التطبيقية"
   sub="أربع بطاقات تلخص الصورة كلها — اضغط أي بطاقة لقلبها وقراءة التفاصيل."/>
  <div className="grid md:grid-cols-4 max-md:grid-cols-1 sm:grid-cols-2 gap-4">
   {GUIDE.map(g=><Flip key={g[0]} {...{title:g[0],icon:g[1],body:g[2]}}/>)}</div>
  <div className="glass panel-card rounded-[2rem] p-6 mt-6">
   <div className="flex items-center gap-3 flex-wrap">
    <IconBadge n="checkCircle" size={22}/>
    <div><h3 className="font-black text-xl leading-7">فاحص الأهلية السريع</h3>
    <p className="text-slate-400 text-sm">اكتب مجموعك وسنك وهنقولك المدارس المناسبة ليك استرشاديًا.</p></div>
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

 <section id="schools" className="scroll-mt-32">
  <SectionHead icon="map" kicker="اختار طريقك" title="خريطة التخصصات والمدارس"
   sub="فلتر حسب القطاع أو المحافظة، وقارن بين مدرستين أو ثلاث قبل ما تحجز ورشتك."/>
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
    <p className="text-slate-400 text-sm mt-1">جرّب كلمة أخرى أو أعد ضبط الفلاتر.</p></div>:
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

 <section id="booking" className="scroll-mt-32">
  <SectionHead icon="ticket" kicker="خطوتك الجاية" title="حجز الورشة وإصدار الشهادة التجريبية"
   sub="فورم تسجيل الورشة نفسها: بيانات الطالب والمدرسة والقسم والورشة والمدرسين القائمين وولي الأمر، وتظهر كلها على بطاقة الدخول والشهادة."/>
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
      <option value="">أقرب موعد</option>{slots.map(s=><option key={s} value={s}>{new Date(s).toLocaleString('ar-EG')}</option>)}</select></Field>
    </div>
    {me?.role==="parent"
     ?<p className="result-panel result-warn flex items-center gap-2 text-amber-200 text-sm">
       <Icon n="users" size={17}/>حساب ولي الأمر للمتابعة فقط: بطاقات وحجوزات ابنك تظهر في قسم الحجوزات بالأسفل.</p>
     :<button className="btn-primary w-full !py-3.5 !text-base"><Icon n="ticket" size={19}/>اصدر بطاقة دخول الورشة الرقمية 3D</button>}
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
        <Detail icon="clock" label="موعد الورشة" value={new Date(pass.slot).toLocaleString('ar-EG')}/>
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
     <h3 className="font-black text-xl mt-5">بطاقتك وشهادتك هيظهروا هنا</h3>
     <p className="text-slate-300 leading-8 mt-2 max-w-md mx-auto">املأ فورم الورشة وستظهر بطاقة الدخول ثلاثية الأبعاد وشهادتك هنا فورًا ببيانات المدرسة والقسم والورشة والمدرسين القائمين وولي الأمر.</p>
     <ol className="text-right max-w-sm mx-auto mt-6 space-y-2.5 text-sm text-slate-300">
      {['اكتب بيانات الطالب والمدرسة والقسم','اختر الورشة وموعدها والمدرسين القائمين','اضغط إصدار البطاقة وشاركها أو اطبعها'].map((t,i)=>
      <li key={t} className="flex items-center gap-3">
       <span className="step-dot">{i+1}</span>{t}</li>)}
     </ol></div>}
   </div></div></section>

 {me&&me.role!=='student'&&<section id="bookings" className="scroll-mt-32">
  <SectionHead icon="layers" kicker="متابعة الحجوزات"
   title={me.role==='parent'?'بطاقات وحجوزات ابني':'حجوزات الورشة'}
   sub={bookings.length?`عندك ${bookings.length} حجز مسجل ببطاقات دخول جاهزة.`:'كل حجز جديد هيظهر هنا ببطاقته وبياناته كاملة.'}/>
  {bookings.length===0?<div className="glass panel-card rounded-[2rem] p-10 text-center">
    <IconBadge n="ticket" size={28} className="mx-auto"/>
    <p className="font-bold text-lg mt-4">لا حجوزات بعد</p>
    <p className="text-slate-400 text-sm mt-1">أول بطاقة دخول تصدرها هتظهر هنا فورًا.</p></div>:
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
     <p className="meta-row"><Icon n="clock" size={15} className="text-cyan-300"/><span><small className="meta-label">الموعد</small>{new Date(b.pass.slot).toLocaleString('ar-EG')}</span></p>
    </div>
    <div className="pass-perforation" aria-hidden/>
    <p className="flex items-center justify-between"><small className="text-[11px] tracking-widest text-slate-400">كود الدخول</small>
     <span className="font-mono font-bold tracking-[.18em] text-cyan-200" dir="ltr">{b.pass.code}</span></p>
   </article>)}</div>}
 </section>}
 {me?.role==='admin'&&<AdminPanel locked={locked} setLocked={setLocked}/>}
 </main>
 <footer className="border-t border-white/10 py-10">
  <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-4 flex-wrap">
   <span className="flex items-center gap-3">
    <span className="logo-mark logo-mark-sm"><Icon n="gear" size={18}/></span>
    <span className="leading-tight"><b className="block" dir="ltr">Warshty <span className="gradient-text">ورشتي</span></b>
    <small className="block text-slate-400">منصة تعليمية تجريبية لمدارس التكنولوجيا التطبيقية</small></span></span>
   <nav className="flex gap-1 text-sm flex-wrap" aria-label="روابط سريعة">
    {navItems.map(([href,label])=><a key={href} href={href} className="nav-link">{label}</a>)}
   </nav>
   <p className="text-slate-500 text-sm">© {new Date().getFullYear()} Warshty ورشتي</p>
  </div></footer>
 {tour>0&&<div className="fixed bottom-5 inset-x-4 z-50 max-w-md mx-auto glass panel-card rounded-[1.75rem] p-5 text-center shadow-2xl" role="dialog" aria-label="جولة تعريفية">
   <IconBadge n="compass" size={22} className="mx-auto"/>
   <p className="font-bold text-lg mt-3">{tourSteps[tour-1][1]}</p>
   <div className="flex justify-center gap-1.5 mt-3" aria-hidden>
    {tourSteps.map((_,i)=><span key={i} className={'tour-dot '+(i===tour-1?'tour-dot-on':'')}/>)}</div>
   <p className="text-xs text-slate-400 mt-2">{tour} / {tourSteps.length}</p>
   <div className="flex gap-2 mt-4"><button className="btn-ghost flex-1" onClick={()=>setTour(0)}>إنهاء</button>
   <button className="btn-primary flex-1" onClick={()=>{if(tour>=tourSteps.length)setTour(0);else{setTour(tour+1);
     document.querySelector(tourSteps[tour][0])?.scrollIntoView({behavior:'smooth'})}}}>
     {tour>=tourSteps.length?'خلصنا':'التالي'}</button></div></div>}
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
function AdminPanel({locked,setLocked}){
 const [users,setUsers]=useState([]),[counts,setCounts]=useState({}),[q,setQ]=useState(''),[roleF,setRoleF]=useState('');
 const [form,setForm]=useState({username:'',name:'',password:'',role:'student',school:'',department:'',workshop:'',grade:'',phone:'',email:''});
 const [msg,setMsg]=useState(null),[edit,setEdit]=useState(null);
 const [devices,setDevices]=useState([]),[codesLeft,setCodesLeft]=useState(0),[newCodes,setNewCodes]=useState(null);
 const loadDevices=async()=>{const d=await fetch('/api/admin/devices').then(r=>r.json()).catch(()=>({}));
   setDevices(d.devices||[]);setCodesLeft(d.recoveryCodesRemaining||0)};
 useEffect(()=>{loadDevices()},[]);
 const load=async()=>{const d=await fetch(`/api/admin/users?q=${encodeURIComponent(q)}&role=${roleF}`).then(r=>r.json()).catch(()=>({}));
   setUsers(d.users||[]);setCounts(d.counts||{});if(d.locked!==undefined)setLocked(d.locked)};
 useEffect(()=>{load()},[q,roleF]);
 const api=async(url,method,body)=>{const r=await fetch(url,{method,headers:{'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
   const d=await r.json().catch(()=>({}));if(!r.ok){setMsg({ok:false,text:d.error||Object.values(d.errors||{}).join(' • ')||'حصل خطأ'});return null}
   setMsg({ok:true,text:'تم بنجاح'});return d};
 const create=async e=>{e.preventDefault();const d=await api('/api/admin/users','POST',form);
   if(d){setForm({...form,username:'',name:'',password:'',phone:'',email:''});load()}};
 const toggleLock=async()=>{const d=await api('/api/admin/lock','POST',{locked:!locked});if(d)setLocked(d.locked)};
 const setF=(k,v)=>setForm(f=>({...f,[k]:v}));
 return <section id="admin" className="scroll-mt-32">
  <SectionHead icon="shield" kicker="تحكم كامل" title="لوحة الأدمن — حسابات Warshty"
   sub="انت وحدك من ينشئ اليوزرز ويختار معلم ولا طالب ولا ولي أمر، وتقدر تقفل أي حساب أو الورشة كلها في أي وقت."/>
  <div className="grid grid-cols-4 max-md:grid-cols-2 gap-3 mb-5">
   {[['shield',counts.admin||0,'أدمن'],['presentation',counts.teacher||0,'معلمون'],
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
     {locked?'الورشة مقفولة — الأدمن فقط يدخل':'الورشة مفتوحة للمستخدمين'}</b>
    <small className="block text-slate-400">{locked?'باقي الحسابات مش هتقدر تدخل لحد ما تفتح الورشة.':'كل الحسابات المفعّلة تقدر تدخل وتشتغل عادي.'}</small>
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
    <div><b className="block text-lg">أجهزة الأدمن المرتبطة</b>
    <p className="text-slate-400 text-sm leading-7">دخول الأدمن من أجهزتك المرتبطة بس، حتى لو حد عرف كلمة المرور.</p></div>
    <span className="chip mr-auto"><Icon n="key" size={14} className="text-amber-300"/>
     أكواد الاسترداد المتبقية: {codesLeft} (كل كود مرة واحدة لإضافة جهاز جديد)</span>
   </div>
   <div className="space-y-2.5 mt-5">{devices.map(d=>
    <div key={d.id} className={'device-row '+(d.current?'device-row-current':'')}>
     <span className="detail-icon"><Icon n={d.current?'checkCircle':'monitor'} size={17}/></span>
     <span className="min-w-0"><b className="block truncate">{d.label}</b>
      <small className="block text-slate-400">اتربط {new Date(d.createdAt).toLocaleDateString('ar-EG')} • آخر دخول {new Date(d.lastSeenAt).toLocaleString('ar-EG')}</small></span>
     {d.current
      ?<span className="chip chip-ok mr-auto"><span className="live-dot" aria-hidden/>جهازك الحالي</span>
      :<button className="btn-ghost !py-1.5 !text-rose-300 mr-auto" onClick={async()=>{
        if(confirm(`إلغاء ربط ${d.label}؟ مش هيقدر يدخل كأدمن تاني.`)){
          const r=await api(`/api/admin/devices/${d.id}`,'DELETE');if(r)loadDevices()}}}>
        <Icon n="trash" size={15}/>إلغاء ربط الجهاز</button>}
    </div>)}</div>
   <button className="btn-ghost mt-5" onClick={async()=>{
     const pw=prompt('كلمة مرور الأدمن لتوليد أكواد استرداد جديدة (القديمة هتتلغي)');
     if(!pw)return;const d=await api('/api/admin/devices/recovery-codes','POST',{password:pw});
     if(d){setNewCodes(d.recoveryCodes);loadDevices()}}}>
    <Icon n="key" size={16}/>توليد أكواد استرداد جديدة</button>
   {newCodes&&<div className="result-panel result-ok mt-5">
     <b className="flex items-center gap-2 text-cyan-100"><Icon n="key" size={17}/>احفظ الأكواد دي دلوقتي، مش هتظهر تاني:</b>
     <pre dir="ltr" className="text-left font-mono leading-8 mt-3 p-4 rounded-2xl bg-black/40 overflow-x-auto">{newCodes.join('\n')}</pre>
     <button className="btn-primary !py-2 mt-4" onClick={()=>setNewCodes(null)}><Icon n="check" size={15}/>حفظتها</button></div>}
  </div>
  <form onSubmit={create} className="glass panel-card rounded-[2rem] p-6 mb-6">
   <div className="flex items-center gap-3 pb-4 mb-5 border-b border-white/10">
    <IconBadge n="userPlus" size={22}/>
    <div><h3 className="font-black text-lg leading-7">إنشاء حساب جديد</h3>
    <p className="text-slate-400 text-sm">اختار الدور: معلم ولا طالب ولا ولي أمر، واربطه بمدرسته وورشته.</p></div>
   </div>
   <div className="grid md:grid-cols-3 gap-3">
   <Field label="اسم المستخدم *"><input className="input" dir="ltr" required value={form.username} onChange={e=>setF('username',e.target.value)} placeholder="student.ahmed"/></Field>
   <Field label="الاسم *"><input className="input" required value={form.name} onChange={e=>setF('name',e.target.value)}/></Field>
   <Field label="كلمة المرور * (8+)"><input className="input" dir="ltr" required minLength="8" value={form.password} onChange={e=>setF('password',e.target.value)}/></Field>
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
   <button className="btn-primary w-full !py-3.5 mt-5"><Icon n="userPlus" size={18}/>إنشاء الحساب</button></form>
  <div className="glass panel-card rounded-[2rem] p-4 flex gap-2 flex-wrap items-center mb-4">
   <span className="search-wrap max-md:w-full"><Icon n="search" size={16} className="search-icon"/>
    <input className="input !w-72 max-md:!w-full" placeholder="ابحث يوزر أو اسم أو مدرسة…" value={q} onChange={e=>setQ(e.target.value)}/></span>
   <select className="input !w-44" aria-label="تصفية حسب الدور" value={roleF} onChange={e=>setRoleF(e.target.value)}>
    <option value="">كل الأدوار</option><option value="admin">أدمن</option>{ROLE_OPTS.map(r=><option key={r[0]} value={r[0]}>{r[1]}</option>)}</select>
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
     <button className="btn-ghost !py-1.5" onClick={async()=>{const pw=prompt(`كلمة مرور جديدة لـ ${u.name} (8 أحرف على الأقل)`);
       if(pw){await api(`/api/admin/users/${u.id}/reset-password`,'POST',{password:pw});load()}}}>
      <Icon n="key" size={15}/>إعادة تعيين كلمة المرور</button>
     {u.role!=='admin'&&<button className="btn-ghost !py-1.5 !text-rose-300" onClick={async()=>{
       if(confirm(`حذف حساب ${u.name} نهائيًا؟`)){await api(`/api/admin/users/${u.id}`,'DELETE');load()}}}>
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
