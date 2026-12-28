// Data-driven definitions for the Warshty applied-careers city.
// The same ids / scene names / steps mirror future Unity WebGL scenes:
// Unity WorkshopManager.LoadWorkshop(scene) receives `scene` for each entry.
export const WORKSHOP_DEFS=[
{id:'software',name:'ورشة البرمجيات',en:'Software Lab',icon:'💻',scene:'SoftwareScene',color:'#5e6ad2',badge:'شارة مبرمج الأنظمة',desc:'اكتب كودًا حقيقيًا وشغّل المحرك والإضاءة على المجسم ثلاثي الأبعاد.',steps:['اكتب أمر تشغيل المحرك','أضف أمر الإضاءة الخضراء','اضبط سرعة المحرك','شغّل البرنامج وراقب المجسم']},
{id:'ai',name:'ورشة الذكاء الاصطناعي',en:'AI Lab',icon:'🤖',scene:'AILabScene',color:'#7c85a8',badge:'شارة مدرّب الذكاء الاصطناعي',desc:'درّب نموذج فرز بسحب عينات سليمة ومعيبة ثم اختبره على خط الإنتاج.',steps:['صنّف عينات التدريب بالسحب والإفلات','أكمل 6 عينات على الأقل','شغّل خط الفرز الذكي','حقق دقة فرز 75% أو أكثر']},
{id:'fashion',name:'ورشة الخياطة وتصميم الأزياء',en:'Fashion & Tailoring Lab',icon:'🧵',scene:'FashionScene',color:'#8a8f98',badge:'شارة مصمم الأزياء',desc:'مرّر القماش على مسار الخياطة بيدك ثم جمّع قطعة ملابس كاملة.',steps:['اختر القماش واللون','تتبّع مسار الخياطة بالماوس أو اللمس','أكمل 85% من الغرز','جمّع قطعة الملابس']},
{id:'automotive',name:'ورشة صيانة السيارات الكهربائية',en:'Automotive Lab',icon:'🚗',scene:'ElectricCarScene',color:'#6e7f8d',badge:'شارة فني السيارات الكهربائية',desc:'افحص الأعطال بأداة التشخيص وفكّك وركّب المحرك والبطارية.',steps:['شغّل أداة فحص الأعطال','فكّك الأجزاء التالفة','استبدل الأجزاء وركّبها','أعد الفحص وتأكد من سلامة السيارة']},
{id:'robotics',name:'ورشة الميكاترونيكس والروبوتات',en:'Robotics Lab',icon:'🦾',scene:'RoboticsScene',color:'#a39a7d',badge:'شارة مهندس الروبوتات',desc:'وصّل دائرة التحكم بالأسلاك الصحيحة لتحريك الذراع الروبوتية.',steps:['وصّل سلك الطاقة','وصّل سلك الإشارة والحساس','وصّل سلك المحرك والأرضي','شغّل الذراع الروبوتية']},
{id:'jewelry',name:'ورشة صناعة الحلي والمجوهرات',en:'Jewelry Lab',icon:'💍',scene:'JewelryScene',color:'#b3a888',badge:'شارة صائغ المجوهرات',desc:'شكّل المعدن بالمطرقة وركّب الأحجار الكريمة على الخاتم.',steps:['شكّل المعدن حتى يستدير','اختر الحجر الكريم','ركّب الأحجار في أماكنها','لمّع الخاتم واعرضه']},
{id:'energy',name:'ورشة الطاقة المتجددة والنووية',en:'Energy Lab',icon:'☀️',scene:'EnergyScene',color:'#a8896e',badge:'شارة مهندس الطاقة',desc:'اضبط زوايا الألواح الشمسية وراقب التبريد وإنتاج الطاقة.',steps:['اضبط زاوية الألواح نحو الشمس','وازن إنتاج الطاقة مع الحمل','اضبط تبريد المحطة','حقق تشغيلًا آمنًا مستقرًا']},
{id:'culinary',name:'ورشة الفندقة وفنون الطهي',en:'Culinary Lab',icon:'👨‍🍳',scene:'CulinaryScene',color:'#7fae8f',badge:'شارة الشيف المحترف',desc:'اختر المكونات واضبط الحرارة والوقت ثم قدّم الطبق.',steps:['اختر مكونات الطبق الصحيحة','اضبط حرارة الطهي','اضبط وقت الطهي','قدّم الطبق بشكل احترافي']},
{id:'logistics',name:'ورشة اللوجستيات وإدارة المخازن',en:'Logistics Lab',icon:'🏗️',scene:'LogisticsScene',color:'#6a8a84',badge:'شارة مدير المخازن الذكية',desc:'قُد الرافعة الشوكية ورتّب الحاويات في مناطقها الصحيحة.',steps:['حرّك الرافعة إلى أول حاوية','ارفع الحاوية وانقلها','ضع الحاويات في مناطقها','أكمل ترتيب المخزن']},
{id:'agri',name:'ورشة الزراعة الذكية',en:'Agri-Tech Lab',icon:'🌱',scene:'AgriTechScene',color:'#86936e',badge:'شارة مهندس الزراعة الذكية',desc:'تحكم في حساسات الرطوبة والري والإضاءة داخل الصوبة.',steps:['اضبط رطوبة التربة','اضبط الري الآلي','اضبط إضاءة النمو','حقق بيئة نمو مثالية']},
];
export const WORKSHOP_BY_ID=Object.fromEntries(WORKSHOP_DEFS.map(w=>[w.id,w]));
export const TOTAL_STEPS=WORKSHOP_DEFS.reduce((a,w)=>a+w.steps.length,0);
export const POINTS_PER_STEP=25;

