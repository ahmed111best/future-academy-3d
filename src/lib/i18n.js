// Warshty i18n — Arabic (Fusha) is the source/default language, English is
// the toggle. Choice persists in localStorage under LANG_KEY and drives
// <html lang/dir> (RTL for Arabic, LTR for English).
// UI strings stay Arabic (Fusha) in the components; when English is active
// a DOM translator swaps text nodes / placeholder / title / aria-label
// using the dictionary below, so values, ids and stored data never change.
export const LANG_KEY='warshty-lang';
export const LANGS=['ar','en'];
export const dirFor=lang=>lang==='en'?'ltr':'rtl';
export const localeFor=lang=>lang==='en'?'en-GB':'ar-EG';
export function getStoredLang(store){
 try{const v=(store||globalThis.localStorage)?.getItem(LANG_KEY);
  return LANGS.includes(v)?v:'ar'}catch{return 'ar'}}
export function storeLang(lang,store){
 try{(store||globalThis.localStorage)?.setItem(LANG_KEY,lang)}catch{}}
export function setDocumentLang(lang,doc=document){
 doc.documentElement.lang=lang;doc.documentElement.dir=dirFor(lang);
 doc.title=lang==='en'?'Warshty | 3D Virtual Workshops':'Warshty ورشتي | الورش الافتراضية 3D'}

