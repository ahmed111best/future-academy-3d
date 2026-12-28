import {useEffect,useMemo,useRef,useState} from 'react';
import UnityCanvas from './UnityCanvas.jsx';
import {WORKSHOP_DEFS,WORKSHOP_BY_ID,evaluateCode,AI_SAMPLES,aiAccuracy,traceProgress,
 WIRING,wiringOk,energyState,agriState,culinaryState,inRange,applyStep,mergeProgress,
 progressTotals,emptyProgress} from '../lib/workshops.js';
import {sfx,setMuted} from '../lib/sfx.js';

const FACTS={
 software:'مبرمج الأنظمة يحوّل الأوامر النصية إلى حركة حقيقية في خطوط الإنتاج والمحركات.',
 ai:'كاميرات الفحص بالذكاء الاصطناعي تفرز آلاف المنتجات في الدقيقة وتكشف العيوب الدقيقة.',
 fashion:'مصمم الأزياء الرقمي يجرّب القماش واللون على المجسم قبل قصّ أول قطعة قماش.',
 automotive:'فني السيارات الكهربائية يشخّص البطارية والعاكس بأدوات إلكترونية قبل فك أي جزء.',
 robotics:'مهندس الميكاترونيكس يربط الحساسات والمحركات والتحكم في نظام واحد متكامل.',
 jewelry:'الصائغ يشكّل المعدن بالطرق التدريجي حتى يستدير الخاتم دون أن يتشقق.',
 energy:'مشغّل محطة الطاقة يوازن الإنتاج مع حمل الشبكة لحظة بلحظة لحماية الشبكة.',
 culinary:'الشيف المحترف يضبط الحرارة والوقت بدقة لأن دقيقة واحدة تغيّر قوام الطبق.',
 logistics:'مدير المخزن الذكي يتتبع كل حاوية بموقعها حتى لا يضيع أي منتج في الطريق.',
 agri:'مهندس الزراعة الذكية يقرأ حساسات الرطوبة والري ليوفّر الماء ويرفع المحصول.'};
const PHASES=[['الافتتاحية والمشكلة الواقعية',10],['العرض العملي',20],['التطبيق داخل المحاكي',30],['التقييم والشهادة',15]];
const LEVEL_TITLES=['متدرب مبتدئ','متدرب نشيط','فني صاعد','محترف الورش','خبير مدينة المهن'];
const loadLocal=()=>{try{return mergeProgress(JSON.parse(localStorage.getItem('warshty-progress-v2')||'{}'))}catch{return emptyProgress()}};
const GLASS_DARK='linear-gradient(165deg,rgba(10,22,44,.86),rgba(3,8,18,.80))';

/* ---------- Inline SVG icon set (stroke, currentColor) ---------- */
const PATHS={
 city:<><path d="M4 21V8l6-4v17M10 21V11l6-3v13M16 21V13l4-2v10M2.5 21h19"/><path d="M7 9h.01M7 13h.01M7 17h.01M13 13h.01M13 17h.01"/></>,
 volume:<><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5H4Z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></>,
 volumeX:<><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5H4Z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/></>,
 medal:<><circle cx="12" cy="14.5" r="5.5"/><path d="m8.8 10-3-6.5h4l2.2 4 2.2-4h4l-3 6.5"/><path d="m10.2 14.5 1.4 1.4 2.4-2.7"/></>,
 star:<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5Z"/>,
 lock:<><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></>,
 check:<path d="m4.5 12.5 5 5 10-11"/>,
 checkCircle:<><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 5-5.5"/></>,
 alert:<><path d="M12 3.5 2.8 20h18.4L12 3.5Z"/><path d="M12 10v4.5M12 17.4h.01"/></>,
 play:<path d="M7 4.5v15l13-7.5-13-7.5Z"/>,
 pause:<path d="M7 4.5v15M17 4.5v15"/>,
 reset:<><path d="M4 12a8 8 0 1 0 2.3-5.6M4 3v4.5h4.5"/></>,
 timer:<><circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.8 1.8M9.5 2.8h5M12 2.8v3.2"/></>,
 list:<><path d="M9 6h11M9 12h11M9 18h11"/><path d="m3.5 6 1 1 2-2M3.5 12l1 1 2-2M3.5 18l1 1 2-2"/></>,
 code:<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/>,
 cpu:<><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="10" y="10" width="4" height="4"/><path d="M9 6V3M15 6V3M9 21v-3M15 21v-3M6 9H3M6 15H3M21 9h-3M21 15h-3"/></>,
 scissors:<><circle cx="6" cy="6" r="2.8"/><circle cx="6" cy="18" r="2.8"/><path d="M8.3 7.8 20 19M8.3 16.2 20 5"/></>,
 shirt:<path d="M8.5 4 3 8l2.5 3L8 9.5V20h8V9.5L18.5 11 21 8l-5.5-4a3.5 3.5 0 0 1-7 0Z"/>,
 car:<><path d="M4.5 16 6 9.5A2 2 0 0 1 8 8h8a2 2 0 0 1 2 1.5L19.5 16"/><rect x="3" y="16" width="18" height="3.5" rx="1"/><circle cx="7.5" cy="19.5" r="1.6"/><circle cx="16.5" cy="19.5" r="1.6"/></>,
 bot:<><rect x="4.5" y="8" width="15" height="11" rx="2.5"/><path d="M12 8V4.5M9 4.5h6"/><circle cx="9.3" cy="13.5" r="1.1"/><circle cx="14.7" cy="13.5" r="1.1"/><path d="M9.5 16.8h5"/></>,
 gem:<><path d="M7 3.5h10L21 9l-9 11.5L3 9l4-5.5Z"/><path d="M3 9h18M12 20.5 8.5 9l2-5.5M12 20.5 15.5 9l-2-5.5"/></>,
 sun:<><circle cx="12" cy="12" r="4"/><path d="M12 2.8v2.7M12 18.5v2.7M2.8 12h2.7M18.5 12h2.7M5.2 5.2l1.9 1.9M16.9 16.9l1.9 1.9M18.8 5.2l-1.9 1.9M7.1 16.9l-1.9 1.9"/></>,
 bolt:<path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z"/>,
 utensils:<><path d="M7 3v7M4.5 3v4a2.5 2.5 0 0 0 5 0V3M7 10v11M17.5 3c-1.8 1.5-2.5 4-2.5 6.5 0 2 .8 3 2.5 3V21"/></>,
 truck:<><path d="M2.5 6h12v11h-12zM14.5 10h4l3 3.5V17h-7"/><circle cx="7" cy="17.8" r="1.9"/><circle cx="17.5" cy="17.8" r="1.9"/></>,
 leaf:<><path d="M5 19C5 10 11 4.5 20 4c.5 9-5 15-13 15"/><path d="M5 19c2-6 6-10 11-12"/></>,
 wrench:<path d="M14.7 6.3a4.5 4.5 0 0 0-6 5.6L3 17.6V21h3.4l5.7-5.7a4.5 4.5 0 0 0 5.6-6l-3 3-2.4-.6-.6-2.4 3-3Z"/>,
 plug:<><path d="M9 3v5M15 3v5M6.5 8h11v3a5.5 5.5 0 0 1-11 0V8ZM12 16.5V21"/></>,
 hammer:<><path d="m13 11 7.5 7.5a1.8 1.8 0 0 1-2.5 2.5L10.5 13.5"/><path d="M14.5 4.5c2.8.3 5 2.5 5.3 5.3l-3.3.7-2.7-2.7.7-3.3ZM11 8l4 4-2.5 2.5-4-4L11 8Z"/></>,
 package:<><path d="m12 3 8.5 4.5v9L12 21l-8.5-4.5v-9L12 3Z"/><path d="m3.5 7.5 8.5 4.5 8.5-4.5M12 12v9"/></>,
 search:<><circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.6-4.6"/></>,
 puzzle:<path d="M10 4a2.2 2.2 0 1 1 4 0h4v6a2.2 2.2 0 1 0 0 4v6h-6a2.2 2.2 0 1 0-4 0H4v-6a2.2 2.2 0 1 1 0-4V4h6Z"/>,
 shield:<><path d="M12 3l7 2.5V11c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V5.5L12 3Z"/><path d="m9 11.5 2 2 4-4.5"/></>,
 thermo:<><path d="M10 4a2 2 0 0 1 4 0v9.3a4.5 4.5 0 1 1-4 0V4Z"/><circle cx="12" cy="17.5" r="1.6"/></>,
 droplet:<path d="M12 3.5S5.5 10.5 5.5 15a6.5 6.5 0 0 0 13 0C18.5 10.5 12 3.5 12 3.5Z"/>,
 spark:<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>,
 x:<path d="m6 6 12 12M18 6 6 18"/>,
 plus:<path d="M12 5v14M5 12h14"/>,
 arrowUp:<path d="M12 20V5M5.5 11.5 12 5l6.5 6.5"/>,
 arrowDown:<path d="M12 4v15M5.5 12.5 12 19l6.5-6.5"/>,
 arrowLeft:<path d="M20 12H5M11.5 5.5 5 12l6.5 6.5"/>,
 arrowRight:<path d="M4 12h15M12.5 5.5 19 12l-6.5 6.5"/>,
 lift:<><path d="M4 21V4M4 17h7M11 17v-4h6v4M8 21h13"/><circle cx="8" cy="19" r="1.6"/><circle cx="17" cy="19" r="1.6"/></>,
 gauge:<><path d="M4 15a8 8 0 1 1 16 0"/><path d="m12 15 4-5"/><circle cx="12" cy="15" r="1.4"/><path d="M3 19h18"/></>,
};
const WORKSHOP_ICON={software:'code',ai:'cpu',fashion:'shirt',automotive:'car',robotics:'bot',
 jewelry:'gem',energy:'sun',culinary:'utensils',logistics:'truck',agri:'leaf'};
