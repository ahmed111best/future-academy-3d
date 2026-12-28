import {useEffect,useMemo,useRef,useState} from 'react';
import UnityCanvas from './UnityCanvas.jsx';
import {WORKSHOP_DEFS,WORKSHOP_BY_ID,evaluateCode,AI_SAMPLES,aiAccuracy,traceProgress,
 WIRING,wiringOk,energyState,agriState,culinaryState,inRange,applyStep,mergeProgress,
 progressTotals,emptyProgress} from '../lib/workshops.js';
import {sfx,setMuted} from '../lib/sfx.js';

const PHASES=[['الافتتاحية والمشكلة الواقعية',10],['العرض العملي',20],['التطبيق داخل المحاكي',30],['التقييم والشهادة',15]];
const loadLocal=()=>{try{return mergeProgress(JSON.parse(localStorage.getItem('warshty-progress-v2')||'{}'))}catch{return emptyProgress()}};

export default function CityLab({performance,reduced,onProgress}){
 const [active,setActive]=useState('software');
 const [progress,setProgress]=useState(loadLocal);
 const [sim,setSim]=useState({level:0,active:false,value:50});
 const [msg,setMsg]=useState('');
 const [muted,setMutedState]=useState(localStorage.getItem('warshty-muted')==='1');
 const [phase,setPhase]=useState(0),[seconds,setSeconds]=useState(PHASES[0][1]*60),[running,setRunning]=useState(false);
 const def=WORKSHOP_BY_ID[active],mine=progress[active]||{steps:[],points:0,badge:false};
 const totals=useMemo(()=>progressTotals(progress),[progress]);
 useEffect(()=>{setMuted(muted);localStorage.setItem('warshty-muted',muted?'1':'0')},[muted]);
 useEffect(()=>{localStorage.setItem('warshty-progress-v2',JSON.stringify(progress));onProgress?.(totals)},[progress]);
 useEffect(()=>{fetch('/api/progress').then(r=>r.ok?r.json():null).then(d=>{
   if(d?.progress)setProgress(p=>mergeProgress(p,d.progress))}).catch(()=>{})},[]);
 useEffect(()=>{setSim(s=>({...s,level:mine.steps.length,active:false}));setMsg('')},[active]);
 useEffect(()=>{if(!running)return;const id=setInterval(()=>setSeconds(s=>{if(s>0)return s-1;
   setPhase(p=>{const n=Math.min(p+1,3);setSeconds(PHASES[n][1]*60);if(p===3)setRunning(false);return n});return 0}),1000);
   return()=>clearInterval(id)},[running]);
 const saveServer=p=>{fetch('/api/progress',{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({progress:p})}).catch(()=>{})};
 const complete=(step,extraSim={})=>{
   if(mine.steps.includes(step)){setSim(s=>({...s,...extraSim,level:mine.steps.length}));return}
   const next=applyStep(progress,active,step);setProgress(next);saveServer(next);
   const lvl=next[active].steps.length;
   setSim(s=>({...s,...extraSim,level:lvl}));
   if(next[active].badge&&!mine.badge){sfx.badge();setMsg(`🏅 مبروك! حصلت على ${def.badge} وأُضيفت لملفك`)}
   else{sfx.success();setMsg(`✅ أحسنت! أنجزت: ${def.steps[step]} (+25 نقطة)`)}
 };
 const fail=m=>{sfx.error();setMsg('⚠️ '+m)};
 const enter=id=>{setActive(id);sfx.click();
   document.querySelector('#workshop-stage')?.scrollIntoView({behavior:reduced?'auto':'smooth'})};
 return <section id="lab">
  <div className="flex items-end justify-between gap-3 flex-wrap">
   <div><h2 className="h2">🏙️ مدينة المهن التطبيقية — 10 ورش تفاعلية</h2>
   <p className="sub">ادخل أي ورشة واشتغل بإيدك داخل المحاكاة ثلاثية الأبعاد: كود، فرز ذكي، خياطة، صيانة، توصيل دوائر، صياغة، طاقة، طهي، رافعة، وصوبة ذكية.</p></div>
   <button className="btn-ghost" onClick={()=>setMutedState(!muted)}>{muted?'🔇 المؤثرات الصوتية: صامتة':'🔊 المؤثرات الصوتية: تعمل'}</button>
  </div>
  <div className="glass rounded-3xl p-5 mb-5">
   <div className="flex justify-between gap-3 flex-wrap text-sm">
    <b>🎖️ ملف مهاراتك: {totals.badges}/10 شارات إتقان</b>
    <span>⭐ {totals.points} نقطة • {totals.steps}/{totals.total} مهمة • {totals.percent}%</span></div>
   <div className="h-3 bg-white/10 rounded-full mt-3 overflow-hidden">
    <div className="h-full bg-gradient-to-l from-cyan-300 via-emerald-400 to-amber-300 transition-all" style={{width:totals.percent+'%'}}/></div>
   <div className="flex gap-2 flex-wrap mt-3">{WORKSHOP_DEFS.map(w=>
    <span key={w.id} title={w.badge} className={'px-3 py-1.5 rounded-full text-xs border '+(progress[w.id]?.badge?
      'bg-amber-300/20 border-amber-300/60 text-amber-100':'border-white/15 text-slate-400')}>
     {progress[w.id]?.badge?'🏅':'🔒'} {w.badge.replace('شارة ','')}</span>)}</div>
  </div>
  {/* City hub map */}
  <div className="city-map glass rounded-[2rem] p-4 mb-6" role="navigation" aria-label="خريطة مدينة الورش">
   <div className="city-road" aria-hidden/>
   {WORKSHOP_DEFS.map((w,i)=>{const p=progress[w.id];
    return <button key={w.id} onClick={()=>enter(w.id)} aria-pressed={active===w.id}
     className={'city-building '+(active===w.id?'active':'')} style={{'--c':w.color}}>
     <span className="city-roof" aria-hidden/><span className="text-4xl">{w.icon}</span>
     <b className="block mt-1 leading-6">{w.name.replace('ورشة ','')}</b>
     <small className="text-slate-300" dir="ltr">{w.en}</small>
     <span className="block mt-2 text-xs">{p?.badge?'🏅 شارة الإتقان':`${p?.steps.length||0}/4 مهام • ${p?.points||0} نقطة`}</span>
     <span className="city-bar"><i style={{width:((p?.steps.length||0)*25)+'%'}}/></span>
    </button>})}
  </div>
  <div id="workshop-stage" className="grid lg:grid-cols-[1fr_340px] gap-4 scroll-mt-28">
   <div>
    <div className="flex items-center gap-3 flex-wrap mb-3">
     <span className="text-4xl">{def.icon}</span>
     <div><h3 className="font-black text-2xl">{def.name}</h3><p className="text-slate-300 text-sm">{def.desc}</p></div>
     <span className="mr-auto glass px-3 py-1.5 rounded-full text-xs" dir="ltr">Unity: {def.scene}</span>
    </div>
    <UnityCanvas workshop={active} performance={performance} reduced={reduced} sim={sim}/>
    <div className="glass rounded-3xl p-5 mt-4">
     <WorkshopControls key={active} id={active} steps={mine.steps} complete={complete} fail={fail} setSim={setSim} setMsg={setMsg}/>
     {msg&&<p className="mt-4 glass rounded-2xl px-4 py-3" role="status">{msg}</p>}
    </div>
   </div>
   <aside className="space-y-4">
    <div className="glass rounded-3xl p-5 lg:sticky lg:top-28">
     <div className="flex justify-between text-sm"><b>📋 مهام {def.name}</b><b>{mine.steps.length*25}%</b></div>
     <div className="h-3 bg-white/10 rounded-full mt-2 overflow-hidden">
      <div className="h-full transition-all" style={{width:(mine.steps.length*25)+'%',background:def.color}}/></div>
     <ol className="space-y-2 mt-4">{def.steps.map((t,i)=>{
      const done=mine.steps.includes(i),current=!done&&mine.steps.length===i;
      return <li key={t} className={'rounded-2xl p-3 flex gap-2 border '+(done?'border-emerald-400/40 bg-emerald-400/10':
        current?'border-cyan-300/60 bg-cyan-300/10':'border-white/10 opacity-70')}>
       <span>{done?'✅':current?'▶️':'⬜'}</span>
       <span className={done?'line-through text-slate-400':''}><b className="text-xs block text-slate-400">خطوة {i+1}</b>{t}</span>
       {done&&<span className="mr-auto text-emerald-300 text-xs">+25</span>}</li>})}</ol>
     <div className={'mt-4 rounded-2xl p-4 text-center border '+(mine.badge?'border-amber-300/60 bg-amber-300/15':'border-white/10')}>
      <p className="text-4xl">{mine.badge?'🏅':'🔒'}</p>
      <b className="block mt-1">{def.badge}</b>
      <small className="text-slate-300">{mine.badge?'مضافة إلى ملفك داخل الجلسة':'أكمل المهام الأربع لفتحها'}</small></div>
     <div className="border-t border-white/10 pt-4 mt-4">
      <b>⏱️ مؤقت الورشة</b>
      <p className="text-4xl font-black text-cyan-300 my-2" dir="ltr">{String(Math.floor(seconds/60)).padStart(2,'0')}:{String(seconds%60).padStart(2,'0')}</p>
      <div className="space-y-1 text-sm">{PHASES.map((p,i)=>
       <p key={p[0]} className={i===phase?'text-cyan-200 font-bold':'text-slate-400'}>{i===phase?'▶':'•'} {p[0]} — {p[1]} د</p>)}</div>
      <div className="flex gap-2 mt-3">
       <button className="btn-primary flex-1" onClick={()=>setRunning(!running)}>{running?'إيقاف':'ابدأ'}</button>
       <button className="btn-ghost" onClick={()=>{setPhase(0);setSeconds(PHASES[0][1]*60);setRunning(false)}}>تصفير</button></div>
     </div>
    </div>
   </aside>
  </div>
 </section>
}

