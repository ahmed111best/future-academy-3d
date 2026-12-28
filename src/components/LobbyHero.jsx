import {useState,lazy,Suspense} from 'react';
import '../lobby.css';import '../warp.css';import '../professional.css';
import {WORKSHOP_DEFS} from '../lib/workshops.js';
const Lobby3D=lazy(()=>import('./Lobby3D.jsx'));
import WarpPortal from './WarpPortal.jsx';

/* Warshty game-lobby hero — original dark sci-fi floating-island scene.
   All strings centralized in STR for the language toggle work. */
export const LOBBY_STR={
 brand:'Warshty',brandAr:'ورشتي',
 live:'الورش مفتوحة الآن',
 titleA:'ادخل إلى',titleB:'مدينة الورش',
 sub:'عشر ورش تطبيقية ثلاثية الأبعاد بانتظارك: اعمل بيدك، أنجز المهام، واجمع شارات الإتقان.',
 play:'العب الآن',guide:'شاهد الدليل',
 level:'المستوى',points:'نقطة',badges:'شارة إتقان',tasks:'مهمة منجزة',
 progress:'التقدّم',missions:'المهام',xp:'الخبرة',
 enter:'ادخل الورشة',
 rarity:['أسطوري','ملحمي','نادر','مميّز'],
};
const RARITY_TONE=['legendary','epic','rare','prime'];

function Crystals({tone,flip=false}){
 const c=tone==='cyan'
  ?['#8a8f98','#5e6ad2','#3a3f52','#c9ccd1']
  :['#c9ccd1','#62666d','#26272b','#8a8f98'];
 return <svg className={'lobby-crystals '+(flip?'lobby-crystals-flip':'')} viewBox="0 0 160 150"
  aria-hidden="true" focusable="false">
  <polygon points="70,8 92,58 82,132 58,132 48,58" fill={c[1]} opacity=".92"/>
  <polygon points="70,8 82,132 58,132 48,58" fill={c[3]} opacity=".55"/>
  <polygon points="70,8 92,58 70,74 48,58" fill={c[0]}/>
  <polygon points="112,44 130,84 122,134 102,134 96,84" fill={c[2]} opacity=".9"/>
  <polygon points="112,44 122,134 102,134 96,84" fill={c[1]} opacity=".65"/>
  <polygon points="30,62 46,94 40,134 20,134 16,94" fill={c[1]} opacity=".85"/>
  <polygon points="30,62 40,134 20,134 16,94" fill={c[0]} opacity=".6"/>
  <ellipse cx="72" cy="138" rx="58" ry="8" fill={c[1]} opacity=".28"/>
 </svg>;
}

function Monolith({className=''}){
 return <svg className={'lobby-monolith '+className} viewBox="0 0 90 210" aria-hidden="true" focusable="false">
  <polygon points="18,210 26,26 48,4 72,30 76,210" fill="#1b2438"/>
  <polygon points="26,26 48,4 52,210 18,210" fill="#28334d"/>
  <polygon points="48,4 72,30 76,210 52,210" fill="#141c2e"/>
  <path d="M48 34v120M30 84h36M48 154v34" stroke="#8a8f98" strokeWidth="3.5"
   strokeLinecap="round" opacity=".9"/>
  <circle cx="48" cy="84" r="7" fill="none" stroke="#c9ccd1" strokeWidth="3"/>
 </svg>;
}