function Icon({n,size=18,className=''}){
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
  strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
  className={'shrink-0 '+className}>{PATHS[n]||PATHS.spark}</svg>}
function IconBadge({n,size=22,className='',style}){
 return <span className={'icon-badge '+className} style={style}><Icon n={n} size={size}/></span>}
function CtrlHead({icon,title,hint}){
 return <div className="flex items-center gap-3 flex-wrap">
  <IconBadge n={icon} size={20}/>
  <div className="min-w-0"><b className="block text-[17px] leading-7">{title}</b>
  {hint&&<p className="text-slate-400 text-sm leading-6">{hint}</p>}</div></div>}

/* ---------- Portal gate: one workshop entrance arch over the stage ---------- */
function PortalGate({w,p,active,onEnter}){
 const done=p?.steps.length||0,earned=!!p?.badge,pct=done*25;
 const R=25,C=2*Math.PI*R;
 return <button type="button" onClick={()=>onEnter(w.id)} aria-pressed={active}
  aria-label={`ادخل ${w.name} — ${done} من 4 مهام${earned?' — شارة الإتقان محققة':''}`}
  className={'portal-gate group relative shrink-0 snap-center w-[104px] max-sm:w-[94px] overflow-hidden '+
   'rounded-t-[3rem] rounded-b-[1.1rem] border px-2 pt-3 pb-2.5 text-center text-white backdrop-blur-xl '+
   'transition-all duration-300 hover:-translate-y-1.5 focus-visible:-translate-y-1.5 '+
   (active?'portal-gate-active -translate-y-1 scale-[1.05]':'portal-gate-idle opacity-90 hover:opacity-100')}
  style={{'--c':w.color,
   borderColor:`color-mix(in srgb, ${w.color} ${active?85:45}%, transparent)`,
   background:`linear-gradient(180deg, color-mix(in srgb, ${w.color} ${active?34:20}%, rgba(2,6,23,.55)), rgba(2,6,23,.82))`,
   boxShadow:active?`0 0 0 2px ${w.color}, 0 18px 44px rgba(0,0,0,.5), 0 0 38px color-mix(in srgb, ${w.color} 60%, transparent)`
    :`0 14px 34px rgba(0,0,0,.45), 0 0 18px color-mix(in srgb, ${w.color} 28%, transparent)`}}>
  <span className="portal-arch pointer-events-none absolute inset-1.5 rounded-t-[2.6rem] rounded-b-[.9rem] border border-white/10" aria-hidden/>
  {active&&<span className="portal-beam pointer-events-none absolute top-1.5 inset-x-7 h-1 rounded-full animate-pulse"
   style={{background:w.color,boxShadow:`0 0 14px ${w.color}`}} aria-hidden/>}
  <span className="portal-ring relative mx-auto grid h-14 w-14 place-items-center" aria-hidden>
   <svg className="absolute inset-0 -rotate-90" viewBox="0 0 60 60">
    <circle cx="30" cy="30" r={R} fill="rgba(2,6,23,.55)" stroke="rgba(255,255,255,.14)" strokeWidth="4"/>
    <circle cx="30" cy="30" r={R} fill="none" stroke={earned?'#fbbf24':w.color} strokeWidth="4"
     strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C*(1-pct/100)}
     style={{transition:'stroke-dashoffset .7s ease',filter:`drop-shadow(0 0 5px ${earned?'#fbbf24':w.color})`}}/>
   </svg>
   <span style={{color:earned?'#fcd34d':w.color}}><Icon n={WORKSHOP_ICON[w.id]||'wrench'} size={24}/></span>
   {earned&&<span className="portal-badge absolute -top-1 -end-1 grid h-6 w-6 place-items-center rounded-full border border-amber-300/70 bg-amber-400/25 text-amber-200">
    <Icon n="medal" size={13}/></span>}
  </span>
  <b className="portal-name mt-1.5 block min-h-10 text-[13px] font-black leading-5">{w.name.replace('ورشة ','')}</b>
  <small className="block truncate text-[10px] tracking-wide text-slate-400" dir="ltr">{w.en}</small>
  <span className={'portal-state mt-1 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-extrabold '+
    (earned?'border-amber-300/60 bg-amber-400/15 text-amber-100':'border-white/15 bg-slate-950/50 text-slate-200')}>
   <Icon n={earned?'medal':active?'play':'star'} size={11}/>
   {earned?'شارة الإتقان':active?'أنت هنا':`${done}/4 • ${p?.points||0} نقطة`}</span>
  <span className="portal-bar mt-2 block h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden>
   <i className="block h-full rounded-full transition-all duration-700"
    style={{width:pct+'%',background:earned?'linear-gradient(90deg,#f59e0b,#fde68a)':w.color,
     boxShadow:`0 0 10px ${earned?'#fbbf24':w.color}`}}/></span>
 </button>}

/* ---------- Trainee avatar standing in the city ---------- */
function AvatarTrainee({color,level,title,points,xpPct,reduced}){
 const vest={fill:color,transition:'fill .5s ease'};
 return <figure className="avatar-trainee pointer-events-none relative z-10 mx-auto select-none"
  aria-label={`شخصية المتدرب — المستوى ${level}، ${title}`}>
  <div className={'avatar-bob '+(reduced?'':'motion-safe:[animation:float_6s_ease-in-out_infinite]')}>
   <svg viewBox="0 0 160 212" className="h-32 w-auto mx-auto drop-shadow-[0_18px_28px_rgba(0,0,0,.55)]" aria-hidden="true">
    <ellipse cx="80" cy="202" rx="47" ry="9" fill="rgba(0,0,0,.45)"/>
    {/* legs + boots */}
    <path d="M62 138h15l-2 52H58l4-52Z" fill="#1e3a5f"/><path d="M84 138h15l5 52H87l-3-52Z" fill="#24466e"/>
    <path d="M52 190h27v10H48a6 6 0 0 1 4-10Z" fill="#0f172a"/><path d="M84 190h27l4 10H84v-10Z" fill="#0f172a"/>
    {/* raised waving arm (viewer right) */}
    <path d="M104 92 132 58l11 8-24 36-15-10Z" fill="#0ea5e9"/>
    <circle cx="139" cy="58" r="10" fill="#f2c49b"/>
    {/* tool arm (viewer left) holding a wrench */}
    <path d="M57 92 34 128l12 8 20-32-9-12Z" fill="#0284c7"/>
    <circle cx="39" cy="135" r="10" fill="#f2c49b"/>
    <g transform="translate(30 138) rotate(-28)" fill="#cbd5e1">
     <path d="M6 0a9 9 0 1 0 7 13l3 22 8-2-4-21A9 9 0 0 0 6 0Zm2 7a4.5 4.5 0 1 1 5 4L9 8l-1-1Z"/>
    </g>
    {/* torso: shirt + hi-vis vest in the active workshop colour */}
    <path d="M56 84q24-10 48 0l6 58H50l6-58Z" fill="#0ea5e9"/>
    <path d="M58 82l18 12v48H50l8-60Z" style={vest}/>
    <path d="M102 82l-18 12v48h26l-8-60Z" style={vest}/>
    <path d="M52 112h24v7H51l1-7Zm32 0h24l1 7H84v-7Z" fill="#e2e8f0" opacity=".9"/>
    <rect x="50" y="140" width="60" height="9" rx="3" fill="#78350f"/>
    <rect x="56" y="141" width="13" height="13" rx="3" fill="#92400e"/>
    <rect x="92" y="141" width="13" height="13" rx="3" fill="#92400e"/>
    {/* head + hard hat */}
    <circle cx="80" cy="52" r="24" fill="#f2c49b"/>
    <circle cx="71" cy="52" r="3" fill="#1e293b"/><circle cx="89" cy="52" r="3" fill="#1e293b"/>
    <path d="M70 63q10 8 20 0" fill="none" stroke="#9a3412" strokeWidth="3.4" strokeLinecap="round"/>
    <circle cx="62" cy="60" r="4.5" fill="#fb923c" opacity=".55"/><circle cx="98" cy="60" r="4.5" fill="#fb923c" opacity=".55"/>
    <path d="M53 44a27 27 0 0 1 54 0Z" fill="#fbbf24"/>
    <rect x="72" y="14" width="16" height="12" rx="5" fill="#f59e0b"/>
    <rect x="47" y="42" width="66" height="9" rx="4.5" fill="#f59e0b"/>
    <circle cx="80" cy="35" r="6" fill="#fff7ed"/><circle cx="80" cy="35" r="3.4" fill={color}/>
   </svg>
  </div>
  <figcaption className="avatar-plate glass mx-auto -mt-2 w-44 rounded-3xl px-3.5 py-2.5 text-center backdrop-blur-xl"
   style={{background:GLASS_DARK,borderColor:`color-mix(in srgb, ${color} 45%, transparent)`}}>
   <span className="flex items-center justify-center gap-2">
    <b className="text-[15px] font-black leading-6">بطل الورشة</b>
    <span className="avatar-level chip chip-gold" dir="ltr">Lv {level}</span></span>
   <small className="block text-[11px] font-bold text-slate-300">{title} • {points} نقطة خبرة</small>
   <span className="avatar-xp mt-1.5 block h-2 overflow-hidden rounded-full bg-white/10" role="progressbar"
    aria-valuenow={xpPct} aria-valuemin="0" aria-valuemax="100" aria-label="تقدم مستوى المتدرب">
    <i className="block h-full rounded-full bg-gradient-to-l from-amber-300 via-amber-400 to-orange-500 transition-all duration-700"
     style={{width:xpPct+'%'}}/></span>
  </figcaption>
 </figure>}