// ---- pure simulation logic (unit-tested, mirrors Unity scene rules) ----
export function evaluateCode(code=''){
 const c=String(code).toLowerCase();
 const motor=/motor\s*\.\s*(on|start)\s*\(/.test(c)||/تشغيل\s*المحرك/.test(code);
 const light=/light\s*\.\s*(green|on)\s*\(/.test(c)||/إضاءة\s*خضراء/.test(code);
 const m=c.match(/speed\s*\(\s*(\d{1,3})\s*\)/);
 const speed=m?Math.min(100,+m[1]):0;
 return {motor,light,speed,ok:motor&&light&&speed>=30&&speed<=100,
  errors:[!motor&&'اكتب motor.on() لتشغيل المحرك',!light&&'اكتب light.green() للإضاءة',(!m||speed<30)&&'اضبط speed(80) بين 30 و100'].filter(Boolean)};
}
export const AI_SAMPLES=[
{id:'a1',label:'علبة سليمة',defect:false},{id:'a2',label:'علبة مخدوشة',defect:true},
{id:'a3',label:'زجاجة ممتلئة',defect:false},{id:'a4',label:'زجاجة مكسورة',defect:true},
{id:'a5',label:'منتج مغلق جيدًا',defect:false},{id:'a6',label:'غطاء مفتوح',defect:true},
{id:'a7',label:'لون مطابق',defect:false},{id:'a8',label:'لون مختلف',defect:true}];
export function aiAccuracy(placed={}){
 const ids=Object.keys(placed);if(!ids.length)return 0;
 const right=ids.filter(id=>{const s=AI_SAMPLES.find(x=>x.id===id);return s&&(placed[id]==='defect')===s.defect}).length;
 return Math.round(right/ids.length*100);
}
export function traceProgress(points=[],path=[]){
 if(!path.length)return 0;
 const hit=new Set();
 for(const p of points)path.forEach((q,i)=>{if(Math.hypot(p.x-q.x,p.y-q.y)<9)hit.add(i)});
 return Math.round(hit.size/path.length*100);
}
export const WIRING=[['power','طاقة +','battery','بطارية'],['signal','إشارة','sensor','حساس'],['motor','محرك','driver','مشغّل'],['ground','أرضي','earth','أرضي']];
export function wiringOk(links={}){return WIRING.every(([a,,b])=>links[a]===b)}
export const inRange=(v,min,max)=>+v>=min&&+v<=max;
export function energyState({angle=0,load=50,cooling=50}={}){
 const solar=Math.max(0,Math.round(100-Math.abs(angle-35)*2.2));
 const temp=Math.round(95-cooling*.65+load*.25);
 const safe=inRange(angle,28,42)&&Math.abs(solar-load)<=25&&inRange(temp,35,70);
 return {solar,temp,safe};
}
export function agriState({humidity=0,irrigation=0,light=0}={}){
 const growth=Math.round((inRange(humidity,55,75)?34:12)+(inRange(irrigation,40,70)?33:10)+(inRange(light,60,90)?33:10));
 return {growth,ideal:growth>=95};
}
export function culinaryState({ingredients=[],temp=0,time=0}={}){
 const need=['طماطم','جبن','ريحان','عجينة'];
 const picked=need.filter(x=>ingredients.includes(x)).length;
 const extra=ingredients.filter(x=>!need.includes(x)).length;
 return {picked,ok:picked===need.length&&extra===0&&inRange(temp,180,230)&&inRange(time,10,18)};
}
export function emptyProgress(){return Object.fromEntries(WORKSHOP_DEFS.map(w=>[w.id,{steps:[],points:0,badge:false}]))}
export function applyStep(progress,workshopId,step){
 const def=WORKSHOP_BY_ID[workshopId];if(!def||step<0||step>=def.steps.length)return progress;
 const cur=progress?.[workshopId]||{steps:[],points:0,badge:false};
 if(cur.steps.includes(step))return progress;
 const steps=[...cur.steps,step].sort((a,b)=>a-b);
 return {...progress,[workshopId]:{steps,points:steps.length*POINTS_PER_STEP,
  badge:steps.length>=def.steps.length,completedAt:steps.length>=def.steps.length?new Date().toISOString():cur.completedAt}};
}
export function mergeProgress(a={},b={}){
 const out=emptyProgress();
 for(const w of WORKSHOP_DEFS){
  const steps=[...new Set([...(a[w.id]?.steps||[]),...(b[w.id]?.steps||[])])]
   .filter(s=>Number.isInteger(s)&&s>=0&&s<w.steps.length).sort((x,y)=>x-y);
  out[w.id]={steps,points:steps.length*POINTS_PER_STEP,badge:steps.length>=w.steps.length};
 }
 return out;
}
export function progressTotals(progress={}){
 const steps=WORKSHOP_DEFS.reduce((a,w)=>a+(progress[w.id]?.steps?.length||0),0);
 const badges=WORKSHOP_DEFS.filter(w=>progress[w.id]?.badge).length;
 return {steps,total:TOTAL_STEPS,points:steps*POINTS_PER_STEP,badges,
  percent:TOTAL_STEPS?Math.round(steps/TOTAL_STEPS*100):0};
}