function WorkshopControls(props){
 switch(props.id){
  case 'software':return <Software {...props}/>;
  case 'ai':return <AI {...props}/>;
  case 'fashion':return <Fashion {...props}/>;
  case 'automotive':return <Automotive {...props}/>;
  case 'robotics':return <Robotics {...props}/>;
  case 'jewelry':return <Jewelry {...props}/>;
  case 'energy':return <Energy {...props}/>;
  case 'culinary':return <Culinary {...props}/>;
  case 'logistics':return <Logistics {...props}/>;
  default:return <Agri {...props}/>;
 }
}
const Btn=({children,onClick,primary})=>(
 <button onClick={onClick} className={primary?'btn-primary':'btn-ghost'}>{children}</button>);
function Slider({label,value,min,max,unit,onChange}){
 return <label className="block"><span className="flex justify-between text-sm mb-1"><span>{label}</span><b dir="ltr">{value}{unit}</b></span>
 <input type="range" min={min} max={max} value={value} onChange={e=>onChange(+e.target.value)} className="w-full accent-cyan-300"/></label>}

function Software({complete,fail,setSim,steps}){
 const [code,setCode]=useState('// اكتب كود تشغيل خط الإنتاج\n');
 const run=()=>{const r=evaluateCode(code);
  if(r.motor)complete(0);if(r.light)complete(1);if(r.speed>=30)complete(2);
  if(r.ok){sfx.motor();complete(3,{active:true,value:r.speed})}
  else{sfx.error();fail(r.errors.join(' • '));setSim(s=>({...s,active:false,value:r.speed}))}};
 return <div><b>⌨️ محرر الكود المتصل بالمجسم</b>
  <p className="text-slate-300 text-sm mt-1">جرّب: <code dir="ltr" className="text-cyan-200">motor.on()</code> و <code dir="ltr" className="text-cyan-200">light.green()</code> و <code dir="ltr" className="text-cyan-200">speed(80)</code></p>
  <textarea dir="ltr" rows="6" value={code} spellCheck={false}
   onChange={e=>{setCode(e.target.value);sfx.key()}}
   className="input mt-3 font-mono !bg-black/60 text-emerald-200" aria-label="محرر الكود"/>
  <div className="flex gap-2 mt-3 flex-wrap">
   <Btn primary onClick={run}>▶ تشغيل الكود على المجسم</Btn>
   <Btn onClick={()=>setCode('motor.on()\nlight.green()\nspeed(80)\n')}>إدراج مثال</Btn>
   <Btn onClick={()=>{setSim(s=>({...s,active:false}));sfx.click()}}>إيقاف المحرك</Btn></div>
  <p className="text-sm mt-3">{steps.includes(3)?'🟢 المحرك يعمل والإضاءة خضراء على المجسم':'المجسم بانتظار كودك الصحيح'}</p></div>}