export default function CityLab({performance,reduced,onProgress,quality,onFps}){
 const [active,setActive]=useState('software');
 const [entering,setEntering]=useState(null);
 const [progress,setProgress]=useState(loadLocal);
 const [sim,setSim]=useState({level:0,active:false,value:50});
 const [msg,setMsg]=useState(null);
 const [muted,setMutedState]=useState(localStorage.getItem('warshty-muted')==='1');
 const [phase,setPhase]=useState(0),[seconds,setSeconds]=useState(PHASES[0][1]*60),[running,setRunning]=useState(false);
 const enterTimer=useRef(null);
 const def=WORKSHOP_BY_ID[active],mine=progress[active]||{steps:[],points:0,badge:false};
 const totals=useMemo(()=>progressTotals(progress),[progress]);
 const level=Math.min(5,1+Math.floor(totals.points/250));
 const xpPct=level>=5?100:Math.round((totals.points%250)/250*100);
 useEffect(()=>{setMuted(muted);localStorage.setItem('warshty-muted',muted?'1':'0')},[muted]);
 useEffect(()=>{localStorage.setItem('warshty-progress-v2',JSON.stringify(progress));onProgress?.(totals)},[progress]);
 useEffect(()=>{fetch('/api/progress').then(r=>r.ok?r.json():null).then(d=>{
   if(d?.progress)setProgress(p=>mergeProgress(p,d.progress))}).catch(()=>{})},[]);
 useEffect(()=>{setSim(s=>({...s,level:mine.steps.length,active:false}));setMsg(null)},[active]);
 useEffect(()=>()=>clearTimeout(enterTimer.current),[]);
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
   if(next[active].badge&&!mine.badge){sfx.badge();setMsg({kind:'badge',text:`مبروك! حصلت على ${def.badge} وأُضيفت لملفك`})}
   else{sfx.success();setMsg({kind:'ok',text:`أحسنت! أنجزت: ${def.steps[step]} (+25 نقطة)`})}
 };
 const fail=m=>{sfx.error();setMsg({kind:'warn',text:m})};
 const enter=id=>{if(id!==active&&!reduced){setEntering(id);
    clearTimeout(enterTimer.current);enterTimer.current=setTimeout(()=>setEntering(null),950)}
   setActive(id);sfx.whoosh();sfx.pop();
   document.querySelector('#workshop-stage')?.scrollIntoView({behavior:reduced?'auto':'smooth'})};
 /* Lobby workshop cards enter a workshop via this event. */
 useEffect(()=>{const onEnter=e=>{if(WORKSHOP_BY_ID[e.detail])enter(e.detail)};
   addEventListener('warshty:enter',onEnter);
   return()=>removeEventListener('warshty:enter',onEnter)});
 const phasePct=Math.round(seconds/(PHASES[phase][1]*60)*100);
 return <section id="lab" className="city-stage-wrap relative w-full"
   aria-label="مدينة المهن التطبيقية — عشر ورش تفاعلية ثلاثية الأبعاد">
  {/* ===== Immersive full-screen 3D city game stage ===== */}
  <div id="workshop-stage"
   className="city-stage relative isolate flex flex-col gap-4 overflow-hidden rounded-[2rem] border border-white/10 bg-[#050B18] p-3 shadow-2xl sm:p-5 scroll-mt-32">
   {/* city XP bar pinned to the very top of the stage */}
   <div className="stage-xp relative h-1.5 shrink-0 overflow-hidden rounded-full bg-white/10" role="progressbar"
    aria-valuenow={totals.percent} aria-valuemin="0" aria-valuemax="100" aria-label="تقدم إنجاز مدينة الورش">
    <i className="block h-full bg-gradient-to-l from-cyan-300 via-teal-300 to-amber-300 transition-all duration-700"
     style={{width:totals.percent+'%'}}/></div>

   {/* ===== HUD top bar ===== */}
   <header className="stage-hud relative z-10 flex flex-wrap items-center justify-between gap-3">
    <div className="hud-title glass flex items-center gap-3 rounded-3xl px-4 py-3 backdrop-blur-xl"
     style={{background:GLASS_DARK}}>
     <IconBadge n="city" size={26} className="section-head-badge"/>
     <div className="min-w-0">
      <h2 className="text-xl font-black leading-7 sm:text-2xl">مدينة المهن التطبيقية</h2>
      <p className="hidden text-xs font-bold text-slate-300 sm:block">
       اختر بوابة من بوابات الورش العشر وادخل واعمل بيدك داخل المدينة ثلاثية الأبعاد</p>
     </div>
    </div>
    <div className="hud-chips flex flex-wrap items-center gap-2">
     <span className="hud-chip chip chip-gold"><Icon n="star" size={14}/>{totals.points} نقطة</span>
     <span className="hud-chip chip"><Icon n="medal" size={14} className="text-amber-300"/>
      {totals.badges}/10 شارات</span>
     <span className="hud-chip chip max-md:hidden"><Icon n="checkCircle" size={14} className="text-emerald-300"/>
      {totals.steps}/{totals.total} مهمة • <b className="text-cyan-200" dir="ltr">{totals.percent}%</b></span>
     <button type="button" className={'hud-chip hud-mute btn-ghost '+(muted?'toggle-on':'')}
      aria-pressed={!muted} aria-label={muted?'تشغيل المؤثرات الصوتية':'كتم المؤثرات الصوتية'}
      onClick={()=>setMutedState(!muted)}>
      <Icon n={muted?'volumeX':'volume'} size={16}/>
      <span className="max-sm:hidden">{muted?'الصوت: صامت':'الصوت: يعمل'}</span></button>
    </div>
   </header>

   {/* ===== Workshop portal gates over the city ===== */}
   <nav className="portal-row scrollbar-thin relative z-10 flex snap-x gap-2.5 overflow-x-auto px-1 pb-2 pt-1 xl:justify-center" aria-label="بوابات الورش العشر">
    {WORKSHOP_DEFS.map(w=><PortalGate key={w.id} w={w} p={progress[w.id]}
     active={active===w.id} onEnter={enter}/>)}
   </nav>

   <div className="stage-main relative z-10 grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
   {/* 3D viewport fills the whole stage (UnityCanvas/Lab3D stretched, untouched) */}
   <div className="stage-viewport relative h-[560px] min-w-0 overflow-hidden rounded-3xl max-lg:h-[440px] max-sm:h-[340px] [&>div]:h-full! [&>div>div:first-child]:h-full!">
    <UnityCanvas workshop={active} performance={performance} reduced={reduced} sim={sim} quality={quality} onFps={onFps}/>
   {/* colour wash + vignette over the 3D city */}
   <div className="stage-vignette pointer-events-none absolute inset-0 z-10 transition-all duration-700" aria-hidden
    style={{background:`radial-gradient(90% 60% at 50% 42%, color-mix(in srgb, ${def.color} 14%, transparent), transparent 65%),`+
     'linear-gradient(180deg, rgba(3,8,18,.62), transparent 24%, transparent 58%, rgba(3,8,18,.78))'}}/>
   {/* portal-enter flash transition */}
   {entering&&<div key={entering} className="portal-flash pointer-events-none absolute inset-0 z-20 animate-fade-in" aria-hidden
     style={{background:`radial-gradient(circle at 50% 55%, color-mix(in srgb, ${def.color} 42%, transparent), transparent 62%)`}}>
    <span className="absolute start-1/2 top-[55%] h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 animate-ping"
     style={{borderColor:def.color}}/></div>}
   </div>
   <div className="stage-side flex min-w-0 flex-col gap-4">
   {/* ===== Trainee avatar in the city ===== */}
   <AvatarTrainee color={def.color} level={level} title={LEVEL_TITLES[level-1]}
    points={totals.points} xpPct={xpPct} reduced={reduced}/>

   {/* ===== Floating glass quest panel: tasks + workshop timer ===== */}
   <aside className="quest-panel glass panel-card relative w-full rounded-[1.6rem] p-4 backdrop-blur-xl"
    style={{background:GLASS_DARK,borderColor:`color-mix(in srgb, ${def.color} 38%, transparent)`}}
    aria-label={`مهام ${def.name} ومؤقت الورشة`}>
    <div className="quest-head flex items-center gap-2.5">
     <span className="detail-icon"><Icon n="list" size={16}/></span>
     <b className="leading-6">مهام {def.name}</b>
     <b className="mr-auto" dir="ltr" style={{color:def.color}}>{mine.steps.length*25}%</b></div>
    <div className="progress-track mt-3" role="progressbar" aria-valuenow={mine.steps.length*25}
     aria-valuemin="0" aria-valuemax="100" aria-label="تقدم مهام الورشة">
     <i style={{width:(mine.steps.length*25)+'%',background:def.color}}/></div>
    <ol className="quest-tasks mt-3.5 space-y-2">{def.steps.map((t,i)=>{
     const done=mine.steps.includes(i),current=!done&&mine.steps.length===i;
     return <li key={t} className={'task-item '+(done?'task-done':current?'task-current':'task-todo')}>
      <span className="task-state" aria-hidden>
       {done?<Icon n="check" size={15}/>:current?<Icon n="play" size={13}/>:<span className="task-num">{i+1}</span>}</span>
      <span className={'min-w-0 '+(done?'line-through text-slate-400':'')}>
       <b className="block text-[11px] tracking-wide text-slate-400">خطوة {i+1}{current?' • دورك الآن':''}</b>{t}</span>
      {done&&<span className="chip chip-ok mr-auto">+25</span>}
     </li>})}</ol>
    <div className={'badge-panel quest-badge mt-3.5 flex items-center gap-3 '+(mine.badge?'badge-earned':'')}
     style={{textAlign:'start',padding:'12px 14px'}}>
     <IconBadge n={mine.badge?'medal':'lock'} size={26}
      className={mine.badge?'icon-badge-gold icon-badge-amber':''}/>
     <span className="min-w-0">
      <b className="block leading-6">{def.badge}</b>
      <small className="text-slate-300">{mine.badge?'مضافة إلى ملف مهاراتك':'أكمل المهام الأربع لفتحها'}</small>
      {!mine.badge&&<span className="mt-1.5 flex gap-1.5" aria-hidden>
       {def.steps.map((_,i)=><span key={i} className={'tour-dot '+(mine.steps.includes(i)?'tour-dot-on':'')}/>)}</span>}
     </span>
    </div>
    <div className="quest-timer mt-4 border-t border-white/10 pt-4">
     <div className="flex items-center gap-2.5">
      <span className="detail-icon"><Icon n="timer" size={16}/></span>
      <b>مؤقت الورشة</b>
      <span className={'status-pill mr-auto '+(running?'status-on status-pill-on':'status-off status-pill-off')}>
       <span className={'status-dot '+(running?'status-dot-on':'')} aria-hidden/>{running?'يعمل':'متوقف'}</span></div>
     <p className="timer-display" dir="ltr" style={{fontSize:'2.1rem'}}>
      {String(Math.floor(seconds/60)).padStart(2,'0')}:{String(seconds%60).padStart(2,'0')}</p>
     <div className="progress-track" aria-hidden><i style={{width:phasePct+'%'}}/></div>
     <div className="mt-3 space-y-1 text-sm">{PHASES.map((p,i)=>
      <p key={p[0]} className={'phase-row '+(i===phase?'phase-current':i<phase?'phase-done':'')}>
       <span className="phase-state" aria-hidden>
        {i<phase?<Icon n="check" size={12}/>:i===phase?<Icon n="play" size={10}/>:<span className="task-num">{i+1}</span>}</span>
       <span className="flex-1">{p[0]}</span><span className="text-slate-400">{p[1]} د</span></p>)}</div>
     <div className="mt-3.5 flex gap-2">
      <button type="button" className="btn-primary flex-1" onClick={()=>setRunning(!running)}>
       <Icon n={running?'pause':'play'} size={16}/>{running?'إيقاف':'ابدأ'}</button>
      <button type="button" className="btn-ghost"
       onClick={()=>{setPhase(0);setSeconds(PHASES[0][1]*60);setRunning(false)}}>
       <Icon n="reset" size={16}/>تصفير</button></div>
    </div>
   </aside>

   </div>
   </div>
   {/* ===== Skills / badges inventory hotbar ===== */}
   <nav className="hotbar scrollbar-thin relative z-10 mx-auto flex max-w-full gap-2 overflow-x-auto rounded-[1.4rem] border border-white/15 px-2.5 py-2 shadow-2xl backdrop-blur-xl" style={{background:'rgba(3,8,18,.72)'}}
    aria-label="حقيبة المهارات والشارات — اختر ورشة">
    {WORKSHOP_DEFS.map((w,i)=>{const p=progress[w.id],done=p?.steps.length||0,earned=!!p?.badge,isActive=active===w.id;
     return <button key={w.id} type="button" onClick={()=>enter(w.id)} aria-pressed={isActive}
      title={`${w.badge} — ${done}/4 مهام`}
      aria-label={`${w.name} — ${earned?'شارة الإتقان محققة':done+' من 4 مهام'}`}
      className={'hotbar-slot relative grid h-14 w-12 shrink-0 place-items-center rounded-2xl border transition-all duration-300 '+
       'hover:-translate-y-1 '+(isActive?'hotbar-slot-active -translate-y-1.5 scale-110':earned?'hotbar-slot-earned':'hotbar-slot-idle')}
      style={{'--c':w.color,
       borderColor:earned?'rgba(251,191,36,.65)':`color-mix(in srgb, ${w.color} ${isActive?90:38}%, transparent)`,
       background:earned?'linear-gradient(165deg,rgba(251,191,36,.28),rgba(3,8,18,.7))'
        :`linear-gradient(165deg, color-mix(in srgb, ${w.color} ${isActive?34:16}%, rgba(3,8,18,.65)), rgba(3,8,18,.75))`,
       boxShadow:isActive?`0 0 0 2px ${w.color}, 0 12px 28px rgba(0,0,0,.5), 0 0 24px color-mix(in srgb, ${w.color} 55%, transparent)`
        :'0 8px 20px rgba(0,0,0,.4)',
       color:earned?'#fcd34d':w.color,opacity:done===0&&!isActive?.72:1}}>
      <span className="hotbar-key absolute end-1 top-0.5 text-[9px] font-black text-slate-400" dir="ltr" aria-hidden>
       {(i+1)%10}</span>
      <Icon n={earned?'medal':WORKSHOP_ICON[w.id]||'wrench'} size={22}/>
      <span className="hotbar-pips absolute bottom-1.5 flex gap-1" aria-hidden>
       {w.steps.map((_,k)=><i key={k} className="block h-1 w-1.5 rounded-full"
        style={{background:k<done?(earned?'#fbbf24':w.color):'rgba(255,255,255,.22)'}}/>)}</span>
     </button>})}
   </nav>
  </div>

  {/* ===== Floating glass control sheet docked over the stage foot ===== */}
  <div className="stage-sheet glass panel-card relative z-10 mx-auto mt-4 w-full
    rounded-[2rem] p-5 backdrop-blur-xl transition-colors duration-500 sm:p-7"
   style={{background:GLASS_DARK,borderColor:`color-mix(in srgb, ${def.color} 38%, transparent)`,
    boxShadow:`0 30px 80px rgba(0,0,0,.55), 0 0 44px color-mix(in srgb, ${def.color} 22%, transparent)`}}>
   <span className="sheet-grab mx-auto mb-4 block h-1.5 w-16 rounded-full bg-white/25" aria-hidden/>
   <div key={active} className={reduced?'':'animate-fade-up'}>
    <div className="workshop-head sheet-head mb-5 flex flex-wrap items-center gap-4">
     <IconBadge n={WORKSHOP_ICON[active]||'wrench'} size={34} className="workshop-badge"
      style={{'--c':def.color}}/>
     <div className="min-w-0 flex-1">
      <p className="section-kicker" dir="ltr">{def.en}</p>
      <h3 className="text-2xl font-black leading-9">{def.name}</h3>
      <p className="text-sm leading-7 text-slate-300">{def.desc}</p>
      <p className="workshop-fact mt-2 flex items-start gap-2 text-[13px] leading-6 text-cyan-100/90">
       <Icon n="spark" size={15} className="mt-1 shrink-0 text-amber-300"/>
       <span><b>من سوق العمل: </b>{FACTS[active]}</span></p></div>
     <div className="flex flex-col items-end gap-2 max-md:items-start">
      <span className="hud-chip chip" dir="ltr"><Icon n="cpu" size={13}/>Unity: {def.scene}</span>
      <span className="hud-chip chip"><Icon n="list" size={13} className="text-cyan-300"/>
       {mine.steps.length}/4 مهام • {mine.points} نقطة</span>
      <span className={'hud-chip chip '+(mine.badge?'chip-gold':'chip-dim')}>
       <Icon n={mine.badge?'medal':'lock'} size={13}/>{def.badge}</span>
     </div>
    </div>
    <WorkshopControls key={active} id={active} steps={mine.steps} complete={complete} fail={fail} setSim={setSim} setMsg={setMsg}/>
    {msg&&<p className={'result-panel mt-5 flex items-center gap-2.5 font-bold '+
      (msg.kind==='warn'?'result-warn result-panel-warn text-amber-200'
       :msg.kind==='badge'?'result-gold result-panel-gold text-amber-100'
       :'result-ok result-panel-ok text-emerald-200')}
      role="status">
     <Icon n={msg.kind==='warn'?'alert':msg.kind==='badge'?'medal':'checkCircle'} size={19}/>{msg.text}</p>}
   </div>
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
const Btn=({children,onClick,primary,icon,className=''})=>(
 <button onClick={onClick} className={(primary?'btn-primary':'btn-ghost')+' '+className}>
  {icon&&<Icon n={icon} size={16}/>}{children}</button>);
