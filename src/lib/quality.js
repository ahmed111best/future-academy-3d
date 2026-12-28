// Performance tiers for Warshty 3D. Auto-detected from device signals, then
// adapted live from measured FPS (downgrade fast, upgrade slowly, never
// oscillate). Pure functions — unit-tested in tests/run.mjs.
export const TIERS=['low','balanced','high','ultra'];
export const TIER_SETTINGS={
 low:{pixelRatio:1,shadow:0,particles:180,anisotropy:2,bloom:false,reflector:false,
  envIntensity:.3,antialias:false,bgParticles:260,gears:4,label:'منخفضة'},
 balanced:{pixelRatio:1.25,shadow:1024,particles:420,anisotropy:4,bloom:false,reflector:false,
  envIntensity:.5,antialias:true,bgParticles:650,gears:6,label:'متوازنة'},
 high:{pixelRatio:1.75,shadow:2048,particles:850,anisotropy:8,bloom:true,reflector:true,
  envIntensity:.68,antialias:true,bgParticles:1300,gears:9,label:'عالية'},
 ultra:{pixelRatio:2,shadow:2048,particles:1400,anisotropy:16,bloom:true,reflector:true,
  envIntensity:.85,antialias:true,bgParticles:2000,gears:11,label:'فائقة'},
};
export const tierSettings=t=>TIER_SETTINGS[TIERS.includes(t)?t:'balanced'];
// signals: {cores, memoryGB, dpr, mobile, saveData, webgl2}
export function detectTier(s={}){
 if(s.saveData)return 'low';
 if(s.webgl2===false)return 'low';
 let score=0;
 const cores=s.cores||4,memory=s.memoryGB||4;
 score+=cores>=8?2:cores>=6?1:cores<=2?-2:0;
 score+=memory>=8?2:memory>=4?1:memory<=2?-2:0;
 if(s.mobile)score-=2;
 if((s.dpr||1)>=3)score-=1; // very dense screens cost fill-rate
 if(score>=3)return 'ultra';
 if(score>=1)return 'high';
 if(score>=-1)return 'balanced';
 return 'low';
}
export function deviceSignals(nav=globalThis.navigator,win=globalThis){
 const ua=nav?.userAgent||'';
 return {cores:nav?.hardwareConcurrency||4,memoryGB:nav?.deviceMemory||4,
  dpr:win?.devicePixelRatio||1,
  mobile:/Android|iPhone|iPad|Mobile/i.test(ua)||(win?.innerWidth||9999)<760,
  saveData:!!nav?.connection?.saveData,
  webgl2:typeof win?.WebGL2RenderingContext!=='undefined'};
}
// Adaptive step: given current tier + recent average FPS + how many
// consecutive good windows, return next tier. Downgrade below 27fps,
// upgrade only after 3 windows above 57fps and never above the auto cap.
export function adaptTier(current,fps,goodWindows=0,cap='ultra'){
 const i=TIERS.indexOf(current),capI=TIERS.indexOf(cap);
 if(i<0)return 'balanced';
 if(fps<27&&i>0)return TIERS[i-1];
 if(fps>57&&goodWindows>=3&&i<capI)return TIERS[i+1];
 return current;
}
export const QUALITY_KEY='warshty-quality'; // 'auto' | tier name
export function getStoredQuality(store){
 try{const v=(store||globalThis.localStorage)?.getItem(QUALITY_KEY);
  return v==='auto'||TIERS.includes(v)?v:'auto'}catch{return 'auto'}}
export function storeQuality(v,store){
 try{(store||globalThis.localStorage)?.setItem(QUALITY_KEY,v)}catch{}}
export const nextQualityMode=m=>m==='auto'?'ultra':m==='ultra'?'high':
 m==='high'?'balanced':m==='balanced'?'low':'auto';
export const qualityModeLabel=(m,tier)=>m==='auto'
 ?`الجودة: تلقائية (${TIER_SETTINGS[tier]?.label||tier})`
 :`الجودة: ${TIER_SETTINGS[m]?.label||m}`;