export const EN={
// brand / shell / nav
'ورشتي':'Warshty','مدينة الورش':'Workshop City','مدينة الورش — الرئيسية':'Workshop City — Home',
'الدليل':'Guide','المدارس':'Schools','الحجز':'Booking','الحجوزات':'Bookings','المسؤول':'Admin',
'المحركات':'Engines','محركات اللعبة':'Game Engines','إغلاق قائمة المحركات':'Close engines menu',
'افتح نسخة الورشة على المحرك الذي تفضّله':'Open the workshop version on your preferred engine',
'محرك Godot — نسخة الورشة':'Godot engine — workshop version',
'محرك PlayCanvas — نسخة الويب':'PlayCanvas engine — web version',
'محرك Unity WebGL — البناء الكامل':'Unity WebGL engine — full build',
'محركات اللعبة: Godot وPlayCanvas وUnity':'Game engines: Godot, PlayCanvas and Unity',
'شريط التنقل':'Navigation dock','التنقل الرئيسي':'Main navigation',
'الدور':'Role','اختر دورك':'Choose your role','فني متدرب':'Trainee Technician',
'مهندس متدرب':'Trainee Engineer','ولي أمر':'Parent','أولياء أمور':'Parents',
'الأداء':'Performance','الأداء يعمل':'Performance on','وضع الأداء':'Performance mode',
'الحركة':'Motion','حركة أقل':'Reduced motion','تقليل الحركة':'Reduce motion',
'جولة':'Tour','جولة تعريفية':'Guided tour','خروج':'Log out','تسجيل الخروج':'Log out',
'الورشة مقفولة':'Workshop locked','شريط حالة اللاعب':'Player status bar',
'المستوى':'Level','نقطة':'points','النقاط':'Points','شارة':'badges','شارات الإتقان':'Mastery badges',
'الإنجاز الكلي':'Overall progress','المهام المنجزة':'Completed tasks','مهمة':'tasks',
'شخصية المتدرب':'Trainee character','بطل الورشة':'Workshop Hero',
'متدرب مبتدئ':'Beginner Trainee','متدرب نشيط':'Active Trainee','فني صاعد':'Rising Technician',
'محترف الورش':'Workshop Professional','خبير مدينة المهن':'Careers City Expert',
'تقدم المستوى':'Level progress','تقدم مستوى المتدرب':'Trainee level progress',
'التالي':'Next','إنهاء':'Finish','انتهينا':'Done',
'هذه مدينة الورش — موطنك في اللعبة، اختر دورك من الشريط الجانبي':'This is Workshop City — your home in the game. Choose your role from the side dock',
'ادخل أي ورشة واضغط العناصر المضيئة واجمع النقاط والشارات':'Enter any workshop, tap the glowing elements, and collect points and badges',
'اقلب البطاقات لتعرف نظام الدراسة وافحص أهليتك':'Flip the cards to learn the study system and check your eligibility',
'صفِّ المدارس وقارن بينها قبل أن تختار':'Filter schools and compare them before choosing',
'احجز ورشتك وأصدر بطاقتك وشهادتك':'Book your workshop and issue your pass and certificate',
// guide
'قبل أن تختار':'Before you choose','الدليل الشامل لمدارس التكنولوجيا التطبيقية':'Complete Guide to Applied Technology Schools',
'أربع بطاقات تلخص الصورة كلها — اضغط أي بطاقة لقلبها وقراءة التفاصيل.':'Four cards sum up the whole picture — tap any card to flip it and read the details.',
'نظام الدراسة':'Study System','شروط القبول':'Admission Requirements','المميزات':'Benefits',
'المسارات الجامعية':'University Pathways',
'3 سنوات • 70% تدريب عملي بالمصانع • 30% نظري • مصروفات رمزية 100-200 جنيه':'3 years • 70% practical factory training • 30% theory • nominal fees of EGP 100–200',
'شهادة إعدادية بتنسيق 190-260 درجة • السن أقل من 18 • اختبارات إنجليزي ورياضيات وعلوم • مقابلة شخصية':'Preparatory certificate with a 190–260 score • under 18 • English, maths and science tests • personal interview',
'دبلوم دولي • مكافآت مالية أثناء التدريب • أولوية التعيين بالشركات الشريكة':'International diploma • training stipends • hiring priority at partner companies',
'الجامعات التكنولوجية • المعاهد الفنية • كليات الهندسة والحاسبات بالمعادلة':'Technological universities • technical institutes • engineering and computing faculties via equivalency',
'اضغط للقلب':'Tap to flip','اضغط للرجوع':'Tap to flip back',
'فاحص الأهلية السريع':'Quick Eligibility Checker',
'أدخل مجموعك وسنّك وسنعرض لك المدارس المناسبة استرشاديًا.':'Enter your score and age and we will show suitable schools as a guide.',
'مجموع الإعدادية':'Preparatory score','السن':'Age','مثال: 240':'e.g. 240','مثال: 15':'e.g. 15',
'افحص أهليتي':'Check my eligibility','أدخل المجموع والسن':'Enter your score and age',
'يجب أن يكون السن أقل من 18 سنة':'Age must be under 18',
'المجموع أقل من الحدود الاسترشادية الحالية، راجع تنسيق السنة':'Your score is below current indicative cut-offs; check this year’s admission thresholds',
'حدود استرشادية من محتوى المنصة، والتنسيق الرسمي يتغير كل سنة.':'Indicative cut-offs from platform content; official thresholds change every year.',
// schools
'اختر طريقك':'Choose your path','خريطة التخصصات والمدارس':'Specializations & Schools Map',
'صفِّ حسب القطاع أو المحافظة، وقارن بين مدرستين أو ثلاث قبل أن تحجز ورشتك.':'Filter by sector or governorate, and compare two or three schools before booking your workshop.',
'تصنيف المدارس':'School categories','الكل':'All','اتصالات':'Telecom','صناعة':'Industry',
'تجارة':'Commerce','متخصصة':'Specialized','ابحث مدرسة أو تخصص…':'Search a school or specialization…',
'المحافظة':'Governorate','كل المحافظات':'All governorates','مدرسة':'schools',
'لا نتائج مطابقة':'No matching results','جرّب كلمة أخرى أو أعد ضبط عوامل التصفية.':'Try another word or reset the filters.',
'حد استرشادي':'Indicative cut-off','درجة':'points','التخصص':'Specialization','المكان':'Location',
'الشريك الصناعي':'Industry partner','الشريك':'Partner','الحد الاسترشادي':'Indicative cut-off',
'أضف للمقارنة':'Add to comparison','في المقارنة — اضغط للإزالة':'In comparison — tap to remove',
'مقارنة المدارس':'School comparison','مدارس':'schools','وجه المقارنة':'Comparison aspect',
'القاهرة':'Cairo','الجيزة':'Giza','الإسكندرية':'Alexandria','المنوفية':'Monufia','مطروح':'Matrouh',
'العاشر من رمضان':'10th of Ramadan City','أخرى':'Other',
'مدارس WE للتكنولوجيا التطبيقية':'WE Applied Technology Schools',
'البرمجة والشبكات والاتصالات':'Programming, networks and telecom',
'القاهرة والجيزة ومحافظات':'Cairo, Giza and other governorates','المصرية للاتصالات WE':'Telecom Egypt (WE)',
'أكاديمية السويدي للتكنولوجيا':'Elsewedy Technology Academy','الذكاء الاصطناعي والبرمجة':'AI and programming','السويدي':'Elsewedy',
'مدرسة غبور للتكنولوجيا التطبيقية':'Ghabbour Applied Technology School','صيانة السيارات':'Car maintenance','غبور أوتو':'GB Auto',
'مدرسة فولكس فاجن':'Volkswagen School','ميكاترونيكس السيارات':'Automotive mechatronics','فولكس فاجن':'Volkswagen',
'مدرسة الضبعة النووية':'El Dabaa Nuclear School','الطاقة النووية':'Nuclear energy','هيئة المحطات النووية':'Nuclear Power Plants Authority',
'مدارس العربي للتكنولوجيا':'Elaraby Technology Schools','الميكاترونيكس والإلكترونيات':'Mechatronics and electronics',
'المنوفية والقاهرة':'Monufia and Cairo','مجموعة العربي':'Elaraby Group',
'مدرسة بي تك':'B.TECH School','التسويق واللوجستيات':'Marketing and logistics','بي تك':'B.TECH',
'مدرسة فتح الله':'Fathalla School','اللوجستيات وسلاسل الإمداد':'Logistics and supply chains','فتح الله':'Fathalla',
'مدرسة إيجيبت جولد':'Egypt Gold School','الحلي والمجوهرات':'Jewelry and goldsmithing','إيجيبت جولد':'Egypt Gold',
'مدارس الفندقة التطبيقية':'Applied Hospitality Schools','الفندقة والسياحة':'Hospitality and tourism',
'محافظات سياحية':'Tourism governorates','شركاء فندقة':'Hospitality partners',
'مدارس الزراعة الحديثة':'Modern Agriculture Schools','الزراعة الذكية':'Smart agriculture',
'محافظات زراعية':'Agricultural governorates','شركاء زراعة':'Agriculture partners',
};
Object.assign(EN,{
// booking / pass / certificate
'خطوتك التالية':'Your next step','حجز الورشة وإصدار الشهادة التجريبية':'Workshop Booking & Trial Certificate',
'نموذج تسجيل الورشة نفسه: بيانات الطالب والمدرسة والقسم والورشة والمدرسين القائمين وولي الأمر، وتظهر كلها على بطاقة الدخول والشهادة.':'The workshop registration form itself: student, school, department, workshop, supervising teachers and parent — all shown on the entry pass and certificate.',
'بيانات تسجيل الورشة':'Workshop registration details',
'الحقول المعلّمة بـ * إلزامية لإصدار البطاقة.':'Fields marked * are required to issue the pass.',
'على جهازك فقط':'On your device only','اسم الطالب *':'Student name *','اسم الطالب بالكامل':'Student full name',
'اسم المدرسة *':'School name *','اسم المدرسة':'School name','القسم *':'Department *','الورشة *':'Workshop *',
'الصف الدراسي *':'Grade *','المحافظة *':'Governorate *',
'المدرسون القائمون على الورشة *':'Supervising teachers *',
'اسم مدرس أو أكثر، افصل بينهم بفاصلة':'One or more teacher names, separated by commas',
'اسم ولي الأمر *':'Parent name *','اسم ولي الأمر':'Parent name','هاتف ولي الأمر *':'Parent phone *',
'نوع الجهاز':'Device type','موبايل':'Mobile','تابلت':'Tablet','كمبيوتر':'Computer','نظارة VR':'VR headset',
'موعد الورشة القادم':'Next workshop time','أقرب موعد':'Earliest time',
'أصدر بطاقة دخول الورشة الرقمية 3D':'Issue the 3D digital workshop pass',
'تُحفظ بيانات الحجز والبطاقة على جهازك فقط.':'Booking and pass data are saved on your device only.',
'بطاقة صالحة':'Valid pass','بطاقة دخول الورشة':'Workshop entry pass','كود الدخول':'Entry code',
'المدرسة':'School','القسم':'Department','المدرسون القائمون':'Supervising teachers','ولي الأمر':'Parent',
'المحافظة والجهاز':'Governorate & device','موعد الورشة':'Workshop time',
'شهادة إتمام ورشة تجريبية':'Trial Workshop Completion Certificate',
'تشهد Warshty ورشتي بأن':'Warshty certifies that',
'إنجاز مهام مدينة الورش':'Workshop City task completion',
'أكمل باقي المهام داخل المختبر لتصل الشهادة إلى 100%.':'Complete the remaining lab tasks to reach a 100% certificate.',
'أنجزت كل المهام — شهادة كاملة 100%.':'All tasks complete — a full 100% certificate.',
'مشاركة / نسخ البطاقة':'Share / copy pass','طباعة':'Print',
'ستظهر بطاقتك وشهادتك هنا':'Your pass and certificate will appear here',
'املأ نموذج الورشة وستظهر بطاقة الدخول ثلاثية الأبعاد وشهادتك هنا فورًا ببيانات المدرسة والقسم والورشة والمدرسين القائمين وولي الأمر.':'Fill in the workshop form and your 3D entry pass and certificate will appear here instantly with school, department, workshop, supervising teachers and parent details.',
'اكتب بيانات الطالب والمدرسة والقسم':'Enter student, school and department details',
'اختر الورشة وموعدها والمدرسين القائمين':'Choose the workshop, its time and supervising teachers',
'اضغط إصدار البطاقة وشاركها أو اطبعها':'Tap issue pass, then share or print it',
'الصف الأول':'Grade 1','الصف الثاني':'Grade 2','الصف الثالث':'Grade 3','خريج / متدرب خارجي':'Graduate / external trainee',
'قسم البرمجيات':'Software Department','قسم الذكاء الاصطناعي':'AI Department',
'قسم الخياطة وتصميم الأزياء':'Fashion & Tailoring Department',
'قسم صيانة السيارات الكهربائية':'Electric Vehicle Maintenance Department',
'قسم الميكاترونيكس والروبوتات':'Mechatronics & Robotics Department',
'قسم الحلي والمجوهرات':'Jewelry Department','قسم الطاقة المتجددة والنووية':'Renewable & Nuclear Energy Department',
'قسم الفندقة وفنون الطهي':'Hospitality & Culinary Department',
'قسم اللوجستيات وإدارة المخازن':'Logistics & Warehouse Department','قسم الزراعة الذكية':'Smart Agriculture Department',
'قسم آخر':'Other department',
'من فضلك أدخل':'Please enter','اكتب اسم الطالب ثنائيًا على الأقل':'Enter at least the student’s first and last name',
'رقم هاتف ولي الأمر غير صحيح (مثال: 01012345678)':'Invalid parent phone number (e.g. 01012345678)',
'اكتب اسم مدرس قائم واحد على الأقل، وافصل بين الأسماء بفاصلة':'Enter at least one supervising teacher, separated by commas',
// bookings list
'متابعة الحجوزات':'Booking follow-up','بطاقات وحجوزات ابني':'My child’s passes & bookings',
'حجوزات الورشة':'Workshop bookings','لا حجوزات بعد':'No bookings yet',
'ستظهر أول بطاقة دخول تصدرها هنا فورًا.':'The first entry pass you issue will appear here instantly.',
'محجوز':'Booked','الورشة':'Workshop','الموعد':'Time',
'كل حجز جديد سيظهر هنا ببطاقته وبياناته كاملة.':'Every new booking will appear here with its pass and full details.',
// admin
'تحكم كامل':'Full control','لوحة المسؤول — حسابات Warshty':'Admin Panel — Warshty Accounts',
'أنت وحدك من ينشئ حسابات المستخدمين ويختار المعلم أو الطالب أو ولي الأمر، ويمكنك قفل أي حساب أو الورشة كلها في أي وقت.':'Only you create user accounts and choose teacher, student or parent, and you can lock any account or the whole workshop at any time.',
'معلمون':'Teachers','طلاب':'Students','طالب':'Student','معلم':'Teacher',
'الورشة مقفولة — المسؤول فقط يدخل':'Workshop locked — admin only',
'الورشة مفتوحة للمستخدمين':'Workshop open to users',
'لن تتمكن بقية الحسابات من الدخول حتى تفتح الورشة.':'Other accounts cannot sign in until you open the workshop.',
'يمكن لجميع الحسابات المفعّلة الدخول والعمل بصورة طبيعية.':'All active accounts can sign in and work normally.',
'مقفولة':'Locked','مفتوحة':'Open','فتح الورشة':'Open workshop','قفل الورشة كلها':'Lock whole workshop',
'تم بنجاح':'Done successfully','حدث خطأ، حاول مرة أخرى':'Something went wrong, please try again',
'تعذّر الاتصال بالخادم، تحقق من الإنترنت وحاول مرة أخرى':'Could not reach the server; check your connection and try again',
'أجهزة المسؤول المرتبطة':'Linked admin devices',
'دخول المسؤول من أجهزتك المرتبطة فقط، حتى لو عرف أحد كلمة المرور.':'Admin sign-in only from your linked devices, even if someone knows the password.',
'أكواد الاسترداد المتبقية:':'Recovery codes remaining:','(كل كود مرة واحدة لإضافة جهاز جديد)':'(each code adds one new device, once)',
'جهازك الحالي':'Your current device','إلغاء ربط الجهاز':'Unlink device',
'توليد أكواد استرداد جديدة':'Generate new recovery codes',
'احفظ هذه الأكواد الآن، فلن تظهر مرة أخرى:':'Save these codes now; they will not be shown again:',
'حفظتها':'Saved','إنشاء حساب جديد':'Create a new account',
'اختر الدور: معلمًا أو طالبًا أو ولي أمر، واربطه بمدرسته وورشته.':'Choose the role — teacher, student or parent — and link them to their school and workshop.',
'اسم المستخدم * (إنجليزي)':'Username * (English)','الاسم *':'Name *','اسم الطالب أو المعلم':'Student or teacher name',
'كلمة المرور * (8 أحرف على الأقل)':'Password * (at least 8 characters)',
'كلمة المرور 8 أحرف على الأقل':'Password must be at least 8 characters',
'الدور *':'Role *','الصف الدراسي':'Grade',
'الهاتف (لربط ولي الأمر بحجوزات ابنه)':'Phone (links a parent to their child’s bookings)',
'جارٍ إنشاء الحساب…':'Creating account…','إنشاء الحساب':'Create account',
'راجع الحقول المعلّمة بالأحمر بالأسفل':'Check the fields marked in red below',
'اكتب اسم صاحب الحساب':'Enter the account holder’s name',
'اسم المستخدم من 3 إلى 40 حرفًا إنجليزيًا صغيرًا أو أرقامًا أو . _ - فقط، دون مسافات أو حروف عربية':'Username: 3–40 lowercase English letters, digits or . _ - only, no spaces or Arabic',
'ابحث باسم المستخدم أو الاسم أو المدرسة…':'Search by username, name or school…',
'تصفية حسب الدور':'Filter by role','كل الأدوار':'All roles','حساب ظاهر':'accounts shown',
'مفعّل':'Active','مقفل':'Locked','تعديل':'Edit','قفل الحساب':'Lock account','فتح الحساب':'Unlock account',
'إعادة تعيين كلمة المرور':'Reset password','حذف':'Delete','حفظ التعديل':'Save changes',
'الاسم':'Name','الهاتف':'Phone','الصف':'Grade',
// workshops
'ورشة البرمجيات':'Software Workshop','ورشة الذكاء الاصطناعي':'AI Workshop',
'ورشة الخياطة وتصميم الأزياء':'Fashion & Tailoring Workshop',
'ورشة صيانة السيارات الكهربائية':'Electric Vehicle Maintenance Workshop',
'ورشة الميكاترونيكس والروبوتات':'Mechatronics & Robotics Workshop',
'ورشة صناعة الحلي والمجوهرات':'Jewelry Workshop','ورشة الطاقة المتجددة والنووية':'Renewable & Nuclear Energy Workshop',
'ورشة الفندقة وفنون الطهي':'Hospitality & Culinary Workshop',
'ورشة اللوجستيات وإدارة المخازن':'Logistics & Warehouse Workshop','ورشة الزراعة الذكية':'Smart Agriculture Workshop',
'البرمجيات':'Software','الذكاء الاصطناعي':'Artificial Intelligence','الخياطة وتصميم الأزياء':'Fashion & Tailoring',
'صيانة السيارات الكهربائية':'Electric Vehicle Maintenance','الميكاترونيكس والروبوتات':'Mechatronics & Robotics',
'صناعة الحلي والمجوهرات':'Jewelry Making','الطاقة المتجددة والنووية':'Renewable & Nuclear Energy',
'الفندقة وفنون الطهي':'Hospitality & Culinary Arts','اللوجستيات وإدارة المخازن':'Logistics & Warehousing',
'الزراعة الذكية':'Smart Agriculture',
'شارة مبرمج الأنظمة':'Systems Programmer Badge','شارة مدرّب الذكاء الاصطناعي':'AI Trainer Badge',
'شارة مصمم الأزياء':'Fashion Designer Badge','شارة فني السيارات الكهربائية':'EV Technician Badge',
'شارة مهندس الروبوتات':'Robotics Engineer Badge','شارة صائغ المجوهرات':'Goldsmith Badge',
'شارة مهندس الطاقة':'Energy Engineer Badge','شارة الشيف المحترف':'Professional Chef Badge',
'شارة مدير المخازن الذكية':'Smart Warehouse Manager Badge','شارة مهندس الزراعة الذكية':'Smart Agriculture Engineer Badge',
'اكتب كودًا حقيقيًا وشغّل المحرك والإضاءة على المجسم ثلاثي الأبعاد.':'Write real code and run the motor and light on the 3D model.',
'درّب نموذج فرز بسحب عينات سليمة ومعيبة ثم اختبره على خط الإنتاج.':'Train a sorting model by dragging good and defective samples, then test it on the production line.',
'مرّر القماش على مسار الخياطة بيدك ثم جمّع قطعة ملابس كاملة.':'Guide the fabric along the stitch path by hand, then assemble a complete garment.',
'افحص الأعطال بأداة التشخيص وفكّك وركّب المحرك والبطارية.':'Diagnose faults with the scanner and remove and refit the motor and battery.',
'وصّل دائرة التحكم بالأسلاك الصحيحة لتحريك الذراع الروبوتية.':'Connect the control circuit with the correct wires to move the robot arm.',
'شكّل المعدن بالمطرقة وركّب الأحجار الكريمة على الخاتم.':'Shape the metal with a hammer and set gemstones on the ring.',
'اضبط زوايا الألواح الشمسية وراقب التبريد وإنتاج الطاقة.':'Adjust solar panel angles and monitor cooling and power output.',
'اختر المكونات واضبط الحرارة والوقت ثم قدّم الطبق.':'Choose ingredients, set heat and time, then plate the dish.',
'قُد الرافعة الشوكية ورتّب الحاويات في مناطقها الصحيحة.':'Drive the forklift and place containers in their correct zones.',
'تحكم في حساسات الرطوبة والري والإضاءة داخل الصوبة.':'Control humidity, irrigation and lighting sensors inside the greenhouse.',
'اكتب أمر تشغيل المحرك':'Write the motor start command','أضف أمر الإضاءة الخضراء':'Add the green light command',
'اضبط سرعة المحرك':'Set the motor speed','شغّل البرنامج وراقب المجسم':'Run the program and watch the model',
'صنّف عينات التدريب بالسحب والإفلات':'Classify training samples by drag and drop',
'أكمل 6 عينات على الأقل':'Complete at least 6 samples','شغّل خط الفرز الذكي':'Run the smart sorting line',
'حقق دقة فرز 75% أو أكثر':'Reach 75% sorting accuracy or more',
'اختر القماش واللون':'Choose fabric and colour','تتبّع مسار الخياطة بالماوس أو اللمس':'Trace the stitch path with mouse or touch',
'أكمل 85% من الغرز':'Complete 85% of the stitches','جمّع قطعة الملابس':'Assemble the garment',
'شغّل أداة فحص الأعطال':'Run the fault scanner','فكّك الأجزاء التالفة':'Remove the faulty parts',
'استبدل الأجزاء وركّبها':'Replace and refit the parts','أعد الفحص وتأكد من سلامة السيارة':'Re-scan and confirm the car is sound',
'وصّل سلك الطاقة':'Connect the power wire','وصّل سلك الإشارة والحساس':'Connect the signal and sensor wire',
'وصّل سلك المحرك والأرضي':'Connect the motor and ground wires','شغّل الذراع الروبوتية':'Run the robot arm',
'شكّل المعدن حتى يستدير':'Shape the metal until it is round','اختر الحجر الكريم':'Choose the gemstone',
'ركّب الأحجار في أماكنها':'Set the stones in place','لمّع الخاتم واعرضه':'Polish and display the ring',
'اضبط زاوية الألواح نحو الشمس':'Aim the panels at the sun','وازن إنتاج الطاقة مع الحمل':'Balance power output with load',
'اضبط تبريد المحطة':'Set plant cooling','حقق تشغيلًا آمنًا مستقرًا':'Achieve safe, stable operation',
'اختر مكونات الطبق الصحيحة':'Choose the correct dish ingredients','اضبط حرارة الطهي':'Set cooking heat',
'اضبط وقت الطهي':'Set cooking time','قدّم الطبق بشكل احترافي':'Plate the dish professionally',
'حرّك الرافعة إلى أول حاوية':'Move the forklift to the first container','ارفع الحاوية وانقلها':'Lift and move the container',
'ضع الحاويات في مناطقها':'Place containers in their zones','أكمل ترتيب المخزن':'Finish organising the warehouse',
'اضبط رطوبة التربة':'Set soil humidity','اضبط الري الآلي':'Set automatic irrigation',
'اضبط إضاءة النمو':'Set grow lighting','حقق بيئة نمو مثالية':'Achieve an ideal growing environment',
});
Object.assign(EN,{
// city stage
'مدينة المهن التطبيقية':'Applied Careers City',
'مدينة المهن التطبيقية — عشر ورش تفاعلية ثلاثية الأبعاد':'Applied Careers City — ten interactive 3D workshops',
'اختر بوابة من بوابات الورش العشر وادخل واعمل بيدك داخل المدينة ثلاثية الأبعاد':'Choose one of the ten workshop gates and work with your hands inside the 3D city',
'بوابات الورش العشر':'Ten workshop gates','شارة الإتقان':'Mastery badge','أنت هنا':'You are here',
'تقدم إنجاز مدينة الورش':'Workshop City progress','الصوت: يعمل':'Sound: on','الصوت: صامت':'Sound: muted',
'تشغيل المؤثرات الصوتية':'Turn sound effects on','كتم المؤثرات الصوتية':'Mute sound effects',
'مهام':'Tasks','خطوة':'Step','دورك الآن':'Your turn now','أكمل المهام الأربع لفتحها':'Complete all four tasks to unlock it',
'مضافة إلى ملف مهاراتك':'Added to your skills profile','مؤقت الورشة':'Workshop timer',
'يعمل':'Running','متوقف':'Stopped','الافتتاحية والمشكلة الواقعية':'Opening & real-world problem',
'العرض العملي':'Practical demonstration','التطبيق داخل المحاكي':'Simulator practice',
'التقييم والشهادة':'Assessment & certificate','ابدأ':'Start','إيقاف':'Pause','تصفير':'Reset',
'حقيبة المهارات والشارات — اختر ورشة':'Skills & badges inventory — choose a workshop',
'حقيبة المهارات والشارات':'Skills & badges inventory','مهام ومؤقت الورشة':'workshop tasks and timer',
'تقدم مهام الورشة':'Workshop task progress',
'اسحب للتدوير • نفّذ المهام بيدك في لوحة التحكم':'Drag to rotate • do the tasks by hand in the control panel',
'WebGL غير متاح على هذا الجهاز':'WebGL is not available on this device',
'ملء الشاشة':'Fullscreen','جارٍ تحميل محرك Unity…':'Loading the Unity engine…',
'جاري تحميل محرك Unity…':'Loading the Unity engine…',
// software
'محرر الكود المتصل بالمجسم':'Code editor connected to the model',
'اكتب أوامر تشغيل خط الإنتاج وشغّلها على المجسم ثلاثي الأبعاد.':'Write production-line commands and run them on the 3D model.',
'جرّب هذه الأوامر بنفسك':'Try these commands yourself','محرر الكود':'Code editor',
'تشغيل الكود على المجسم':'Run code on the model','إدراج مثال':'Insert example','إيقاف المحرك':'Stop motor',
'المحرك يعمل والإضاءة خضراء على المجسم':'Motor running and light green on the model',
'المجسم بانتظار كودك الصحيح':'The model is waiting for your correct code',
'اكتب motor.on() لتشغيل المحرك':'Write motor.on() to start the motor',
'اكتب light.green() للإضاءة':'Write light.green() for the light',
'اضبط speed(80) بين 30 و100':'Set speed(80), between 30 and 100',
// ai
'درّب نموذج الفرز الذكي':'Train the smart sorting model',
'اسحب كل عينة لصندوقها الصحيح، أو اضغط العينة ثم الصندوق.':'Drag each sample to its correct bin, or tap the sample then the bin.',
'علبة سليمة':'Good can','علبة مخدوشة':'Scratched can','زجاجة ممتلئة':'Full bottle','زجاجة مكسورة':'Broken bottle',
'منتج مغلق جيدًا':'Well-sealed product','غطاء مفتوح':'Open lid','لون مطابق':'Matching colour','لون مختلف':'Different colour',
'كل العينات مصنفة':'All samples classified','منتجات سليمة':'Good products','منتجات معيبة':'Defective products',
'اسحب العينات هنا':'Drag samples here','عينات:':'Samples:','دقة التدريب:':'Training accuracy:',
'الكاميرا تفرز المنتجات على الخط ثلاثي الأبعاد الآن':'The camera is now sorting products on the 3D line',
'صنّف 6 عينات على الأقل لتدريب النموذج':'Classify at least 6 samples to train the model',
// fashion
'ورشة الخياطة والتفصيل':'Sewing & Tailoring Workshop',
'اختر القماش ثم مرّر إصبعك أو الماوس على خط الغرز المتقطع.':'Choose the fabric, then trace the dashed stitch line with your finger or mouse.',
'قطن':'Cotton','حرير':'Silk','جينز':'Denim','كتان':'Linen','لون الفستان':'Dress colour','الغرز:':'Stitches:',
'مسار خياطة للتتبع':'Stitch path to trace','تجميع قطعة الملابس':'Assemble the garment','إعادة التتبع':'Reset tracing',
// automotive
'أداة فحص الأعطال وفك وتركيب المحرك والبطارية':'Fault scanner and motor/battery removal & refit',
'نفّذ المراحل الأربع بالترتيب، من التشخيص لحد إعادة الفحص.':'Do the four stages in order, from diagnosis to re-scan.',
'نفّذ المراحل الأربع بالترتيب، من التشخيص حتى إعادة الفحص.':'Do the four stages in order, from diagnosis to re-scan.',
'فحص الأعطال':'Fault scan','بطارية ضعيفة + عاكس تالف':'Weak battery + faulty inverter',
'فك الأجزاء':'Remove parts','المحرك والبطارية والعاكس':'Motor, battery and inverter',
'تركيب الجديد':'Fit new parts','قطع سليمة بمواصفات المصنع':'Sound factory-spec parts',
'إعادة الفحص':'Re-scan','كل الأنظمة سليمة':'All systems sound',
'اضغط للتنفيذ الآن':'Tap to run now','اضغط للتنفيذ بالترتيب':'Tap to run in order',
'السيارة سليمة وجاهزة للطريق':'The car is sound and road-ready',
'الفحص وجد: بطارية ضعيفة وعاكسًا تالفًا — فكّك وركّب':'Scan found: weak battery and faulty inverter — remove and refit',
'وصّل أداة التشخيص بالسيارة وابدأ الفحص':'Connect the scanner to the car and start the scan',
'شغّل الفحص أولًا لتعرف الأجزاء التالفة':'Run the scan first to find the faulty parts',
'فكّك الأجزاء التالفة أولًا':'Remove the faulty parts first','ركّب الأجزاء الجديدة أولًا':'Fit the new parts first',
// robotics
'وصّل الدائرة وشغّل الذراع الروبوتية':'Connect the circuit and run the robot arm',
'اضغط طرفًا من أحد العمودين ثم هدفه الصحيح في العمود المقابل.':'Tap a terminal in one column, then its correct target in the other.',
'أطراف المصدر':'Source terminals','أهداف التوصيل':'Connection targets',
'طاقة +':'Power +','إشارة':'Signal','محرك':'Motor','أرضي':'Ground',
'بطارية':'Battery','حساس':'Sensor','مشغّل':'Driver',
'تشغيل الذراع الروبوتية':'Run the robot arm','فصل الأسلاك':'Disconnect wires','توصيلات صحيحة:':'Correct connections:',
'توجد توصيلة خاطئة — راجع ألوان الأسلاك وأسماء الأطراف':'A connection is wrong — check wire colours and terminal names',
// jewelry
'صياغة الخاتم وتركيب الأحجار':'Ring making & stone setting',
'شكّل المعدن بالمطرقة حتى يستدير، ثم ركّب خمسة أحجار.':'Hammer the metal round, then set five stones.',
'اطرق المعدن':'Hammer the metal','استدارة الخاتم:':'Ring roundness:',
'اختر الحجر الكريم أولًا':'Choose the gemstone first',
'ياقوت':'Ruby','زمرد':'Emerald','ياقوت أزرق':'Sapphire','ألماس':'Diamond',
'تركيب حجر':'Set a stone','أحجار مركبة على الخاتم':'Stones set on the ring',
'تلميع وعرض الخاتم':'Polish and display the ring',
'أكمل تشكيل المعدن وتركيب الأحجار الخمسة أولًا':'Finish shaping the metal and setting all five stones first',
// energy
'لوحة تحكم محطة الطاقة':'Power plant control panel',
'وازِن زاوية الألواح الشمسية وحمل الشبكة والتبريد حتى تصبح المحطة آمنة.':'Balance panel angle, grid load and cooling until the plant is safe.',
'زاوية الألواح الشمسية (المثالية 35°)':'Solar panel angle (ideal 35°)',
'حمل الشبكة':'Grid load','تبريد المحطة النووية':'Nuclear plant cooling',
'إنتاج شمسي':'Solar output','حرارة القلب':'Core temperature','حالة المحطة':'Plant status',
'آمنة':'Safe','تحتاج ضبط':'Needs adjustment',
// culinary
'جهّز بيتزا المطعم':'Prepare the restaurant pizza',
'اختر المكونات الصحيحة الأربعة فقط، واضبط حرارة الفرن ووقت الطهي.':'Choose only the four correct ingredients, and set oven heat and cooking time.',
'المكونات':'Ingredients','طماطم':'Tomato','جبن':'Cheese','ريحان':'Basil','عجينة':'Dough',
'شوكولاتة':'Chocolate','قهوة':'Coffee','حرارة الفرن (180-230°)':'Oven heat (180–230°)',
'وقت الطهي (10-18 دقيقة)':'Cooking time (10–18 minutes)','تقديم الطبق':'Plate the dish',
'مكونات صحيحة:':'Correct ingredients:','الحرارة:':'Heat:','الوقت:':'Time:',
'راجع المكونات الأربعة فقط، والحرارة 180-230، والوقت 10-18 دقيقة':'Check: only the four ingredients, heat 180–230, time 10–18 minutes',
// logistics
'قيادة الرافعة الشوكية وترتيب الحاويات':'Drive the forklift and organise containers',
'قُد الرافعة بالأسهم، ارفع الحاويات من اليسار وضعها في مناطقها يمينًا.':'Drive with the arrows, lift containers from the left and place them in their zones on the right.',
'للأمام':'Forward','للخلف':'Back','يسار':'Left','يمين':'Right',
'حاوية زرقاء':'Blue container','حاوية برتقالية':'Orange container','حاوية خضراء':'Green container',
'منطقة الاتصالات':'Telecom zone','منطقة الصناعة':'Industry zone','منطقة الأغذية':'Food zone',
'مكانها:':'Its zone:','ارفعها':'Lift it','تم':'Done',
'إنزال الحاوية في منطقتها':'Lower the container into its zone','مرتب:':'Placed:',
'الرافعة تحمل حاوية بالفعل':'The forklift is already carrying a container',
'ارفع حاوية أولًا':'Lift a container first',
// agri
'حساسات الصوبة الذكية':'Smart greenhouse sensors',
'اضبط الرطوبة والري والإضاءة داخل نطاقاتها المثالية لكي ينمو المحصول.':'Set humidity, irrigation and lighting within their ideal ranges so the crop grows.',
'رطوبة التربة (55-75%)':'Soil humidity (55–75%)','الري الآلي (40-70%)':'Automatic irrigation (40–70%)',
'إضاءة النمو (60-90%)':'Grow lighting (60–90%)','رطوبة التربة':'Soil humidity','الري الآلي':'Automatic irrigation',
'إضاءة النمو':'Grow lighting','• مثالي':'• ideal','• خارج النطاق':'• out of range',
'مؤشر نمو المحصول':'Crop growth index','بيئة نمو مثالية داخل الصوبة':'Ideal growing environment inside the greenhouse',
'اضبط الحساسات الثلاثة داخل نطاقاتها الخضراء':'Set all three sensors within their green ranges',
// misc fragments
'د':'min','نقطة خبرة':'XP','حجز مسجل ببطاقات دخول جاهزة.':'bookings with ready entry passes.',
'اتربط':'Linked','آخر دخول':'last sign-in','حساب ظاهر':'accounts shown',
'أكواد الاسترداد المتبقية':'Recovery codes remaining',
});