function AI({complete,fail,setSim}){
 const [placed,setPlaced]=useState({}),[selected,setSelected]=useState(null),[ran,setRan]=useState(false);
 const count=Object.keys(placed).length,acc=aiAccuracy(placed);
 const place=(id,bin)=>{if(!id)return;const next={...placed,[id]:bin};setPlaced(next);setSelected(null);sfx.sort();
  if(Object.keys(next).length>=4)complete(0);if(Object.keys(next).length>=6)complete(1)};
 const run=()=>{if(count<6)return fail('صنّف 6 عينات على الأقل لتدريب النموذج');
  setRan(true);sfx.motor();complete(2,{active:true});
  if(acc>=75)complete(3,{active:true});else fail(`دقة النموذج ${acc}% — راجع تصنيف العينات وحاول تاني`)};
 const bin=(key,title,cls)=><div onDragOver={e=>e.preventDefault()}
   onDrop={e=>place(e.dataTransfer.getData('text/plain'),key)}
   onClick={()=>selected&&place(selected,key)}
   className={'rounded-3xl border-2 border-dashed p-4 min-h-32 cursor-pointer '+cls}>
   <b>{title}</b><div className="flex gap-2 flex-wrap mt-3">
   {AI_SAMPLES.filter(s=>placed[s.id]===key).map(s=><span key={s.id} className="glass px-2 py-1 rounded-full text-xs">{s.label}</span>)}</div></div>;
 return <div><b>🧠 درّب نموذج الفرز: اسحب كل عينة لصندوقها (أو اضغط العينة ثم الصندوق)</b>
  <div className="flex gap-2 flex-wrap mt-3">{AI_SAMPLES.filter(s=>!placed[s.id]).map(s=>
   <button key={s.id} draggable onDragStart={e=>e.dataTransfer.setData('text/plain',s.id)}
    onClick={()=>{setSelected(s.id);sfx.click()}}
    className={'glass px-3 py-2 rounded-2xl cursor-grab '+(selected===s.id?'!border-cyan-300 ring-2 ring-cyan-300/50':'')}>📦 {s.label}</button>)}
   {count===8&&<span className="text-emerald-300">كل العينات مصنفة ✓</span>}</div>
  <div className="grid md:grid-cols-2 gap-3 mt-4">
   {bin('good','✅ منتجات سليمة','border-emerald-400/50 bg-emerald-400/5')}
   {bin('defect','❌ منتجات معيبة','border-rose-400/50 bg-rose-400/5')}</div>
  <div className="flex gap-3 items-center mt-4 flex-wrap">
   <Btn primary onClick={run}>▶ شغّل خط الفرز الذكي</Btn>
   <span className="text-sm">عينات: {count}/8 • دقة التدريب: <b className={acc>=75?'text-emerald-300':'text-amber-300'}>{count?acc+'%':'—'}</b></span>
   {ran&&<span className="text-sm text-cyan-200">الكاميرا تفرز المنتجات على الخط ثلاثي الأبعاد الآن</span>}</div></div>}

