/* ============================================================
   القانون بالكويتي — خريطة أقسام تفاعلية للزائر العام (dev7)
   ------------------------------------------------------------
   قسم «اختر حسب حاجتك»: يوجّه الزائر العام إلى موضوعات الموقع
   المجانية المنشورة في topics.html فقط، مصنّفة حسب الحاجة
   (عمل، إيجارات، أسرة، جزائي، تجاري، مرور، مستهلك…)، مع بحث
   فوري وفلترة. كل رابط يفتح الموضوع نفسه مباشرة:
   topics.html#<id عنوان الموضوع> (ومع dev7-share.js يُبرَز
   عند الوصول). لا بوابة ولا ملفات ولا أسعار هنا.

   الدمج (دون تعديل أي ملف آخر عدا سطرَي الربط وموضع القسم):
     <link rel="stylesheet" href="assets/dev7-map.css?v=..." />
     <script src="assets/dev7-map.js?v=..." defer></script>
   نقطة الإدراج المفضلة — ضع هذا العنصر حيث تريد القسم:
     <div data-dev7-map></div>
   • في departments.html: داخل <main> بعد قسم #departments.
   • في index.html: داخل <main> بعد قسم #about وقبل شريط البحث.
   إن غاب العنصر، يُدرج القسم تلقائيًا بعد #departments إن وُجد،
   وإلا بعد #about، وإلا في نهاية <main> — داخل .wrap حتى يوافق
   عرض الصفحة. يمكن تخصيص رابط الموضوعات بسمة
   data-topics-url="topics.html" على عنصر الإدراج.

   الفهرس المدمج أدناه لقطة موثقة من topics.html (111 موضوعًا،
   عربي/إنجليزي). عند ظهور القسم على الشاشة يُحدَّث بهدوء من
   topics.html نفسه: تُحذف الروابط التي لم تعد موجودة، وتُضاف
   الموضوعات الجديدة مصنّفة بقواعد الكلمات نفسها، وتُحدَّث
   العناوين العربية. إن تعذّر الجلب (فتح محلي مثلًا) يبقى
   الفهرس المدمج كما هو. عنوان موضوع جديد بالإنجليزية يظهر
   بالعربية مؤقتًا حتى يُحدَّث الفهرس المدمج.
   ============================================================ */