/* Original armored trainee character (helmet, visor, glowing core). */
function TraineeHero(){
 return <svg className="lobby-hero-char" viewBox="0 0 220 330" role="img"
  aria-label="شخصية المتدرب المدرّعة">
  <defs>
   <linearGradient id="armor" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stopColor="#cbd5e1"/><stop offset=".45" stopColor="#64748b"/>
    <stop offset="1" stopColor="#1e293b"/></linearGradient>
   <linearGradient id="armorDark" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#475569"/><stop offset="1" stopColor="#0f172a"/></linearGradient>
   <linearGradient id="visor" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stopColor="#26272b"/><stop offset=".5" stopColor="#5e6ad2"/>
    <stop offset="1" stopColor="#26272b"/></linearGradient>
  </defs>
  {/* legs */}
  <path d="M86 196h20l-3 92H84l-6-70Z" fill="url(#armorDark)"/>
  <path d="M114 196h20l8 22-6 70h-19Z" fill="url(#armorDark)"/>
  <path d="M84 236h20M116 236h20" stroke="#8a8f98" strokeWidth="3" opacity=".65"/>
  {/* boots */}
  <path d="M78 288h30v14H72l3-10Z" fill="#0b1220"/><path d="M112 288h30l6 14h-36Z" fill="#0b1220"/>
  <path d="M78 296h28M114 296h28" stroke="#5e6ad2" strokeWidth="3" opacity=".8"/>
  {/* arms */}
  <path d="M62 116 40 150l10 62 20-4-6-52 12-24Z" fill="url(#armor)"/>
  <path d="M158 116l22 34-10 62-20-4 6-52-12-24Z" fill="url(#armor)"/>
  <circle cx="60" cy="216" r="11" fill="#334155"/><circle cx="160" cy="216" r="11" fill="#334155"/>
  {/* shoulder pads */}
  <path d="M44 122c4-20 22-30 38-28l-4 34c-16 2-28 0-34-6Z" fill="url(#armor)"/>
  <path d="M176 122c-4-20-22-30-38-28l4 34c16 2 28 0 34-6Z" fill="url(#armor)"/>
  <path d="M50 112c8-8 18-11 26-10M170 112c-8-8-18-11-26-10" stroke="#8a8f98"
   strokeWidth="3.5" fill="none" strokeLinecap="round"/>
  {/* torso */}
  <path d="M78 96h64l10 62-12 44H80L68 158Z" fill="url(#armor)"/>
  <path d="M78 96h64l4 26H74Z" fill="#e2e8f0" opacity=".35"/>
  <path d="M110 122v66M82 150h20M118 150h20" stroke="#0f172a" strokeWidth="3" opacity=".55"/>
  <circle cx="110" cy="146" r="15" fill="#191a1b"/>
  <circle cx="110" cy="146" r="10" fill="#5e6ad2"/>
  <circle cx="110" cy="146" r="4.5" fill="#f7f8f8"/>
  {/* belt */}
  <rect x="80" y="196" width="60" height="12" rx="4" fill="#0b1220"/>
  <rect x="102" y="198.5" width="16" height="7" rx="2" fill="#8a8f98"/>
  {/* neck + helmet */}
  <rect x="100" y="80" width="20" height="18" fill="#334155"/>
  <path d="M110 8c26 0 42 18 42 42 0 20-12 36-26 42h-32C80 86 68 70 68 50c0-24 16-42 42-42Z"
   fill="url(#armor)"/>
  <path d="M76 44c4-18 18-28 34-28" stroke="#f1f5f9" strokeWidth="5" fill="none"
   strokeLinecap="round" opacity=".7"/>
  <path d="M78 52h64l-6 20c-16 7-36 7-52 0Z" fill="url(#visor)"/>
  <path d="M84 58h52" stroke="#f7f8f8" strokeWidth="3" strokeLinecap="round" opacity=".85"/>
  <path d="M110 8v18M96 84h28" stroke="#5e6ad2" strokeWidth="3.5" strokeLinecap="round"/>
 </svg>;
}

function readProgress(){
 try{return JSON.parse(localStorage.getItem('warshty-progress-v2')||'{}')}catch{return{}}
}