function Slider({label,value,min,max,unit,onChange}){
 return <label className="slider-card block">
  <span className="flex justify-between items-center gap-2 text-sm mb-2">
   <span className="leading-6">{label}</span>
   <b className="chip !py-0.5" dir="ltr">{value}{unit}</b></span>
  <input type="range" min={min} max={max} value={value} onChange={e=>onChange(+e.target.value)}
   className="w-full accent-cyan-300" aria-label={label}/></label>}
function StatTile({icon,label,value,tone=''}){
 return <div className={'stat-tile glass '+tone}>
  <span className="flex items-center justify-center gap-1.5 text-slate-300 text-sm">
   <Icon n={icon} size={15} className="text-cyan-300"/>{label}</span>
  <b className="block text-2xl mt-1.5">{value}</b></div>}

function Software({complete,fail,setSim,steps}){
 const [code,setCode]=useState('// اكتب كود تشغيل خط الإنتاج\n');
 const run=()=>{const r=evaluateCode(code);
  if(r.motor)complete(0);if(r.light)complete(1);if(r.speed>=30)complete(2);
  if(r.ok){sfx.motor();complete(3,{active:true,value:r.speed})}
  else{sfx.error();fail(r.errors.join(' • '));setSim(s=>({...s,active:false,value:r.speed}))}};
 const running=steps.includes(3);
 return <div>
  <CtrlHead icon="code" title="محرر الكود المتصل بالمجسم"
   hint="اكتب أوامر تشغيل خط الإنتاج وشغّلها على المجسم ثلاثي الأبعاد."/>
  <div className="flex gap-2 flex-wrap mt-4">
   {['motor.on()','light.green()','speed(80)'].map(c=>
   <code key={c} dir="ltr" className="code-chip">{c}</code>)}
   <span className="text-slate-400 text-sm self-center">جرّب هذه الأوامر بنفسك</span></div>
  <div className="code-window mt-3">
   <div className="code-window-bar" aria-hidden>
    <span className="window-dot bg-rose-400"/><span className="window-dot bg-amber-300"/>
    <span className="window-dot bg-emerald-400"/>
    <span className="text-xs text-slate-400 mr-2" dir="ltr">production-line.js</span></div>
   <textarea dir="ltr" rows="6" value={code} spellCheck={false}
    onChange={e=>{setCode(e.target.value);sfx.key()}}
    className="input font-mono !bg-black/60 text-emerald-200 !rounded-none !border-0" aria-label="محرر الكود"/>
  </div>
  <div className="flex gap-2 mt-4 flex-wrap">
   <Btn primary icon="play" onClick={run}>تشغيل الكود على المجسم</Btn>
   <Btn icon="spark" onClick={()=>setCode('motor.on()\nlight.green()\nspeed(80)\n')}>إدراج مثال</Btn>
   <Btn icon="pause" onClick={()=>{setSim(s=>({...s,active:false}));sfx.click()}}>إيقاف المحرك</Btn></div>
  <p className={'status-line mt-4 '+(running?'text-emerald-200':'text-slate-300')}>
   <span className={'status-dot '+(running?'status-dot-on':'')} aria-hidden/>
   {running?'المحرك يعمل والإضاءة خضراء على المجسم':'المجسم بانتظار كودك الصحيح'}</p></div>}

