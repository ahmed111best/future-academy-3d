export const SCHOOLS=[
{id:'we',name:'مدارس WE للتكنولوجيا التطبيقية',cat:'اتصالات',spec:'البرمجة والشبكات والاتصالات',gov:'القاهرة والجيزة ومحافظات',min:230,partner:'المصرية للاتصالات WE'},
{id:'sewedy',name:'أكاديمية السويدي للتكنولوجيا',cat:'اتصالات',spec:'الذكاء الاصطناعي والبرمجة',gov:'العاشر من رمضان',min:240,partner:'السويدي'},
{id:'ghabbour',name:'مدرسة غبور للتكنولوجيا التطبيقية',cat:'صناعة',spec:'صيانة السيارات',gov:'القاهرة',min:210,partner:'غبور أوتو'},
{id:'vw',name:'مدرسة فولكس فاجن',cat:'صناعة',spec:'ميكاترونيكس السيارات',gov:'القاهرة',min:220,partner:'فولكس فاجن'},
{id:'dabaa',name:'مدرسة الضبعة النووية',cat:'صناعة',spec:'الطاقة النووية',gov:'مطروح',min:260,partner:'هيئة المحطات النووية'},
{id:'elaraby',name:'مدارس العربي للتكنولوجيا',cat:'صناعة',spec:'الميكاترونيكس والإلكترونيات',gov:'المنوفية والقاهرة',min:225,partner:'مجموعة العربي'},
{id:'btech',name:'مدرسة بي تك',cat:'تجارة',spec:'التسويق واللوجستيات',gov:'القاهرة',min:200,partner:'بي تك'},
{id:'fathalla',name:'مدرسة فتح الله',cat:'تجارة',spec:'اللوجستيات وسلاسل الإمداد',gov:'الإسكندرية',min:195,partner:'فتح الله'},
{id:'gold',name:'مدرسة إيجيبت جولد',cat:'متخصصة',spec:'الحلي والمجوهرات',gov:'القاهرة',min:205,partner:'إيجيبت جولد'},
{id:'hotel',name:'مدارس الفندقة التطبيقية',cat:'متخصصة',spec:'الفندقة والسياحة',gov:'محافظات سياحية',min:190,partner:'شركاء فندقة'},
{id:'agri',name:'مدارس الزراعة الحديثة',cat:'متخصصة',spec:'الزراعة الذكية',gov:'محافظات زراعية',min:190,partner:'شركاء زراعة'}];
export const WORKSHOPS={
robotics:{id:'robotics',name:'ورشة الميكاترونيكس والروبوتات',icon:'🦾',scene:'RoboticsScene',tasks:['افحص مفصل الذراع الروبوتية','عاير حساس المسافة','شغّل خط الإنتاج التجريبي']},
ev:{id:'ev',name:'ورشة صيانة السيارات الكهربائية',icon:'🚗',scene:'ElectricCarScene',tasks:['افحص بطارية السيارة','اختبر محرك العجلة','راجع دائرة الشحن']},
network:{id:'network',name:'ورشة البرمجة والشبكات',icon:'🖥️',scene:'NetworkScene',tasks:['وصّل كابل الشبكة','فعّل السيرفر','اختبر سرعة الاتصال']}};
export const normalize=s=>String(s||'').toLowerCase().replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').trim();
export function filterSchools({cat='الكل',q='',gov=''}={}){const n=normalize(q);return SCHOOLS.filter(s=>(cat==='الكل'||s.cat===cat)&&(!gov||normalize(s.gov).includes(normalize(gov)))&&(!n||normalize(s.name+s.spec+s.partner+s.gov).includes(n)))}
export function eligibility(score,age){score=+score;age=+age;if(!score||!age)return{ok:false,msg:'أدخل المجموع والسن',schools:[]};if(age>=18)return{ok:false,msg:'السن لازم يكون أقل من 18 سنة',schools:[]};const schools=SCHOOLS.filter(s=>score>=s.min);return{ok:schools.length>0,msg:schools.length?`مناسب مبدئيًا لـ ${schools.length} مدرسة حسب الحد الاسترشادي`:'المجموع أقل من الحدود الاسترشادية الحالية، راجع تنسيق السنة',schools}}
export function passCode(name,spec){let h=0;for(const c of name+spec)h=(h*31+c.charCodeAt(0))>>>0;return'WS-'+h.toString(36).toUpperCase().padStart(6,'0').slice(0,6)}
export function bridgeMessage(workshop){return{type:'CHANGE_SCENE',gameObject:'WorkshopManager',method:'LoadWorkshop',value:WORKSHOPS[workshop]?.scene||workshop}}
export function scoreTasks(done,total){return total?Math.round(done/total*100):0}
export function nextSlots(now=new Date()){return[1,2,3].map(d=>{const x=new Date(now);x.setDate(x.getDate()+d);x.setHours(17,0,0,0);return x.toISOString()})}
export const DEPARTMENTS=['قسم الميكاترونيكس والروبوتات','قسم صيانة السيارات الكهربائية','قسم البرمجة والشبكات','قسم الدوائر الكهربائية والإلكترونيات','قسم الاتصالات','قسم آخر'];
export const GRADES=['الصف الأول','الصف الثاني','الصف الثالث','خريج / متدرب خارجي'];
export const parseSupervisors=s=>[...new Set(String(s||'').split(/[\n,،;؛]+/).map(x=>x.trim()).filter(Boolean))];
export function validateBooking(f={}){
 const errors={};
 const req=(k,label)=>{if(!String(f[k]||'').trim())errors[k]=`من فضلك أدخل ${label}`};
 req('name','اسم الطالب');req('school','اسم المدرسة');req('department','القسم');req('workshop','الورشة');
 req('grade','الصف الدراسي');req('gov','المحافظة');req('device','نوع الجهاز');
 req('guardianName','اسم ولي الأمر');req('guardianPhone','رقم هاتف ولي الأمر');
 if(String(f.name||'').trim().length>0&&String(f.name).trim().split(/\s+/).length<2)errors.name='اكتب اسم الطالب ثنائي على الأقل';
 const phone=String(f.guardianPhone||'').replace(/[\s-]/g,'');
 if(phone&&!/^(\+?20)?01[0125]\d{8}$/.test(phone))errors.guardianPhone='رقم هاتف ولي الأمر غير صحيح (مثال: 01012345678)';
 if(parseSupervisors(f.supervisors).length===0)errors.supervisors='اكتب اسم مدرس قائم واحد على الأقل، وافصل بين الأسماء بفاصلة';
 return{ok:Object.keys(errors).length===0,errors};
}
export function buildPass(f={},role='فني متدرب',slots=[]){
 const v=validateBooking(f);if(!v.ok)return{ok:false,errors:v.errors,pass:null};
 const supervisors=parseSupervisors(f.supervisors);
 const pass={name:f.name.trim(),school:f.school.trim(),department:f.department,workshop:f.workshop,spec:f.workshop,
  grade:f.grade,gov:f.gov,device:f.device,supervisors,guardianName:f.guardianName.trim(),
  guardianPhone:String(f.guardianPhone).replace(/[\s-]/g,''),role,
  code:passCode(f.name,f.school+f.department+f.workshop),slot:f.slot||slots[0]||new Date().toISOString(),
  created:new Date().toISOString()};
 return{ok:true,errors:{},pass};
}