function Fashion({complete,fail,setSim}){
 const [fabric,setFabric]=useState(''),[color,setColor]=useState('#f472b6'),[pct,setPct]=useState(0),[points,setPoints]=useState([]);
 const path=useMemo(()=>Array.from({length:26},(_,i)=>({x:20+i*11.2,y:70+Math.sin(i*.75)*34})),[]);
 const ref=useRef(null);
 const trace=e=>{const r=ref.current.getBoundingClientRect();
  const p={x:(e.clientX-r.left)/r.width*320,y:(e.clientY-r.top)/r.height*150};
  const next=[...points,p].slice(-500);setPoints(next);
  const v=traceProgress(next,path);setPct(v);if(next.length%4===0)sfx.sewing();
  setSim(s=>({...s,active:true,colorHex:parseInt(color.slice(1),16)}));
  if(v>=45)complete(1);if(v>=85)complete(2,{active:true})};
 return <div><b>🧵 اختر القماش ثم مرّر إصبعك أو الماوس على خط الغرز المتقطع</b>
  <div className="flex gap-2 flex-wrap mt-3 items-center">
   {['قطن','حرير','جينز','كتان'].map(f=><button key={f} onClick={()=>{setFabric(f);sfx.click();complete(0)}}
     className={fabric===f?'btn-primary':'btn-ghost'}>{f}</button>)}
   <label className="flex items-center gap-2 text-sm">لون الفستان
    <input type="color" value={color} onChange={e=>setColor(e.target.value)} className="w-10 h-10 rounded cursor-pointer bg-transparent"/></label>
   <span className="text-sm">الغرز: <b>{pct}%</b></span></div>
  <svg ref={ref} viewBox="0 0 320 150" className="w-full mt-3 rounded-3xl border border-pink-300/30 bg-pink-400/5 touch-none cursor-crosshair"
   onPointerMove={e=>e.buttons&&trace(e)} onPointerDown={trace} role="img" aria-label="مسار خياطة للتتبع">
   <rect x="8" y="18" width="304" height="116" rx="18" fill={color} opacity=".22"/>
   <polyline points={path.map(p=>`${p.x},${p.y}`).join(' ')} fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="7 7"/>
   <polyline points={points.map(p=>`${p.x},${p.y}`).join(' ')} fill="none" stroke="#4ade80" strokeWidth="4" strokeLinecap="round"/>
   {path.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r="3" fill="#f9a8d4"/>)}</svg>
  <div className="flex gap-2 mt-3 flex-wrap">
   <Btn primary onClick={()=>pct>=85?complete(3,{active:false,colorHex:parseInt(color.slice(1),16)}):
     fail(`أكمل الغرز أولًا — وصلت ${pct}% والمطلوب 85%`)}>👗 تجميع قطعة الملابس</Btn>
   <Btn onClick={()=>{setPoints([]);setPct(0)}}>إعادة التتبع</Btn></div></div>}