function AI({complete,fail,setSim}){
 const [placed,setPlaced]=useState({}),[selected,setSelected]=useState(null),[ran,setRan]=useState(false);
 const count=Object.keys(placed).length,acc=aiAccuracy(placed);
 const place=(id,bin)=>{if(!id)return;const next={...placed,[id]:bin};setPlaced(next);setSelected(null);sfx.sort();
  setSim(s=>({...s,value:aiAccuracy(next),active:Object.keys(next).length>=4}));
  if(Object.keys(next).length>=4)complete(0);if(Object.keys(next).length>=6)complete(1)};
 const run=()=>{if(count<6)return fail('صنّف 6 عينات على الأقل لتدريب النموذج');
  setRan(true);sfx.scan();sfx.motor();complete(2,{active:true,value:acc});
  if(acc>=75)complete(3,{active:true});else fail(`دقة النموذج ${acc}% — راجع تصنيف العينات وحاول مرة أخرى`)};
 const bin=(key,title,icon,cls)=><div onDragOver={e=>e.preventDefault()}
   onDrop={e=>place(e.dataTransfer.getData('text/plain'),key)}
   onClick={()=>selected&&place(selected,key)}
   className={'drop-bin '+cls}>
   <b className="flex items-center gap-2"><Icon n={icon} size={17}/>{title}
    <span className="chip mr-auto !py-0.5">{AI_SAMPLES.filter(s=>placed[s.id]===key).length}</span></b>
   <div className="flex gap-2 flex-wrap mt-3">
   {AI_SAMPLES.filter(s=>placed[s.id]===key).map(s=>
    <span key={s.id} className="chip"><Icon n="package" size={13}/>{s.label}</span>)}
   {AI_SAMPLES.filter(s=>placed[s.id]===key).length===0&&
    <span className="text-slate-500 text-sm">اسحب العينات هنا</span>}
   </div></div>;
 return <div>
  <CtrlHead icon="cpu" title="درّب نموذج الفرز الذكي"
   hint="اسحب كل عينة لصندوقها الصحيح، أو اضغط العينة ثم الصندوق."/>
  <div className="flex gap-2 flex-wrap mt-4">{AI_SAMPLES.filter(s=>!placed[s.id]).map(s=>
   <button key={s.id} draggable onDragStart={e=>e.dataTransfer.setData('text/plain',s.id)}
    onClick={()=>{setSelected(s.id);sfx.click()}} aria-pressed={selected===s.id}
    className={'sample-chip glass '+(selected===s.id?'sample-chip-on':'')}>
    <Icon n="package" size={15}/>{s.label}</button>)}
   {count===8&&<span className="chip chip-ok self-center"><Icon n="checkCircle" size={14}/>كل العينات مصنفة</span>}</div>
  <div className="grid md:grid-cols-2 gap-3 mt-4">
   {bin('good','منتجات سليمة','checkCircle','drop-bin-good')}
   {bin('defect','منتجات معيبة','x','drop-bin-bad')}</div>
  <div className="flex gap-3 items-center mt-5 flex-wrap">
   <Btn primary icon="play" onClick={run}>شغّل خط الفرز الذكي</Btn>
   <span className="chip">عينات: {count}/8</span>
   <span className="chip">دقة التدريب:
    <b className={acc>=75?'text-emerald-300':'text-amber-300'}>{count?acc+'%':'—'}</b></span>
   {ran&&<span className="chip chip-ok"><span className="live-dot" aria-hidden/>
    الكاميرا تفرز المنتجات على الخط ثلاثي الأبعاد الآن</span>}</div></div>}