export default function LobbyHero({navItems=[],view,go,totals,level,role,reduced,quality='high'}){
 const [threeReady,setThreeReady]=useState(false);
 const progress=readProgress();
 const play=()=>document.querySelector('#workshop-stage')
  ?.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});
 const enterWorkshop=id=>{
  window.dispatchEvent(new CustomEvent('warshty:enter',{detail:id}));
  play();
 };
 return <section className={'lobby-hero '+(reduced?'lobby-reduced':'')}
  aria-label="ردهة مدينة الورش">
  <div className="lobby-sky" aria-hidden="true">
   <span className="lobby-aurora lobby-aurora-a"/><span className="lobby-aurora lobby-aurora-b"/>
   <span className="lobby-stars"/><WarpPortal/>
  </div>

  {/* ===== top nav (game lobby style) ===== */}
  <nav className="lobby-topnav" aria-label="تنقّل الردهة">
   <button type="button" className="lobby-brand" onClick={()=>go?.('city')}>
    <span className="lobby-brand-mark" aria-hidden="true">W</span>
    <span className="lobby-brand-text">
     <b dir="ltr">{LOBBY_STR.brand}</b><small>{LOBBY_STR.brandAr}</small></span>
   </button>
   <div className="lobby-navlinks">
    {navItems.map(([v,label])=>
     <button key={v} type="button" onClick={()=>go?.(v)}
      aria-current={view===v?'page':undefined}
      className={'lobby-navlink '+(view===v?'lobby-navlink-on':'')}>{label}</button>)}
   </div>
   <span className="lobby-live"><i aria-hidden="true"/>{LOBBY_STR.live}</span>
  </nav>

  {/* ===== floating island scene ===== */}
  <div className="lobby-scene">
   <aside className="lobby-widget lobby-widget-start" aria-label="حالة اللاعب">
    <small>{LOBBY_STR.level} <b dir="ltr">{level}</b> • {role}</small>
    <span className="lobby-widget-bar"><i style={{width:(totals?.percent||0)+'%'}}/></span>
    <small>{LOBBY_STR.progress} <b dir="ltr">{totals?.percent||0}%</b></small>
   </aside>
   <aside className="lobby-widget lobby-widget-end" aria-label="إنجازات اللاعب">
    <small><b dir="ltr">{totals?.points||0}</b> {LOBBY_STR.points}</small>
    <span className="lobby-widget-bar">
     <i style={{width:Math.min(100,(totals?.badges||0)*10)+'%'}}/></span>
    <small><b dir="ltr">{totals?.badges||0}/10</b> {LOBBY_STR.badges} •{' '}
     <b dir="ltr">{totals?.steps||0}/{totals?.total||40}</b> {LOBBY_STR.tasks}</small>
   </aside>

   <div className={'lobby-island-wrap '+(threeReady?'lobby-3d-ready':'')} aria-hidden="false">
    <Suspense fallback={null}><Lobby3D quality={quality} reduced={reduced} onReady={()=>setThreeReady(true)}/></Suspense>
    {!threeReady&&<>
    <Monolith className="lobby-monolith-start"/>
    <Monolith className="lobby-monolith-end"/>
    <Crystals tone="cyan"/>
    <Crystals tone="purple" flip/>
    <div className="lobby-island">
     <span className="lobby-island-top"/>
     <span className="lobby-ring lobby-ring-a"/><span className="lobby-ring lobby-ring-b"/>
     <TraineeHero/>
    </div>
    <span className="lobby-island-shadow" aria-hidden="true"/>
    </>}
   </div>
  </div>

  {/* ===== title + play ===== */}
  <div className="lobby-copy">
   <h1 className="lobby-title">{LOBBY_STR.titleA}{' '}
    <span className="lobby-title-grad">{LOBBY_STR.titleB}</span></h1>
   <p className="lobby-sub">{LOBBY_STR.sub}</p>
   <div className="lobby-cta">
    <button type="button" className="lobby-play" onClick={play}>
     <span className="lobby-play-tri" aria-hidden="true"/>{LOBBY_STR.play}</button>
    <button type="button" className="lobby-guide" onClick={()=>go?.('guide')}>
     {LOBBY_STR.guide}</button>
   </div>
  </div>

  {/* ===== workshop character cards ===== */}
  <div className="lobby-cards scrollbar-thin" role="list" aria-label="بطاقات الورش العشر">
   {WORKSHOP_DEFS.map((w,i)=>{
    const p=progress[w.id]||{steps:[],points:0,badge:false};
    const pct=Math.round((p.steps?.length||0)/w.steps.length*100);
    const rarity=LOBBY_STR.rarity[i%4];
    return <button key={w.id} type="button" role="listitem"
     className={'lobby-card lobby-card-'+RARITY_TONE[i%4]}
     style={{'--card':w.color}} onClick={()=>enterWorkshop(w.id)}
     aria-label={LOBBY_STR.enter+': '+w.name}>
     <span className="lobby-card-head">
      <b>{w.name.replace('ورشة ','')}</b>
      <span className="lobby-rarity">{rarity}</span></span>
     <small className="lobby-card-en" dir="ltr">{w.en}</small>
     <span className="lobby-card-sigil" aria-hidden="true">
      <i/><b dir="ltr">{String(i+1).padStart(2,'0')}</b></span>
     <span className="lobby-stat"><small>{LOBBY_STR.progress}</small>
      <span className="lobby-stat-bar"><i style={{width:pct+'%'}}/></span>
      <b dir="ltr">{pct}%</b></span>
     <span className="lobby-stat"><small>{LOBBY_STR.missions}</small>
      <span className="lobby-stat-bar"><i style={{width:pct+'%'}}/></span>
      <b dir="ltr">{p.steps?.length||0}/{w.steps.length}</b></span>
     <span className="lobby-stat"><small>{LOBBY_STR.xp}</small>
      <span className="lobby-stat-bar"><i style={{width:Math.min(100,(p.points||0))+'%'}}/></span>
      <b dir="ltr">{p.points||0}</b></span>
     {p.badge&&<span className="lobby-card-badge">{w.badge}</span>}
    </button>})}
  </div>
 </section>;
}