function Automotive({complete,fail,setSim}){
 const [stage,setStage]=useState(0);
 const act=n=>{if(n===0){sfx.scan();setStage(1);complete(0,{active:false})}
  else if(n===1){if(stage<1)return fail('شغّل الفحص أولًا لتعرف الأجزاء التالفة');sfx.welding();setStage(2);complete(1)}
  else if(n===2){if(stage<2)return fail('فكّك الأجزاء التالفة أولًا');sfx.hammer();setStage(3);complete(2)}
  else{if(stage<3)return fail('ركّب الأجزاء الجديدة أولًا');sfx.scan();setStage(4);complete(3,{active:true})}};
 return <div><b>🔧 أداة فحص الأعطال وفك وتركيب المحرك والبطارية</b>
  <div className="grid md:grid-cols-4 gap-2 mt-3">
   {[['🔍 فحص الأعطال','بطارية ضعيفة + عاكس تالف'],['🔩 فك الأجزاء','المحرك والبطارية والعاكس'],
     ['🧩 تركيب الجديد','قطع سليمة بمواصفات المصنع'],['✅ إعادة الفحص','كل الأنظمة سليمة']].map((x,i)=>
    <button key={x[0]} onClick={()=>act(i)} className={'rounded-2xl p-4 text-right border '+
      (stage>i?'border-emerald-400/50 bg-emerald-400/10':'border-white/15 glass')}>
     <b className="block">{x[0]}</b><small className="text-slate-300">{stage>i?x[1]:'اضغط للتنفيذ بالترتيب'}</small></button>)}</div>
  <p className="text-sm mt-3">{stage>=4?'🟢 السيارة سليمة وجاهزة للطريق':stage>=1?'⚠️ الفحص وجد: بطارية ضعيفة وعاكسًا تالفًا — فكّك وركّب':'وصّل أداة التشخيص بالسيارة وابدأ الفحص'}</p></div>}