function Fashion({complete,fail,setSim}){
 const [fabric,setFabric]=useState(''),[color,setColor]=useState('#f472b6'),[pct,setPct]=useState(0),[points,setPoints]=useState([]);
 const path=useMemo(()=>Array.from({length:26},(_,i)=>({x:20+i*11.2,y:70+Math.sin(i*.75)*34})),[]);
 const ref=useRef(null);
 const trace=e=>{const r=ref.current.getBoundingClientRect();
  const p={x:(e.clientX-r.left)/r.width*320,y:(e.clientY-r.top)/r.height*150};
  const next=[...points,p].slice(-500);setPoints(next);
  const v=traceProgress(next,path);setPct(v);if(next.length%4===0)sfx.sewing();
  setSim(s=>({...s,active:true,value:v,colorHex:parseInt(color.slice(1),16)}));
  if(v>=45)complete(1);if(v>=85)complete(2,{active:true})};
 return <div>
  <CtrlHead icon="scissors" title="ورشة الخياطة والتفصيل"
   hint="اختر القماش ثم مرّر إصبعك أو الماوس على خط الغرز المتقطع."/>
  <div className="flex gap-2 flex-wrap mt-4 items-center">
   {['قطن','حرير','جينز','كتان'].map(f=>
    <button key={f} onClick={()=>{setFabric(f);sfx.click();complete(0)}} aria-pressed={fabric===f}
     className={'filter-chip '+(fabric===f?'filter-chip-on':'')}>{f}</button>)}
   <label className="chip !py-1.5 cursor-pointer">لون الفستان
    <input type="color" value={color} onChange={e=>{setColor(e.target.value);setSim(s=>({...s,colorHex:parseInt(e.target.value.slice(1),16)}))}}
     className="w-9 h-9 rounded-lg cursor-pointer bg-transparent border border-white/20"/></label>
   <span className="chip mr-auto">الغرز: <b className={pct>=85?'text-emerald-300':'text-cyan-200'}>{pct}%</b></span></div>
  <div className="progress-track mt-3" aria-hidden><i style={{width:pct+'%',background:'#f472b6'}}/></div>
  <svg ref={ref} viewBox="0 0 320 150" className="w-full mt-3 rounded-[1.5rem] border border-pink-300/30 bg-pink-400/5 touch-none cursor-crosshair"
   onPointerMove={e=>e.buttons&&trace(e)} onPointerDown={trace} role="img" aria-label="مسار خياطة للتتبع">
   <rect x="8" y="18" width="304" height="116" rx="18" fill={color} opacity=".22"/>
   <polyline points={path.map(p=>`${p.x},${p.y}`).join(' ')} fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="7 7"/>
   <polyline points={points.map(p=>`${p.x},${p.y}`).join(' ')} fill="none" stroke="#4ade80" strokeWidth="4" strokeLinecap="round"/>
   {path.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r="3" fill="#f9a8d4"/>)}</svg>
  <div className="flex gap-2 mt-4 flex-wrap">
   <Btn primary icon="shirt" onClick={()=>pct>=85?complete(3,{active:false,colorHex:parseInt(color.slice(1),16)}):
     fail(`أكمل الغرز أولًا — وصلت ${pct}% والمطلوب 85%`)}>تجميع قطعة الملابس</Btn>
   <Btn icon="reset" onClick={()=>{setPoints([]);setPct(0)}}>إعادة التتبع</Btn></div></div>}

function Automotive({complete,fail,setSim}){
 const [stage,setStage]=useState(0);
 const act=n=>{if(n===0){sfx.beep();sfx.scan();setStage(1);complete(0,{active:false,value:25})}
  else if(n===1){if(stage<1)return fail('شغّل الفحص أولًا لتعرف الأجزاء التالفة');sfx.drill();sfx.welding();setStage(2);complete(1,{value:50})}
  else if(n===2){if(stage<2)return fail('فكّك الأجزاء التالفة أولًا');sfx.hammer();setStage(3);complete(2,{value:75})}
  else{if(stage<3)return fail('ركّب الأجزاء الجديدة أولًا');sfx.engine();setStage(4);complete(3,{active:true,value:100})}};
 const stages=[['search','فحص الأعطال','بطارية ضعيفة + عاكس تالف'],
  ['wrench','فك الأجزاء','المحرك والبطارية والعاكس'],
  ['puzzle','تركيب الجديد','قطع سليمة بمواصفات المصنع'],
  ['checkCircle','إعادة الفحص','كل الأنظمة سليمة']];
 return <div>
  <CtrlHead icon="car" title="أداة فحص الأعطال وفك وتركيب المحرك والبطارية"
   hint="نفّذ المراحل الأربع بالترتيب، من التشخيص لحد إعادة الفحص."/>
  <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-2.5 mt-4">
   {stages.map(([icon,title,result],i)=>{
    const done=stage>i,current=stage===i;
    return <button key={title} onClick={()=>act(i)}
     className={'stage-card '+(done?'stage-done':current?'stage-current':'glass')}>
     <span className="flex items-center justify-between">
      <span className="detail-icon"><Icon n={icon} size={17}/></span>
      <span className="task-state" aria-hidden>
       {done?<Icon n="check" size={14}/>:<span className="task-num">{i+1}</span>}</span></span>
     <b className="block mt-3">{title}</b>
     <small className="block text-slate-300 leading-6 mt-1">
      {done?result:current?'اضغط للتنفيذ الآن':'اضغط للتنفيذ بالترتيب'}</small>
    </button>})}</div>
  <p className={'status-line mt-4 '+(stage>=4?'text-emerald-200':stage>=1?'text-amber-200':'text-slate-300')}>
   <Icon n={stage>=4?'checkCircle':stage>=1?'alert':'search'} size={17}/>
   {stage>=4?'السيارة سليمة وجاهزة للطريق':stage>=1?'الفحص وجد: بطارية ضعيفة وعاكسًا تالفًا — فكّك وركّب':'وصّل أداة التشخيص بالسيارة وابدأ الفحص'}</p></div>}

function Robotics({complete,fail,setSim}){
 const [links,setLinks]=useState({}),[sel,setSel]=useState(null);
 const targets=WIRING.map(w=>w[2]);
 const connect=target=>{if(!sel)return;const next={...links,[sel]:target};setLinks(next);setSel(null);sfx.click();
  const right=WIRING.filter(([a,,b])=>next[a]===b).length;
  setSim(s=>({...s,value:right*25,active:right>0}));if(right===4)sfx.chime();
  if(right>=1)complete(0);if(right>=2)complete(1);if(right>=4)complete(2)};
 const run=()=>{if(wiringOk(links)){sfx.servo();sfx.motor();complete(3,{active:true,value:100})}
  else fail('توجد توصيلة خاطئة — راجع ألوان الأسلاك وأسماء الأطراف')};
 const right=WIRING.filter(([a,,b])=>links[a]===b).length;
 return <div>
  <CtrlHead icon="plug" title="وصّل الدائرة وشغّل الذراع الروبوتية"
   hint="اضغط طرفًا من أحد العمودين ثم هدفه الصحيح في العمود المقابل."/>
  <div className="grid grid-cols-2 gap-6 max-md:gap-3 mt-5 max-w-xl">
   <div className="space-y-2.5">
    <p className="text-xs tracking-wide text-slate-400 font-bold">أطراف المصدر</p>
    {WIRING.map(([id,label])=>
    <button key={id} onClick={()=>{setSel(id);sfx.click()}} aria-pressed={sel===id}
     className={'wire-btn '+(sel===id?'wire-selected':links[id]?'wire-linked':'glass')}>
     <span className="wire-dot" aria-hidden/>
     <span className="min-w-0">{label}
      {links[id]&&<small className="block text-emerald-300">
       موصّل بـ{WIRING.find(w=>w[2]===links[id])?.[3]}</small>}</span>
    </button>)}</div>
   <div className="space-y-2.5">
    <p className="text-xs tracking-wide text-slate-400 font-bold">أهداف التوصيل</p>
    {[...targets].reverse().map(id=>{const w=WIRING.find(x=>x[2]===id);
     const used=Object.values(links).includes(id);
     return <button key={id} onClick={()=>connect(id)}
      className={'wire-btn '+(used?'wire-linked':'glass')}>
      <span className="wire-dot wire-dot-hollow" aria-hidden/>{w[3]}
      {used&&<Icon n="check" size={15} className="mr-auto text-emerald-300"/>}
     </button>})}</div>
  </div>
  <div className="flex gap-2 mt-5 flex-wrap items-center">
   <Btn primary icon="bot" onClick={run}>تشغيل الذراع الروبوتية</Btn>
   <Btn icon="reset" onClick={()=>{setLinks({});setSim(s=>({...s,value:0,active:false}))}}>فصل الأسلاك</Btn>
   <span className="chip">توصيلات صحيحة: <b className={right===4?'text-emerald-300':'text-cyan-200'}>{right}/4</b></span>
  </div></div>}

