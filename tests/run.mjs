import assert from 'node:assert';
import {filterSchools,eligibility,passCode,bridgeMessage,scoreTasks,nextSlots,SCHOOLS,parseSupervisors,validateBooking,buildPass} from '../src/lib/logic.js';
let n=0;const t=(name,fn)=>{fn();n++;console.log('✓',name)};
t('filter category',()=>assert.ok(filterSchools({cat:'صناعة'}).every(s=>s.cat==='صناعة')));
t('filter Arabic search',()=>assert.ok(filterSchools({q:'سيارات'}).length>=2));
t('filter gov',()=>assert.ok(filterSchools({gov:'مطروح'}).some(s=>s.id==='dabaa')));
t('eligibility ok',()=>assert.ok(eligibility(250,15).schools.length>3));
t('eligibility age',()=>assert.equal(eligibility(280,18).ok,false));
t('eligibility low',()=>assert.equal(eligibility(150,15).schools.length,0));
t('pass code stable',()=>assert.equal(passCode('أحمد','روبوتات'),passCode('أحمد','روبوتات')));
t('bridge robotics',()=>assert.deepEqual(bridgeMessage('robotics'),{type:'CHANGE_SCENE',gameObject:'WorkshopManager',method:'LoadWorkshop',value:'RoboticsScene'}));
t('bridge ev',()=>assert.equal(bridgeMessage('automotive').value,'ElectricCarScene'));
t('score',()=>assert.equal(scoreTasks(2,3),67));
t('slots future',()=>assert.ok(nextSlots().every(s=>new Date(s)>new Date())));
t('schools content',()=>assert.ok(SCHOOLS.length>=11));
const goodForm={name:'أحمد محمد',school:'مدرسة التكنولوجيا التطبيقية',department:'قسم الميكاترونيكس والروبوتات',workshop:'ورشة الميكاترونيكس والروبوتات',grade:'الصف الأول',gov:'القاهرة',device:'موبايل',supervisors:'أ. سارة علي، أ. محمود حسن',guardianName:'محمد أحمد',guardianPhone:'01012345678',slot:''};
t('booking validation ok',()=>assert.equal(validateBooking(goodForm).ok,true));
t('booking requires school/department/workshop/guardian',()=>{const v=validateBooking({name:'أحمد'});assert.ok(v.errors.school&&v.errors.department&&v.errors.workshop&&v.errors.guardianName)});
t('booking rejects bad guardian phone',()=>assert.ok(validateBooking({...goodForm,guardianPhone:'123'}).errors.guardianPhone));
t('supervisors parsed and deduped',()=>assert.deepEqual(parseSupervisors('أ. سارة، أ. محمود\nأ. سارة'),['أ. سارة','أ. محمود']));
t('build pass carries workshop fields',()=>{const r=buildPass(goodForm,'فني متدرب',nextSlots());assert.equal(r.ok,true);
 assert.equal(r.pass.school,goodForm.school);assert.equal(r.pass.department,goodForm.department);
 assert.equal(r.pass.workshop,goodForm.workshop);assert.deepEqual(r.pass.supervisors,['أ. سارة علي','أ. محمود حسن']);
 assert.equal(r.pass.guardianName,goodForm.guardianName);assert.ok(r.pass.code.startsWith('WS-'))});
t('build pass blocks invalid form',()=>assert.equal(buildPass({name:'أحمد'}).ok,false));

// ---- applied-careers city: 10 workshops ----
import {WORKSHOP_DEFS,evaluateCode,aiAccuracy,traceProgress,wiringOk,energyState,
 agriState,culinaryState,applyStep,mergeProgress,progressTotals,TOTAL_STEPS} from '../src/lib/workshops.js';
t('city has 10 workshops each 4 steps badge unity scene',()=>{
 assert.equal(WORKSHOP_DEFS.length,10);assert.equal(TOTAL_STEPS,40);
 assert.ok(WORKSHOP_DEFS.every(w=>w.steps.length===4&&w.badge&&w.scene.endsWith('Scene')));
 assert.equal(new Set(WORKSHOP_DEFS.map(w=>w.id)).size,10)});
t('software code executes motor light speed',()=>{
 assert.equal(evaluateCode('motor.on()\nlight.green()\nspeed(80)').ok,true);
 assert.equal(evaluateCode('motor.on()').ok,false)});
t('ai sorting accuracy',()=>assert.equal(aiAccuracy({a1:'good',a2:'defect',a3:'defect'}),67));
t('fashion trace progress',()=>{
 const path=[{x:0,y:0},{x:50,y:0},{x:100,y:0}];
 assert.equal(traceProgress([{x:1,y:1},{x:49,y:2}],path),67)});
t('robotics wiring validation',()=>{
 assert.equal(wiringOk({power:'battery',signal:'sensor',motor:'driver',ground:'earth'}),true);
 assert.equal(wiringOk({power:'sensor'}),false)});
t('energy safe state',()=>assert.equal(energyState({angle:35,load:90,cooling:80}).safe,true));
t('agri ideal state',()=>assert.equal(agriState({humidity:65,irrigation:55,light:75}).ideal,true));
t('culinary exact recipe',()=>{
 assert.equal(culinaryState({ingredients:['طماطم','جبن','ريحان','عجينة'],temp:200,time:12}).ok,true);
 assert.equal(culinaryState({ingredients:['طماطم','قهوة'],temp:200,time:12}).ok,false)});
t('badge awarded after 4 steps and points',()=>{
 let p={};for(let i=0;i<4;i++)p=applyStep(p,'jewelry',i);
 assert.equal(p.jewelry.badge,true);assert.equal(p.jewelry.points,100);
 assert.equal(progressTotals(p).badges,1)});