function Robotics({complete,fail,setSim}){
 const [links,setLinks]=useState({}),[sel,setSel]=useState(null);
 const targets=WIRING.map(w=>w[2]);
 const connect=target=>{if(!sel)return;const next={...links,[sel]:target};setLinks(next);setSel(null);sfx.click();
  const right=WIRING.filter(([a,,b])=>next[a]===b).length;
  if(right>=1)complete(0);if(right>=2)complete(1);if(right>=4)complete(2)};
 const run=()=>{if(wiringOk(links)){sfx.motor();complete(3,{active:true})}
  else fail('في توصيلة غلط — راجع ألوان الأسلاك وأسماء الأطراف')};
 return <div><b>🔌 وصّل الدائرة: اضغط طرفًا من اليمين ثم هدفه الصحيح</b>
  <div className="grid grid-cols-2 gap-6 mt-4 max-w-xl">
   <div className="space-y-2">{WIRING.map(([id,label])=>
    <button key={id} onClick={()=>{setSel(id);sfx.click()}}
     className={'w-full rounded-2xl p-3 text-right border '+(sel===id?'border-cyan-300 bg-cyan-300/15':
       links[id]?'border-emerald-400/50 bg-emerald-400/10':'border-white/15 glass')}>
     ● {label} {links[id]?'← '+WIRING.find(w=>w[2]===links[id])?.[3]:''}</button>)}</div>
   <div className="space-y-2">{[...targets].reverse().map(id=>{const w=WIRING.find(x=>x[2]===id);
    return <button key={id} onClick={()=>connect(id)} className="w-full rounded-2xl p-3 text-right border border-white/15 glass">○ {w[3]}</button>})}</div>
  </div>
  <div className="flex gap-2 mt-4"><Btn primary onClick={run}>🦾 تشغيل الذراع الروبوتية</Btn>
   <Btn onClick={()=>setLinks({})}>فصل الأسلاك</Btn></div></div>}

function Jewelry({complete,fail,setSim}){
 const [shape,setShape]=useState(0),[gem,setGem]=useState(''),[placed,setPlaced]=useState(0);
 const hammer=()=>{const v=Math.min(100,shape+14);setShape(v);sfx.hammer();
  setSim(s=>({...s,active:true,value:v,gems:placed}));if(v>=84)complete(0,{value:v,gems:placed})};
 const place=()=>{if(!gem)return fail('اختر الحجر الكريم أولًا');
  const v=Math.min(5,placed+1);setPlaced(v);sfx.sort();setSim(s=>({...s,gems:v,value:shape}));
  if(v>=5)complete(2,{gems:5})};
 return <div><b>🔨 شكّل المعدن بالمطرقة ثم ركّب الأحجار على الخاتم</b>
  <div className="flex gap-3 items-center flex-wrap mt-3">
   <Btn primary onClick={hammer}>🔨 اطرق المعدن</Btn>
   <span className="text-sm">استدارة الخاتم: <b>{shape}%</b></span>
   <span className="flex-1 min-w-32 h-3 bg-white/10 rounded-full overflow-hidden">
    <i className="block h-full bg-amber-300 transition-all" style={{width:shape+'%'}}/></span></div>
  <div className="flex gap-2 flex-wrap mt-4">{[['ياقوت','🔴'],['زمرد','🟢'],['ياقوت أزرق','🔵'],['ألماس','💎']].map(g=>
   <button key={g[0]} onClick={()=>{setGem(g[0]);sfx.click();complete(1)}} className={gem===g[0]?'btn-primary':'btn-ghost'}>{g[1]} {g[0]}</button>)}
   <Btn onClick={place}>تركيب حجر ({placed}/5)</Btn></div>
  <Btn primary onClick={()=>shape>=84&&placed>=5?complete(3,{active:false,gems:5}):
    fail('أكمل تشكيل المعدن وتركيب الأحجار الخمسة أولًا')}>✨ تلميع وعرض الخاتم</Btn></div>}

function Energy({complete,fail,setSim}){
 const [angle,setAngle]=useState(10),[load,setLoad]=useState(85),[cooling,setCooling]=useState(25);
 const st=energyState({angle,load,cooling});
 const upd=(a,l,c)=>{setAngle(a);setLoad(l);setCooling(c);const s=energyState({angle:a,load:l,cooling:c});
  setSim(x=>({...x,value:a,active:s.safe}));
  if(inRange(a,28,42))complete(0,{value:a});
  if(Math.abs(s.solar-l)<=25)complete(1,{value:a});
  if(inRange(s.temp,35,70))complete(2,{value:a});
  if(s.safe)complete(3,{value:a,active:true})};
 return <div><b>🎛️ لوحة تحكم محطة الطاقة: زاوية الشمس والحمل والتبريد</b>
  <div className="grid md:grid-cols-3 gap-4 mt-4">
   <Slider label="زاوية الألواح الشمسية (المثالية 35°)" value={angle} min={0} max={70} unit="°" onChange={v=>upd(v,load,cooling)}/>
   <Slider label="حمل الشبكة" value={load} min={20} max={100} unit="%" onChange={v=>upd(angle,v,cooling)}/>
   <Slider label="تبريد المحطة النووية" value={cooling} min={0} max={100} unit="%" onChange={v=>upd(angle,load,v)}/></div>
  <div className="grid grid-cols-3 gap-3 mt-4 text-center">
   {[['☀️ إنتاج شمسي',st.solar+'%'],['🌡️ حرارة القلب',st.temp+'°'],['حالة المحطة',st.safe?'🟢 آمنة':'🟠 تحتاج ضبط']].map(x=>
    <div key={x[0]} className="glass rounded-2xl p-4"><small className="text-slate-300">{x[0]}</small><b className="block text-2xl mt-1">{x[1]}</b></div>)}</div></div>}

