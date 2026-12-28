import {useEffect,useMemo,useRef,useState} from 'react';
import Background3D from './components/Background3D.jsx';
import UnityCanvas from './components/UnityCanvas.jsx';
import {SCHOOLS,WORKSHOPS,DEPARTMENTS,GRADES,filterSchools,eligibility,scoreTasks,nextSlots,validateBooking,buildPass} from './lib/logic.js';
const GOVS=['القاهرة','الجيزة','الإسكندرية','المنوفية','مطروح','العاشر من رمضان','أخرى'];
const PHASES=[['الافتتاحية والمشكلة الواقعية',10],['العرض العملي',20],['التطبيق داخل المحاكي',30],['التقييم والشهادة',15]];
const GUIDE=[
['نظام الدراسة','🎓','3 سنوات • 70% تدريب عملي بالمصانع • 30% نظري • مصروفات رمزية 100-200 جنيه'],
['شروط القبول','📋','شهادة إعدادية بتنسيق 190-260 درجة • السن أقل من 18 • اختبارات إنجليزي ورياضيات وعلوم • مقابلة شخصية'],
['المميزات','🏆','دبلوم دولي • مكافآت مالية أثناء التدريب • أولوية التعيين بالشركات الشريكة'],
['المسارات الجامعية','🚀','الجامعات التكنولوجية • المعاهد الفنية • كليات الهندسة والحاسبات بالمعادلة']];
export default function App(){
 const [workshop,setWorkshop]=useState('robotics');
 const [done,setDone]=useState(()=>JSON.parse(localStorage.getItem('warshty-done')||'{}'));
 const [role,setRole]=useState(localStorage.getItem('warshty-role')||'فني متدرب');
 const [perf,setPerf]=useState(localStorage.getItem('warshty-perf')==='1');
 const [reduced,setReduced]=useState(matchMedia('(prefers-reduced-motion: reduce)').matches);
 const [cat,setCat]=useState('الكل'),[q,setQ]=useState(''),[gov,setGov]=useState('');
 const [compare,setCompare]=useState([]);
 const [score,setScore]=useState(''),[age,setAge]=useState(''),[elig,setElig]=useState(null);
 const [form,setForm]=useState(()=>({name:'',school:'',department:DEPARTMENTS[0],workshop:WORKSHOPS.robotics.name,grade:GRADES[0],gov:'القاهرة',device:'موبايل',supervisors:'',guardianName:'',guardianPhone:'',slot:'',...JSON.parse(localStorage.getItem('warshty-booking-form')||'{}')}));
 const [formErrors,setFormErrors]=useState({});
 const [pass,setPass]=useState(()=>JSON.parse(localStorage.getItem('warshty-pass')||'null'));
 const [phase,setPhase]=useState(0),[seconds,setSeconds]=useState(PHASES[0][1]*60),[running,setRunning]=useState(false);
 const [tour,setTour]=useState(0);
 const [me,setMe]=useState(null),[locked,setLocked]=useState(false),[bookings,setBookings]=useState([]);
 useEffect(()=>{fetch('/api/me').then(async r=>{if(!r.ok){location.href='/login';return}
   const d=await r.json();setMe(d.user);setLocked(!!d.locked);
   if(d.user.role==='teacher')setRole('مهندس متدرب');if(d.user.role==='parent')setRole('ولي أمر');
   const b=await fetch('/api/bookings').then(x=>x.ok?x.json():{bookings:[]}).catch(()=>({bookings:[]}));
   setBookings(b.bookings||[])}).catch(()=>{location.href='/login'})},[]);
 const logout=async()=>{await fetch('/api/auth/logout',{method:'POST'}).catch(()=>{});location.href='/login'};
 const slots=useMemo(nextSlots,[]);
 const tasks=WORKSHOPS[workshop].tasks, doneList=done[workshop]||[];
 const totalDone=Object.values(done).flat().length,totalTasks=9,overall=scoreTasks(totalDone,totalTasks);
 useEffect(()=>{localStorage.setItem('warshty-done',JSON.stringify(done))},[done]);
 useEffect(()=>{localStorage.setItem('warshty-role',role)},[role]);
 useEffect(()=>{localStorage.setItem('warshty-perf',perf?'1':'0')},[perf]);
 useEffect(()=>{localStorage.setItem('warshty-booking-form',JSON.stringify(form))},[form]);
 useEffect(()=>{if(!running)return;const id=setInterval(()=>setSeconds(s=>{if(s>0)return s-1;
   setPhase(p=>{const n=Math.min(p+1,3);setSeconds(PHASES[n][1]*60);if(p===3)setRunning(false);return n});return 0}),1000);return()=>clearInterval(id)},[running]);
 const onTask=i=>setDone(d=>{const cur=new Set(d[workshop]||[]);cur.add(i);return{...d,[workshop]:[...cur]}});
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
 return <div className="min-h-screen text-white">
 <Background3D performance={perf} reduced={reduced}/>
 <header className="fixed top-0 inset-x-0 z-40 backdrop-blur-xl bg-[#0B1120]/70 border-b border-white/10">
  <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3 flex-wrap">
   <a href="#hero" className="font-black text-lg">⚙️ Warshty <span className="text-cyan-300">ورشتي</span></a>
   <nav className="flex gap-3 text-sm max-md:hidden"><a href="#lab">المختبر 3D</a><a href="#guide">الدليل</a><a href="#schools">المدارس</a><a href="#booking">الحجز</a>{me&&me.role!=="student"&&<a href="#bookings">الحجوزات</a>}{me?.role==="admin"&&<a href="#admin">الأدمن</a>}</nav>
   <div className="mr-auto flex gap-2 flex-wrap">
    <select aria-label="الدور" value={role} onChange={e=>setRole(e.target.value)} className="input !w-auto !py-1.5">
     <option>فني متدرب</option><option>مهندس متدرب</option><option>ولي أمر</option></select>
    <button className="btn-ghost !py-1.5" onClick={()=>setPerf(!perf)}>{perf?'⚡ وضع الأداء: يعمل':'وضع الأداء'}</button>
    <button className="btn-ghost !py-1.5" onClick={()=>setReduced(!reduced)}>{reduced?'الحركة: مخفضة':'تقليل الحركة'}</button>
    <button className="btn-ghost !py-1.5" onClick={()=>{setTour(1);document.querySelector('#hero')?.scrollIntoView({behavior:'smooth'})}}>🧭 جولة</button>
    {me?.role==='admin'&&<a href="#admin" className="btn-primary !py-1.5">🛡️ لوحة الأدمن</a>}
    {me&&<span className="glass px-3 py-1.5 rounded-full text-sm">{me.name} • {me.roleAr}{locked?' • 🔒 الورشة مقفولة':''}</span>}
    <button className="btn-ghost !py-1.5" onClick={logout}>تسجيل الخروج</button>
   </div></div></header>

 <main className="max-w-7xl mx-auto px-4 pt-28 pb-20 space-y-24">
 <section id="hero" className="text-center py-14">
  <p className="glass inline-block px-4 py-2 rounded-full text-cyan-200 text-sm">مصنع ومختبر افتراضي ثلاثي الأبعاد • Virtual Industrial Metaverse</p>
  <h1 className="text-5xl max-md:text-3xl font-black leading-tight mt-6">عِش تجربة التدريب العملي <span className="text-cyan-300 drop-shadow-[0_0_18px_#00F0FF]">ثلاثي الأبعاد</span><br/>لمدارس التكنولوجيا التطبيقية</h1>
  <p className="text-slate-300 max-w-2xl mx-auto mt-5">ادخل كـ{role} إلى ورش حقيقية من منزلك: جرّب المعدات بيدك، أنجز مهام تفاعلية، واحصل على بطاقة دخول وشهادة تجريبية.</p>
  <div className="flex gap-3 justify-center mt-8 flex-wrap">
   <a href="#lab" className="btn-primary">🥽 ادخل المختبر الافتراضي 3D</a>
   <a href="#schools" className="btn-ghost !px-6 !py-3">استكشف المدارس والتخصصات</a></div>
  <div className="grid grid-cols-4 max-md:grid-cols-2 gap-3 mt-12 text-center">
   {[['70%','تدريب عملي'],['3','ورش محاكاة'],[overall+'%','تقدمك الكلي'],['75 د','ورشة كاملة']].map(x=>
   <div key={x[1]} className="glass rounded-3xl p-5"><b className="text-3xl text-cyan-300">{x[0]}</b><p className="text-slate-300 text-sm mt-1">{x[1]}</p></div>)}
  </div></section>

 <section id="lab">
  <h2 className="h2">🏭 المختبر الافتراضي التفاعلي</h2>
  <p className="sub">بدّل بين الورش، دوّر الكاميرا بالسحب، واضغط العناصر المضيئة لإنجاز المهام وجمع النقاط.</p>
  <div className="flex gap-2 flex-wrap mb-4">{Object.values(WORKSHOPS).map(w=>
   <button key={w.id} onClick={()=>setWorkshop(w.id)} className={workshop===w.id?'btn-primary':'btn-ghost'}>{w.icon} {w.name}</button>)}</div>
  <div className="grid lg:grid-cols-[1fr_320px] gap-4">
   <UnityCanvas workshop={workshop} onTask={onTask} performance={perf} reduced={reduced}/>
   <aside className="glass rounded-3xl p-5 space-y-4">
    <div><div className="flex justify-between text-sm"><span>مهام {WORKSHOPS[workshop].name}</span><b>{scoreTasks(doneList.length,tasks.length)}%</b></div>
     <div className="h-3 bg-white/10 rounded-full mt-2 overflow-hidden"><div className="h-full bg-gradient-to-l from-cyan-300 to-emerald-400 transition-all" style={{width:scoreTasks(doneList.length,tasks.length)+'%'}}/></div></div>
    {tasks.map((t,i)=><button key={t} onClick={()=>onTask(i)} className="w-full text-right glass rounded-2xl p-3 flex gap-2">
      <span>{doneList.includes(i)?'✅':'⬜'}</span><span className={doneList.includes(i)?'line-through text-slate-400':''}>{t}</span></button>)}
    <div className="border-t border-white/10 pt-4">
     <b>⏱️ مؤقت الورشة</b>
     <p className="text-4xl font-black text-cyan-300 my-2" dir="ltr">{String(Math.floor(seconds/60)).padStart(2,'0')}:{String(seconds%60).padStart(2,'0')}</p>
     <div className="space-y-1 text-sm">{PHASES.map((p,i)=><p key={p[0]} className={i===phase?'text-cyan-200 font-bold':'text-slate-400'}>{i===phase?'▶':'•'} {p[0]} — {p[1]} د</p>)}</div>
     <div className="flex gap-2 mt-3"><button className="btn-primary flex-1" onClick={()=>setRunning(!running)}>{running?'إيقاف':'ابدأ'}</button>
     <button className="btn-ghost" onClick={()=>{setPhase(0);setSeconds(PHASES[0][1]*60);setRunning(false)}}>تصفير</button></div>
    </div></aside></div></section>

 <section id="guide"><h2 className="h2">📚 الدليل الشامل لمدارس التكنولوجيا التطبيقية</h2>
  <p className="sub">اضغط أي بطاقة لقلبها.</p>
  <div className="grid md:grid-cols-4 gap-4">{GUIDE.map(g=><Flip key={g[0]} {...{title:g[0],icon:g[1],body:g[2]}}/>)}</div>
  <div className="glass rounded-3xl p-6 mt-6">
   <h3 className="font-black text-xl mb-3">✅ فاحص الأهلية السريع</h3>
   <div className="flex gap-3 flex-wrap"><input className="input !w-40" type="number" placeholder="مجموع الإعدادية" value={score} onChange={e=>setScore(e.target.value)}/>
   <input className="input !w-32" type="number" placeholder="السن" value={age} onChange={e=>setAge(e.target.value)}/>
   <button className="btn-primary" onClick={()=>setElig(eligibility(score,age))}>افحص</button></div>
   {elig&&<div className="mt-4"><p className={elig.ok?'text-emerald-300':'text-amber-300'}>{elig.msg}</p>
    <div className="flex gap-2 flex-wrap mt-2">{elig.schools.map(s=><span key={s.id} className="glass px-3 py-1 rounded-full text-sm">{s.name}</span>)}</div>
    <p className="text-xs text-slate-400 mt-2">حدود استرشادية من محتوى المنصة، والتنسيق الرسمي يتغير كل سنة.</p></div>}
  </div></section>

 <section id="schools"><h2 className="h2">🗺️ خريطة التخصصات والمدارس</h2>
  <div className="flex gap-2 flex-wrap mb-4">
   {['الكل','اتصالات','صناعة','تجارة','متخصصة'].map(c=><button key={c} onClick={()=>setCat(c)} className={cat===c?'btn-primary':'btn-ghost'}>{c}</button>)}
   <input className="input !w-56" placeholder="ابحث مدرسة أو تخصص…" value={q} onChange={e=>setQ(e.target.value)}/>
   <select className="input !w-44" value={gov} onChange={e=>setGov(e.target.value)}><option value="">كل المحافظات</option>{GOVS.map(g=><option key={g}>{g}</option>)}</select>
  </div>
  {schools.length===0?<div className="glass rounded-3xl p-8 text-center">لا نتائج مطابقة. جرّب كلمة أخرى أو أعد الفلاتر.</div>:
  <div className="grid md:grid-cols-3 gap-4">{schools.map(s=><article key={s.id} className="glass card3d rounded-3xl p-5">
    <span className="text-cyan-300 text-sm">{s.cat}</span><h3 className="font-black text-lg mt-1">{s.name}</h3>
    <p className="text-slate-300 text-sm mt-2">🛠️ {s.spec}<br/>📍 {s.gov}<br/>🤝 الشريك: {s.partner}<br/>🎯 حد استرشادي: {s.min} درجة</p>
    <button className="btn-ghost mt-4" onClick={()=>setCompare(c=>c.includes(s.id)?c.filter(x=>x!==s.id):[...c.slice(-2),s.id])}>
     {compare.includes(s.id)?'إزالة من المقارنة':'＋ قارن'}</button></article>)}</div>}
  {compare.length>1&&<div className="glass rounded-3xl p-5 mt-6 overflow-x-auto"><h3 className="font-black mb-3">⚖️ مقارنة المدارس</h3>
   <table className="w-full text-sm"><thead><tr><th className="th">وجه المقارنة</th>{compare.map(id=><th className="th" key={id}>{SCHOOLS.find(s=>s.id===id).name}</th>)}</tr></thead>
   <tbody>{[['التخصص','spec'],['المكان','gov'],['الشريك','partner'],['الحد الاسترشادي','min']].map(r=>
    <tr key={r[1]}><td className="td font-bold">{r[0]}</td>{compare.map(id=><td className="td" key={id}>{SCHOOLS.find(s=>s.id===id)[r[1]]}</td>)}</tr>)}</tbody></table></div>}
 </section>

 <section id="booking"><h2 className="h2">🎫 حجز الورشة وإصدار الشهادة التجريبية</h2>
  <p className="sub">فورم تسجيل الورشة نفسها: بيانات الطالب والمدرسة والقسم والورشة والمدرسين القائمين وولي الأمر، وتظهر كلها على بطاقة الدخول والشهادة.</p>
  <div className="grid lg:grid-cols-2 gap-5">
   <form onSubmit={book} noValidate className="glass rounded-3xl p-6 space-y-3">
    <Field label="اسم الطالب *" error={formErrors.name}><input className="input" placeholder="اسم الطالب بالكامل" value={form.name} onChange={e=>setF('name',e.target.value)}/></Field>
    <Field label="اسم المدرسة *" error={formErrors.school}><input className="input" placeholder="اسم المدرسة" value={form.school} onChange={e=>setF('school',e.target.value)}/></Field>
    <div className="grid md:grid-cols-2 gap-3">
     <Field label="القسم *" error={formErrors.department}><select className="input" value={form.department} onChange={e=>setF('department',e.target.value)}>{DEPARTMENTS.map(d=><option key={d}>{d}</option>)}</select></Field>
     <Field label="الورشة *" error={formErrors.workshop}><select className="input" value={form.workshop} onChange={e=>setF('workshop',e.target.value)}>
      {Object.values(WORKSHOPS).map(w=><option key={w.id} value={w.name}>{w.icon} {w.name}</option>)}<option>ورشة الدوائر الكهربائية</option><option>ورشة صيانة السيارات</option></select></Field>
     <Field label="الصف الدراسي *" error={formErrors.grade}><select className="input" value={form.grade} onChange={e=>setF('grade',e.target.value)}>{GRADES.map(g=><option key={g}>{g}</option>)}</select></Field>
     <Field label="المحافظة *" error={formErrors.gov}><select className="input" value={form.gov} onChange={e=>setF('gov',e.target.value)}>{GOVS.map(g=><option key={g}>{g}</option>)}</select></Field>
    </div>
    <Field label="المدرسون القائمون على الورشة *" error={formErrors.supervisors}>
     <textarea className="input" rows="2" placeholder="اسم مدرس أو أكثر، افصل بينهم بفاصلة" value={form.supervisors} onChange={e=>setF('supervisors',e.target.value)}/></Field>
    <div className="grid md:grid-cols-2 gap-3">
     <Field label="اسم ولي الأمر *" error={formErrors.guardianName}><input className="input" placeholder="اسم ولي الأمر" value={form.guardianName} onChange={e=>setF('guardianName',e.target.value)}/></Field>
     <Field label="هاتف ولي الأمر *" error={formErrors.guardianPhone}><input className="input" dir="ltr" inputMode="tel" placeholder="01012345678" value={form.guardianPhone} onChange={e=>setF('guardianPhone',e.target.value)}/></Field>
    </div>
    <Field label="نوع الجهاز" error={formErrors.device}><select className="input" value={form.device} onChange={e=>setF('device',e.target.value)}>
     <option>موبايل</option><option>تابلت</option><option>كمبيوتر</option><option>نظارة VR</option></select></Field>
    <Field label="موعد الورشة القادم"><select className="input" value={form.slot} onChange={e=>setF('slot',e.target.value)}>
     <option value="">أقرب موعد</option>{slots.map(s=><option key={s} value={s}>{new Date(s).toLocaleString('ar-EG')}</option>)}</select></Field>
    {me?.role==="parent"?<p className="text-amber-300 text-sm">حساب ولي الأمر للمتابعة فقط: بطاقات وحجوزات ابنك تظهر في قسم الحجوزات بالأسفل.</p>:<button className="btn-primary w-full !py-3">اصدر بطاقة دخول الورشة الرقمية 3D</button>}
    <p className="text-xs text-slate-400">تُحفظ بيانات الحجز والبطاقة على جهازك فقط.</p></form>
   <div>{pass?<div className="space-y-4">
     <div className="pass3d rounded-3xl p-6 border border-cyan-300/40">
      <p className="text-cyan-200 text-sm">3D WORKSHOP PASS • Warshty ورشتي</p>
      <h3 className="text-3xl font-black mt-3">{pass.name}</h3>
      <p className="mt-2 leading-8">{pass.role} • {pass.grade||'—'}<br/>🏫 المدرسة: {pass.school||'—'}<br/>🧩 القسم: {pass.department||'—'}<br/>🛠️ الورشة: {pass.workshop||pass.spec}<br/>👩‍🏫 المدرسون القائمون: {(pass.supervisors||[]).join('، ')||'—'}<br/>👨‍👩‍👦 ولي الأمر: {pass.guardianName||'—'} {pass.guardianPhone?<span dir="ltr">• {pass.guardianPhone}</span>:null}<br/>📍 {pass.gov} • 📱 {pass.device}<br/>🕔 {new Date(pass.slot).toLocaleString('ar-EG')}</p>
      <p className="font-mono text-2xl tracking-widest mt-5" dir="ltr">{pass.code}</p>
      <div className="qr" aria-hidden>{Array.from({length:81}).map((_,i)=><span key={i} className={(i*7+pass.code.charCodeAt(i%pass.code.length))%3?'bg-white':'bg-transparent'}/>)}</div>
     </div>
     <div className="glass rounded-3xl p-6 text-center border !border-amber-300/40">
      <p className="text-4xl">🏅</p><h3 className="font-black text-xl mt-2">شهادة إتمام ورشة تجريبية</h3>
      <p className="text-slate-300 mt-2 leading-8">تشهد Warshty ورشتي بأن <b className="text-white">{pass.name}</b> ({pass.grade||'—'}) من <b className="text-white">{pass.school||'—'}</b>، {pass.department||'—'}، أنجز {totalDone} من {totalTasks} مهام في {pass.workshop||pass.spec} ({overall}%)، بإشراف {(pass.supervisors||[]).join('، ')||'المدرسين القائمين على الورشة'}، وولي أمره {pass.guardianName||'—'}.</p>
      {overall<100&&<p className="text-amber-300 text-sm mt-2">أكمل باقي المهام داخل المختبر لتصل الشهادة إلى 100%.</p>}
     </div>
     <div className="flex gap-2"><button className="btn-primary flex-1" onClick={sharePass}>مشاركة / نسخ البطاقة</button>
     <button className="btn-ghost flex-1" onClick={()=>print()}>🖨️ طباعة</button></div>
    </div>:<div className="glass rounded-3xl p-8 text-center text-slate-300">املأ فورم الورشة وستظهر بطاقة الدخول ثلاثية الأبعاد وشهادتك هنا فورًا ببيانات المدرسة والقسم والورشة والمدرسين القائمين وولي الأمر.</div>}
   </div></div></section>
 {me&&me.role!=='student'&&<section id="bookings"><h2 className="h2">🎟️ {me.role==='parent'?'بطاقات وحجوزات ابني':'حجوزات الورشة'}</h2>
  {bookings.length===0?<div className="glass rounded-3xl p-8 text-center text-slate-300">لا حجوزات بعد.</div>:
  <div className="grid md:grid-cols-3 gap-4">{bookings.map(b=><article key={b.id} className="glass rounded-3xl p-5">
   <b>{b.pass.name}</b><p className="text-slate-300 text-sm mt-2 leading-7">🏫 {b.pass.school||'—'} • {b.pass.grade||''}<br/>🧩 {b.pass.department||'—'}<br/>🛠️ {b.pass.workshop||b.pass.spec}<br/>👩‍🏫 {(b.pass.supervisors||[]).join('، ')||'—'}<br/>👨‍👩‍👦 {b.pass.guardianName||'—'} {b.pass.guardianPhone||''}<br/>🕔 {new Date(b.pass.slot).toLocaleString('ar-EG')}</p>
   <p className="font-mono text-cyan-300 mt-2" dir="ltr">{b.pass.code}</p></article>)}</div>}
 </section>}
 {me?.role==='admin'&&<AdminPanel locked={locked} setLocked={setLocked}/>}
 </main>
 <footer className="border-t border-white/10 py-8 text-center text-slate-400 text-sm">Warshty ورشتي © {new Date().getFullYear()} • منصة تعليمية تجريبية لمدارس التكنولوجيا التطبيقية</footer>
 {tour>0&&<div className="fixed bottom-5 inset-x-4 z-50 max-w-md mx-auto glass rounded-3xl p-5 text-center shadow-2xl">
   <p className="font-bold">{tourSteps[tour-1][1]}</p><p className="text-xs text-slate-400 mt-1">{tour} / {tourSteps.length}</p>
   <div className="flex gap-2 mt-4"><button className="btn-ghost flex-1" onClick={()=>setTour(0)}>إنهاء</button>
   <button className="btn-primary flex-1" onClick={()=>{if(tour>=tourSteps.length)setTour(0);else{setTour(tour+1);
     document.querySelector(tourSteps[tour][0])?.scrollIntoView({behavior:'smooth'})}}}>التالي</button></div></div>}
 </div>
}
function Flip({title,icon,body}){const [f,setF]=useState(false);
 return <button onClick={()=>setF(!f)} aria-pressed={f} className="flip h-52 text-right">
  <span className={'flip-inner '+(f?'flipped':'')}>
   <span className="flip-face glass"><span className="text-5xl">{icon}</span><b className="text-xl mt-4">{title}</b><small className="text-cyan-300 mt-2">اضغط للقلب ↻</small></span>
   <span className="flip-face flip-back glass"><b className="text-cyan-300">{title}</b><span className="leading-8 mt-3">{body}</span></span>
  </span></button>}