// Dynamic strings with interpolated values (numbers, names, workshop titles).
const PATTERNS=[
 [/^مناسب مبدئيًا لـ (\d+) مدرسة حسب الحد الاسترشادي$/,'Indicatively suitable for $1 schools by cut-off'],
 [/^من فضلك أدخل (.+)$/,(m,a)=>'Please enter '+(EN[a]||a)],
 [/^أحسنت! أنجزت: (.+) \(\+25 نقطة\)$/,(m,a)=>'Well done! Completed: '+translateString(a,'en')+' (+25 points)'],
 [/^مبروك! حصلت على (.+) وأُضيفت لملفك$/,(m,a)=>'Congratulations! You earned the '+translateString(a,'en')+' and it was added to your profile'],
 [/^دقة النموذج (\d+)% — راجع تصنيف العينات وحاول مرة أخرى$/,'Model accuracy $1% — review sample classification and try again'],
 [/^أكمل الغرز أولًا — وصلت (\d+)% والمطلوب 85%$/,'Finish the stitches first — you reached $1%, 85% required'],
 [/^قرِّب الرافعة من (.+) \(يمين الخريطة\) ثم أنزل الحاوية$/,(m,a)=>'Move the forklift closer to the '+translateString(a,'en')+' (right of the map), then lower the container'],
 [/^تم تسليمها في (.+)$/,(m,a)=>'Delivered to the '+translateString(a,'en')],
 [/^على الرافعة الآن — انقلها إلى (.+)$/,(m,a)=>'On the forklift now — take it to the '+translateString(a,'en')],
 [/^مكانها: (.+)$/,(m,a)=>'Its zone: '+translateString(a,'en')],
 [/^تم إنشاء حساب (.+) \((@[^)]+)\) بدور (.+) بنجاح$/,(m,n,u,r)=>`Created account ${n} (${u}) as ${translateString(r,'en')} successfully`],
 [/^لديك (\d+) حجز مسجل ببطاقات دخول جاهزة\.$/,'You have $1 bookings with ready entry passes.'],
 [/^(\d+) مدرسة$/,'$1 schools'],[/^(\d+) مدارس$/,'$1 schools'],
 [/^(\d+) حساب ظاهر$/,'$1 accounts shown'],
 [/^المستوى (\d+) — باقي (\d+) نقطة للمستوى (\d+)$/,'Level $1 — $2 points to level $3'],
 [/^شخصية المتدرب — المستوى (\d+)، (.+)$/,(m,l,t)=>`Trainee character — level ${l}, ${translateString(t,'en')}`],
 [/^ادخل (.+) — (\d+) من 4 مهام( — شارة الإتقان محققة)?$/,(m,w,d,b)=>`Enter ${translateString(w,'en')} — ${d} of 4 tasks${b?' — mastery badge earned':''}`],
 [/^(.+) — شارة الإتقان محققة$/,(m,w)=>translateString(w,'en')+' — mastery badge earned'],
 [/^(.+) — (\d+) من 4 مهام$/,(m,w,d)=>`${translateString(w,'en')} — ${d} of 4 tasks`],
 [/^(.+) — (\d+)\/4 مهام$/,(m,w,d)=>`${translateString(w,'en')} — ${d}/4 tasks`],
 [/^مهام (.+)$/,(m,w)=>translateString(w,'en')+' tasks'],
 [/^مهام (.+) ومؤقت الورشة$/,(m,w)=>translateString(w,'en')+' tasks and workshop timer'],
 [/^(.+) — اضغط للقلب$/,(m,w)=>translateString(w,'en')+' — tap to flip'],
];
const FRAGMENTS=Object.keys(EN).filter(k=>k.length>=3).sort((a,b)=>b.length-a.length);
export function translateString(s,lang='en'){
 if(lang!=='en'||typeof s!=='string')return s;
 const m=s.match(/^(\s*)([\s\S]*?)(\s*)$/);if(!m)return s;
 const [,pre,core,post]=m;if(!core||!/[\u0600-\u06FF]/.test(core))return s;
 if(EN[core])return pre+EN[core]+post;
 for(const [re,rep] of PATTERNS){
  if(re.test(core))return pre+core.replace(re,rep)+post}
 let out=core;
 for(const k of FRAGMENTS){if(out.includes(k))out=out.split(k).join(EN[k])}
 out=out.replace(/،/g,', ').replace(/؟/g,'?');
 return pre+out+post;
}
export const t=(ar,en,lang)=>lang==='en'?en:ar;