function Culinary({complete,fail,setSim}){
 const [picked,setPicked]=useState([]),[temp,setTemp]=useState(120),[time,setTime]=useState(4);
 const all=['طماطم','جبن','ريحان','عجينة','شوكولاتة','قهوة'];
 const st=culinaryState({ingredients:picked,temp,time});
 const toggle=x=>{const next=picked.includes(x)?picked.filter(y=>y!==x):[...picked,x];
  setPicked(next);sfx.click();
  if(culinaryState({ingredients:next,temp,time}).picked===4&&next.length===4)complete(0)};
 const upd=(t,ti)=>{setTemp(t);setTime(ti);
  if(inRange(t,180,230))complete(1,{active:true});
  if(inRange(ti,10,18))complete(2,{active:true})};
 return <div><b>🍕 جهّز بيتزا المطعم: مكونات صحيحة وحرارة ووقت مضبوطان</b>
  <div className="flex gap-2 flex-wrap mt-3">{all.map(x=>
   <button key={x} onClick={()=>toggle(x)} className={picked.includes(x)?'btn-primary':'btn-ghost'}>
    {picked.includes(x)?'✅ ':'＋ '}{x}</button>)}</div>
  <div className="grid md:grid-cols-2 gap-4 mt-4">
   <Slider label="حرارة الفرن (180-230°)" value={temp} min={80} max={300} unit="°" onChange={v=>upd(v,time)}/>
   <Slider label="وقت الطهي (10-18 دقيقة)" value={time} min={1} max={30} unit="د" onChange={v=>upd(temp,v)}/></div>
  <div className="flex gap-2 mt-4 items-center flex-wrap">
   <Btn primary onClick={()=>{if(st.ok){sfx.steam();complete(3,{active:true})}
     else fail('راجع المكونات الأربعة فقط، والحرارة 180-230، والوقت 10-18 دقيقة')}}>🍽️ تقديم الطبق</Btn>
   <span className="text-sm">مكونات صحيحة: {st.picked}/4</span></div></div>}

const CONTAINERS=[{id:'blue',label:'حاوية زرقاء',zone:'منطقة الاتصالات',x:3.6,z:-2.2,color:0x2563eb},
 {id:'orange',label:'حاوية برتقالية',zone:'منطقة الصناعة',x:3.6,z:0,color:0xea580c},
 {id:'green',label:'حاوية خضراء',zone:'منطقة الأغذية',x:3.6,z:2.2,color:0x16a34a}];