function Field({label,error,children}){return <label className="block"><span className="text-sm text-slate-300 block mb-1">{label}</span>{children}{error&&<span className="text-rose-300 text-sm block mt-1" role="alert">{error}</span>}</label>}

const ROLE_OPTS=[['teacher','معلم'],['student','طالب'],['parent','ولي أمر']];
function AdminPanel({locked,setLocked}){
 const [users,setUsers]=useState([]),[counts,setCounts]=useState({}),[q,setQ]=useState(''),[roleF,setRoleF]=useState('');
 const [form,setForm]=useState({username:'',name:'',password:'',role:'student',school:'',department:'',workshop:'',grade:'',phone:'',email:''});
 const [msg,setMsg]=useState(''),[edit,setEdit]=useState(null);
 const load=async()=>{const d=await fetch(`/api/admin/users?q=${encodeURIComponent(q)}&role=${roleF}`).then(r=>r.json()).catch(()=>({}));
   setUsers(d.users||[]);setCounts(d.counts||{});if(d.locked!==undefined)setLocked(d.locked)};
 useEffect(()=>{load()},[q,roleF]);
 const api=async(url,method,body)=>{const r=await fetch(url,{method,headers:{'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
   const d=await r.json().catch(()=>({}));if(!r.ok){setMsg(d.error||Object.values(d.errors||{}).join(' • ')||'حصل خطأ');return null}setMsg('✅ تم');return d};
 const create=async e=>{e.preventDefault();const d=await api('/api/admin/users','POST',form);
   if(d){setForm({...form,username:'',name:'',password:'',phone:'',email:''});load()}};
 const toggleLock=async()=>{const d=await api('/api/admin/lock','POST',{locked:!locked});if(d)setLocked(d.locked)};
 const setF=(k,v)=>setForm(f=>({...f,[k]:v}));
 return <section id="admin"><h2 className="h2">🛡️ لوحة الأدمن — حسابات Warshty</h2>
  <p className="sub">انت وحدك من ينشئ اليوزرز ويختار معلم ولا طالب ولا ولي أمر، وتقدر تقفل أي حساب أو الورشة كلها في أي وقت.
  {' '}الأدمن: {counts.admin||0} • معلمون: {counts.teacher||0} • طلاب: {counts.student||0} • أولياء أمور: {counts.parent||0}</p>
  <div className="glass rounded-3xl p-5 mb-5 flex items-center gap-4 flex-wrap">
   <b className={locked?'text-rose-300':'text-emerald-300'}>{locked?'🔒 الورشة مقفولة — الأدمن فقط يدخل':'🔓 الورشة مفتوحة للمستخدمين'}</b>
   <button className={locked?'btn-primary':'btn-ghost'} onClick={toggleLock}>{locked?'فتح الورشة':'قفل الورشة كلها'}</button>
   {msg&&<span className="text-sm">{msg}</span>}</div>
  <form onSubmit={create} className="glass rounded-3xl p-6 grid md:grid-cols-3 gap-3 mb-6">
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
   <button className="btn-primary md:col-span-3 !py-3">إنشاء الحساب</button></form>
  <div className="flex gap-2 flex-wrap mb-4">
   <input className="input !w-64" placeholder="ابحث يوزر أو اسم أو مدرسة…" value={q} onChange={e=>setQ(e.target.value)}/>
   <select className="input !w-44" value={roleF} onChange={e=>setRoleF(e.target.value)}>
    <option value="">كل الأدوار</option><option value="admin">أدمن</option>{ROLE_OPTS.map(r=><option key={r[0]} value={r[0]}>{r[1]}</option>)}</select></div>
  <div className="space-y-3">{users.map(u=><article key={u.id} className="glass rounded-3xl p-4">
   <div className="flex gap-3 flex-wrap items-center">
    <b>{u.name}</b><span dir="ltr" className="text-cyan-300">@{u.username}</span>
    <span className="glass px-2 py-0.5 rounded-full text-xs">{u.roleAr}</span>
    <span className={u.active?'text-emerald-300 text-sm':'text-rose-300 text-sm'}>{u.active?'مفعّل':'🔒 مقفل'}</span>
    <span className="text-slate-400 text-sm">{[u.school,u.department,u.workshop,u.grade].filter(Boolean).join(' • ')}</span>
    <span className="mr-auto flex gap-2 flex-wrap">
     <button className="btn-ghost !py-1.5" onClick={()=>setEdit(edit?.id===u.id?null:{...u})}>تعديل</button>
     {u.role!=='admin'&&<button className="btn-ghost !py-1.5" onClick={async()=>{await api(`/api/admin/users/${u.id}`,'PATCH',{active:!u.active});load()}}>{u.active?'قفل الحساب':'فتح الحساب'}</button>}
     <button className="btn-ghost !py-1.5" onClick={async()=>{const pw=prompt(`كلمة مرور جديدة لـ ${u.name} (8 أحرف على الأقل)`);
       if(pw){await api(`/api/admin/users/${u.id}/reset-password`,'POST',{password:pw});load()}}}>إعادة تعيين كلمة المرور</button>
     {u.role!=='admin'&&<button className="btn-ghost !py-1.5 !text-rose-300" onClick={async()=>{
       if(confirm(`حذف حساب ${u.name} نهائيًا؟`)){await api(`/api/admin/users/${u.id}`,'DELETE');load()}}}>حذف</button>}
    </span></div>
   {edit?.id===u.id&&<form className="grid md:grid-cols-3 gap-3 mt-4" onSubmit={async e=>{e.preventDefault();
     const d=await api(`/api/admin/users/${u.id}`,'PATCH',edit);if(d){setEdit(null);load()}}}>
    <Field label="الاسم"><input className="input" value={edit.name} onChange={e=>setEdit({...edit,name:e.target.value})}/></Field>
    {u.role!=='admin'&&<Field label="الدور"><select className="input" value={edit.role} onChange={e=>setEdit({...edit,role:e.target.value})}>
     {ROLE_OPTS.map(r=><option key={r[0]} value={r[0]}>{r[1]}</option>)}</select></Field>}
    <Field label="المدرسة"><input className="input" value={edit.school} onChange={e=>setEdit({...edit,school:e.target.value})}/></Field>
    <Field label="القسم"><input className="input" value={edit.department} onChange={e=>setEdit({...edit,department:e.target.value})}/></Field>
    <Field label="الورشة"><input className="input" value={edit.workshop} onChange={e=>setEdit({...edit,workshop:e.target.value})}/></Field>
    <Field label="الصف"><input className="input" value={edit.grade} onChange={e=>setEdit({...edit,grade:e.target.value})}/></Field>
    <Field label="الهاتف"><input className="input" dir="ltr" value={edit.phone} onChange={e=>setEdit({...edit,phone:e.target.value})}/></Field>
    <button className="btn-primary">حفظ التعديل</button></form>}
  </article>)}</div></section>}