function Jewelry({complete,fail,setSim}){
 const [shape,setShape]=useState(0),[gem,setGem]=useState(''),[placed,setPlaced]=useState(0);
 const hammer=()=>{const v=Math.min(100,shape+14);setShape(v);sfx.hammer();
  setSim(s=>({...s,active:true,value:v,gems:placed}));if(v>=84)complete(0,{value:v,gems:placed})};
 const place=()=>{if(!gem)return fail('اختر الحجر الكريم أولًا');
  const v=Math.min(5,placed+1);setPlaced(v);sfx.gem();setSim(s=>({...s,gems:v,value:shape}));
  if(v>=5)complete(2,{gems:5})};
 return <div>
  <CtrlHead icon="gem" title="صياغة الخاتم وتركيب الأحجار"
   hint="شكّل المعدن بالمطرقة حتى يستدير، ثم ركّب خمسة أحجار."/>
  <div className="flex gap-3 items-center flex-wrap mt-4">
   <Btn primary icon="hammer" onClick={hammer}>اطرق المعدن</Btn>
   <span className="chip">استدارة الخاتم: <b className={shape>=84?'text-emerald-300':'text-amber-200'}>{shape}%</b></span>
   <span className="progress-track flex-1 min-w-32" aria-hidden>
    <i style={{width:shape+'%',background:'linear-gradient(90deg,#f59e0b,#fcd34d)'}}/></span></div>
  <p className="text-xs tracking-wide text-slate-400 font-bold mt-5 mb-2">اختر الحجر الكريم</p>
  <div className="flex gap-2 flex-wrap">
   {[['ياقوت','#f87171'],['زمرد','#34d399'],['ياقوت أزرق','#60a5fa'],['ألماس','#e2e8f0']].map(g=>
   <button key={g[0]} onClick={()=>{setGem(g[0]);sfx.click();complete(1)}} aria-pressed={gem===g[0]}
    className={'filter-chip '+(gem===g[0]?'filter-chip-on':'')}>
    <span className="gem-dot" style={{background:g[1]}} aria-hidden/>{g[0]}</button>)}
   <Btn icon="gem" onClick={place}>تركيب حجر ({placed}/5)</Btn></div>
  <div className="flex items-center gap-2 mt-4" aria-hidden>
   {Array.from({length:5}).map((_,i)=>
   <span key={i} className={'gem-slot '+(i<placed?'gem-slot-on':'')}><Icon n="gem" size={15}/></span>)}
   <span className="text-sm text-slate-400 mr-1">أحجار مركبة على الخاتم</span></div>
  <div className="mt-5">
   <Btn primary icon="spark" onClick={()=>shape>=84&&placed>=5?complete(3,{active:false,gems:5}):
    fail('أكمل تشكيل المعدن وتركيب الأحجار الخمسة أولًا')}>تلميع وعرض الخاتم</Btn></div></div>}

function Energy({complete,fail,setSim}){
 const [angle,setAngle]=useState(10),[load,setLoad]=useState(85),[cooling,setCooling]=useState(25);
 const st=energyState({angle,load,cooling});
 const upd=(a,l,c)=>{setAngle(a);setLoad(l);setCooling(c);const s=energyState({angle:a,load:l,cooling:c});
  setSim(x=>({...x,value:a,load:l,cooling:c,active:s.safe}));if(s.safe)sfx.solar();
  if(inRange(a,28,42))complete(0,{value:a});
  if(Math.abs(s.solar-l)<=25)complete(1,{value:a});
  if(inRange(s.temp,35,70))complete(2,{value:a});
  if(s.safe)complete(3,{value:a,active:true})};
 return <div>
  <CtrlHead icon="gauge" title="لوحة تحكم محطة الطاقة"
   hint="وازِن زاوية الألواح الشمسية وحمل الشبكة والتبريد حتى تصبح المحطة آمنة."/>
  <div className="grid md:grid-cols-3 gap-3 mt-5">
   <Slider label="زاوية الألواح الشمسية (المثالية 35°)" value={angle} min={0} max={70} unit="°" onChange={v=>upd(v,load,cooling)}/>
   <Slider label="حمل الشبكة" value={load} min={20} max={100} unit="%" onChange={v=>upd(angle,v,cooling)}/>
   <Slider label="تبريد المحطة النووية" value={cooling} min={0} max={100} unit="%" onChange={v=>upd(angle,load,v)}/></div>
  <div className="grid grid-cols-3 max-md:grid-cols-1 gap-3 mt-4 text-center">
   <StatTile icon="sun" label="إنتاج شمسي" value={st.solar+'%'}/>
   <StatTile icon="thermo" label="حرارة القلب" value={st.temp+'°'}/>
   <StatTile icon="shield" label="حالة المحطة" tone={st.safe?'stat-tile-ok':'stat-tile-warn'}
    value={<span className={'inline-flex items-center gap-2 text-xl '+(st.safe?'text-emerald-300':'text-amber-300')}>
     <span className={'status-dot '+(st.safe?'status-dot-on':'')} aria-hidden/>
     {st.safe?'آمنة':'تحتاج ضبط'}</span>}/>
  </div></div>}

function Culinary({complete,fail,setSim}){
 const [picked,setPicked]=useState([]),[temp,setTemp]=useState(120),[time,setTime]=useState(4);
 const all=['طماطم','جبن','ريحان','عجينة','شوكولاتة','قهوة'];
 const st=culinaryState({ingredients:picked,temp,time});
 const toggle=x=>{const next=picked.includes(x)?picked.filter(y=>y!==x):[...picked,x];
  setPicked(next);sfx.click();
  if(culinaryState({ingredients:next,temp,time}).picked===4&&next.length===4)complete(0)};
 const upd=(t,ti)=>{setTemp(t);setTime(ti);
  setSim(s=>({...s,value:t,active:t>=150}));if(t>=180&&t<=230)sfx.sizzle();
  if(inRange(t,180,230))complete(1,{active:true});
  if(inRange(ti,10,18))complete(2,{active:true})};
 return <div>
  <CtrlHead icon="utensils" title="جهّز بيتزا المطعم"
   hint="اختر المكونات الصحيحة الأربعة فقط، واضبط حرارة الفرن ووقت الطهي."/>
  <p className="text-xs tracking-wide text-slate-400 font-bold mt-5 mb-2">المكونات</p>
  <div className="flex gap-2 flex-wrap">{all.map(x=>{
   const on=picked.includes(x);
   return <button key={x} onClick={()=>toggle(x)} aria-pressed={on}
    className={'filter-chip '+(on?'filter-chip-on':'')}>
    <Icon n={on?'check':'plus'} size={14}/>{x}</button>})}</div>
  <div className="grid md:grid-cols-2 gap-3 mt-5">
   <Slider label="حرارة الفرن (180-230°)" value={temp} min={80} max={300} unit="°" onChange={v=>upd(v,time)}/>
   <Slider label="وقت الطهي (10-18 دقيقة)" value={time} min={1} max={30} unit="د" onChange={v=>upd(temp,v)}/></div>
  <div className="flex gap-2 mt-5 items-center flex-wrap">
   <Btn primary icon="utensils" onClick={()=>{if(st.ok){sfx.steam();sfx.chime();complete(3,{active:true,value:temp})}
     else fail('راجع المكونات الأربعة فقط، والحرارة 180-230، والوقت 10-18 دقيقة')}}>تقديم الطبق</Btn>
   <span className="chip">مكونات صحيحة:
    <b className={st.picked===4?'text-emerald-300':'text-cyan-200'}>{st.picked}/4</b></span>
   <span className="chip">الحرارة:
    <b className={inRange(temp,180,230)?'text-emerald-300':'text-amber-300'}>{temp}°</b></span>
   <span className="chip">الوقت:
    <b className={inRange(time,10,18)?'text-emerald-300':'text-amber-300'}>{time} د</b></span>
  </div></div>}