// ---- DOM translator (text nodes + translatable attributes) ----
const ATTRS=['placeholder','title','aria-label','alt'];
const originals=new WeakMap(); // node/element -> original Arabic string / {attr:value}
function translateNode(node,lang){
 if(node.nodeType===3){
  if(!originals.has(node))originals.set(node,node.nodeValue);
  const orig=originals.get(node);
  const next=lang==='en'?translateString(orig,'en'):orig;
  if(node.nodeValue!==next)node.nodeValue=next;
  return;
 }
 if(node.nodeType!==1)return;
 if(node.tagName==='SCRIPT'||node.tagName==='STYLE'||node.tagName==='TEXTAREA')return;
 let saved=originals.get(node);
 if(!saved){saved={};originals.set(node,saved)}
 for(const a of ATTRS){
  if(node.hasAttribute?.(a)){
   if(!(a in saved))saved[a]=node.getAttribute(a);
   const next=lang==='en'?translateString(saved[a],'en'):saved[a];
   if(node.getAttribute(a)!==next)node.setAttribute(a,next);
  }
 }
 for(const child of node.childNodes)translateNode(child,lang);
}
export function applyTranslations(root,lang){
 if(root)translateNode(root,lang);
}
export function observeTranslations(root,getLang){
 if(!root||typeof MutationObserver==='undefined')return()=>{};
 let busy=false,queued=false;
 const run=()=>{if(busy){queued=true;return}busy=true;
  try{applyTranslations(root,getLang())}finally{busy=false}
  if(queued){queued=false;run()}};
 const obs=new MutationObserver(muts=>{
  // ignore mutations that are only our own text swaps
  if(muts.every(m=>m.type==='characterData'))return;
  run()});
 obs.observe(root,{childList:true,subtree:true,attributes:true,
  attributeFilter:ATTRS});
 run();
 return()=>obs.disconnect();
}
Object.assign(EN,{
'من':'from','أنجز':'completed','مهمة في مدينة الورش وحقق':'tasks in Workshop City and earned',
'شارة إتقان':'mastery badges','وورشته المحجوزة':'and their booked workshop is',
'بإشراف':'supervised by','وولي أمره':'and their parent is',
'— باقي':'—','نقطة للمستوى':'points to level','نقطة خبرة':'XP',
'اتربط':'Linked on','آخر دخول':'last sign-in',
'اللغة':'Language','العربية':'Arabic','الإنجليزية':'English',
'تبديل اللغة إلى الإنجليزية':'Switch language to English',
'تبديل اللغة إلى العربية':'Switch language to Arabic',
});
Object.assign(EN,{
'الورش مفتوحة الآن':'Workshops open now','ادخل إلى':'Enter','مدينة الورش':'Workshop City',
'عشر ورش تطبيقية ثلاثية الأبعاد بانتظارك: اعمل بيدك، أنجز المهام، واجمع شارات الإتقان.':'Ten applied 3D workshops await you: work with your hands, complete missions, and collect mastery badges.',
'العب الآن':'Play now','شاهد الدليل':'View the guide','شارة إتقان':'mastery badges',
'مهمة منجزة':'missions done','التقدّم':'Progress','المهام':'Missions','الخبرة':'XP',
'ادخل الورشة':'Enter workshop','أسطوري':'Legendary','ملحمي':'Epic','نادر':'Rare','مميّز':'Prime',
'شخصية المتدرب المدرّعة':'Armored trainee character','ردهة مدينة الورش':'Workshop City lobby',
'تنقّل الردهة':'Lobby navigation','حالة اللاعب':'Player status','إنجازات اللاعب':'Player achievements',
'بطاقات الورش العشر':'Ten workshop cards','من 4 مهام':'of 4 tasks',
'شارة الإتقان محققة':'Mastery badge earned','محققة':'earned',
'اسم الطالب':'Student name','المدرسين القائمين على الورشة':'Supervising teachers',
'رقم هاتف ولي الأمر':'Parent phone number','مسؤول':'Admin','ورشة':'Workshop',
'حساب ولي الأمر للمتابعة فقط: تظهر بطاقات وحجوزات ابنك في قسم الحجوزات بالأسفل.':'Parent accounts are view-only: your child’s passes and bookings appear in the Bookings section below.',
'سيظهر كل حجز جديد هنا ببطاقته وبياناته كاملة.':'Every new booking will appear here with its pass and full details.',
'صفِّ حسب القطاع أو المحافظة، وقارن بين مدرستين أو ثلاث قبل أن تحجز ورشتك.':'Filter by sector or governorate, and compare two or three schools before booking your workshop.',
'كلمة مرور المسؤول لتوليد أكواد استرداد جديدة (ستُلغى القديمة)':'Admin password to generate new recovery codes (old ones will be revoked)',
});
Object.assign(EN,{
// quality tiers / engine toggle / lab hints
'جودة تلقائية':'Auto quality','الجودة: تلقائية':'Quality: Auto',
'الجودة: فائقة':'Quality: Ultra','الجودة: عالية':'Quality: High',
'الجودة: متوازنة':'Quality: Balanced','الجودة: منخفضة':'Quality: Low',
'فائقة':'Ultra','عالية':'High','متوازنة':'Balanced','منخفضة':'Low',
'محرك Unity':'Unity engine','مختبر Three.js':'Three.js lab',
'تشغيل نسخة محرك Unity WebGL بدل مختبر Three.js':'Run the Unity WebGL engine version instead of the Three.js lab',
'العودة إلى مختبر Three.js':'Back to the Three.js lab',
'اسحب للتدوير • عجلة الفأرة للتقريب • انقر المجسمات • نفّذ المهام بيدك':'Drag to orbit • mouse wheel to zoom • click the models • do the tasks by hand',
'أحسنت! استكشف المجسمات بالنقر، ونفّذ مهام الورشة في لوحة التحكم':'Nice! Click the models to explore, and do the workshop tasks in the control panel',
'مشهد الورشة ثلاثي الأبعاد — اسحب للتدوير واستخدم الأسهم وعجلة الفأرة':'3D workshop scene — drag to orbit, use arrow keys and the mouse wheel',
'من سوق العمل:':'From the job market:',
'مبرمج الأنظمة يحوّل الأوامر النصية إلى حركة حقيقية في خطوط الإنتاج والمحركات.':'A systems programmer turns text commands into real motion in production lines and motors.',
'كاميرات الفحص بالذكاء الاصطناعي تفرز آلاف المنتجات في الدقيقة وتكشف العيوب الدقيقة.':'AI inspection cameras sort thousands of products per minute and catch tiny defects.',
'مصمم الأزياء الرقمي يجرّب القماش واللون على المجسم قبل قصّ أول قطعة قماش.':'A digital fashion designer tests fabric and colour on the model before cutting any cloth.',
'فني السيارات الكهربائية يشخّص البطارية والعاكس بأدوات إلكترونية قبل فك أي جزء.':'An EV technician diagnoses the battery and inverter electronically before removing any part.',
'مهندس الميكاترونيكس يربط الحساسات والمحركات والتحكم في نظام واحد متكامل.':'A mechatronics engineer links sensors, motors and control into one integrated system.',
'الصائغ يشكّل المعدن بالطرق التدريجي حتى يستدير الخاتم دون أن يتشقق.':'A goldsmith hammers metal gradually until the ring rounds without cracking.',
'مشغّل محطة الطاقة يوازن الإنتاج مع حمل الشبكة لحظة بلحظة لحماية الشبكة.':'A power-plant operator balances output with grid load moment by moment to protect the grid.',
'الشيف المحترف يضبط الحرارة والوقت بدقة لأن دقيقة واحدة تغيّر قوام الطبق.':'A professional chef controls heat and time precisely, because one minute changes the dish.',
'مدير المخزن الذكي يتتبع كل حاوية بموقعها حتى لا يضيع أي منتج في الطريق.':'A smart warehouse manager tracks every container so no product is lost on the way.',
'مهندس الزراعة الذكية يقرأ حساسات الرطوبة والري ليوفّر الماء ويرفع المحصول.':'A smart-agriculture engineer reads moisture and irrigation sensors to save water and raise yield.',
});