(function () {
  "use strict";
  if (typeof window !== "undefined" && window.Dev7Map) return;

  var PAGE_SIZE = 12;

  var CATS = [
    { id: "labour",     ar: "العمل والتأمينات",        en: "Work & Social Insurance", icon: "briefcase",
      hintAr: "رواتب وإجازات وفصل ونهاية خدمة", hintEn: "Pay, leave, dismissal, end of service" },
    { id: "rent",       ar: "الإيجارات والسكن",        en: "Rent & Housing",          icon: "key",
      hintAr: "الأجرة وبراءة الذمة والتأجير من الباطن", hintEn: "Rent, clearance, subletting" },
    { id: "family",     ar: "الأسرة والأحوال الشخصية", en: "Family & Personal Status", icon: "heart",
      hintAr: "طلاق وحضانة وسفر بالأطفال وعنف أسري", hintEn: "Divorce, custody, children, protection" },
    { id: "criminal",   ar: "الجزائي والجرائم الإلكترونية", en: "Criminal & Cybercrime", icon: "gavel",
      hintAr: "شيك بلا رصيد واختراق وتنصت وتهديد", hintEn: "Bounced cheques, hacking, threats" },
    { id: "commercial", ar: "التجاري والمحلات",        en: "Business & Shops",        icon: "building",
      hintAr: "سند لأمر ورخص منزلية وتجارية", hintEn: "Promissory notes, shop licences" },
    { id: "traffic",    ar: "المرور والسيارات",        en: "Traffic & Cars",          icon: "car",
      hintAr: "مخالفات وسرعة وحزام وهاتف أثناء القيادة", hintEn: "Violations, speeding, seatbelts, phones" },
    { id: "consumer",   ar: "حماية المستهلك",          en: "Consumer Protection",     icon: "shield",
      hintAr: "سلعة معيبة وفواتير وتخفيضات وتقسيط", hintEn: "Defective goods, invoices, discounts" },
    { id: "civil",      ar: "المدني والعقود والديون",  en: "Civil, Contracts & Debts", icon: "scale",
      hintAr: "تعويض وعربون وحوالات وأوامر أداء", hintEn: "Compensation, deposits, payment orders" },
    { id: "residence",  ar: "الإقامة والسفر",          en: "Residence & Travel",      icon: "plane",
      hintAr: "إقامة وجواز وزيارة ورحلات جوية", hintEn: "Residence, passports, flights" },
    { id: "health",     ar: "الصحة وحقوق المرضى",      en: "Health & Patients' Rights", icon: "activity",
      hintAr: "خطأ طبي وتقارير وموافقة على العلاج", hintEn: "Medical error, reports, consent" },
    { id: "public",     ar: "البيئة والبلدية والشأن العام", en: "Environment, Municipality & Public Matters", icon: "leaf",
      hintAr: "تدخين وبناء ونظافة وقرارات إدارية", hintEn: "Smoking, building, cleanliness, decisions" }
  ];

  /* قواعد تصنيف الموضوعات الجديدة عند التحديث الحي — بنفس ترتيب
     بناء الفهرس المدمج، على العنوان + سطر المرجع. */
  var RULES = [
    ["traffic",    /مرور|حزام الأمان|تجاوز السرعة|مواقف ذوي الإعاقة|تظليل زجاج/],
    ["consumer",   /حماية المستهلك/],
    ["labour",     /قانون العمل|العمالة المنزلية|التأمينات الاجتماعية/],
    ["rent",       /تأجير العقارات|إيجار العقارات|العيب الخفي في الشقة/],
    ["family",     /الأحوال الشخصية|العنف الأسري/],
    ["health",     /مزاولة مهنة الطب|حقوق المرضى/],
    ["residence",  /إقامة الأجانب|جوازات السفر|مونتريال/],
    ["commercial", /قانون التجارة|تراخيص المحلات|وزارة التجارة|إشغالات الطرق/],
    ["criminal",   /قانون الجزاء|الجرائم الإلكترونية|جرائم تقنية المعلومات|الاتصالات|المحاكمات الجزائية|العمل الخيري/],
    ["civil",      /القانون المدني|قانون الإثبات|قانون المرافعات/],
    ["public",     /حماية البيئة|بلدية الكويت|النفايات|النظافة العامة|حيازة الكلاب|الدائرة الإدارية/]
  ];
  function classify(text) {
    for (var i = 0; i < RULES.length; i++) if (RULES[i][1].test(text)) return RULES[i][0];
    return "public";
  }

  /* الفهرس المدمج: [id العنوان في topics.html، القسم، العنوان عربي، العنوان إنجليزي] */
  var TOPICS = [
    ["dailyTitle", "traffic", "من أحدث مواضيعنا: الوقوف في مواقف ذوي الإعاقة", "From our latest topics: parking in spaces for people with disabilities"],
    ["art61Title", "labour", "المادة 61 من قانون العمل في القطاع الأهلي — دفع الأجور أثناء الإغلاق", "Article 61 of the Private Sector Labour Law — Payment of Wages During Closure"],
    ["art70LeaveTitle", "labour", "المادتان 70 و73 من قانون العمل — بدل رصيد الإجازات عند انتهاء الخدمة", "Articles 70 and 73 of the Labour Law — Cash for Unused Leave on Termination"],
    ["art11RentTitle", "rent", "المادة 11 من قانون تأجير العقارات — الأجرة المتفق عليها ملزمة ولا زيادة من طرف واحد", "Article 11 of the Real Estate Leasing Law — The Agreed Rent Is Binding; No Unilateral Increase"],
    ["art23ClearTitle", "rent", "المادة 23 من قانون تأجير العقارات — ردّ العين وبراءة الذمة قبل تسليم المفتاح", "Article 23 of the Real Estate Leasing Law — Returning the Property and Getting a Clearance Before Handing Over the Key"],
    ["art7477ArbounTitle", "civil", "المواد 74–77 من القانون المدني — العربون ثمن خيار العدول", "Articles 74–77 of the Civil Code — Earnest Money Is the Price of the Option to Withdraw"],
    ["contract3Title", "labour", "3 بنود تراجعها قبل توقيع عقد العمل (المواد 28 و30 و32 و44)", "Three Clauses to Check Before Signing Your Employment Contract (Articles 28, 30, 32 and 44)"],
    ["art582DefectTitle", "rent", "المادتان 582 و583 من القانون المدني — العيب الخفي في الشقة المستأجرة", "Articles 582 and 583 of the Civil Code — Hidden Defects in a Rented Flat"],
    ["moneyTransferredTitle", "civil", "المادتان 543 و548 من القانون المدني — حوّلت فلوس لشخص وما رجّعها", "Articles 543 and 548 of the Civil Code — You Transferred Money to Someone and He Did Not Return It"],
    ["usedCarDefectTitle", "civil", "المادة 489 من القانون المدني — اشتريت سيارة مستعملة وطلع فيها عيب", "Article 489 of the Civil Code — You Bought a Used Car and a Defect Appeared"],
    ["promissoryNoteTitle", "commercial", "المادتان 506 و509 من قانون التجارة — سند لأمر مقابل الشيك والتوقيع على بياض", "Articles 506 and 509 of the Commercial Code — Promissory Note vs Cheque and Signing in Blank"],
    ["homeLicenceTitle", "commercial", "المادة 1 من قانون تراخيص المحلات التجارية — رخصة منزلية مقابل رخصة تجارية", "Article 1 of the Commercial Shop Licences Law — Home Licence vs Commercial Licence"],
    ["divorceSettlementTitle", "family", "المادة 111 من قانون الأحوال الشخصية — تسوية الطلاق بالتراضي: وش تتضمن", "Article 111 of the Personal Status Law — Divorce-by-Agreement Settlement: What It Must Cover"],
    ["travelChildrenTitle", "family", "المادة 195 من قانون الأحوال الشخصية — السفر بالأطفال بدون موافقة الطرف الثاني", "Article 195 of the Personal Status Law — Travelling with the Children Without the Other Parent's Consent"],
    ["medicalErrorTitle", "health", "المادة 34 من قانون مزاولة مهنة الطب — الخطأ الطبي: وين ومتى تشتكي", "Article 34 of the Medical Practice Law — Medical Error: Where and When to Complain"],
    ["art146Title", "labour", "الدعوى العمالية — الشكوى أولًا قبل المحكمة (المادتان 144 و146)", "Labour Lawsuits — The Complaint Comes First (Articles 144 and 146)"],
    ["art12cTitle", "consumer", "المادة 12 من قانون حماية المستهلك — تاريخ الإنتاج والانتهاء بالعربي", "Article 12 of the Consumer Protection Law — Production and Expiry Dates in Arabic"],
    ["art33phTitle", "traffic", "استخدام الهاتف باليد أثناء القيادة — المادة 33 مكرر من قانون المرور", "Using a Mobile Phone by Hand While Driving — Article 33 bis of the Traffic Law"],
    ["art33noiseTitle", "traffic", "التفحيط وصوت العادم — المادة 33 مكرر من قانون المرور", "Tyre Screeching and Exhaust Noise — Article 33 bis of the Traffic Law"],
    ["art3cybTitle", "criminal", "المادة 3 من قانون الجرائم الإلكترونية — تزوير مستند إلكتروني", "Article 3 of the Cybercrime Law — Forging an Electronic Document"],
    ["art4cyb1Title", "criminal", "المادة 4 من قانون الجرائم الإلكترونية — تعطيل الوصول إلى موقع خدمة إلكترونية", "Article 4 of the Cybercrime Law — Disrupting Access to an Electronic Service Website"],
    ["art4cyb3Title", "criminal", "المادة 4 من قانون الجرائم الإلكترونية — التنصت على رسائل الغير", "Article 4 of the Cybercrime Law — Eavesdropping on Other People’s Messages"],
    ["art13cybTitle", "criminal", "المادة 13 من قانون الجرائم الإلكترونية — مصادرة الأجهزة المستخدمة في الجريمة", "Article 13 of the Cybercrime Law — Confiscation of Devices Used in the Crime"],
    ["art77Title", "labour", "المادة 77 من قانون العمل — إجازة الوفاة والعدة", "Article 77 of the Labour Law — Bereavement and Iddah Leave"],
    ["art76Title", "labour", "المادة 76 من قانون العمل — إجازة الحج", "Article 76 of the Labour Law — Hajj Leave"],
    ["art68Title", "labour", "المادة 68 من قانون العمل — الإجازات الرسمية والعمل فيها", "Article 68 of the Labour Law — Official Holidays and Working on Them"],
    ["art827Title", "residence", "المادتان 8 و27 من قانون إقامة الأجانب — الإبلاغ عن نزلاء الشقق المفروشة خلال 24 ساعة", "Articles 8 and 27 of the Foreigners' Residence Law — Reporting Furnished-Flat Guests Within 24 Hours"],
    ["art2Title", "criminal", "المادة 2 من قانون مكافحة جرائم تقنية المعلومات — الدخول غير المشروع", "Article 2 of the Cybercrime Law — Unlawful Access"],
    ["art12Title", "public", "المادة 12 من لائحة إدارة النفايات البلدية — السيارة المعطلة في الشارع", "Article 12 of the Municipal Waste Management Regulation — A Broken-Down Car in the Street"],
    ["art21Title", "criminal", "المادة 21 من قانون تنظيم العمل الخيري — الترخيص أولًا قبل جمع التبرعات", "Article 21 of the Charitable Work Regulation Law — Licence First Before Collecting Donations"],
    ["art13Title", "consumer", "المادة 13 من قانون حماية المستهلك — التخفيضات لازم تكون بترخيص", "Article 13 of the Consumer Protection Law — Discounts Need a Licence"],
    ["art19Title", "residence", "المادة 19 من قانون إقامة الأجانب — لا تشغيل خارج غرض الاستقدام ولا منع للمستحقات", "Article 19 of the Foreigners' Residence Law — No Employment Outside the Purpose of Recruitment, No Withholding of Entitlements"],
    ["art41Title", "labour", "المادة 41 من قانون العمل — الفصل دون إخطار أو تعويض", "Article 41 of the Labour Law — Dismissal Without Notice or Compensation"],
    ["art91Title", "labour", "المادة 91 من قانون العمل — نفقات علاج إصابة العمل على صاحب العمل", "Article 91 of the Labour Law — Work-Injury Treatment Costs Are on the Employer"],
    ["art56envTitle", "public", "التدخين في الأماكن العامة المغلقة — المادتان 56 و138 من قانون حماية البيئة", "Smoking in Enclosed Public Places — Articles 56 and 138 of the Environmental Protection Law"],
    ["art14cTitle", "consumer", "المادة 14 من قانون حماية المستهلك — السلعة المعيبة تُرجع أو تُبدل أو تُصلح مجانًا", "Article 14 of the Consumer Protection Law — A Defective Product Is Returned, Replaced or Repaired Free of Charge"],
    ["art237Title", "criminal", "المادة 237 من قانون الجزاء — الشيك بدون رصيد: حبس حتى 3 سنوات وغرامة حتى 500 دينار", "Article 237 of the Penal Code — A Cheque Without Funds: Up to 3 Years' Imprisonment and a 500-Dinar Fine"],
    ["art15cTitle", "consumer", "المادة 15 من قانون حماية المستهلك — الفاتورة بالعربي حقك", "Article 15 of the Consumer Protection Law — An Arabic Invoice Is Your Right"],
    ["art43Title", "labour", "المادة 43 من قانون العمل — حبس العامل: متى يجوز إنهاء عقده ومتى يُرد له أجره", "Article 43 of the Labour Law — A Worker's Imprisonment: When the Contract May Be Ended and When His Wage Must Be Paid"],
    ["art16cTitle", "consumer", "المادة 16 من قانون حماية المستهلك — المنتج الخطر: الإبلاغ خلال 7 أيام والاستدعاء فورًا", "Article 16 of the Consumer Protection Law — A Dangerous Product: Report Within 7 Days and Recall Immediately"],
    ["art59Title", "labour", "المادة 59 من قانون العمل — لا يجوز استقطاع أكثر من 10% من أجرك لدين صاحب العمل", "Article 59 of the Labour Law — No More Than 10% of Your Wage May Be Deducted for a Debt Owed to the Employer"],
    ["art18cTitle", "consumer", "المادة 18 من قانون حماية المستهلك — اشترِ بالتقسيط وأنت تعرف كل التفاصيل قبل التوقيع", "Article 18 of the Consumer Protection Law — Buy in Instalments Knowing Every Detail Before You Sign"],
    ["art64HoursTitle", "labour", "المادة 64 من قانون العمل — 8 ساعات يوميًا أو 48 أسبوعيًا، وفي رمضان 36 ساعة", "Article 64 of the Labour Law — 8 Hours a Day or 48 a Week, 36 in Ramadan"],
    ["art46DismissalTitle", "labour", "المادة 46 من قانون العمل — لا يجوز إنهاء خدمتك دون مبرر أو بسبب النقابة أو الجنس أو الدين", "Article 46 of the Labour Law — Your Service May Not Be Ended Without Cause, or Because of Union Activity, Sex, Origin or Religion"],
    ["art70bTelecomTitle", "criminal", "المادة 70 (ب) من قانون الاتصالات — رسائل التهديد والإهانة ونقل خبر مختلق: حبس حتى سنتين وغرامة حتى 5,000 دينار", "Article 70(b) of the Communications Law — Threatening or Insulting Messages and Spreading a Fabricated Story: Up to 2 Years and a 5,000-Dinar Fine"],
    ["art72TelecomTitle", "criminal", "المادة 72 من قانون الاتصالات — إفشاء رقم هاتف غير معلن أو العبث ببيانات مشترك: حبس حتى سنتين وغرامة حتى 5,000 دينار", "Article 72 of the Communications Law — Disclosing an Unlisted Phone Number or Tampering with a Subscriber's Data: Up to 2 Years and a 5,000-Dinar Fine"],
    ["art100EnvTitle", "public", "المادتان 100 و149 من قانون حماية البيئة — لقيت عش طيور أو قوقعة في الكشتة؟ لا تاخذها", "Articles 100 and 149 of the Environmental Protection Law — Found a Bird's Nest or a Shell While Camping? Leave It"],
    ["art227CivilTitle", "civil", "المادة 227 من القانون المدني — كسرت مرآة سيارة مركونة ومشيت؟ يلزمك التعويض", "Article 227 of the Civil Code — Broke a Parked Car's Mirror and Walked Away? You Owe Compensation"],
    ["seatbeltTitle", "traffic", "حزام الأمان — عدم ربطه: أمر صلح 30 دينارًا، وبعد الإحالة للمحكمة حبس حتى شهر وغرامة من 50 إلى 100 دينار", "Seat Belts — Not Wearing One: 30-Dinar Reconciliation, or Up to a Month and a 50–100 Dinar Fine in Court"],
    ["art240ProcTitle", "criminal", "المادة 240 من قانون الإجراءات والمحاكمات الجزائية — التصالح: للمجني عليه أن يعفو أو يتصالح مع المتهم", "Article 240 of the Criminal Procedures Law — Reconciliation: The Victim May Pardon the Accused or Settle With Him"],
    ["art60LabourTitle", "labour", "المادة 60 من قانون العمل — ما يجوز لصاحب العمل يجبرك تشتري من محلاته أو من إنتاجه", "Article 60 of the Labour Law — Your Employer May Not Force You to Buy from Its Shops or Its Own Products"],
    ["art32LabourTitle", "labour", "المادة 32 من قانون العمل — فترة التجربة: حدّها 100 يوم عمل وما تتكرر عند نفس صاحب العمل", "Article 32 of the Labour Law — Probation: Capped at 100 Working Days and Not Repeatable with the Same Employer"],
    ["speedingTrafficTitle", "traffic", "تجاوز السرعة المحددة — أمر الصلح من 70 إلى 150 دينارًا، والمحكمة: حبس حتى 3 سنوات وغرامة حتى 1,000 دينار", "Exceeding the Speed Limit — Reconciliation 70 to 150 Dinars; in Court: Up to 3 Years' Imprisonment and a Fine of Up to 1,000 Dinars"],
    ["art6ResidenceTitle", "residence", "المادة 6 من قانون إقامة الأجانب — رُزقت بمولود في الكويت؟ عندك 4 أشهر بس للإبلاغ", "Article 6 of the Foreigners' Residence Law — Had a Baby in Kuwait? You Have Only 4 Months to Report It"],
    ["art649CivilTitle", "civil", "المادتان 649 و658 من القانون المدني — الإعارة: أعرته شيئًا وما رجّعه، متى يلزمك الرد؟", "Articles 649 and 658 of the Civil Code — Loan for Use: You Lent Something and It Was Not Returned — When Must It Be Returned?"],
    ["art38MunicipalityTitle", "public", "المادة 38 من قانون بلدية الكويت — بنيت بدون ترخيص أو زدت دور؟ الغرامة لكل متر مخالف", "Article 38 of the Kuwait Municipality Law — Built Without a Licence or Added a Floor? The Fine Is Per Square Metre in Breach"],
    ["art21DVTitle", "family", "المادة 21 من قانون الحماية من العنف الأسري — خالفت أمر الحماية؟ الحبس من شهر إلى 3 أشهر وغرامة حتى 1,000 دينار", "Article 21 of the Domestic Violence Protection Law — Violated a Protection Order? One to 3 Months' Imprisonment and a Fine of Up to 1,000 Dinars"],
    ["art58LabourTitle", "labour", "المادة 58 من قانون العمل — ما يجوز لصاحب العمل ينقلك من الأجر الشهري لفئة ثانية بدون موافقتك الكتابية", "Article 58 of the Labour Law — Your Employer May Not Move You from a Monthly Wage to Another Category Without Your Written Consent"],
    ["art44LabourTitle", "labour", "المادة 44 من قانون العمل — عقدك غير محدد المدة؟ الإنهاء له مهلة: 3 أشهر للشهري وشهر لغيره", "Article 44 of the Labour Law — Open-Ended Contract? Termination Has a Notice Period: 3 Months for Monthly-Paid Workers, 1 Month for Others"],
    ["art28MedicalTitle", "health", "المادة 28 من قانون مزاولة مهنة الطب — تبي تقريرك الطبي أو نتايج تحاليلك؟ هذا حقك", "Article 28 of the Medical Practice Law — Want Your Medical Report or Test Results? That Is Your Right"],
    ["art19MontrealTitle", "residence", "المادة 19 من اتفاقية مونتريال — اتأخرت رحلتك الدولية؟ الناقل مسؤول عن الضرر", "Article 19 of the Montreal Convention — Your International Flight Was Delayed? The Carrier Is Liable for the Damage"],
    ["art1420RentTitle", "rent", "المادتان 14 و20 من قانون إيجار العقارات — تأجر شقتك من الباطن؟ لازم إذن المؤجر كتابة", "Articles 14 and 20 of the Rent Law — Subletting Your Flat? You Need the Lessor's Written Permission"],
    ["art65EvidenceTitle", "civil", "المادة 65 من قانون الإثبات — حلف خصمك اليمين الحاسمة؟ انحسم النزاع... فلا تتسرع", "Article 65 of the Evidence Law — Your Opponent Took the Decisive Oath? The Dispute Is Settled... So Do Not Rush"],
    ["art166ProcTitle", "civil", "المادة 166 من قانون المرافعات — لك دين مكتوب؟ أمر الأداء طريقك الأسرع", "Article 166 of the Procedures Law — Do You Have a Written Debt? A Payment Order Is Your Fastest Route"],
    ["art54LabourTitle", "labour", "المادة 54 من قانون العمل — خلصت خدمتك؟ اطلب شهادة نهاية الخدمة", "Article 54 of the Labour Law — Finished Your Service? Ask for Your End-of-Service Certificate"],
    ["art1921LabourTitle", "labour", "المواد 19 و20 و21 من قانون العمل — تشغيل الأحداث له حد واضح للسن وشروط", "Articles 19, 20 and 21 of the Labour Law — Employing Minors Has a Clear Age Limit and Conditions"],
    ["art145bisPenalTitle", "criminal", "المادة 145 مكررًا من قانون الجزاء — البلاغ المزيف عن كارثة جريمة", "Article 145 bis of the Penal Code — A False Report of a Disaster Is a Crime"],
    ["dogsLaw9Title", "public", "قانون حيازة الكلاب رقم 9 لسنة 1969 — كلبك مرخّص؟", "Dog Ownership Law No. 9 of 1969 — Is Your Dog Licensed?"],
    ["art11ResidenceTitle", "residence", "المادتان 11 و27 من قانون إقامة الأجانب — زيارتك لها حد أقصى ثلاثة أشهر", "Articles 11 and 27 of the Foreigners' Residence Law — Your Visit Has a Three-Month Maximum"],
    ["art1bisPhotoTitle", "criminal", "المادة 1 مكررًا من قانون إساءة استعمال أجهزة الاتصالات — يصوّرك بدون علمك بقصد الإساءة؟", "Article 1 bis of the Telecommunications Misuse Law — Filming You Without Your Knowledge to Offend You?"],
    ["tobaccoDec27Title", "commercial", "قرار وزارة التجارة رقم 27 لسنة 2026 — سجايرك توصلك بالتطبيق؟ ممنوع", "Ministry of Commerce Decision No. 27 of 2026 — Cigarettes Delivered by App? Prohibited"],
    ["dvReportTitle", "family", "المواد 11 و19 و20 من قانون الحماية من العنف الأسري — تشوف عنف أسري قدامك؟ واجب التبليغ", "Articles 11, 19 and 20 of the Domestic Violence Protection Law — See Domestic Violence? Reporting Is a Duty"],
    ["spittingDL9Title", "public", "المرسوم بقانون رقم 9 لسنة 1987 — البصق بالشارع يغرّمك", "Decree-Law No. 9 of 1987 — Spitting in the Street Will Fine You"],
    ["art126FamilyTitle", "family", "المادة 126 من قانون الأحوال الشخصية — ضرر يمنع العشرة؟ القانون يجيز طلب التفريق", "Article 126 of the Personal Status Law — Harm That Prevents Cohabitation? The Law Allows Seeking Separation"],
    ["art75LabourTitle", "labour", "المادة 75 من قانون العمل — إجازة دراسية بأجر، وبعدها التزام بالعمل", "Article 75 of the Labour Law — Paid Study Leave, Then a Commitment to Work"],
    ["art48LabourTitle", "labour", "المادة 48 من قانون العمل — صاحب العمل خالف العقد أو القانون؟ تقدر تنهي عقدك دون إخطار", "Article 48 of the Labour Law — Did the Employer Breach the Contract or the Law? You May End Your Contract Without Notice"],
    ["art33TrafficFleeTitle", "traffic", "المادة 33 بند 11 من قانون المرور — حكيت سيارة وتلفت ومشيت؟ الهروب جريمة مرور", "Article 33(11) of the Traffic Law — Scraped a Car, Damaged It and Drove Off? Fleeing Is a Traffic Offence"],
    ["art33bisWrongWayTitle", "traffic", "المادتان 33 مكررًا و41 من قانون المرور — عكس السير بالطرق السريعة والدائرية", "Articles 33 bis and 41 of the Traffic Law — Driving Against the Traffic on Highways and Ring Roads"],
    ["art30MedicalTitle", "health", "المادة 30 من قانون حقوق المرضى — غيّرت رأيك عن إجراء طبي؟ تقدر ترفض أو تعدل عن موافقتك", "Article 30 of the Patients' Rights Law — Changed Your Mind About a Medical Procedure? You May Refuse or Withdraw Consent"],
    ["art2128ConsumerTitle", "consumer", "المادتان 21 و28 من قانون حماية المستهلك — يبيعون مواد خطرة لعيالك؟", "Articles 21 and 28 of the Consumer Protection Law — Selling Hazardous Materials to Your Children?"],
    ["art7AdminTitle", "public", "المادة 7 من قانون إنشاء الدائرة الإدارية — قرار إداري ضدك؟ أمامك 60 يومًا للطعن عليه", "Article 7 of the Administrative Division Law — An Administrative Decision Against You? You Have 60 Days to Challenge It"],
    ["art76TrafficInsTitle", "traffic", "المادة 76 من اللائحة التنفيذية لقانون المرور — سقت بلا رخصة؟ شركة التأمين ترجع عليك", "Article 76 of the Traffic Law Executive Regulation — Drove Without a Licence? The Insurer Can Claim Back From You"],
    ["art55LabourTitle", "labour", "المادة 55 من قانون العمل — يُحسب دعم العمالة في مكافأة نهاية الخدمة؟", "Article 55 of the Labour Law — Does Labour Support Count in the End-of-Service Benefit?"],
    ["art80LabourTitle", "labour", "المادة 80 من قانون العمل — شنو لازم يكون بملف عملك؟", "Article 80 of the Labour Law — What Must Be in Your Work File?"],
    ["art29LabourTitle", "labour", "المادة 29 من قانون العمل — عقد شغلك مو بالعربي؟", "Article 29 of the Labour Law — Is Your Employment Contract Not in Arabic?"],
    ["art39LabourTitle", "labour", "المادة 39 من قانون العمل — أوقفوك عن العمل للتحقيق؟", "Article 39 of the Labour Law — Suspended From Work for Investigation?"],
    ["art1927ResidenceTitle", "residence", "المادتان 19 و27 من قانون إقامة الأجانب — عامل مو على كفالتك؟ تشغيله عندك مخالفة", "Articles 19 and 27 of the Foreigners' Residence Law — A Worker Not Under Your Sponsorship? Employing Him Is an Offence"],
    ["domestic212948Title", "labour", "المواد 21 و29 و48 من قانون العمالة المنزلية — تستقدم عاملة منزلية؟ انتبه للسن والترخيص", "Articles 21, 29 and 48 of the Domestic Workers Law — Recruiting a Domestic Worker? Mind the Age and Licence"],
    ["tint34TrafficTitle", "traffic", "المادة 34 بند 9 من قانون المرور — تظليل زجاج السيارة؟ متى يكون مخالفة؟", "Article 34(9) of the Traffic Law — Car Window Tinting: When Is It an Offence?"],
    ["adhesion8082Title", "civil", "المادتان 80 و82 من القانون المدني — بند غامض في عقد إذعان؟", "Articles 80 and 82 of the Civil Code — An Ambiguous Clause in an Adhesion Contract?"],
    ["art264CivilTitle", "civil", "المادة 264 من القانون المدني — دفعت نفس الفاتورة مرتين بالغلط؟", "Article 264 of the Civil Code — Paid the Same Bill Twice by Mistake?"],
    ["consumer1327Title", "consumer", "المادتان 13 و27 من قانون حماية المستهلك — بضاعة معروضة بدون سعر؟", "Articles 13 and 27 of the Consumer Protection Law — Goods Displayed Without a Price?"],
    ["art210CivilTitle", "civil", "المادة 210 من القانون المدني — شرط «يفسخ العقد من تلقاء نفسه» ما يشتغل دائمًا", "Article 210 of the Civil Code — An “Automatically Terminated” Clause Does Not Always Work"],
    ["art191FamilyTitle", "family", "المادة 191 من قانون الأحوال الشخصية — تزوجت الحاضنة بغير محرم؟ متى تسقط حضانتها؟", "Article 191 of the Personal Status Law — When Does a Custodian's Remarriage End Her Custody?"],
    ["shoulder33TrafficTitle", "traffic", "المادتان 33 بند 7 و41 من قانون المرور — لا تختصر الزحمة من كتف الطريق", "Articles 33(7) and 41 of the Traffic Law — Do Not Skip the Jam via the Road Shoulder"],
    ["art31LabourTitle", "labour", "المادة 31 من قانون العمل — عقدك محدد المدة وانتهى واستمريت بالشغل؟", "Article 31 of the Labour Law — Your Fixed-Term Contract Expired but You Kept Working?"],
    ["art83LabourTitle", "labour", "المادة 83 من قانون العمل — معدات الوقاية على صاحب العمل، ولا تُخصم من أجرك", "Article 83 of the Labour Law — Protective Equipment Is on the Employer, Never Deducted from Your Wage"],
    ["art734CivilTitle", "civil", "المادة 734 من القانون المدني — ضاعت شنطتك بالفندق؟ بلّغ فورًا، ودعواك تسقط بعد 6 أشهر", "Article 734 of the Civil Code — Bag Lost at the Hotel? Report at Once; Your Claim Lapses after 6 Months"],
    ["art813CivilTitle", "civil", "المادة 813 من القانون المدني — حدود أرضك وأرض جارك مو واضحة؟", "Article 813 of the Civil Code — The Boundary between Your Land and Your Neighbour's Is Unclear?"],
    ["passport120Title", "residence", "المادتان 1 و20 من قانون جوازات السفر — جوازك منتهي وأنت بالمطار؟", "Articles 1 and 20 of the Passports Law — Passport Expired at the Airport?"],
    ["art6CyberTitle", "criminal", "المادة 6 من قانون مكافحة جرائم تقنية المعلومات — تغريدة مسيئة؟ هي نشر علني يحاسب عليه القانون", "Article 6 of the Cybercrime Law — An Offensive Tweet Is Public Publishing the Law Punishes"],
    ["pension108Title", "labour", "المادة 108 من قانون التأمينات الاجتماعية — معاشك محسوب خطأ؟ أمامك سنتان فقط للدعوى", "Article 108 of the Social Insurance Law — Pension Miscalculated? You Have Only Two Years to Sue"],
    ["art34LabourTitle", "labour", "المادة 34 من قانون العمل — متى لك سكن على صاحب العمل؟", "Article 34 of the Labour Law — When Is Housing on the Employer?"],
    ["sidewalkOccTitle", "commercial", "المواد 1 و8 و9 و12 من لائحة إشغالات الطرق والأرصفة — حطّيت بضاعة محلك على الرصيف؟", "Articles 1, 8, 9 and 12 of the Road and Sidewalk Occupation Regulation — Goods on the Sidewalk?"],
    ["art50LabourTitle", "labour", "المادة 50 من قانون العمل — انباعت المنشأة؟ عقدك يستمر", "Article 50 of the Labour Law — The Establishment Was Sold? Your Contract Continues"],
    ["art22ConsumerTitle", "consumer", "المادة 22 من قانون حماية المستهلك — إعلان يقول ضد الماي؟ إذا المواصفات تقول غير جذي", "Article 22 of the Consumer Protection Law — The Ad Says Waterproof? If the Specs Say Otherwise"],
    ["lostPassportResTitle", "residence", "المواد 7 و27 و31 من قانون إقامة الأجانب — ضاع جوازك وإنت مقيم؟ بلّغ خلال أسبوعين", "Articles 7, 27 and 31 of the Foreigners' Residence Law — Lost Your Passport? Report within Two Weeks"],
    ["art692CivilTitle", "civil", "المادتان 692 و696 من القانون المدني — عيب يهدد متانة البناء؟ ضمان 10 سنوات بشروطه", "Articles 692 and 696 of the Civil Code — A Defect Threatening the Building? A 10-Year Warranty on Its Terms"],
    ["art13MedicalTitle", "health", "المادة 13 بند 2 من قانون مزاولة مهنة الطب — سرّك الطبي والزوج؟ الإفشاء بموافقتك الكتابية", "Article 13(2) of the Medical Practice Law — Your Medical Secret and Your Spouse? Disclosure with Your Written Consent"],
    ["ped36TrafficTitle", "traffic", "المادة 36 بند 3 من قانون المرور — بتقطع الشارع مشي؟ اعبر من المكان المخصص", "Article 36(3) of the Traffic Law — Crossing on Foot? Use the Designated Place"],
    ["art458CivilTitle", "civil", "المادة 458 من القانون المدني — تجرّب السلعة قبل الشراء؟ السكوت بعد المدة قبول بشروطه", "Article 458 of the Civil Code — Trying the Goods before Buying? Silence after the Period Is Acceptance on Its Terms"]
  ].map(function (r) { return { anchor: r[0], cat: r[1], ar: r[2], en: r[3] }; });

  var STR = {
    title:  { ar: "اختر حسب حاجتك", en: "Choose by your need" },
    desc:   { ar: "موضوعاتنا المجانية مرتبة حسب ما يهمك اليوم: اختر قسمًا أو ابحث بكلمة، وستصل إلى الموضوع نفسه بنص المادة وشرح بسيط باللهجة الكويتية.",
              en: "Our free topics, arranged by what matters to you today: pick a section or search by keyword and go straight to the topic, with the article text and a simple explanation." },
    searchPh: { ar: "ابحث في الموضوعات… مثال: إجازة، شيك، إيجار", en: "Search topics… e.g. leave, cheque, rent" },
    searchLabel: { ar: "بحث في موضوعات الموقع", en: "Search the site topics" },
    all:    { ar: "كل الموضوعات", en: "All topics" },
    allHint:{ ar: "تصفح الجميع", en: "Browse everything" },
    topics: { ar: "موضوع", en: "topics" },
    showing:{ ar: "عرض {n} من {total} موضوعًا", en: "Showing {n} of {total} topics" },
    inCat:  { ar: "في قسم «{cat}»", en: "in “{cat}”" },
    forQ:   { ar: "عن «{q}»", en: "for “{q}”" },
    more:   { ar: "عرض المزيد", en: "Show more" },
    empty:  { ar: "لا توجد موضوعات مطابقة حاليًا. جرّب كلمة أخرى، أو اختر قسمًا من الأقسام أعلاه، أو تصفح كل موضوعاتنا.",
              en: "No matching topics right now. Try another word, pick a section above, or browse all our topics." },
    browseAll: { ar: "تصفح كل موضوعاتنا ←", en: "Browse all our topics →" }
  };
  var ICONS = {
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    key: '<path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    gavel: '<path d="m14.5 12.5-8 8a2.119 2.119 0 1 1-3-3l8-8"/><path d="m16 16 6-6"/><path d="m8 8 6-6"/><path d="m9 7 8 8"/><path d="m21 11-8-8"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01"/>',
    car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    activity: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    arrow: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + "</svg>";
  }
  function lang() {
    return (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0 ? "en" : "ar";
  }
  function t(key) { return STR[key][lang()]; }
  function norm(s) {
    return (s || "").toLowerCase()
      .replace(/[ً-ٰٟ]/g, "")
      .replace(/[إأآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
      .replace(/\s+/g, " ").trim();
  }

  var state = { cat: "all", q: "", shown: PAGE_SIZE };
  var root = null, topicsUrl = "topics.html";

  function counts() {
    var c = { all: TOPICS.length };
    TOPICS.forEach(function (x) { c[x.cat] = (c[x.cat] || 0) + 1; });
    return c;
  }
  function filtered() {
    var q = norm(state.q);
    return TOPICS.filter(function (x) {
      if (state.cat !== "all" && x.cat !== state.cat) return false;
      if (!q) return true;
      return norm(x.ar).indexOf(q) !== -1 || norm(x.en).indexOf(q) !== -1;
    });
  }
  function catName(id) {
    if (id === "all") return t("all");
    for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i][lang()];
    return id;
  }

  function render() {
    if (!root) return;
    var L = lang();
    var c = counts();
    var list = filtered();
    var visible = list.slice(0, state.shown);

    var catsHtml = [{ id: "all", icon: "grid", name: t("all"), hint: t("allHint") }]
      .concat(CATS.map(function (x) {
        return { id: x.id, icon: x.icon, name: x[L], hint: L === "en" ? x.hintEn : x.hintAr };
      }))
      .map(function (x) {
        return '<button type="button" class="dev7-map-cat" data-dev7-cat="' + x.id + '"' +
          ' aria-pressed="' + (state.cat === x.id ? "true" : "false") + '">' +
          '<span class="dev7-map-ic">' + icon(x.icon) + "</span>" +
          '<span class="dev7-map-name">' + x.name + "</span>" +
          '<span class="dev7-map-count">' + (c[x.id] || 0) + " " + t("topics") + " — " + x.hint + "</span>" +
          "</button>";
      }).join("");

    var status = t("showing").replace("{n}", visible.length).replace("{total}", list.length);
    if (state.cat !== "all") status += " " + t("inCat").replace("{cat}", catName(state.cat));
    if (state.q) status += " " + t("forQ").replace("{q}", state.q);

    var items = visible.map(function (x) {
      var title = L === "en" ? (x.en || x.ar) : x.ar;
      return '<li><a href="' + topicsUrl + "#" + encodeURIComponent(x.anchor) + '">' +
        "<span>" + title.replace(/</g, "&lt;") + "</span>" +
        '<span class="dev7-map-arrow">' + icon("arrow") + "</span></a></li>";
    }).join("");

    root.innerHTML =
      '<div class="dev7-map-head"><h2>' + t("title") + "</h2><p>" + t("desc") + "</p></div>" +
      '<div class="dev7-map-search"><input type="search" id="dev7MapSearch" ' +
        'placeholder="' + t("searchPh") + '" aria-label="' + t("searchLabel") + '" value="' +
        state.q.replace(/"/g, "&quot;") + '"></div>' +
      '<div class="dev7-map-cats" role="group" aria-label="' + t("title") + '">' + catsHtml + "</div>" +
      '<p class="dev7-map-status" role="status" aria-live="polite">' + status + "</p>" +
      (list.length
        ? '<ul class="dev7-map-list">' + items + "</ul>"
        : '<div class="dev7-map-empty">' + t("empty") + "</div>") +
      (list.length > visible.length
        ? '<button type="button" class="dev7-map-more" id="dev7MapMore">' + t("more") +
          " (" + (list.length - visible.length) + ")</button>"
        : "") +
      '<p class="dev7-map-all"><a href="' + topicsUrl + '">' + t("browseAll") + "</a></p>";

    Array.prototype.forEach.call(root.querySelectorAll("[data-dev7-cat]"), function (b) {
      b.addEventListener("click", function () {
        state.cat = b.getAttribute("data-dev7-cat");
        state.shown = PAGE_SIZE;
        render();
        var again = root.querySelector('[data-dev7-cat="' + state.cat + '"]');
        if (again) again.focus();
      });
    });
    var input = root.querySelector("#dev7MapSearch");
    input.addEventListener("input", function () {
      state.q = input.value;
      state.shown = PAGE_SIZE;
      var pos = input.selectionStart;
      render();
      var again = root.querySelector("#dev7MapSearch");
      again.focus();
      try { again.setSelectionRange(pos, pos); } catch (e) {}
    });
    var more = root.querySelector("#dev7MapMore");
    if (more) more.addEventListener("click", function () {
      state.shown += PAGE_SIZE;
      render();
      var again = root.querySelector("#dev7MapMore");
      if (again) again.focus();
    });
  }

  /* تحديث حي من topics.html: حذف ما اختفى وإضافة الجديد.
     يُستدعى مرة واحدة عند ظهور القسم، ويفشل بصمت عند تعذّره. */
  var refreshed = false;
  function refreshLive() {
    if (refreshed || !window.fetch || !window.DOMParser) return Promise.resolve(false);
    refreshed = true;
    return fetch(topicsUrl, { credentials: "same-origin" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (htmlText) {
        var doc = new DOMParser().parseFromString(htmlText, "text/html");
        var rows = doc.querySelectorAll(".share-row[data-share-anchor]");
        if (!rows.length) return false;
        var known = {};
        TOPICS.forEach(function (x) { known[x.anchor] = x; });
        var next = [];
        Array.prototype.forEach.call(rows, function (row) {
          var anchor = row.getAttribute("data-share-anchor");
          var h = doc.getElementById(anchor);
          if (!anchor || !h) return;
          var arTitle = (h.textContent || "").replace(/\s+/g, " ").trim();
          var card = h.closest ? h.closest("article.daily") : null;
          var refs = card && card.querySelector(".refs")
            ? card.querySelector(".refs").textContent : "";
          var old = known[anchor];
          next.push({
            anchor: anchor,
            cat: old ? old.cat : classify(arTitle + " " + refs),
            ar: arTitle || (old ? old.ar : anchor),
            en: old ? old.en : ""
          });
        });
        if (next.length) { TOPICS = next; render(); return true; }
        return false;
      })
      .catch(function () { return false; });
  }

  function findMount() {
    var slot = document.querySelector("[data-dev7-map]");
    if (slot) return slot;
    var anchorEl = document.getElementById("departments") ||
                   document.getElementById("about") ||
                   document.querySelector("main section:last-of-type") ||
                   document.querySelector("main");
    if (!anchorEl) return null;
    var section = document.createElement("section");
    section.className = "block";
    section.setAttribute("aria-label", STR.title.ar);
    var wrap = document.createElement("div");
    wrap.className = "wrap";
    slot = document.createElement("div");
    slot.setAttribute("data-dev7-map", "");
    wrap.appendChild(slot);
    section.appendChild(wrap);
    if (anchorEl.tagName === "MAIN") anchorEl.appendChild(section);
    else anchorEl.parentNode.insertBefore(section, anchorEl.nextSibling);
    return slot;
  }

  function init() {
    var slot = findMount();
    if (!slot) return;
    topicsUrl = slot.getAttribute("data-topics-url") || "topics.html";
    root = document.createElement("div");
    root.className = "dev7-map";
    slot.appendChild(root);
    render();
    if (window.MutationObserver) {
      new MutationObserver(function () { render(); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "dir"] });
    }
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries.some(function (e) { return e.isIntersecting; })) {
          io.disconnect();
          refreshLive();
        }
      }, { rootMargin: "200px" });
      io.observe(root);
    } else {
      refreshLive();
    }
  }

  var api = {
    version: "dev7-1",
    render: render,
    refreshLive: refreshLive,
    classify: classify,
    topics: function () { return TOPICS.slice(); },
    categories: CATS
  };
  if (typeof window !== "undefined") window.Dev7Map = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }
})();