const CONTAINERS=[{id:'blue',label:'حاوية زرقاء',zone:'منطقة الاتصالات',x:3.6,z:-2.2,color:0x2563eb,css:'#3b82f6'},
 {id:'orange',label:'حاوية برتقالية',zone:'منطقة الصناعة',x:3.6,z:0,color:0xea580c,css:'#f97316'},
 {id:'green',label:'حاوية خضراء',zone:'منطقة الأغذية',x:3.6,z:2.2,color:0x16a34a,css:'#22c55e'}];
function Logistics({complete,fail,setSim}){
 const [pos,setPos]=useState({x:-1.5,z:1.4}),[carrying,setCarrying]=useState(null),[doneIds,setDoneIds]=useState([]);
 const move=(dx,dz)=>{const next={x:Math.max(-4.5,Math.min(4.5,pos.x+dx)),z:Math.max(-2.8,Math.min(2.8,pos.z+dz))};
  setPos(next);sfx.forklift();
  setSim(s=>({...s,x:next.x,z:next.z,rot:dx>0?0:dx<0?Math.PI:dz>0?Math.PI/2:-Math.PI/2,carrying:!!carrying,cargoColor:CONTAINERS.find(c=>c.id===carrying)?.color}));
  if(next.x<-2.5)complete(0,{x:next.x,z:next.z})};
 const pickup=id=>{if(carrying)return fail('الرافعة تحمل حاوية بالفعل');
  setCarrying(id);sfx.forklift();complete(1,{carrying:true,cargoColor:CONTAINERS.find(c=>c.id===id).color,x:pos.x,z:pos.z})};
 const drop=()=>{if(!carrying)return fail('ارفع حاوية أولًا');
  const c=CONTAINERS.find(x=>x.id===carrying);
  if(Math.abs(pos.x-c.x)>1.3||Math.abs(pos.z-c.z)>1.1)
   return fail(`قرِّب الرافعة من ${c.zone} (يمين الخريطة) ثم أنزل الحاوية`);
  const next=[...doneIds,carrying];setDoneIds(next);setCarrying(null);sfx.success();
  setSim(s=>({...s,carrying:false,x:pos.x,z:pos.z}));
  if(next.length>=2)complete(2);if(next.length>=3)complete(3)};
 return <div>
  <CtrlHead icon="lift" title="قيادة الرافعة الشوكية وترتيب الحاويات"
   hint="قُد الرافعة بالأسهم، ارفع الحاويات من اليسار وضعها في مناطقها يمينًا."/>
  <div className="flex gap-5 flex-wrap mt-5 items-start">
   <div>
    <div className="grid grid-cols-3 gap-1.5 w-40" dir="ltr">
     <span/><button className="btn-ghost dpad-btn" aria-label="للأمام" onClick={()=>move(0,-1.1)}><Icon n="arrowUp" size={19}/></button><span/>
     <button className="btn-ghost dpad-btn" aria-label="يسار" onClick={()=>move(-1.4,0)}><Icon n="arrowLeft" size={19}/></button>
     <button className="btn-ghost dpad-btn" aria-label="للخلف" onClick={()=>move(0,1.1)}><Icon n="arrowDown" size={19}/></button>
     <button className="btn-ghost dpad-btn" aria-label="يمين" onClick={()=>move(1.4,0)}><Icon n="arrowRight" size={19}/></button></div>
    <p className="text-xs text-slate-400 text-center mt-2.5" dir="ltr">x={pos.x.toFixed(1)} • z={pos.z.toFixed(1)}</p>
   </div>
   <div className="space-y-2.5 flex-1 min-w-60">
    {CONTAINERS.map(c=>{
     const done=doneIds.includes(c.id),held=carrying===c.id;
     return <div key={c.id} className={'container-row '+(done?'container-done':held?'container-held':'glass')}>
      <span className="container-swatch" style={{background:c.css}} aria-hidden>
       <Icon n={done?'check':held?'lift':'package'} size={16}/></span>
      <span className="min-w-0"><b className="block">{c.label}</b>
       <small className="block text-slate-400">{done?'تم تسليمها في '+c.zone:held?'على الرافعة الآن — انقلها إلى '+c.zone:'مكانها: '+c.zone}</small></span>
      {!done&&!held&&<Btn className="mr-auto !py-1.5" icon="arrowUp" onClick={()=>pickup(c.id)}>ارفعها</Btn>}
      {done&&<span className="chip chip-ok mr-auto"><Icon n="checkCircle" size={13}/>تم</span>}
     </div>})}
    <div className="flex gap-2 items-center flex-wrap pt-1">
     <Btn primary icon="arrowDown" onClick={drop}>إنزال الحاوية في منطقتها</Btn>
     <span className="chip">مرتب: <b className={doneIds.length===3?'text-emerald-300':'text-cyan-200'}>{doneIds.length}/3</b></span>
    </div>
   </div></div></div>}

function Agri({complete,fail,setSim}){
 const [humidity,setHumidity]=useState(30),[irrigation,setIrrigation]=useState(15),[light,setLight]=useState(35);
 const st=agriState({humidity,irrigation,light});
 const upd=(h,i,l)=>{setHumidity(h);setIrrigation(i);setLight(l);
  const s=agriState({humidity:h,irrigation:i,light:l});
  setSim(x=>({...x,value:s.growth,humidity:h,light:l,active:inRange(i,40,70)}));
  if(inRange(h,55,75))complete(0,{value:s.growth});
  if(inRange(i,40,70)){sfx.splash();complete(1,{value:s.growth,active:true})}
  if(inRange(l,60,90))complete(2,{value:s.growth});
  if(s.ideal)complete(3,{value:s.growth,active:true})};
 const sensors=[['droplet','رطوبة التربة',humidity,inRange(humidity,55,75)],
  ['droplet','الري الآلي',irrigation,inRange(irrigation,40,70)],
  ['sun','إضاءة النمو',light,inRange(light,60,90)]];
 return <div>
  <CtrlHead icon="leaf" title="حساسات الصوبة الذكية"
   hint="اضبط الرطوبة والري والإضاءة داخل نطاقاتها المثالية لكي ينمو المحصول."/>
  <div className="grid md:grid-cols-3 gap-3 mt-5">
   <Slider label="رطوبة التربة (55-75%)" value={humidity} min={0} max={100} unit="%" onChange={v=>upd(v,irrigation,light)}/>
   <Slider label="الري الآلي (40-70%)" value={irrigation} min={0} max={100} unit="%" onChange={v=>upd(humidity,v,light)}/>
   <Slider label="إضاءة النمو (60-90%)" value={light} min={0} max={100} unit="%" onChange={v=>upd(humidity,irrigation,v)}/></div>
  <div className="flex gap-2 flex-wrap mt-4">
   {sensors.map(([icon,label,value,ok])=>
   <span key={label} className={'chip '+(ok?'chip-ok':'')}>
    <Icon n={icon} size={13}/>{label}: {value}% {ok?'• مثالي':'• خارج النطاق'}</span>)}
  </div>
  <div className="glass stat-tile !text-right mt-4">
   <div className="flex justify-between items-center text-sm">
    <span className="flex items-center gap-2"><Icon n="leaf" size={16} className="text-lime-300"/>مؤشر نمو المحصول</span>
    <b className={st.ideal?'text-emerald-300':'text-lime-200'} dir="ltr">{st.growth}%</b></div>
   <div className="progress-track progress-lg mt-3" role="progressbar" aria-valuenow={st.growth}
    aria-valuemin="0" aria-valuemax="100" aria-label="مؤشر نمو المحصول">
    <i style={{width:st.growth+'%',background:'linear-gradient(90deg,#a3e635,#10b981)'}}/></div>
   <p className={'status-line mt-3 '+(st.ideal?'text-emerald-200':'text-slate-300')}>
    <span className={'status-dot '+(st.ideal?'status-dot-on':'')} aria-hidden/>
    {st.ideal?'بيئة نمو مثالية داخل الصوبة':'اضبط الحساسات الثلاثة داخل نطاقاتها الخضراء'}</p>
  </div></div>}
