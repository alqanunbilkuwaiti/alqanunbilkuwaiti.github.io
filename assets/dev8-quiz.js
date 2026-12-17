/* ============================================================
   القانون بالكويتي — الاختبار القانوني التفاعلي (dev8)
   ------------------------------------------------------------
   وحدة مستقلة لصفحة quiz.html تُدرج بعد assets/site.js.
   الأسئلة العشرة مأخوذة من موضوعات/أسئلة الموقع الموثقة في
   assets/site.js (FAQS) فقط، وكل سؤال يذكر القانون والمادة،
   والشرح مقصور على ما ورد في نص الإجابة الموثقة بالموقع.
   اللغة تتبع لغة الموقع (عربي/إنجليزي) كما في بقية الصفحات.
   المحتوى توعية عامة وليست استشارة قانونية.
   ============================================================ */
(function () {
  "use strict";

  var root = document.getElementById("dev8Quiz");
  if (!root) return;

  var T = {
    ar: {
      docTitle: "الاختبار القانوني — القانون بالكويتي",
      metaDesc: "اختبر معلوماتك القانونية في 10 أسئلة من موضوعات «القانون بالكويتي» الموثقة بنص المادة، مع شرح فوري لكل إجابة. توعية عامة وليست استشارة قانونية.",
      pageTitle: "الاختبار القانوني",
      intro: "عشرة أسئلة من موضوعات الموقع الموثقة بنص المادة — اختر إجابتك وستظهر لك النتيجة والشرح فورًا.",
      startTitle: "جاهز تختبر معلوماتك؟",
      startText: "10 أسئلة اختيار من متعدد في العمل والإيجارات والشيكات والمرور وغيرها، وكل إجابة معها شرحها والمادة القانونية. لا توجد نتيجة محفوظة ولا تُطلب منك أي بيانات.",
      start: "ابدأ الاختبار",
      questionOf: function (n, total) { return "السؤال " + n + " من " + total; },
      scoreSoFar: function (s, answered) { return "نتيجتك حتى الآن: " + s + " من " + answered; },
      correct: "إجابة صحيحة",
      wrong: "إجابة غير صحيحة",
      correctAnswerIs: "الإجابة الصحيحة:",
      why: "الشرح",
      source: "المصدر",
      next: "السؤال التالي",
      showResult: "عرض النتيجة",
      resultTitle: "نتيجتك",
      ofTotal: function (s, total) { return s + " من " + total; },
      tierHigh: "ممتاز — معلوماتك القانونية قوية. واصل متابعة موضوعاتنا اليومية بنص المادة.",
      tierMid: "جيد — عندك أساس طيب، ومراجعة الشروحات بالأسفل بتثبّت المعلومة.",
      tierLow: "بداية طيبة — راجع الشروحات بالأسفل، وتصفح موضوعات الموقع وأسئلته الشائعة لتقوية معلوماتك.",
      reviewTitle: "مراجعة إجاباتك",
      yourAnswer: "إجابتك:",
      restart: "إعادة الاختبار",
      browseTopics: "تصفح أحدث موضوعاتنا",
      browseFaq: "الأسئلة الشائعة",
      trialEnd: "شكرًا لاستخدامك الاختبار القانوني. استخدامه أكثر متاح للمشتركين، ويمكنك مراسلتنا واتساب إن احتجت مساعدة في حالتك.", wa: "راسلنا واتساب", waMsg: "مرحبًا، أرغب في الاستفسار عن الاشتراك لاستخدام الاختبار القانوني.", disclaimer: "تنبيه: هذا الاختبار توعية قانونية عامة وليس استشارة قانونية، ولا يغني عن مراجعة محامٍ في حالتك الخاصة."
    },
    en: {
      docTitle: "Legal Quiz — Alqanun Balkuwaiti",
      metaDesc: "Test your legal knowledge with 10 questions from Alqanun Balkuwaiti's documented topics, each citing the article, with an instant explanation. General awareness, not legal advice.",
      pageTitle: "Legal Quiz",
      intro: "Ten questions from the site's documented topics, each citing the article — pick your answer and see the result and explanation instantly.",
      startTitle: "Ready to test your knowledge?",
      startText: "10 multiple-choice questions on labour, rentals, cheques, traffic and more; every answer comes with its explanation and the legal article. No score is stored and no personal details are asked.",
      start: "Start the quiz",
      questionOf: function (n, total) { return "Question " + n + " of " + total; },
      scoreSoFar: function (s, answered) { return "Your score so far: " + s + " of " + answered; },
      correct: "Correct answer",
      wrong: "Incorrect answer",
      correctAnswerIs: "The correct answer:",
      why: "Explanation",
      source: "Source",
      next: "Next question",
      showResult: "Show result",
      resultTitle: "Your result",
      ofTotal: function (s, total) { return s + " of " + total; },
      tierHigh: "Excellent — your legal knowledge is strong. Keep following our daily topics, article by article.",
      tierMid: "Good — you have a solid base, and reviewing the explanations below will fix the details in place.",
      tierLow: "A good start — review the explanations below and browse the site's topics and FAQs to build your knowledge.",
      reviewTitle: "Review your answers",
      yourAnswer: "Your answer:",
      restart: "Retake the quiz",
      browseTopics: "Browse our latest topics",
      browseFaq: "Frequently asked questions",
      trialEnd: "Thank you for using the legal quiz. Further use is available to subscribers; you can also message us on WhatsApp if you need help with your case.", wa: "Message us on WhatsApp", waMsg: "Hello, I would like to ask about subscribing to use the legal quiz.", disclaimer: "Note: this quiz is general legal awareness, not legal advice, and does not replace consulting a lawyer about your own case."
    }
  };

  /* الأسئلة: كل سؤال من إجابة موثقة في FAQS داخل site.js،
     والشرح لا يضيف حكمًا أو رقمًا غير وارد فيها. */
  var QUESTIONS = [
    {
      dept: { ar: "قانون العمل", en: "Labour Law" },
      q: { ar: "توفي قريب لك من الدرجة الأولى أو الثانية — كم يوم إجازة بأجر كامل تستحق؟",
           en: "A first- or second-degree relative of yours dies — how many days of fully paid leave are you entitled to?" },
      options: {
        ar: ["يوم واحد بأجر كامل", "ثلاثة أيام بأجر كامل", "خمسة أيام بأجر كامل", "ثلاثة أيام دون أجر"],
        en: ["One day with full pay", "Three days with full pay", "Five days with full pay", "Three days without pay"]
      },
      correct: 1,
      why: { ar: "المادة 77 من قانون العمل في القطاع الأهلي تمنح العامل، عند وفاة أحد أقاربه من الدرجة الأولى أو الثانية، إجازة بأجر كامل مدتها ثلاثة أيام.",
             en: "Article 77 of the Private Sector Labour Law grants an employee, upon the death of a first- or second-degree relative, leave with full pay for three days." },
      src: { ar: "قانون العمل في القطاع الأهلي رقم 6 لسنة 2010 — المادة 77",
             en: "Private Sector Labour Law No. 6 of 2010 — Article 77" }
    },
    {
      dept: { ar: "الإيجارات", en: "Rentals" },
      q: { ar: "المالك يريد رفع الإيجار منفردًا قبل أن تكمل خمس سنوات — هل يقدر؟",
           en: "Your landlord wants to raise the rent on his own before five years are up — can he?" },
      options: {
        ar: ["يقدر متى شاء إذا أخطرك قبلها", "يقدر بزيادة لا تتجاوز 100% فورًا",
             "لا يقدر منفردًا؛ التعديل باتفاق الطرفين أو لأسباب يقررها القانون",
             "يقدر بعد مرور سنة واحدة على العقد"],
        en: ["He can whenever he wishes, if he notifies you first",
             "He can, by an increase of up to 100% immediately",
             "He cannot act alone; amendment requires both parties' agreement or reasons prescribed by law",
             "He can after one year of the contract"]
      },
      correct: 2,
      why: { ar: "الأجرة المتفق عليها ملزمة للمتعاقدين فلا يجوز تعديلها إلا باتفاقهما أو للأسباب التي يقررها القانون. وإذا لم يتفق الطرفان رضائيًا على الأجرة مرة كل خمس سنوات على الأقل، جاز لأي منهما التمسك بأجرة المثل، على ألا يتجاوز الفرق بين الأجرة السارية وأجرة المثل 100% من الأجرة السارية؛ وإذا كان الإيجار معقودًا لمدة أطول سرت الأجرة المتفق عليها إلى نهاية مدة العقد.",
             en: "The agreed rent binds both parties and may not be amended except by their agreement or for reasons prescribed by law. If the parties have not agreed amicably on the rent at least once every five years, either may invoke the market rent, provided the difference between the rent in force and the market rent does not exceed 100% of the rent in force; if the lease was concluded for a longer period, the agreed rent applies until the end of the term." },
      src: { ar: "المرسوم بقانون رقم 35 لسنة 1978 في شأن تأجير العقارات — المادة 11",
             en: "Decree-Law No. 35 of 1978 on Leasing Real Estate — Article 11" }
    },
    {
      dept: { ar: "القانون المدني", en: "Civil Law" },
      q: { ar: "دفعت عربونًا عند إبرام عقد ثم عدلت أنت عن العقد — ما مصير العربون؟",
           en: "You paid earnest money when concluding a contract, then you withdrew from it — what happens to the earnest money?" },
      options: {
        ar: ["تفقده (يضيع عليك)", "يُرد إليك كاملًا", "يُرد إليك نصفه", "يُرد إليك ومثله معه"],
        en: ["You forfeit it (you lose it)", "It is returned to you in full",
             "Half of it is returned to you", "It is returned to you plus an equal amount"]
      },
      correct: 0,
      why: { ar: "دفع العربون وقت إبرام العقد يفيد أن لكل من طرفيه خيار العدول عنه، ما لم يظهر أنهما قصدا غير ذلك أو كان العرف يقضي بخلافه (المادة 74). فإذا عدل من دفع العربون فقده، وإذا عدل من قبضه التزم برده ودفع مثله، دون اعتبار لما يترتب على العدول من ضرر (المادة 75).",
             en: "Payment of earnest money when the contract is concluded implies that each party has the option to withdraw, unless it appears they intended otherwise or custom provides otherwise (Article 74). If the party who paid withdraws, he forfeits it; if the party who received it withdraws, he must return it and pay an equal amount in addition, without regard to any resulting damage (Article 75)." },
      src: { ar: "القانون المدني رقم 67 لسنة 1980 — المادتان 74 و75",
             en: "Civil Code No. 67 of 1980 — Articles 74 and 75" }
    },
    {
      dept: { ar: "حماية البيئة", en: "Environmental Protection" },
      q: { ar: "دخّنت في مول (مكان عام مغلق) خارج الأماكن المخصصة — كم غرامة المدخن؟",
           en: "You smoked in a mall (an enclosed public place) outside the designated areas — what is the smoker's fine?" },
      options: {
        ar: ["من 5 إلى 10 دنانير", "من 1,000 إلى 5,000 دينار",
             "لا غرامة داخل المولات", "من 50 إلى 100 دينار"],
        en: ["5 to 10 dinars", "1,000 to 5,000 dinars",
             "No fine inside malls", "50 to 100 dinars"]
      },
      correct: 3,
      why: { ar: "التدخين محظور في الأماكن العامة المغلقة وشبه المغلقة ووسائل النقل العام إلا في الأماكن المخصصة لذلك وفق اللائحة التنفيذية (المادة 56). وغرامة المدخن لا تقل عن 50 دينارًا ولا تزيد على 100 دينار (المادة 138)؛ أما غرامة 1,000 إلى 5,000 دينار فهي على مدير المنشأة أو المسؤول عن إدارتها إذا سمح بالتدخين فيها.",
             en: "Smoking is prohibited in enclosed and semi-enclosed public places and public means of transport, except in designated places under the Executive Regulation (Article 56). The smoker's fine is no less than 50 dinars and no more than 100 dinars (Article 138); the 1,000 to 5,000 dinar fine falls on the establishment's manager, or whoever is responsible for its management, if he permits smoking in it." },
      src: { ar: "قانون حماية البيئة رقم 42 لسنة 2014 — المادتان 56 و138",
             en: "Environmental Protection Law No. 42 of 2014 — Articles 56 and 138" }
    },
    {
      dept: { ar: "الشيكات", en: "Cheques" },
      q: { ar: "ما عقوبة إصدار شيك بسوء نية ليس له مقابل وفاء قائم وقابل للتصرف؟",
           en: "What is the penalty for issuing, in bad faith, a cheque with no existing and cashable payment consideration?" },
      options: {
        ar: ["الحبس مدة لا تزيد على سنة وغرامة لا تجاوز 100 دينار",
             "الحبس مدة لا تزيد على ثلاث سنوات وبغرامة لا تجاوز 500 دينار أو بإحدى هاتين العقوبتين",
             "غرامة فقط لا تجاوز 5,000 دينار",
             "الحبس وجوبًا مدة لا تقل عن خمس سنوات"],
        en: ["Imprisonment for no more than one year and a fine of no more than 100 dinars",
             "Imprisonment for no more than three years and a fine of no more than 500 dinars, or either penalty",
             "A fine only, of no more than 5,000 dinars",
             "Mandatory imprisonment for no less than five years"]
      },
      correct: 1,
      why: { ar: "هذه هي عقوبة المادة 237 من قانون الجزاء بعد تعديلها بالقانون رقم 84 لسنة 2003. وانتبه: الدعوى الجزائية لا تُرفع إلا بشكوى من المجني عليه للنيابة العامة خلال 4 أشهر من التاريخ المكتوب على الشيك إذا كان مسحوبًا في الكويت (المادة 237 مكررًا أ)، ويجوز للمحكمة إعفاء الجاني من العقوبة إذا أوفى بقيمة الشيك قبل صدور الحكم النهائي.",
             en: "This is the penalty under Article 237 of the Penal Code, as amended by Law No. 84 of 2003. Note: the criminal case is only brought on a complaint by the victim to the Public Prosecution within four months of the date written on the cheque if it was drawn in Kuwait (Article 237 bis (a)), and the court may exempt the offender from punishment if he pays the value of the cheque before the final judgment." },
      src: { ar: "قانون الجزاء رقم 16 لسنة 1960 — المادة 237 (المعدلة بالقانون رقم 84 لسنة 2003) والمادة 237 مكررًا أ",
             en: "Penal Code No. 16 of 1960 — Article 237 (as amended by Law No. 84 of 2003) and Article 237 bis (a)" }
    },
    {
      dept: { ar: "قانون المرور", en: "Traffic Law" },
      q: { ar: "لم تربط حزام الأمان لأن المشوار قصير — كم أمر الصلح في هذه المخالفة؟",
           en: "You did not wear your seat belt because the trip was short — what is the reconciliation order for this violation?" },
      options: {
        ar: ["10 دنانير", "من 50 إلى 100 دينار", "30 دينارًا", "75 دينارًا"],
        en: ["10 dinars", "50 to 100 dinars", "30 dinars", "75 dinars"]
      },
      correct: 2,
      why: { ar: "بحسب جدول وزارة الداخلية لتعديلات المخالفات المرورية: عدم ربط حزام الأمان أمر الصلح فيه 30 دينارًا. أما بعد الإحالة للمحكمة فالعقوبة الحبس مدة لا تزيد على شهر وغرامة لا تقل عن 50 دينارًا ولا تزيد على 100 دينار، أو إحدى هاتين العقوبتين — فأمر الصلح شيء، وما بعد الإحالة للمحكمة شيء آخر.",
             en: "Under the Ministry of Interior's table of traffic-violation amendments, failure to wear a seat belt carries a reconciliation order of 30 dinars. After referral to court, the penalty is imprisonment for no more than one month and a fine of no less than 50 dinars and no more than 100 dinars, or either penalty — a reconciliation order is one thing; what follows a court referral is another." },
      src: { ar: "جدول وزارة الداخلية لتعديلات المخالفات المرورية (المرسوم بقانون رقم 5 لسنة 2025 المعدل للمرسوم بقانون رقم 67 لسنة 1976 في شأن المرور)",
             en: "Ministry of Interior table of traffic-violation amendments (Decree-Law No. 5 of 2025 amending Decree-Law No. 67 of 1976 on Traffic)" }
    },
    {
      dept: { ar: "الإقامة", en: "Residence" },
      q: { ar: "أجنبي رُزق بمولود في الكويت — خلال كم شهر يجب أن يتقدم لوزارة الداخلية بجواز سفر المولود أو وثيقة سفره؟",
           en: "A foreigner is blessed with a newborn in Kuwait — within how many months must he present himself to the Ministry of Interior with the newborn's passport or travel document?" },
      options: {
        ar: ["أربعة أشهر من تاريخ الميلاد", "شهر واحد من تاريخ الميلاد",
             "شهران من تاريخ الميلاد", "سنة من تاريخ الميلاد"],
        en: ["Four months from the date of birth", "One month from the date of birth",
             "Two months from the date of birth", "One year from the date of birth"]
      },
      correct: 0,
      why: { ar: "المادة 6 توجب التقدم خلال أربعة أشهر من تاريخ الميلاد إلى الجهة المختصة في وزارة الداخلية بجواز سفر المولود أو وثيقة سفره، لحصوله على ترخيص بالإقامة أو مهلة لمغادرة دولة الكويت. والمخالفة غرامتها لا تقل عن 600 دينار ولا تزيد على 2,000 دينار (المادة 27)، ويجوز الصلح بدينارين عن كل يوم تأخير في الشهر الأول ثم أربعة دنانير عن كل يوم تأخير بعد ذلك (المادة 31).",
             en: "Article 6 requires presenting himself within four months from the date of birth to the competent authority at the Ministry of Interior with the newborn's passport or travel document, to obtain a residence permit or a grace period to leave the State of Kuwait. The penalty is a fine of no less than 600 dinars and no more than 2,000 dinars (Article 27), and reconciliation is allowed at two dinars for each day of delay in the first month, then four dinars for each day of delay thereafter (Article 31)." },
      src: { ar: "المرسوم بقانون رقم 114 لسنة 2024 في شأن قانون إقامة الأجانب — المواد 6 و27 و31",
             en: "Decree-Law No. 114 of 2024 on the Foreigners' Residence Law — Articles 6, 27 and 31" }
    },
    {
      dept: { ar: "التقاضي", en: "Litigation" },
      q: { ar: "ما ميعاد رفع دعوى إلغاء قرار إداري؟",
           en: "What is the time limit for filing an action to annul an administrative decision?" },
      options: {
        ar: ["30 يومًا", "90 يومًا", "ستة أشهر", "60 يومًا"],
        en: ["30 days", "90 days", "Six months", "60 days"]
      },
      correct: 3,
      why: { ar: "الميعاد ستون يومًا من نشر القرار في الجريدة الرسمية أو نشرات المصالح الحكومية أو إعلان صاحب الشأن به أو ثبوت علمه به علمًا يقينيًا. وينقطع الميعاد بالتظلم إلى الجهة مصدرة القرار أو الجهات الرئاسية لها، ويُبت في التظلم خلال ستين يومًا، وفواتها دون رد بمثابة رفض، ويُحسب ميعاد رفع الدعوى من تاريخ الرفض الصريح أو الضمني.",
             en: "The period is sixty days from publication in the Official Gazette or government bulletins, notification to the person concerned, or proof of certain knowledge. A grievance to the issuing body or its superiors interrupts the period; it must be decided within sixty days, silence counts as rejection, and the filing period runs from the express or implied rejection." },
      src: { ar: "المرسوم بقانون رقم 20 لسنة 1981 — المادة 7",
             en: "Decree-Law No. 20 of 1981 — Article 7" }
    },
    {
      dept: { ar: "العقود", en: "Contracts" },
      q: { ar: "قبلت عقدًا جاهزًا وضعه الطرف الآخر مسبقًا ولا يقبل مناقشة في شروطه، وفيه بند غامض — لمصلحة من يُفسر الشك؟",
           en: "You accepted a ready-made contract prepared in advance by the other party, who does not accept discussion of its terms, and it contains an ambiguous clause — in whose favour is doubt interpreted?" },
      options: {
        ar: ["لمصلحة من وضع العقد", "لمصلحة الطرف المذعن دائمًا",
             "لمصلحة الطرف الأقوى اقتصاديًا", "لا توجد قاعدة، الأمر متروك لتقدير كل حالة دون ضابط"],
        en: ["In favour of the party who drafted the contract",
             "Always in favour of the adhering party",
             "In favour of the economically stronger party",
             "There is no rule; it is left to case-by-case discretion with no standard"]
      },
      correct: 1,
      why: { ar: "يُفسر الشك لمصلحة الطرف المذعن دائمًا وفق المادة 82 من القانون المدني. وعقد الإذعان وفق المادة 80 هو قبول مشروع عقد وضعه الطرف الآخر مسبقًا ولا يقبل مناقشة في شروطه.",
             en: "Doubt is always interpreted in favour of the adhering party, under Article 82 of the Civil Code. An adhesion contract under Article 80 is acceptance of a draft prepared in advance by the other party who does not accept discussion of its terms." },
      src: { ar: "القانون المدني (المرسوم بقانون رقم 67 لسنة 1980) — المادتان 80 و82",
             en: "Civil Code (Decree-Law No. 67 of 1980) — Articles 80 and 82" }
    },
    {
      dept: { ar: "حماية المستهلك", en: "Consumer Protection" },
      q: { ar: "هل يجوز عرض بضاعة للبيع دون وضع سعر عليها؟",
           en: "May goods be displayed for sale without a price on them?" },
      options: {
        ar: ["يجوز إذا أخبر البائع الزبون بالسعر عند السؤال",
             "يجوز للسلع مرتفعة الثمن فقط",
             "لا يجوز؛ يجب وضع السعر على كل سلعة بشكل واضح ومباشر",
             "يجوز داخل المحل، ويُمنع في الواجهة فقط"],
        en: ["Yes, if the seller tells the customer the price when asked",
             "Yes, for high-priced goods only",
             "No; the price must be placed on each item clearly and directly",
             "Yes inside the shop; it is prohibited in the window only"]
      },
      correct: 2,
      why: { ar: "المادة 13 تلزم المزود عند عرض السلع بوضع السعر على كل سلعة بشكل واضح ومباشر، ويلتزم مقدم الخدمة ببيان مقابل خدمته، ولا تخفيضات مؤقتة أو عروض خاصة إلا بترخيص من وزارة التجارة والصناعة. والعقوبة وفق المادة 27: غرامة لا تجاوز عشرين ألف دينار وحبس لا يجاوز سنتين أو بإحداهما، وتضاعف بحديها عند العود خلال خمس سنوات.",
             en: "Article 13 requires the provider displaying goods to place the price on each item clearly and directly, requires service providers to state their charge, and allows temporary discounts or special offers only under a Ministry of Commerce and Industry licence. The Article 27 penalty is a fine up to twenty thousand dinars and imprisonment up to two years, or either, doubled at both limits on recidivism within five years." },
      src: { ar: "قانون حماية المستهلك رقم 39 لسنة 2014 — المادتان 13 و27",
             en: "Consumer Protection Law No. 39 of 2014 — Articles 13 and 27" }
    }
  ];

  function currentLang() {
    if (document.documentElement.lang === "en") return "en";
    try {
      var s = window.localStorage.getItem("qbk-lang");
      if (s === "en" || s === "ar") return s;
    } catch (e) {}
    return "ar";
  }
  var lang = currentLang();

  var state = { started: false, index: 0, answers: [], finished: false };
  function unlimited(){try{var s=JSON.parse(window.localStorage.getItem("qbk-auth-nav")||"null");return !!(s&&(s.isAdmin||s.status==="active"));}catch(e){return false;}}
  function triesUsed(){if(unlimited())return 0;try{return parseInt(window.localStorage.getItem("qbk-quiz-tries")||"0",10)||0;}catch(e){return 0;}}
  function countTry(){if(!unlimited()){try{window.localStorage.setItem("qbk-quiz-tries",String(triesUsed()+1));}catch(e){}}}

  function score() {
    var s = 0;
    for (var i = 0; i < state.answers.length; i++) {
      if (state.answers[i] === QUESTIONS[i].correct) s++;
    }
    return s;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function applyChrome() {
    var t = T[lang];
    document.title = t.docTitle;
    var pairs = [
      ['meta[name="description"]', t.metaDesc],
      ['meta[property="og:description"]', t.metaDesc],
      ['meta[name="twitter:description"]', t.metaDesc],
      ['meta[property="og:title"]', t.docTitle],
      ['meta[name="twitter:title"]', t.docTitle]
    ];
    pairs.forEach(function (p) {
      var m = document.querySelector(p[0]);
      if (m) m.setAttribute("content", p[1]);
    });
    var h = document.getElementById("quizTitle");
    if (h) h.textContent = t.pageTitle;
    var intro = document.getElementById("quizIntro");
    if (intro) intro.textContent = t.intro;
  }

  function render(focusHeading) {
    var t = T[lang];
    root.innerHTML = "";
    var card = el("div", "dev8q-card");
    root.appendChild(card);

    if (!state.started) {
      card.appendChild(el("h3", "dev8q-h", t.startTitle));
      card.appendChild(el("p", "dev8q-text", t.startText));
      if (triesUsed() >= 2) {
        card.appendChild(el("p", "dev8q-text", t.trialEnd));
        var wa = el("a", "btn btn-gold dev8q-main-btn", t.wa);
        wa.href = "https://wa.me/96551795131?text=" + encodeURIComponent(t.waMsg);
        wa.target = "_blank"; wa.rel = "noopener";
        card.appendChild(wa);
      } else {
        var startBtn = el("button", "btn btn-gold dev8q-main-btn", t.start);
        startBtn.type = "button";
        startBtn.addEventListener("click", function () {
          countTry();
          state.started = true;
          render(true);
        });
        card.appendChild(startBtn);
      }
      card.appendChild(el("p", "dev8q-disclaimer", t.disclaimer));
      return;
    }

    if (state.finished) {
      var s = score(), total = QUESTIONS.length;
      card.appendChild(el("h3", "dev8q-h", t.resultTitle));
      var big = el("div", "dev8q-score", t.ofTotal(s, total));
      big.setAttribute("aria-label", t.resultTitle + ": " + t.ofTotal(s, total));
      card.appendChild(big);
      card.appendChild(el("p", "dev8q-text",
        s >= 8 ? t.tierHigh : s >= 5 ? t.tierMid : t.tierLow));
      var actions = el("div", "dev8q-actions");
      var again = el("button", "btn btn-gold", t.restart);
      again.type = "button";
      again.addEventListener("click", function () {
        if (triesUsed() >= 2) { state = { started: false, index: 0, answers: [], finished: false }; render(true); return; }
        countTry();
        state = { started: true, index: 0, answers: [], finished: false };
        render(true);
      });
      actions.appendChild(again);
      var topics = el("a", "btn btn-navy", t.browseTopics);
      topics.href = "topics.html";
      actions.appendChild(topics);
      var faq = el("a", "btn btn-outline-navy", t.browseFaq);
      faq.href = "faq.html";
      actions.appendChild(faq);
      card.appendChild(actions);

      card.appendChild(el("h4", "dev8q-review-h", t.reviewTitle));
      var list = el("ol", "dev8q-review");
      QUESTIONS.forEach(function (item, i) {
        var li = el("li", "dev8q-review-item");
        var ok = state.answers[i] === item.correct;
        li.appendChild(el("p", "dev8q-review-q",
          (ok ? "✓ " : "✗ ") + item.q[lang]));
        li.appendChild(el("p", "dev8q-review-a",
          t.yourAnswer + " " + item.options[lang][state.answers[i]]));
        if (!ok) {
          li.appendChild(el("p", "dev8q-review-a dev8q-review-correct",
            t.correctAnswerIs + " " + item.options[lang][item.correct]));
        }
        li.appendChild(el("p", "dev8q-review-why", item.why[lang]));
        li.appendChild(el("p", "dev8q-src", t.source + ": " + item.src[lang]));
        list.appendChild(li);
      });
      card.appendChild(list);
      card.appendChild(el("p", "dev8q-disclaimer", t.disclaimer));
      if (focusHeading) {
        var rh = card.querySelector(".dev8q-h");
        rh.tabIndex = -1;
        rh.focus();
      }
      return;
    }

    var i = state.index, item = QUESTIONS[i], total = QUESTIONS.length;
    var answered = state.answers.length > i;
    var chosen = answered ? state.answers[i] : -1;

    var meta = el("div", "dev8q-meta");
    meta.appendChild(el("span", "dev8q-dept", item.dept[lang]));
    meta.appendChild(el("span", "dev8q-count", t.questionOf(i + 1, total)));
    if (state.answers.length) {
      meta.appendChild(el("span", "dev8q-sofar",
        t.scoreSoFar(score(), state.answers.length)));
    }
    card.appendChild(meta);

    var barWrap = el("div", "dev8q-progress");
    barWrap.setAttribute("role", "progressbar");
    barWrap.setAttribute("aria-valuemin", "0");
    barWrap.setAttribute("aria-valuemax", String(total));
    barWrap.setAttribute("aria-valuenow", String(state.answers.length));
    barWrap.setAttribute("aria-label", t.questionOf(i + 1, total));
    var bar = el("div", "dev8q-progress-bar");
    bar.style.width = (state.answers.length / total * 100) + "%";
    barWrap.appendChild(bar);
    card.appendChild(barWrap);

    var qh = el("h3", "dev8q-question", item.q[lang]);
    qh.id = "dev8qQuestion";
    card.appendChild(qh);

    var opts = el("div", "dev8q-options");
    opts.setAttribute("role", "group");
    opts.setAttribute("aria-labelledby", "dev8qQuestion");
    item.options[lang].forEach(function (opt, oi) {
      var b = el("button", "dev8q-option");
      b.type = "button";
      var mark = "";
      if (answered && oi === item.correct) { b.classList.add("is-correct"); mark = "✓ "; }
      if (answered && oi === chosen && oi !== item.correct) { b.classList.add("is-wrong"); mark = "✗ "; }
      b.textContent = mark + opt;
      if (answered) {
        b.disabled = true;
        if (oi === item.correct) b.setAttribute("aria-label", opt + " — " + t.correct);
      } else {
        b.addEventListener("click", function () {
          state.answers[i] = oi;
          render(false);
          var fb = root.querySelector(".dev8q-feedback");
          if (fb) fb.focus();
        });
      }
      opts.appendChild(b);
    });
    card.appendChild(opts);

    if (answered) {
      var ok = chosen === item.correct;
      var fb = el("div", "dev8q-feedback " + (ok ? "is-ok" : "is-bad"));
      fb.tabIndex = -1;
      fb.setAttribute("aria-live", "polite");
      fb.appendChild(el("p", "dev8q-feedback-title",
        (ok ? "✓ " : "✗ ") + (ok ? t.correct : t.wrong)));
      if (!ok) {
        fb.appendChild(el("p", "dev8q-feedback-answer",
          t.correctAnswerIs + " " + item.options[lang][item.correct]));
      }
      fb.appendChild(el("p", "dev8q-why-label", t.why));
      fb.appendChild(el("p", "dev8q-why", item.why[lang]));
      fb.appendChild(el("p", "dev8q-src", t.source + ": " + item.src[lang]));
      card.appendChild(fb);

      var nextBtn = el("button", "btn btn-gold dev8q-main-btn",
        i === total - 1 ? t.showResult : t.next);
      nextBtn.type = "button";
      nextBtn.addEventListener("click", function () {
        if (i === total - 1) state.finished = true;
        else state.index = i + 1;
        render(true);
      });
      card.appendChild(nextBtn);
    }

    if (focusHeading) { qh.tabIndex = -1; qh.focus(); }
  }

  applyChrome();
  render(false);

  if (window.MutationObserver) {
    new MutationObserver(function () {
      var l = document.documentElement.lang === "en" ? "en" : "ar";
      if (l !== lang) {
        lang = l;
        applyChrome();
        render(false);
      }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }
})();