function Logistics({complete,fail,setSim}){
 const [pos,setPos]=useState({x:-1.5,z:1.4}),[carrying,setCarrying]=useState(null),[doneIds,setDoneIds]=useState([]);
 const move=(dx,dz)=>{const next={x:Math.max(-4.5,Math.min(4.5,pos.x+dx)),z:Math.max(-2.8,Math.min(2.8,pos.z+dz))};
  setPos(next);sfx.forklift();
  setSim(s=>({...s,x:next.x,z:next.z,carrying:!!carrying,cargoColor:CONTAINERS.find(c=>c.id===carrying)?.color}));
  if(next.x<-2.5)complete(0,{x:next.x,z:next.z})};
 const pickup=id=>{if(carrying)return fail('الرافعة تحمل حاوية بالفعل');
  setCarrying(id);sfx.forklift();complete(1,{carrying:true,cargoColor:CONTAINERS.find(c=>c.id===id).color,x:pos.x,z:pos.z})};
 const drop=()=>{if(!carrying)return fail('ارفع حاوية أولًا');
  const c=CONTAINERS.find(x=>x.id===carrying);
  if(Math.abs(pos.x-c.x)>1.3||Math.abs(pos.z-c.z)>1.1)
   return fail(`قرّب الرافعة من ${c.zone} (يمين الخريطة) ثم أنزل الحاوية`);
  const next=[...doneIds,carrying];setDoneIds(next);setCarrying(null);sfx.success();
  setSim(s=>({...s,carrying:false,x:pos.x,z:pos.z}));
  if(next.length>=2)complete(2);if(next.length>=3)complete(3)};
 return <div><b>🚜 قُد الرافعة الشوكية بالأسهم، ارفع الحاويات من اليسار وضعها في مناطقها يمينًا</b>
  <div className="flex gap-4 flex-wrap mt-4 items-start">
   <div className="grid grid-cols-3 gap-1 w-36" dir="ltr">
    <span/><button className="btn-ghost" aria-label="للأمام" onClick={()=>move(0,-1.1)}>⬆️</button><span/>
    <button className="btn-ghost" aria-label="يسار" onClick={()=>move(-1.4,0)}>⬅️</button>
    <button className="btn-ghost" aria-label="للخلف" onClick={()=>move(0,1.1)}>⬇️</button>
    <button className="btn-ghost" aria-label="يمين" onClick={()=>move(1.4,0)}>➡️</button></div>
   <div className="space-y-2 flex-1 min-w-56">
    {CONTAINERS.map(c=><div key={c.id} className="flex gap-2 items-center flex-wrap">
     <span className="glass px-3 py-2 rounded-2xl text-sm">{doneIds.includes(c.id)?'✅':carrying===c.id?'🏗️':'📦'} {c.label} ← {c.zone}</span>
     {!doneIds.includes(c.id)&&carrying!==c.id&&<Btn onClick={()=>pickup(c.id)}>ارفعها</Btn>}</div>)}
    <Btn primary onClick={drop}>إنزال الحاوية في منطقتها</Btn>
    <p className="text-sm text-slate-300">موضع الرافعة: x={pos.x.toFixed(1)} • z={pos.z.toFixed(1)} • مرتب: {doneIds.length}/3</p>
   </div></div></div>}

function Agri({complete,fail,setSim}){
 const [humidity,setHumidity]=useState(30),[irrigation,setIrrigation]=useState(15),[light,setLight]=useState(35);
 const st=agriState({humidity,irrigation,light});
 const upd=(h,i,l)=>{setHumidity(h);setIrrigation(i);setLight(l);
  const s=agriState({humidity:h,irrigation:i,light:l});
  setSim(x=>({...x,value:s.growth,active:inRange(i,40,70)}));
  if(inRange(h,55,75))complete(0,{value:s.growth});
  if(inRange(i,40,70)){sfx.water();complete(1,{value:s.growth,active:true})}
  if(inRange(l,60,90))complete(2,{value:s.growth});
  if(s.ideal)complete(3,{value:s.growth,active:true})};
 return <div><b>🌡️ حساسات الصوبة الذكية: رطوبة وري وإضاءة في النطاق المثالي</b>
  <div className="grid md:grid-cols-3 gap-4 mt-4">
   <Slider label="رطوبة التربة (55-75%)" value={humidity} min={0} max={100} unit="%" onChange={v=>upd(v,irrigation,light)}/>
   <Slider label="الري الآلي (40-70%)" value={irrigation} min={0} max={100} unit="%" onChange={v=>upd(humidity,v,light)}/>
   <Slider label="إضاءة النمو (60-90%)" value={light} min={0} max={100} unit="%" onChange={v=>upd(humidity,irrigation,v)}/></div>
  <div className="mt-4"><div className="flex justify-between text-sm"><span>🌱 مؤشر نمو المحصول</span><b>{st.growth}%</b></div>
   <div className="h-4 bg-white/10 rounded-full mt-2 overflow-hidden">
    <div className="h-full bg-gradient-to-l from-lime-300 to-emerald-500 transition-all" style={{width:st.growth+'%'}}/></div>
   <p className="text-sm mt-2">{st.ideal?'🟢 بيئة نمو مثالية داخل الصوبة':'اضبط الحساسات الثلاثة داخل نطاقاتها الخضراء'}</p></div></div>}