t('progress merge never loses badges',()=>{
 const a=applyStep(applyStep({},'agri',0),'agri',1);
 const m=mergeProgress(a,{agri:{steps:[2,3]}});
 assert.equal(m.agri.badge,true);assert.equal(m.agri.steps.length,4)});
console.log(`city tests included above`);
console.log(`\n${n}/${n} tests passed`);

// ---- i18n: Arabic Fusha default + English toggle ----
import {EN,translateString,getStoredLang,storeLang,dirFor,localeFor,LANG_KEY} from '../src/lib/i18n.js';
t('i18n default Arabic Fusha RTL, English LTR',()=>{
 assert.equal(getStoredLang({getItem:()=>null}),'ar');
 assert.equal(dirFor('ar'),'rtl');assert.equal(dirFor('en'),'ltr');
 assert.equal(localeFor('ar'),'ar-EG');assert.equal(localeFor('en'),'en-GB')});
t('i18n choice persists under warshty-lang',()=>{
 const mem={};const store={getItem:k=>mem[k],setItem:(k,v)=>mem[k]=v};
 storeLang('en',store);assert.equal(mem[LANG_KEY],'en');
 assert.equal(getStoredLang(store),'en');
 storeLang('ar',store);assert.equal(getStoredLang(store),'ar')});
t('i18n translates nav guide schools booking admin',()=>{
 for(const ar of ['مدينة الورش','الدليل','المدارس','الحجز','الحجوزات','المسؤول','المحركات'])
  assert.ok(EN[ar]&&!/[\u0600-\u06FF]/.test(EN[ar]),ar);
 assert.equal(translateString('مدينة الورش','en'),'Workshop City');
 assert.equal(translateString('مدينة الورش','ar'),'مدينة الورش')});
t('i18n translates all 10 workshops names steps badges',()=>{
 for(const w of WORKSHOP_DEFS){
  assert.ok(EN[w.name],w.name);assert.ok(EN[w.badge],w.badge);
  assert.ok(EN[w.desc],w.desc);
  for(const step of w.steps)assert.ok(EN[step],step)}});
t('i18n dynamic strings with values',()=>{
 assert.equal(translateString('مهام ورشة البرمجيات','en'),'Software Workshop tasks');
 assert.ok(translateString('أحسنت! أنجزت: اكتب أمر تشغيل المحرك (+25 نقطة)','en').includes('Write the motor start command'));
 assert.ok(translateString('مناسب مبدئيًا لـ 5 مدرسة حسب الحد الاسترشادي','en').includes('5 schools'))});
console.log(`i18n tests included above`);

// ---- performance quality tiers (auto detect + FPS adaptation) ----
import {TIERS,TIER_SETTINGS,detectTier,adaptTier,getStoredQuality,storeQuality,nextQualityMode,qualityModeLabel} from '../src/lib/quality.js';
t('quality tiers defined low..ultra with rising budgets',()=>{
 assert.deepEqual(TIERS,['low','balanced','high','ultra']);
 assert.ok(TIER_SETTINGS.ultra.particles>TIER_SETTINGS.high.particles);
 assert.ok(TIER_SETTINGS.high.particles>TIER_SETTINGS.balanced.particles);
 assert.equal(TIER_SETTINGS.low.shadow,0);assert.equal(TIER_SETTINGS.ultra.bloom,true);
 assert.equal(TIER_SETTINGS.balanced.bloom,false)});
t('quality auto-detect: strong desktop ultra, weak mobile low, saveData low',()=>{
 assert.equal(detectTier({cores:12,memoryGB:16,dpr:1,mobile:false,webgl2:true}),'ultra');
 assert.equal(detectTier({cores:2,memoryGB:2,dpr:3,mobile:true,webgl2:true}),'low');
 assert.equal(detectTier({cores:12,memoryGB:16,saveData:true}),'low');
 assert.equal(detectTier({cores:6,memoryGB:4,dpr:2,mobile:false,webgl2:true}),'high');
 assert.equal(detectTier({cores:4,memoryGB:4,dpr:2,mobile:true,webgl2:true}),'balanced')});
t('quality FPS adaptation downgrades fast, upgrades slow, respects cap',()=>{
 assert.equal(adaptTier('ultra',20,0),'high');
 assert.equal(adaptTier('low',10,0),'low');
 assert.equal(adaptTier('high',60,2),'high');
 assert.equal(adaptTier('high',60,3),'ultra');
 assert.equal(adaptTier('high',60,5,'high'),'high');
 assert.equal(adaptTier('balanced',40,9),'balanced')});
t('quality mode persists and cycles auto->ultra->...->auto',()=>{
 const mem={};const store={getItem:k=>mem[k],setItem:(k,v)=>mem[k]=v};
 assert.equal(getStoredQuality(store),'auto');
 storeQuality('high',store);assert.equal(getStoredQuality(store),'high');
 storeQuality('bogus',store);assert.equal(getStoredQuality(store),'auto');
 assert.equal(nextQualityMode('auto'),'ultra');assert.equal(nextQualityMode('low'),'auto');
 assert.ok(qualityModeLabel('auto','high').includes('عالية'))});
t('i18n translates quality tiers and workshop facts',()=>{
 for(const ar of ['جودة تلقائية','محرك Unity','مختبر Three.js','من سوق العمل:'])
  assert.ok(EN[ar]&&!/[؀-ۿ]/.test(EN[ar]),ar)});
console.log(`quality tests included above`);
