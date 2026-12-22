
      "use strict";

      /* ============ البيانات ============ */
      var ICONS = {
        briefcase: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect x="2" y="7" width="20" height="14" rx="2"/>',
        heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
        gavel: '<path d="m14.5 12.5-8 8a2.12 2.12 0 1 1-3-3l8-8"/><path d="m16 16 6-6"/><path d="m8 8 6-6"/><path d="m9 7 8 8"/><path d="m21 11-8-8"/>',
        scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
        key: '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5"/>',
        landmark: '<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="m12 2 9 5H3z"/>',
        car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
        shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
        gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
        leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
        home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
        building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>',
        fileX: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M12 9v6"/><path d="m9 12 6 6"/>',
        fileText: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
        eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
        download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
        lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
        clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
        coins: '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
        arrow: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
        qmark: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
        chev: '<path d="m6 9 6 6 6-6"/>',
        activity: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
        plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>'
      };
      function icon(name, cls){
        return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>';
      }

      var DEPARTMENTS = [
        { id:"labor",   name:"قانون العمل",        nameEn:"Labour Law",          icon:"briefcase", desc:"حقوق العامل وصاحب العمل، الإجازات، مكافأة نهاية الخدمة، والفصل التعسفي.", descEn:"Employee and employer rights, leave, end-of-service benefits, and unfair dismissal.", keys:"عمل عامل موظف راتب إجازة نهاية خدمة فصل شركة وظيفة", keysEn:"labour labor work employee salary leave end of service dismissal company job" },
        { id:"family",  name:"الأحوال الشخصية",     nameEn:"Personal Status",     icon:"heart",     desc:"الزواج والطلاق والحضانة والنفقات والميراث، بأسلوب واضح يراعي خصوصية الأسرة.", descEn:"Marriage, divorce, custody, alimony and inheritance — explained clearly, with respect for family privacy.", keys:"أحوال شخصية أسرة زواج طلاق حضانة نفقة ميراث خلع", keysEn:"personal status family marriage divorce custody alimony inheritance khula" },
        { id:"criminal",name:"القانون الجزائي",     nameEn:"Criminal Law",        icon:"gavel",     desc:"الجرائم والعقوبات وإجراءات التحقيق والمحاكمة، ومتى يكون الصلح جائزًا.", descEn:"Crimes, penalties, investigation and trial procedures, and when reconciliation is allowed.", keys:"جزائي جنائي جريمة عقوبة جنحة جناية تحقيق محاكمة صلح", keysEn:"criminal crime penalty misdemeanour felony investigation trial reconciliation" },
        { id:"civil",   name:"القانون المدني",       nameEn:"Civil Law",           icon:"scale",     desc:"المسؤولية والتعويض والالتزامات بين الأفراد، وأساس أغلب المنازعات اليومية.", descEn:"Liability, compensation and obligations between individuals — the basis of most everyday disputes.", keys:"مدني تعويض مسؤولية التزام ضرر مطالبة", keysEn:"civil compensation liability obligation damage claim" },
        { id:"rent",    name:"الإيجارات",           nameEn:"Rentals",             icon:"key",       desc:"عقود الإيجار، الأجرة، الإخلاء، وحقوق المؤجر والمستأجر في السكني والتجاري.", descEn:"Lease contracts, rent, eviction, and the rights of landlords and tenants in residential and commercial property.", keys:"إيجار إيجارات مؤجر مستأجر إخلاء أجرة عقد سكن", keysEn:"rent rental lease landlord tenant eviction contract housing" },
        { id:"litig",   name:"التقاضي",             nameEn:"Litigation",          icon:"landmark",  desc:"رفع الدعاوى ودرجات المحاكم والطعن بالتمييز، وخطوات قضيتك من أول جلسة.", descEn:"Filing lawsuits, court levels and cassation appeals — your case step by step, from the first hearing.", keys:"تقاضي دعوى محكمة تمييز طعن استئناف جلسة قضية حكم", keysEn:"litigation lawsuit court cassation appeal hearing case judgment" },
        { id:"traffic", name:"قانون المرور",        nameEn:"Traffic Law",         icon:"car",       desc:"المخالفات والغرامات والنقاط، وحوادث الطرق، ومواقف ذوي الإعاقة.", descEn:"Violations, fines and points, road accidents, and parking spaces for people with disabilities.", keys:"مرور مخالفة غرامة سيارة رخصة حادث نقاط سير طريق", keysEn:"traffic violation fine car licence license accident points road parking" },
        { id:"consumer",name:"حماية المستهلك",      nameEn:"Consumer Protection", icon:"shield",    desc:"حقوقك عند الشراء: السلعة المعيبة، الاستبدال والاسترجاع، والغش التجاري.", descEn:"Your rights when buying: defective goods, exchange and returns, and commercial fraud.", keys:"مستهلك حماية شراء سلعة معيبة استرجاع استبدال غش تجاري ضمان", keysEn:"consumer protection purchase defective goods return exchange fraud warranty" },
        { id:"donations",name:"التبرعات",           nameEn:"Donations",           icon:"gift",      desc:"ضوابط جمع التبرعات والعمل الخيري، والتراخيص اللازمة، ومخالفة الجمع بدون ترخيص.", descEn:"Rules for collecting donations and charitable work, the licences required, and the offence of unlicensed collection.", keys:"تبرعات تبرع خيري جمع مال ترخيص صدقة", keysEn:"donations donation charity fundraising licence license" },
        { id:"cheques", name:"الشيكات",             nameEn:"Cheques",             icon:"fileX",     desc:"الشيك بدون رصيد، إجراءات الشكوى، والفرق بين الطريق الجزائي والمدني.", descEn:"Bounced cheques, complaint procedures, and the difference between the criminal and civil routes.", keys:"شيك شيكات رصيد بنك كمبيالة بدون رصيد", keysEn:"cheque check bounced bank insufficient funds" },
        { id:"contracts",name:"العقود",             nameEn:"Contracts",           icon:"fileText",  desc:"صياغة العقود ومراجعتها، الشروط الجزائية، وفسخ العقد والتعويض عنه.", descEn:"Drafting and reviewing contracts, penalty clauses, termination and compensation.", keys:"عقد عقود اتفاق شرط جزائي فسخ توقيع التزام", keysEn:"contract contracts agreement penalty clause termination signature obligation" },
        { id:"debts",   name:"الديون",              nameEn:"Debts",               icon:"coins",     desc:"تحصيل الديون، أوامر الأداء، الحجز والتنفيذ، ومنع السفر وضبط وإحضار المدين.", descEn:"Debt collection, payment orders, seizure and enforcement, travel bans and arrest of the debtor.", keys:"دين ديون مدين دائن تحصيل تنفيذ حجز منع سفر سداد قرض", keysEn:"debt debts debtor creditor collection enforcement seizure travel ban loan" },
        { id:"environment", name:"حماية البيئة",    nameEn:"Environmental Protection", icon:"leaf",  desc:"حظر التدخين في الأماكن العامة، والتلوث، والغرامات المقررة في قانون حماية البيئة.", descEn:"The smoking ban in public places, pollution, and the fines set by the Environmental Protection Law.", keys:"بيئة تدخين تلوث غرامة مول أماكن عامة دخان", keysEn:"environment smoking pollution fine mall public places smoke" },
        { id:"residence", name:"الإقامة",            nameEn:"Residence",            icon:"home",     desc:"إقامة الأجانب: الدخول والإقامة والتراخيص، والإبلاغ عن المواليد والنزلاء، والغرامات والصلح.", descEn:"Foreigners' residence: entry, stay and permits, reporting newborns and guests, fines and reconciliation.", keys:"إقامة أجنبي مولود جواز ترخيص إقامة بلاغ الداخلية", keysEn:"residence foreigner newborn passport permit stay report interior" },
        { id:"municipality", name:"البلدية",           nameEn:"Municipality",         icon:"building", desc:"تراخيص البناء ومخالفات البلدية: البناء بدون ترخيص، وتجاوز الأدوار والمساحات، والغرامات والإزالة.", descEn:"Building licences and municipal violations: building without a licence, exceeding floors or areas, fines and removal.", keys:"بلدية بناء ترخيص رخصة مخالفة دور مساحة إزالة غرامة", keysEn:"municipality building licence license violation floor area removal fine" },
        { id:"health", name:"الصحة وحقوق المرضى",   nameEn:"Health & Patients' Rights", icon:"activity", desc:"حقوق المريض: الملف الطبي والتقارير والتحاليل، والموافقة المستنيرة، والمسؤولية الطبية.", descEn:"Patients' rights: medical files, reports and test results, informed consent, and medical liability.", keys:"صحة مريض طبي تقرير تحاليل مستشفى علاج حقوق المرضى", keysEn:"health patient medical report tests hospital treatment patients rights" },
        { id:"aviation", name:"الطيران والنقل الجوي", nameEn:"Aviation & Air Transport", icon:"plane",   desc:"حقوق المسافر جوًا: تأخر الرحلات والتعويض، واتفاقية مونتريال، والشكاوى.", descEn:"Air passengers' rights: flight delays and compensation, the Montreal Convention, and complaints.", keys:"طيران رحلة سفر مطار تأخير تعويض مونتريال ناقل", keysEn:"aviation flight travel airport delay compensation Montreal carrier" }
      ];

      var FAQS = [
        { dept:"labor", q:"ما نص المادة 61 من قانون العمل في القطاع الأهلي؟",
          a:"نص المادة 61 من القانون رقم 6 لسنة 2010 بشأن العمل في القطاع الأهلي، وعنوانها «دفع الأجور أثناء الإغلاق»: «يلتزم صاحب العمل بدفع أجور عماله خلال فترة الإغلاق إذا تعمد إغلاق المنشأة لإجبار العمال على الرضوخ والإذعان لمطالبه، كما يلتزم بدفع أجور عماله طوال فترة تعطيل المنشأة كليًا أو جزئيًا لأي سبب آخر لا دخل للعمال فيه، طالما رغب صاحب العمل في استمرار عملهم لديه». ببساطة: إذا كان الإغلاق متعمدًا للضغط على العمال، أو كان التعطيل لسبب لا دخل للعمال فيه وصاحب العمل يرغب في استمرارهم — فالأجر مستحق كاملًا طوال فترة الإغلاق أو التعطيل. وهي مادة مستحدثة في قانون 2010 ولم تكن موجودة في قانون العمل القديم.",
          qEn:"What does Article 61 of the Private Sector Labour Law say?",
          aEn:"Article 61 of Law No. 6 of 2010 on Labour in the Private Sector, titled “Payment of Wages During Closure”, provides: “The employer shall pay its workers' wages during the period of closure if it deliberately closes the establishment to force the workers to submit and comply with its demands. The employer shall also pay its workers' wages throughout the period during which the establishment is wholly or partially suspended for any other reason beyond the workers' control, as long as the employer wishes them to remain in its employment.” In simple terms: if the closure is a deliberate act to pressure the workers, or the suspension is for a reason beyond their control and the employer wishes to retain them, wages remain payable in full throughout the closure or suspension. This article was newly introduced by the 2010 law and did not exist in the previous labour law." },
        { dept:"labor", q:"هل يحق لصاحب العمل فصلي بدون سبب؟",
          a:"قانون العمل الكويتي نظّم إنهاء عقد العمل، وفرّق بين العقد محدد المدة وغير محدد المدة، واشترط الإخطار المسبق في حالات معينة، وأعطى العامل حق المطالبة بمستحقاته ومكافأة نهاية الخدمة. إذا حصل فصل مفاجئ بدون إخطار أو سبب مشروع، راجع تفاصيل عقدك وتاريخ التحاقك قبل أي خطوة، لأن الحساب يختلف من حالة لأخرى.",
          qEn:"Can my employer fire me without a reason?",
          aEn:"Kuwaiti labour law regulates the termination of employment contracts: it distinguishes between fixed-term and open-ended contracts, requires prior notice in certain cases, and gives the employee the right to claim their dues and end-of-service benefits. If you are dismissed suddenly without notice or a lawful reason, review your contract details and joining date before taking any step, because the calculation differs from one case to another." },
        { dept:"labor", q:"شلون تُحسب مكافأة نهاية الخدمة؟",
          a:"المكافأة تُحسب على أساس الأجر الشامل ومدة الخدمة، وتختلف طريقة الحساب بين العامل بالأجر الشهري والعامل بالأجر اليومي أو بالقطعة، كما تتأثر بسبب انتهاء العقد: استقالة أم إنهاء من صاحب العمل. عشان جذي أي رقم تسمعه بدون معرفة راتبك ومدة خدمتك وسبب تركك للعمل يكون تقريبيًا فقط.",
          qEn:"How is the end-of-service benefit calculated?",
          aEn:"The benefit is calculated on the basis of your total salary and length of service, and the method differs between monthly-paid employees and daily or piece-rate workers. It is also affected by how the contract ended — resignation or termination by the employer. That is why any figure you hear without knowing your salary, your service period and your reason for leaving is only approximate." },
        { dept:"labor", q:"مات قريبي، كم يوم إجازة لي؟",
          a:"تنص المادة 77 من قانون العمل في القطاع الأهلي (القانون رقم 6 لسنة 2010) على: «للعامل في حالة وفاة أحد أقاربه من الدرجة الأولى أو الثانية الحق في إجازة بأجر كامل مدتها ثلاثة أيام. وللمرأة العاملة المسلمة التي يتوفى زوجها الحق في إجازة عدة بأجر كامل لمدة أربعة أشهر وعشرة أيام من تاريخ الوفاة، على ألا تمارس أي عمل لدى الغير طوال فترة الإجازة وتنظم شروط منح هذه الإجازة بقرار من الوزير. وتمنح المرأة العاملة غير المسلمة المتوفى عنها زوجها إجازة لمدة واحد وعشرين يوما مدفوعة الراتب.» ببساطة: إذا توفي قريب لك من الدرجة الأولى أو الثانية لك 3 أيام إجازة بأجر كامل. وإذا توفي زوج العاملة المسلمة فلها إجازة عدة 4 أشهر و10 أيام بأجر كامل بشرط ألا تعمل لدى الغير خلالها، أما غير المسلمة فلها 21 يومًا.",
          qEn:"A relative of mine died — how many days' leave do I get?",
          aEn:"Article 77 of the Private Sector Labour Law (Law No. 6 of 2010) provides: “An employee, upon the death of a first- or second-degree relative, is entitled to leave with full pay for three days. A Muslim female employee whose husband dies is entitled to iddah leave with full pay for four months and ten days from the date of death, provided she does not work for another employer during the leave; the conditions for granting this leave are regulated by a ministerial decision. A non-Muslim female employee whose husband dies is granted leave of twenty-one days with pay.” In simple terms: If a first- or second-degree relative dies, you get 3 days' fully paid leave. A Muslim working widow gets 4 months and 10 days' paid iddah leave (and must not work elsewhere during it); a non-Muslim working widow gets 21 paid days." },
        { dept:"labor", q:"إجازة الحج، هل هي حق للعامل؟",
          a:"نعم. تنص المادة 76 من قانون العمل في القطاع الأهلي (القانون رقم 6 لسنة 2010) على: «للعامل الذي أمضى سنتين متصلتين في خدمة صاحب العمل الحق في إجازة مدفوعة الأجر مدتها واحد وعشرون يوما لأداء فريضة الحج شريطة ألا يكون قد أدى الفريضة قبل ذلك.» ببساطة: إذا كملت سنتين متصلتين عند نفس صاحب العمل وما حجيت من قبل، لك إجازة حج 21 يوم مدفوعة الأجر، مرة واحدة طول خدمتك.",
          qEn:"Is Hajj leave a right of the employee?",
          aEn:"Yes. Article 76 of the Private Sector Labour Law (Law No. 6 of 2010) provides: “An employee who has completed two consecutive years in the service of the employer is entitled to paid leave of twenty-one days to perform the Hajj pilgrimage, provided he has not performed the pilgrimage before.” In simple terms: After two continuous years with the same employer, and if you have never performed Hajj, you get 21 days' paid leave for Hajj — once during your service." },
        { dept:"labor", q:"اشتغلت في إجازة رسمية، شنو حقي؟",
          a:"تنص المادة 68 من قانون العمل في القطاع الأهلي (القانون رقم 6 لسنة 2010) على أن الإجازات الرسمية المقررة للعامل بأجر كامل هي: يوم رأس السنة الهجرية يوم واحد، يوم الإسراء والمعراج يوم واحد، عيد الفطر السعيد ثلاثة أيام، وقفة عيد الأضحى المبارك يوم واحد، عيد الأضحى المبارك ثلاثة أيام، المولد النبوي الشريف يوم واحد، اليوم الوطني 25 فبراير يوم واحد، يوم التحرير 26 فبراير يوم واحد، ويوم رأس السنة الميلادية يوم واحد. وإذا استدعت ظروف العمل تشغيل العامل في أحد هذه الأيام قرر له أجر مضاعف عنه مع تعويضه بيوم بديل. ببساطة: إذا شغّلك صاحب العمل في إجازة رسمية، لك أجر مضاعف عن ذلك اليوم مع يوم بديل.",
          qEn:"I worked on an official holiday — what am I entitled to?",
          aEn:"Article 68 of the Private Sector Labour Law (Law No. 6 of 2010) provides that the official holidays prescribed for the employee with full pay are: one day for the Hijri New Year; one day for Isra and Mi'raj; three days for Eid Al-Fitr; one day for the Day of Arafat; three days for Eid Al-Adha; one day for the Prophet's Birthday; one day for National Day (25 February); one day for Liberation Day (26 February); and one day for the Gregorian New Year. If work circumstances require the employee to work on any of these days, he shall be granted double pay for it plus a replacement day off. In simple terms: if you are made to work on an official holiday, you get double pay for that day plus a replacement day off." },
        { dept:"labor", q:"هل يحق لصاحب العمل أن يمتنع عن دفع مستحقات العامل؟",
          a:"لا. تنص المادة 19 من المرسوم بقانون رقم 114 لسنة 2024 في شأن إقامة الأجانب على: «يحظر على صاحب العمل أو مستقدم الأجنبي تشغيله في غير غرض استقدامه، أو تمكينه أو تسهيل عمله لدى الغير من دون ترخيص من وزارة الداخلية أو الامتناع دون وجه حق عن سداد مستحقاته. ويحظر على الأجنبي العمل لدى الغير من دون إذن من جهة عمله الحكومية أو من الجهات المختصة. وفي جميع الأحوال، يحظر على الغير إيواء أو استخدام الأجنبي سواء كانت إقامته سارية أو منتهية، كما يحظر عليه إسكانه إذا لم تكن له إقامة صالحة في البلاد.» ببساطة: صاحب العمل ما يقدر يشغّلك بغير الشغل اللي جابك عشانه، ولا يخليك تشتغل عند غيره بدون ترخيص، ولا يمتنع عن دفع مستحقاتك بدون وجه حق. وأنت كعامل ما تشتغل عند غير كفيلك بدون إذن.",
          qEn:"May an employer withhold a worker's entitlements?",
          aEn:"No. Article 19 of Decree-Law No. 114 of 2024 on the Residence of Foreigners provides: “It is prohibited for the employer or the recruiter of a foreigner to employ him for a purpose other than that for which he was recruited, or to enable or facilitate his work for others without a licence from the Ministry of Interior, or to refrain without right from paying his entitlements. It is prohibited for the foreigner to work for others without permission from his government employer or from the competent authorities. In all cases, it is prohibited for others to shelter or employ a foreigner, whether his residence is valid or expired, and to house him if he has no valid residence in the country.” In simple terms: Your employer may not make you work in a job other than the one you were recruited for, let you work for someone else without a licence, or withhold your entitlements without right. And as a worker, you may not work for anyone other than your sponsor without permission." },
        { dept:"family", q:"ما هي إجراءات رفع دعوى طلاق أو حضانة؟",
          a:"دعاوى الأحوال الشخصية تُرفع أمام محكمة الأسرة، وتبدأ عادة بمحاولة الصلح الأسري قبل نظر النزاع. الحضانة تُقدَّر دائمًا بمصلحة المحضون أولًا، والنفقة تُقدَّر حسب دخل المنفق وحاجة المنفق عليه. الأوراق المطلوبة تختلف حسب نوع الدعوى، فالأفضل تجهيز عقد الزواج وشهادات ميلاد الأبناء وإثبات الدخل من البداية.",
          qEn:"What are the procedures for filing a divorce or custody case?",
          aEn:"Personal status cases are filed before the Family Court and usually begin with an attempt at family reconciliation before the dispute is heard. Custody is always decided with the child's best interest first, and alimony is assessed according to the payer's income and the recipient's needs. The required documents vary by case type, so it is best to prepare the marriage contract, the children's birth certificates and proof of income from the start." },
        { dept:"criminal", q:"ما الفرق بين الجنحة والجناية؟",
          a:"الفرق الأساسي في جسامة الجريمة والعقوبة المقررة لها: الجنايات أشد وتكون عقوبتها أغلظ وتصل للإعدام أو الحبس المؤبد أو المؤقت، أما الجنح فعقوبتها أخف. التكييف القانوني للواقعة — جناية أم جنحة — يحدد المحكمة المختصة وإجراءات المحاكمة، ويُبنى على نص المادة التي تنطبق على الفعل.",
          qEn:"What is the difference between a misdemeanour and a felony?",
          aEn:"The main difference lies in the seriousness of the crime and its prescribed penalty: felonies are more serious and carry heavier penalties, up to death or life or fixed-term imprisonment, while misdemeanours carry lighter penalties. The legal classification of the act — felony or misdemeanour — determines the competent court and the trial procedures, and is based on the article of law that applies to the act." },
        { dept:"criminal", q:"فتحت جوال أحد بدون إذنه، شنو العقوبة؟",
          a:"هذه جريمة «الدخول غير المشروع» في المادة 2 من القانون رقم 63 لسنة 2015 في شأن مكافحة جرائم تقنية المعلومات: «يعاقب بالحبس مدة لا تجاوز ستة أشهر وبغرامة لا تقل عن خمسمائة دينار ولا تجاوز ألفي دينار أو بإحدى هاتين العقوبتين، كل من ارتكب دخولا غير مشروع إلى جهاز حاسب آلي أو إلى نظامه أو إلى نظام معالجة إلكترونية للبيانات أو إلى نظام إلكتروني مؤتمت أو إلى شبكة معلوماتية.» وتتشدد العقوبة إذا ترتب على الدخول إلغاء أو حذف أو إتلاف أو إفشاء أو تغيير بيانات (لحد سنتين وغرامة لحد 5000 دينار)، أو كانت البيانات شخصية (لحد ثلاث سنوات وغرامة لحد 10000 دينار)، أو ارتُكبت الجريمة أثناء أو بسبب تأدية الوظيفة (لحد خمس سنوات وغرامة لحد 20000 دينار). والدخول غير المشروع بحسب المادة 1 هو النفاذ المتعمد غير المشروع لأجهزة وأنظمة الحاسب الآلي أو لنظام معلوماتي أو شبكة معلوماتية أو موقع إلكتروني من خلال اختراق وسائل وإجراءات الحماية لها بشكل جزئي أو كلي لأي غرض كان بدون تفويض في ذلك أو بالتجاوز للتفويض الممنوح.",
          qEn:"I opened someone's phone without permission — what is the punishment?",
          aEn:"This is the crime of “unlawful access” under Article 2 of Law No. 63 of 2015 on Combating Information Technology Crimes: “Whoever commits unlawful access to a computer, its system, an electronic data-processing system, an automated electronic system or an information network shall be punished with imprisonment for no more than six months and a fine of no less than five hundred dinars and no more than two thousand dinars, or either penalty.” The punishment is heavier if the access results in the cancellation, deletion, damage, disclosure, alteration or republication of data (up to two years and a fine of up to 5,000 dinars), if the data is personal (up to three years and a fine of up to 10,000 dinars), or if the offence is committed during or by reason of performing one's job (up to five years and a fine of up to 20,000 dinars). Under Article 1, unlawful access means deliberate unlawful access to computer devices and systems, an information system, an information network or a website, by breaching their protection means and procedures, in whole or in part, for any purpose, without authorization or in excess of the authorization granted." },
        { dept:"civil", q:"متى أستحق تعويضًا عن ضرر لحق بي؟",
          a:"التعويض في القانون المدني يقوم على ثلاثة أركان: خطأ، وضرر، وعلاقة سببية بينهما. إذا توافرت الأركان الثلاثة وثبتت، يحق للمتضرر المطالبة بالتعويض عن الضرر المادي، وفي حالات معينة عن الضرر الأدبي أيضًا. إثبات الضرر بالمستندات والتقارير هو نصف القضية، فاحتفظ بكل ما يوثق ما حدث.",
          qEn:"When am I entitled to compensation for harm I suffered?",
          aEn:"Compensation in civil law rests on three elements: fault, damage, and a causal link between them. If all three elements are established, the injured party may claim compensation for material damage and, in certain cases, for moral damage as well. Proving the damage with documents and reports is half the case, so keep everything that documents what happened." },
        { dept:"rent", q:"هل يحق للمؤجر إخلائي قبل انتهاء عقد الإيجار؟",
          a:"الأصل أن العقد شريعة المتعاقدين، فلا يجوز الإخلاء قبل نهاية المدة إلا بأسباب حددها قانون الإيجارات، مثل التأخر في سداد الأجرة أو استعمال العين في غير الغرض المتفق عليه أو التأجير من الباطن بدون إذن. وبالمقابل، للمستأجر حقوق عند امتناع المؤجر عن الصيانة الضرورية. راجع بند الإخلاء في عقدك أولًا.",
          qEn:"Can the landlord evict me before my lease ends?",
          aEn:"As a rule, the contract is binding on both parties, so eviction before the end of the term is only allowed for reasons set out in the Rent Law — such as late payment of rent, using the property for a purpose other than the one agreed, or subletting without permission. In return, the tenant has rights if the landlord refuses to carry out necessary maintenance. Review the eviction clause in your contract first." },
        { dept:"rent", q:"أدير شققًا مفروشة للإيجار، شنو المطلوب مني عند نزول أجنبي أو مغادرته؟",
          a:"تنص المادة 8 من المرسوم بقانون رقم 114 لسنة 2024 في شأن إقامة الأجانب على: «يجب على مديري الفنادق والمساكن المفروشة المعدة للإيجار إبلاغ الجهة المختصة في وزارة الداخلية عن الأجانب الذين ينزلون في منشآتهم أو يغادرونها خلال أربعة وعشرين ساعة من وقت نزولهم أو مغادرتهم، وأن يحتفظوا بالدفاتر والسجلات المتعلقة بإقامتهم فيها.» والعقوبة في المادة 27: «يعاقب بالحبس مدة لا تزيد على ثلاثة أشهر والغرامة التي لا تقل عن 200 دينار ولا تزيد على 400 دينار أو بإحدى هاتين العقوبتين، كل من يخالف أحكام أي من المواد (5)، (7 فقرة 2)، (8) من هذا المرسوم بقانون.» ببساطة: إذا تدير شققًا مفروشة للإيجار، لازم تبلغ الداخلية عن أي أجنبي ينزل عندك أو يغادر خلال 24 ساعة، وتحتفظ بالسجلات، والمخالفة عقوبتها حبس لحد 3 أشهر وغرامة من 200 إلى 400 دينار.",
          qEn:"I run furnished flats for rent — what must I do when a foreigner checks in or leaves?",
          aEn:"Article 8 of Decree-Law No. 114 of 2024 on the Residence of Foreigners provides: “Managers of hotels and furnished accommodations intended for rent must notify the competent authority at the Ministry of Interior of foreigners who check in to or leave their establishments within twenty-four hours of their arrival or departure, and must keep the books and records relating to their stay therein.” The penalty under Article 27: “Whoever violates the provisions of any of Articles (5), (7 para. 2) or (8) of this Decree-Law shall be punished with imprisonment for no more than three months and a fine of no less than 200 dinars and no more than 400 dinars, or either penalty.” In simple terms: If you run furnished flats for rent, you must report any foreign guest's arrival or departure to the Ministry of Interior within 24 hours and keep the records. Violating this carries up to 3 months' imprisonment and a fine of 200 to 400 dinars." },
        { dept:"litig", q:"ما هو الطعن بالتمييز ومتى يُستخدم؟",
          a:"التمييز هو آخر درجات الطعن، ويُنظر أمام محكمة التمييز، ولا يبحث وقائع الدعوى من جديد، بل يراقب سلامة تطبيق القانون وصحة الإجراءات في الحكم. له مواعيد صارمة تبدأ من تاريخ النطق بالحكم أو إعلانه، وفوات الميعاد يعني سقوط الحق في الطعن، فلا تؤجل مراجعة الحكم الصادر ضدك.",
          qEn:"What is a cassation appeal and when is it used?",
          aEn:"Cassation is the final level of appeal, heard before the Court of Cassation. It does not re-examine the facts of the case; it reviews the sound application of the law and the validity of the procedures in the judgment. It has strict deadlines that start from the date the judgment is pronounced or served, and missing the deadline means losing the right to appeal — so do not delay reviewing a judgment issued against you." },
        { dept:"traffic", q:"ما عقوبة الوقوف في مواقف ذوي الإعاقة؟",
          a:"الوقوف في المواقف المخصصة لذوي الإعاقة مخالفة مرورية تناولناها في أحد أحدث منشوراتنا على الصفحة، مع بيان العقوبة المقررة ومتى يجوز الصلح فيها. ولأن أرقام الغرامات ونقاط المخالفات تُحدَّث بقرارات، تابع المنشور المخصص لهذا الموضوع على فيسبوك وتيك توك لتصلك المعلومة بنص المادة كما هي.",
          qEn:"What is the penalty for parking in spaces for people with disabilities?",
          aEn:"Parking in spaces reserved for people with disabilities is a traffic violation we covered in one of our latest posts, including the prescribed penalty and when reconciliation is allowed. Because fine amounts and violation points are updated by official decisions, follow the dedicated post on Facebook and TikTok to get the information with the exact text of the article." },
        { dept:"traffic", q:"سيارتي معطلة بالشارع، كم المدة المسموحة؟",
          a:"تنص المادة 12 من لائحة إدارة النفايات البلدية والنظافة العامة (القرار الوزاري 354 لسنة 2023) على: «يحظر على أصحاب المركبات المهملة والمعطوبة والقوارب البحرية والبيوت والشاليهات الجاهزة والمتنقلة وما شابهها تركها في الشوارع وعلى الأرصفة وفي الساحات والميادين العامة المفتوحة.» ببساطة: ما يصير تترك سيارتك المعطلة بالشارع؛ البلدية تلصق عليها ملصق وتمهلك 48 ساعة قبل سحبها — وهذه المهلة من شرح المنشور نفسه.",
          qEn:"My car broke down in the street — how long may I leave it?",
          aEn:"Article 12 of the Municipal Waste Management and Public Cleanliness Regulation (Ministerial Decision No. 354 of 2023) provides: “Owners of neglected and broken-down vehicles, boats, ready-made and mobile houses, chalets and the like are prohibited from leaving them in streets, on pavements, or in open public squares and plazas.” In simple terms: You may not leave a broken-down car in the street; the municipality puts a notice on it and gives 48 hours before towing it away (the 48-hour period is as explained in the post)." },
        { dept:"consumer", q:"اشتريت سلعة وطلعت معيبة، شنو حقوقي؟",
          a:"قانون حماية المستهلك أعطاك حق الاستبدال أو الاسترجاع أو الإصلاح إذا ظهر عيب في السلعة خلال فترة الضمان، وألزم المورّد بضمان جودة المنتج ومطابقته للمواصفات. احتفظ بالفاتورة دائمًا، وقدّم شكواك أولًا للمحل، وإذا لم تُحل، فإدارة حماية المستهلك هي الجهة المختصة باستقبال الشكاوى.",
          qEn:"I bought a product and it turned out defective — what are my rights?",
          aEn:"The Consumer Protection Law gives you the right to exchange, return or repair the product if a defect appears during the warranty period, and obliges the supplier to guarantee the product's quality and conformity with specifications. Always keep the invoice, file your complaint with the shop first, and if it is not resolved, the Consumer Protection Department is the authority that receives complaints." },
        { dept:"consumer", q:"شفت تخفيضات وشكيت أن السعر قبل التخفيض مو حقيقي، شنو حقي؟",
          a:"تنص المادة 13 من القانون رقم 39 لسنة 2014 بشأن حماية المستهلك على: «على المزود عند عرض السلع وضع السعر على كل سلعة بشكل واضح ومباشر، ويقع هذا الالتزام على مقدم الخدمة ببيان مقابل الخدمة التي يقدمها للمستهلك. ولا يجوز بأي حال من الأحوال إجراء أية تخفيضات مؤقتة أو عروض خاصة على أسعار السلع المعروضة للجمهور إلا بترخيص من وزارة التجارة والصناعة. ويحظر بث أي إعلانات تجارية عن هذه التخفيضات أو العروض الخاصة بغير الترخيص المشار إليه في الفقرة السابقة وبصورة مضللة للمستهلك أو على وجه ينافي الحقيقة، وتوضح اللائحة التنفيذية الإجراءات المنظمة لفترة العروض المجانية والتخفيضات.» ببساطة: التاجر لازم يحط السعر واضحًا على كل سلعة، وما يسوي تخفيضات أو عروضًا خاصة إلا بترخيص من وزارة التجارة والصناعة، وما يعلن عنها بصورة مضللة أو مخالفة للحقيقة. وإذا شكيت أن السعر قبل التخفيض مو حقيقي، تقدر تبلغ إدارة حماية المستهلك.",
          qEn:"I saw discounts and suspect the pre-discount price is not real — what are my rights?",
          aEn:"Article 13 of Law No. 39 of 2014 on Consumer Protection provides: “The supplier, when displaying goods, must place the price on each item clearly and directly, and a service provider bears the same duty to state the price of the service he provides to the consumer. Under no circumstances may any temporary discounts or special offers be made on the prices of goods displayed to the public except with a licence from the Ministry of Commerce and Industry. It is prohibited to broadcast any commercial advertisements about such discounts or special offers without the licence referred to in the preceding paragraph, in a manner misleading to the consumer or contrary to the truth; the Executive Regulation sets out the procedures governing free-offer and discount periods.” In simple terms: A trader must display the price clearly on every item and may not run discounts or special offers without a licence from the Ministry of Commerce and Industry, nor advertise them in a misleading way. If you suspect the pre-discount price is not real, you can report it to the Consumer Protection Department." },
        { dept:"donations", q:"هل يجوز جمع التبرعات بدون ترخيص؟",
          a:"جمع التبرعات في الكويت منظم بقانون، ولا يجوز جمع المال من الجمهور لأغراض خيرية إلا بترخيص من الجهة المختصة ووفق الضوابط المقررة، سواء كان الجمع نقدًا أو عبر روابط إلكترونية. الجمع بدون ترخيص يعرّض القائمين عليه للمساءلة، فإذا أردت إطلاق حملة خيرية ابدأ من الترخيص أولًا.",
          qEn:"Is it allowed to collect donations without a licence?",
          aEn:"Collecting donations in Kuwait is regulated by law: raising money from the public for charitable purposes is only allowed with a licence from the competent authority and in accordance with the prescribed rules, whether the collection is in cash or through electronic links. Unlicensed collection exposes those behind it to liability, so if you want to launch a charitable campaign, start with the licence." },
        { dept:"donations", q:"ما نص المادة 21 من قانون تنظيم العمل الخيري؟",
          a:"تنص المادة 21 من المرسوم بقانون رقم 87 لسنة 2026 بإصدار قانون تنظيم العمل الخيري والإنساني على: «يحظر على الأشخاص إقامة حملات جمع التبرعات إلا بعد الحصول على ترخيص، ويستثنى من ذلك الأشخاص الاعتبارية الحكومية، مع موافقة وزارة الخارجية في حال كانت تلك الحملات لتمويل أنشطة العمل الخيري والإنساني خارج الدولة.» ببساطة: ما يصير تجمع تبرعات — حتى لو النية طيبة وحتى لو عن طريق السوشيال ميديا — إلا بعد ما تأخذ ترخيصًا من المركز الوطني للعمل الخيري والإنساني. الجهات الحكومية مستثناة، وحملات الخارج تحتاج موافقة وزارة الخارجية.",
          qEn:"What does Article 21 of the Charitable Work Regulation Law say?",
          aEn:"Article 21 of Decree-Law No. 87 of 2026 issuing the Law Regulating Charitable and Humanitarian Work provides: “Persons are prohibited from running donation-collection campaigns except after obtaining a licence, with the exception of government legal persons, and with the approval of the Ministry of Foreign Affairs where such campaigns fund charitable and humanitarian activities outside the country.” In simple terms: You may not collect donations — even with good intentions, even via social media — without first obtaining a licence from the National Center for Charitable and Humanitarian Work. Government entities are exempt, and campaigns abroad need Foreign Ministry approval." },
        { dept:"cheques", q:"استلمت شيكًا بدون رصيد، شنو أسوي؟",
          a:"أول خطوة: احصل على إفادة من البنك بعدم وجود رصيد أو عدم كفايته، لأنها مستند أساسي. بعدها أمامك طريق جزائي بتقديم شكوى شيك بدون رصيد خلال المدة القانونية، وطريق مدني بالمطالبة بقيمة الشيك. المدد هنا قصيرة وحاسمة، فلا تنتظر ولا تكتفِ بالوعود الشفوية من مصدر الشيك.",
          qEn:"I received a cheque with insufficient funds — what should I do?",
          aEn:"First step: obtain a statement from the bank confirming that there are no funds, or insufficient funds, as it is an essential document. Then you have a criminal route — filing a bounced-cheque complaint within the legal period — and a civil route claiming the value of the cheque. The deadlines here are short and decisive, so do not wait and do not settle for verbal promises from the cheque's issuer." },
        { dept:"contracts", q:"شنو يعني الشرط الجزائي في العقد؟",
          a:"الشرط الجزائي هو اتفاق مسبق بين الطرفين على مبلغ تعويض محدد يُدفع إذا أخلّ أحدهما بالتزامه أو تأخر في تنفيذه، بدل إثبات الضرر الفعلي لاحقًا. وللمحكمة سلطة في تعديله إذا كان مبالغًا فيه أو إذا نُفذ الالتزام جزئيًا. عشان جذي صياغة هذا البند بدقة عند توقيع العقد تحميك عند النزاع.",
          qEn:"What does a penalty clause in a contract mean?",
          aEn:"A penalty clause is a prior agreement between the parties on a fixed amount of compensation to be paid if one of them breaches their obligation or delays its performance, instead of proving the actual damage later. The court has the power to adjust it if it is excessive or if the obligation was partially performed. That is why drafting this clause precisely when signing the contract protects you when a dispute arises." },
        { dept:"debts", q:"لي مبلغ عند شخص ويماطل، شلون أحصّله؟",
          a:"ابدأ بمطالبة موثقة كتابيًا تحفظ حقك وتثبت المماطلة، وإذا لم يستجب فالطريق القانوني يبدأ غالبًا بأمر أداء إذا كان الدين ثابتًا بالكتابة وحال الأداء، ثم التنفيذ والحجز على أموال المدين عند الامتناع، وقد تُطلب إجراءات مثل منع السفر في حالاتها. قوة مستنداتك — عقد، تحويلات، مراسلات — هي ما يختصر عليك الطريق.",
          qEn:"Someone owes me money and keeps stalling — how do I collect it?",
          aEn:"Start with a documented written demand that preserves your right and proves the stalling. If there is no response, the legal route usually begins with a payment order if the debt is proven in writing and is due, then enforcement and seizure of the debtor's assets upon refusal; measures such as a travel ban may also be requested in the cases where they apply. The strength of your documents — contract, transfers, correspondence — is what shortens the road." },
        { dept:"labor", q:"قبل ما أرفع دعوى عمالية، شنو لازم أسوي؟",
          a:"لازم تسبق الدعوى شكوى: تنص المادة 146 من قانون العمل في القطاع الأهلي (القانون رقم 6 لسنة 2010) على: «يجب أن يسبق الدعوى طلب يتقدم به العامل أو المستحقون عنه إلى إدارة العمل المختصة وتقوم الإدارة باستدعاء طرفي النزاع أو من يمثلهما، وإذا لم توفق الإدارة إلى تسوية النزاع وديًا تعين عليها خلال شهر من تاريخ تقديم الطلب إحالته إلى المحكمة الكلية للفصل فيه.» ببساطة: الشكوى أولًا، والإدارة تحاول الصلح، وإذا ما توفقت تحيل النزاع للمحكمة خلال شهر. وانتبه للمواعيد: الدعوى العمالية ما تُسمع عند الإنكار بمضي سنة من تاريخ انتهاء عقد العمل (المادة 144).",
          qEn:"Before filing a labour lawsuit, what must I do first?",
          aEn:"A complaint must come first: Article 146 of the Private Sector Labour Law (Law No. 6 of 2010) provides: “The lawsuit must be preceded by an application submitted by the worker, or those entitled through the worker, to the competent Labour Department. The Department shall summon the two parties to the dispute or their representatives, and if it fails to settle the dispute amicably it must refer it to the Court of First Instance within one month from the date the application was submitted.” In simple terms: complain first; the Department tries to settle, and if it cannot, it refers the dispute to court within a month. And mind the deadlines: a labour claim is not heard, when denied, after one year from the date the employment contract ended (Article 144)." },
        { dept:"consumer", q:"اشتريت منتج ما عليه تاريخ انتهاء بالعربي، شنو حقي؟",
          a:"تنص المادة 12 من القانون رقم 39 لسنة 2014 بشأن حماية المستهلك على: «على المزود المنتج أو المستورد -بحسب الأحوال- أن يضع باللغة العربية على السلع البيانات التي توجبها المواصفات القياسية المعتمدة بالكويت أو دول مجلس التعاون الخليجي أو أي بيانات يتطلبها أي قانون آخر أو اللائحة التنفيذية لهذا القانون، وبصفة خاصة مواصفات وتاريخ إنتاج السلعة، وتاريخ انتهاء صلاحيتها، ومكوناتها وخصائصها، وما قد تنطوي عليه من خطورة، وأية محاذير خاصة باستعمالها، والاحتياطات التي يجب مراعاتها لتجنب مخاطرها، مع تحليل كامل لمكوناتها وذلك بشكل واضح تسهل قراءته.» ببساطة: تاريخ الإنتاج والانتهاء لازم يكون مكتوب بالعربي وبشكل واضح على السلعة، وإذا ما كان موجود تقدر تبلغ إدارة حماية المستهلك.",
          qEn:"I bought a product with no expiry date in Arabic — what are my rights?",
          aEn:"Article 12 of Law No. 39 of 2014 on Consumer Protection provides: “The supplier, producer or importer — as the case may be — must place in Arabic, on the goods, the particulars required by the standard specifications approved in Kuwait or in the GCC states, or any particulars required by any other law or by the Executive Regulation of this Law, in particular the specifications and production date of the goods, their expiry date, their components and characteristics, any dangers they may involve, any precautions for their use, and the precautions to be observed to avoid their risks, with a full analysis of their components, in a clear and easily readable manner.” In simple terms: the production and expiry dates must be written in Arabic, clearly, on the product. If they are missing, you can report it to the Consumer Protection Department." },
        { dept:"traffic", q:"مسكت الجوال بيدي وأنا أسوق، شنو العقوبة؟",
          a:"تنص المادة 33 مكرر من المرسوم بقانون رقم 67 لسنة 1976 في شأن المرور بعد تعديله بالمرسوم بقانون رقم 5 لسنة 2025 على أن من الأفعال المعاقب عليها استخدام الهاتف النقال باليد أثناء القيادة، وعقوبتها الحبس مدة لا تزيد على ثلاثة أشهر وبغرامة لا تزيد على ثلاثمائة دينار ولا تقل عن مائة وخمسين دينارًا أو بإحدى هاتين العقوبتين. ببساطة: أمر الصلح فيها 75 دينارًا، وإذا أُحيلت للمحكمة فالعقوبة حبس حتى 3 أشهر و/أو غرامة من 150 إلى 300 دينار.",
          qEn:"I held my phone in my hand while driving — what is the penalty?",
          aEn:"Article 33 bis of Decree-Law No. 67 of 1976 on Traffic, as amended by Decree-Law No. 5 of 2025, lists using a mobile phone by hand while driving among the punishable acts, with imprisonment of up to three months and a fine of no more than three hundred dinars and no less than one hundred and fifty dinars, or either penalty. In simple terms: the reconciliation order is 75 dinars; if referred to court, the penalty is up to 3 months’ imprisonment and/or a fine of 150 to 300 dinars." },
        { dept:"traffic", q:"فحّطت بالإطارات أو سيارتي صوت عادمها مزعج، شنو العقوبة؟",
          a:"تنص المادة 33 مكرر من المرسوم بقانون رقم 67 لسنة 1976 في شأن المرور بعد تعديله بالمرسوم بقانون رقم 5 لسنة 2025 على أن من الأفعال المعاقب عليها التحرك بالمركبة بتسارع عالٍ بحيث تصدر الإطارات صوتًا مزعجًا، وقيادة مركبة آلية تصدر أصواتًا مزعجة، وعقوبتها الحبس مدة لا تزيد على ثلاثة أشهر وبغرامة لا تزيد على ثلاثمائة دينار ولا تقل عن مائة وخمسين دينارًا أو بإحدى هاتين العقوبتين. ببساطة: أمر الصلح 75 دينارًا، وعند الإحالة للمحكمة حبس حتى 3 أشهر و/أو غرامة من 150 إلى 300 دينار.",
          qEn:"I screeched my tyres or my car’s exhaust is loud — what is the penalty?",
          aEn:"Article 33 bis of Decree-Law No. 67 of 1976 on Traffic, as amended by Decree-Law No. 5 of 2025, lists moving a vehicle with high acceleration so that the tyres make a disturbing noise, and driving a motor vehicle that makes disturbing noises, among the punishable acts, with imprisonment of up to three months and a fine of no more than three hundred dinars and no less than one hundred and fifty dinars, or either penalty. In simple terms: the reconciliation order is 75 dinars; if referred to court, the penalty is up to 3 months’ imprisonment and/or a fine of 150 to 300 dinars." },
        { dept:"criminal", q:"زوّرت مستند إلكتروني، شنو العقوبة؟",
          a:"تنص المادة 3 من القانون رقم 63 لسنة 2015 في شأن مكافحة جرائم تقنية المعلومات على أنه يعاقب بالحبس مدة لا تجاوز ثلاث سنوات وبغرامة لا تقل عن ثلاثة آلاف دينار ولا تجاوز عشرة آلاف دينار أو بإحدى هاتين العقوبتين كل من زوّر أو أتلف مستندًا أو سجلًا أو توقيعًا إلكترونيًا أو نظام معالجة إلكترونية للبيانات أو نظامًا إلكترونيًا مؤتمتًا أو موقعًا أو نظام حاسب آلي أو نظامًا إلكترونيًا بطريق الاصطناع أو التغيير أو التحريف أو بأي طريقة أخرى، وذلك باستخدام وسيلة من وسائل تقنية المعلومات. ببساطة: تزوير المستند الإلكتروني — بأي طريقة — جريمة عقوبتها حبس حتى 3 سنوات وغرامة من 3,000 إلى 10,000 دينار.",
          qEn:"I forged an electronic document — what is the punishment?",
          aEn:"Article 3 of Law No. 63 of 2015 on Combating Information Technology Crimes provides that whoever forges or destroys an electronic document, record or signature, an electronic data-processing system, an automated electronic system, a website, a computer system or an electronic system, by fabrication, alteration, distortion or any other means, using a means of information technology, shall be punished with imprisonment of up to three years and a fine of no less than three thousand dinars and no more than ten thousand dinars, or either penalty. In simple terms: forging an electronic document — by any means — is a crime punishable by up to 3 years’ imprisonment and a fine of 3,000 to 10,000 dinars." },
        { dept:"criminal", q:"عطّلت الوصول لموقع خدمة إلكترونية، شنو العقوبة؟",
          a:"تنص المادة 4 من القانون رقم 63 لسنة 2015 في شأن مكافحة جرائم تقنية المعلومات على أنه يعاقب بالحبس مدة لا تجاوز سنتين وبغرامة لا تقل عن ألفي دينار ولا تجاوز خمسة آلاف دينار أو بإحدى هاتين العقوبتين كل من أعاق أو عطّل عمدًا الوصول إلى موقع خدمة إلكترونية أو الدخول إلى الأجهزة أو البرامج أو مصادر البيانات أو المعلومات الإلكترونية بأي وسيلة كانت وذلك عن طريق الشبكة المعلوماتية أو باستخدام وسيلة من وسائل تقنية المعلومات. ببساطة: تعطيل الوصول لموقع خدمة إلكترونية أو للبيانات عمدًا جريمة عقوبتها حبس حتى سنتين وغرامة من 2,000 إلى 5,000 دينار.",
          qEn:"I deliberately blocked access to an electronic service website — what is the punishment?",
          aEn:"Article 4 of Law No. 63 of 2015 on Combating Information Technology Crimes provides that whoever deliberately obstructs or disrupts access to an electronic service website, or access to devices, software or sources of electronic data or information, by any means, through the information network or using a means of information technology, shall be punished with imprisonment of up to two years and a fine of no less than two thousand dinars and no more than five thousand dinars, or either penalty. In simple terms: deliberately blocking access to an electronic service website or to data is a crime punishable by up to 2 years’ imprisonment and a fine of 2,000 to 5,000 dinars." },
        { dept:"criminal", q:"تنصّت على رسائل غيري، شنو العقوبة؟",
          a:"تنص المادة 4 من القانون رقم 63 لسنة 2015 في شأن مكافحة جرائم تقنية المعلومات على أنه يعاقب بالحبس مدة لا تجاوز سنتين وبغرامة لا تقل عن ألفي دينار ولا تجاوز خمسة آلاف دينار أو بإحدى هاتين العقوبتين كل من تنصّت أو التقط أو اعترض عمدًا، دون وجه حق، ما هو مرسل عن طريق الشبكة المعلوماتية أو وسيلة من وسائل تقنية المعلومات. فإذا أفشى ما توصل إليه يعاقب بالحبس مدة لا تجاوز ثلاث سنوات وبغرامة لا تقل عن ثلاثة آلاف دينار ولا تجاوز عشرة آلاف دينار أو بإحدى هاتين العقوبتين. ببساطة: التنصت على رسائل غيرك أو اعتراضها بدون وجه حق جريمة، وإذا أفشيت ما سمعته تشدد العقوبة.",
          qEn:"I eavesdropped on someone else’s messages — what is the punishment?",
          aEn:"Article 4 of Law No. 63 of 2015 on Combating Information Technology Crimes provides that whoever deliberately eavesdrops on, picks up or intercepts, without right, anything sent through the information network or a means of information technology shall be punished with imprisonment of up to two years and a fine of no less than two thousand dinars and no more than five thousand dinars, or either penalty. If he discloses what he obtained, he shall be punished with imprisonment of up to three years and a fine of no less than three thousand dinars and no more than ten thousand dinars, or either penalty. In simple terms: eavesdropping on or intercepting other people’s messages without right is a crime, and disclosing what you heard makes the punishment heavier." },
        { dept:"criminal", q:"استخدمت جوالي في جريمة إلكترونية، هل يُصادر؟",
          a:"نعم، يجوز ذلك. تنص المادة 13 من القانون رقم 63 لسنة 2015 في شأن مكافحة جرائم تقنية المعلومات على: «يجوز الحكم بمصادرة الأجهزة أو البرامج أو الوسائل المستخدمة في ارتكاب أي من الجرائم المنصوص عليها في هذا القانون أو الأموال المتحصلة منها. ويجوز الحكم بإغلاق المحل أو الموقع الذي ارتكبت فيه أي من هذه الجرائم إذا كان ارتكابها قد تم بعلم مالكها لمدة لا تزيد على سنة بحسب الأحوال، مع عدم الإخلال بحقوق الغير حسن النية أو بحق المضرور في التعويض المناسب. ويكون الحكم بإغلاق المحل أو الموقع وجوبيًا إذا تكرر ارتكاب أي من هذه الجرائم بعلم مالكها.» ببساطة: المحكمة تقدر تحكم بمصادرة جهازك والأموال المتحصلة من الجريمة، وبإغلاق المحل أو الموقع إذا صارت الجريمة فيه بعلم صاحبه — والإغلاق وجوبي عند التكرار بعلم المالك.",
          qEn:"I used my phone in a cybercrime — can it be confiscated?",
          aEn:"Yes, it can. Article 13 of Law No. 63 of 2015 on Combating Information Technology Crimes provides: “Confiscation may be ordered of the devices, software or means used in committing any of the crimes provided for in this Law, or of the proceeds thereof. Closure may be ordered of the shop or site in which any of these crimes was committed, if committed with the knowledge of its owner, for a period of up to one year as appropriate, without prejudice to the rights of bona fide third parties or the injured party’s right to appropriate compensation. Closure of the shop or site shall be mandatory if any of these crimes is repeated with the knowledge of its owner.” In simple terms: the court may order your device confiscated, along with the proceeds of the crime, and may close the shop or site where the crime took place if its owner knew — and closure becomes mandatory if the crime is repeated with the owner’s knowledge." },
        { dept:"labor", q:"الشركة أنهت خدماتي وعندي رصيد إجازات، شنو حقي؟",
          a:"تنص المادة 70 من قانون العمل في القطاع الأهلي (القانون رقم 6 لسنة 2010 بعد تعديلها بالقانون رقم 85 لسنة 2017) على أن: «للعامل الحق في إجازة سنوية لا تقل عن ثلاثين يوم عمل مدفوعة الأجر، على أن يستحق العامل إجازة عن السنة الأولى بعد قضائه ستة أشهر على الأقل في خدمة صاحب العمل. ولا تحسب ضمن الإجازة السنوية أيام العطل الأسبوعية والعطل الرسمية وأيام الإجازات المرضية الواقعة خلالها ويستحق العامل إجازة عن كسور السنة بنسبة ما قضاه منها في العمل ولو كانت السنة الأولى من الخدمة.» والمادة 73 تعطي العامل الحق عند انتهاء خدمته في بدل نقدي عن رصيد إجازاته السنوية التي لم يستعملها، محسوبًا على أساس آخر أجر تقاضاه. ببساطة: عن كل سنة خدمة ليك 30 يوم عمل إجازة، فسنة ونص = 45 يوم — اخصم اللي أخدته والباقي رصيدك، وبدل اليوم = آخر راتب شهري ÷ 30. وده غير مكافأة نهاية الخدمة (المادة 53: أجر 15 يوم عن كل سنة من أول 5 سنين) وبدل الإخطار 3 شهور لو الإنهاء من الشركة من غير إخطار (المادة 44). اطلب كشف مكتوب بالمستحقات قبل ما توقّع على أي مخالصة، وانتبه إن الدعوى العمالية ما تُسمع عند الإنكار بمضي سنة من انتهاء العقد (المادة 144).",
          qEn:"The company ended my services and I have unused leave — what are my rights?",
          aEn:"Article 70 of the Private Sector Labour Law (Law No. 6 of 2010, as amended by Law No. 85 of 2017) provides: “The worker is entitled to annual leave of no less than thirty working days with pay, provided that the worker becomes entitled to leave for the first year after spending at least six months in the employer's service. Weekly rest days, official holidays and sick leave days falling within the annual leave are not counted as part of it, and the worker is entitled to leave for fractions of a year in proportion to the period spent at work, even if it is the first year of service.” Article 73 gives the worker, upon the end of service, the right to cash compensation for the balance of annual leave not used, calculated on the basis of the last wage received. In simple terms: you get 30 working days of leave per year of service, so a year and a half means 45 days — subtract the days you took and the rest is your balance, with each day worth your last monthly wage divided by 30. That is in addition to the end-of-service benefit (Article 53: 15 days' wage per year for the first five years) and three months' notice pay if the company ended the contract without notice (Article 44). Ask for a written statement of your dues before signing any settlement, and note that a labour claim is not heard, when denied, after one year from the end of the contract (Article 144)." },
        { dept:"labor", q:"وين أثبت إن بلاغ التغيب كيدي — في المنازعات ولا في المحكمة؟",
          a:"الإثبات في الهيئة العامة للقوى العاملة أولًا: تظلم يقدمه العامل في إدارة تفتيش العمل / إدارة علاقات العمل خلال 60 يومًا من تاريخ تسجيل البلاغ، وتقوم الهيئة بالتحقيق واستدعاء صاحب العمل وفحص البصمة وكشوف الحضور وتحويلات الراتب. ولو ثبت أن العامل كان مداومًا أو في إجازة معتمدة أو في المستشفى، أو أن في شكوى عمالية سابقة لتاريخ البلاغ — البلاغ يُشطب فورًا. والسند: القرار الإداري 842 لسنة 2015 يمنع تسجيل بلاغ تغيب إذا كانت هناك منازعة عمالية قائمة، والبلاغ المسجل في هذه الحالة يعتبر كيديًا ولاغيًا بقوة القانون. أما المحكمة (الدائرة العمالية) فتأتي بعد الهيئة: إذا رفضت الهيئة التظلم، أو للمطالبة بتعويض عن الضرر الذي سببه البلاغ الكيدي ومستحقاتك. ببساطة: ابدأ بالهيئة (المنازعات + تفتيش العمل) خلال مهلة الـ 60 يوم، والمحكمة للتعويض أو لو الهيئة رفضت.",
          qEn:"Where do I prove an absence report is malicious — at the Disputes Department or in court?",
          aEn:"The proof comes first at the Public Authority for Manpower: the worker files a grievance with the Labour Inspection Department / Labour Relations Department within 60 days of the date the report was registered, and the Authority investigates, summons the employer and examines fingerprint and attendance records and salary transfers. If it is established that the worker was at work, on approved leave, or in hospital, or that a labour complaint predates the report, the report is struck off immediately. The basis: Administrative Decision 842 of 2015 prohibits registering an absence report while a labour dispute is pending, and a report registered in that case is deemed malicious and void by force of law. The court (the labour circuit) comes after the Authority: if the Authority refuses the grievance, or to claim compensation for the harm caused by the malicious report and your dues. In simple terms: start with the Authority (Disputes + Labour Inspection) within the 60-day deadline; the court is for compensation or if the Authority refuses." },
        { dept:"labor", q:"صاحب العمل بيحوّل لي راتبي كامل وبعدين بياخد منه جزء كاش كل شهر — إزاي أضمن حقي؟",
          a:"الراتب المتفق عليه حقك كاملًا: المادة 56 من قانون العمل (القانون رقم 6 لسنة 2010) تلزم بدفع الأجور مرة على الأقل كل شهر للعامل بالأجر الشهري، ولا يجوز تأخيرها عن اليوم السابع من تاريخ الاستحقاق. والمادة 57 (بعد تعديلها بالقانون رقم 32 لسنة 2016) تلزم صاحب العمل الذي يستخدم 5 عمال فأكثر بتحويل مستحقات العاملين إلى حساباتهم لدى المؤسسات المالية المحلية، وللهيئة طلب كشوف التحويلات. والمادة 59: لا يجوز استقطاع أكثر من 10% من أجر العامل وفاءً لديون أو قروض مستحقة لصاحب العمل، ولا يجوز الحجز على الأجر أو النزول عنه أو الخصم منه إلا في حدود 25% لدين النفقة أو المأكل أو الملبس أو الديون الأخرى. ببساطة: لو راتبك 250 فالـ 250 كلها حقك، وأي مبلغ بياخده منك كاش بعد التحويل مش خصم قانوني — حتى الـ 50 (20%) بتتجاوز الحد القانوني. وعقوبة المخالفة (المادة 138 بعد تعديلها بالقانون 32 لسنة 2016): حبس حتى 3 سنوات وغرامة من 2,000 إلى 10,000 د.ك عن كل عامل. عشان تضمن حقك: متدفعش الكاش واطلب أي دين مكتوب ويُخصم بالقانون، ولو بتدفع غصب عنك وثّق كل مرة (رسالة واتساب تؤكد الاستلام، أو خلّيه يسلّمك سند قبض مكتوب وموقّع منه كل شهر إنه استلم منك الـ 50، كشف حساب البنك، إيصالات السحب)، واشتكي في الهيئة العامة للقوى العاملة — إدارة علاقات العمل — واطلب استرداد ما تم أخذه، وشكواك بتحميك من بلاغ تغيب انتقامي (القرار 842 لسنة 2015).",
          qEn:"My employer transfers my full salary then takes part of it back in cash every month — how do I protect my right?",
          aEn:"Your agreed wage is yours in full: Article 56 of the Labour Law (Law No. 6 of 2010) requires wages to be paid at least once a month for monthly-paid workers, with no delay beyond the seventh day after the due date. Article 57 (as amended by Law No. 32 of 2016) requires an employer with five or more workers to transfer workers' entitlements to their accounts at local financial institutions, and the Authority may request the transfer statements. Article 59: no more than 10% of a worker's wage may be deducted for debts or loans owed to the employer, and wages may not be attached, assigned or deducted from except within 25% for maintenance, food, clothing or other debts. In simple terms: if your wage is 250, the whole 250 is yours, and any cash the employer takes back after the transfer is not a lawful deduction — even the 50 (20%) exceeds the legal limit. The penalty for the violation (Article 138, as amended by Law No. 32 of 2016) is up to 3 years' imprisonment and a fine of 2,000 to 10,000 dinars per worker. To protect your right: do not hand over the cash and ask for any claimed debt in writing to be deducted lawfully; if you are paying under pressure, document every payment (a WhatsApp message confirming receipt, or have him give you a signed written receipt each month acknowledging he received the 50 from you, your bank statement, ATM withdrawal slips); and file a complaint with the Public Authority for Manpower — Labour Relations Department — demanding the return of what was taken. Your complaint also protects you against a retaliatory absence report (Decision 842 of 2015)." },
        { dept:"rent", q:"المالك يبي يرفع عليّ الإيجار قبل ما تكمل 5 سنوات، هل يقدر؟",
          a:"الأجرة المتفق عليها في العقد ملزمة للطرفين بموجب المادة 11 من المرسوم بقانون رقم 35 لسنة 1978 في شأن تأجير العقارات: «الأجرة المتفق عليها في عقد الإيجار تكون ملزمة للمتعاقدين فلا يجوز تعديلها إلا باتفاقهما أو للأسباب التي يقررها القانون. ومع ذلك يحق لكل من المؤجر والمستأجر التمسك بأجرة المثل إذا لم يتفقا رضائيا على الأجرة مرة كل خمس سنوات على الأقل ما لم يكن الإيجار معقودا لمدة أطول فتسري الأجرة المتفق عليها إلى نهاية مدة العقد ويراعى في تقدير أجرة المثل ما نص عليه في المادة 4 من هذا القانون. وفي جميع الأحوال لا يجوز أن يتجاوز الفرق بين الأجرة السارية بين الطرفين وأجرة المثل نسبة مائة في المائة من الأجرة السارية، ويجوز تعديل هذه النسبة بمرسوم.» ببساطة: المالك ما يقدر يرفع الإيجار منفردًا ولا أنت تقدر تطلب تخفيضه منفردًا؛ التعديل بس باتفاق الطرفين أو لأسباب يقررها القانون. وإذا ما اتفقتوا رضائيًا على الأجرة مرة كل 5 سنوات على الأقل، يحق لأي طرف التمسك بأجرة المثل عن طريق محكمة منازعات الإيجار، والفرق ما يتجاوز 100% من الأجرة السارية. وإذا كان العقد لمدة أطول من 5 سنوات، تسري الأجرة المتفق عليها إلى نهاية مدة العقد. والتصرف الصحيح: ادفع أجرتك القديمة واحتفظ بالإثبات، وإذا رفض المالك استلامها اعرضها عليه عرضًا قانونيًا ثم أودعها خزانة إدارة التنفيذ.",
          qEn:"My landlord wants to raise my rent before five years are up — can he?",
          aEn:"The agreed rent is binding on both parties under Article 11 of Decree-Law No. 35 of 1978 on Leasing Real Estate: “The rent agreed upon in the lease contract shall be binding on both contracting parties and may not be amended except by their agreement or for reasons prescribed by law. However, each of the lessor and the lessee may invoke the market rent if they have not agreed amicably on the rent at least once every five years, unless the lease was concluded for a longer period, in which case the agreed rent shall apply until the end of the contract term, and in estimating the market rent regard shall be had to Article 4 of this Law. In all cases, the difference between the rent in force between the parties and the market rent may not exceed one hundred per cent of the rent in force, and this percentage may be amended by decree.” In simple terms: the landlord cannot raise the rent unilaterally, and you cannot demand a reduction unilaterally; it can only be changed by mutual agreement or for reasons the law provides. If you have not agreed amicably on the rent at least once every five years, either party may invoke the market rent through the Rental Disputes Court, and the difference may not exceed 100% of the current rent. If the contract is for a longer term than five years, the agreed rent applies until the end of the term. The right move: pay your old rent, keep proof of payment, and if the landlord refuses to accept it, make a formal legal offer and then deposit it with the Enforcement Department's treasury." },
        { dept:"rent", q:"بخلي الشقة، شنو ورقة براءة الذمة وليش أطلبها قبل ما أسلّم المفتاح؟",
          a:"المادة 23 من المرسوم بقانون رقم 35 لسنة 1978 في شأن تأجير العقارات تنص على أنه عند انتهاء الإيجار لأي سبب يجب على المستأجر أن يرد العين المؤجرة، ويردها بالحالة التي تسلمها عليها إلا ما يكون قد أصابها من هلاك أو تلف لسبب لا يد له فيه. وإذا أبقى المستأجر العين تحت يده دون حق كان ملزمًا أن يدفع عن المدة الزائدة تعويضًا يعادل ضعف الأجرة. وإذا كان تسليم العين قد تم دون كتابة محضر أو دون بيان بأوصافها افترض حتى يقوم الدليل على العكس أن المستأجر قد تسلم العين في حالة حسنة. ببساطة: قبل ما تسلّم المفتاح اطلب من المالك ورقة براءة ذمة مكتوبة يقرّ فيها باستلام المفتاح وبأن الشقة سليمة وما فيها عيوب، مع التاريخ والتوقيع — لأن بدونها ممكن يطالبك بعدين بقيمة تلفيات ما سويتها أو يخصمها من التأمين، وصعبة تثبت إن الشقة كانت سليمة وقت التسليم. وصوّر الشقة بصور مؤرخة يوم التسليم واحتفظ بنسخة من الورقة.",
          qEn:"I'm vacating my flat — what is the clearance certificate and why ask for it before handing over the key?",
          aEn:"Article 23 of Decree-Law No. 35 of 1978 on Leasing Real Estate provides that upon the expiry of the lease for any reason, the lessee must return the leased property in the condition in which he received it, except for any destruction or damage for a reason beyond his control. If the lessee keeps the property in his possession without right, he must pay compensation equal to double the rent for the extra period. If the property was delivered without a written record or a statement of its condition, it is presumed, until proof to the contrary, that the lessee received it in good condition. In simple terms: before handing over the key, ask the landlord for a written clearance certificate in which he acknowledges receipt of the key and that the flat is sound and defect-free, with the date and signature — because without it, he may later claim the cost of damage you did not cause or deduct it from your deposit, and it is hard to prove the flat was sound at handover. Photograph the flat with dated photos on handover day and keep a copy of the certificate." },
        { dept:"civil", q:"دفعت عربون وبعدين غيّرت رايي، هل يضيع عليّ؟",
          a:"العربون في الأصل ثمن خيار العدول، بحسب المواد 74–77 من القانون المدني رقم 67 لسنة 1980. المادة 74: «دفع العربون، وقت إبرام العقد، يفيد أن لكل من طرفيه خيار العدول عنه، ما لم يظهر أنهما قصدا غير ذلك، أو كان العرف يقضي بخلافه.» والمادة 75: «إذا عدل من دفع العربون فقده. وإذا عدل من قبضه، التزم برده ودفع مثله. وذلك كله دون اعتبار لما يترتب على العدول من ضرر.» ببساطة: إذا أنت اللي رجعت عن العقد يضيع عليك العربون، وإذا اللي قبضه هو اللي رجع يردّه لك ومثله معاه حتى لو ما صار ضرر — إلا إذا اتفقتوا أو جرى العرف على غير هالشي. وإذا ما حددتوا ميعاد لخيار العدول يبقى لحد ما يصدر من أحد الطرفين ما يدل على رغبته في تأكيد العقد (المادة 76)، وإذا استحال التنفيذ لسبب أجنبي لا يد لأحد فيه يُرد العربون كاملًا لدافعه (المادة 77). مثال: دفعت 500 دينار عربون ورجعت، الـ500 راحت؛ وإذا البايع هو اللي رجع يردّ لك 1,000 دينار.",
          qEn:"I paid earnest money then changed my mind — do I lose it?",
          aEn:"Earnest money is, in principle, the price of the option to withdraw, under Articles 74–77 of Civil Code No. 67 of 1980. Article 74: “Payment of earnest money at the time the contract is concluded implies that each party has the option to withdraw from it, unless it appears that they intended otherwise or custom provides otherwise.” Article 75: “If the party who paid the earnest money withdraws, he forfeits it; if the party who received it withdraws, he must return it and pay an equal amount in addition — all without regard to any damage resulting from the withdrawal.” In simple terms: if you withdraw, you lose the earnest money; if the party who received it withdraws, he must return it plus an equal amount, even if no damage resulted — unless you agreed otherwise or custom provides otherwise. If no deadline for the option was set, it remains until one of the parties does something showing a wish to confirm the contract (Article 76); if performance becomes impossible for a foreign cause beyond either party's control, the earnest money is returned in full to the payer (Article 77). Example: you pay 500 dinars as earnest money and withdraw — the 500 is gone; if the seller withdraws, he returns 1,000 dinars to you." },
        { dept:"labor", q:"قبل ما أوقّع عقد عمل، شنو أهم 3 بنود أراجعها؟",
          a:"بحسب قانون العمل رقم 6 لسنة 2010: أولًا، المادة 28 — العقد لازم يكون مكتوب ويبين تاريخ إبرامه وتاريخ نفاذه وقيمة الأجر ومدة العقد وطبيعة العمل، ويُحرر من 3 نسخ (نسخة لك ونسخة لصاحب العمل والثالثة تودع بالوزارة)، ولو ما كان مكتوب العقد قائم وتقدر تثبت حقك بكل طرق الإثبات. ثانيًا، المادة 32 — فترة التجربة حدها الأقصى 100 يوم عمل، وأي طرف يقدر ينهي العقد خلالها بدون إخطار، وما تتجدد لنفس صاحب العمل. ثالثًا، المادتان 30 و44 — العقد محدد المدة من سنة إلى 5 سنوات ويتجدد بموافقة الطرفين، والإخطار 3 شهور للعامل الشهري. ببساطة: لا توقّع عقدًا شفهيًا — خذ نسختك، وتأكد أن فترة التجربة مو أكثر من 100 يوم عمل، وراجع مدة العقد ومدة الإخطار قبل التوقيع.",
          qEn:"Before I sign an employment contract, what are the three most important clauses to check?",
          aEn:"Under Labour Law No. 6 of 2010: first, Article 28 — the contract must be in writing, stating its date, effective date, wage, duration and nature of work, in three copies (one for you, one for the employer, and the third deposited with the Ministry); if it is not written, the contract still exists and you may prove your rights by any means of proof. Second, Article 32 — the probation period is at most 100 working days, either party may end the contract during it without notice, and it cannot be renewed with the same employer. Third, Articles 30 and 44 — a fixed-term contract runs from one to five years and is renewed by agreement of both parties, and the notice period is three months for a monthly-paid worker. In simple terms: never sign a verbal contract — take your copy, make sure the probation period is no more than 100 working days, and check the contract duration and notice period before signing." },
        { dept:"rent", q:"استأجرت شقة وطلع فيها عيب خفي ما شفته وقت المعاينة، شنو حقي؟",
          a:"المادة 582 من القانون المدني رقم 67 لسنة 1980: «يضمن المؤجر للمستأجر براءة المأجور من العيوب التي تحول دون الانتفاع به، أو تنقص من هذا الانتفاع إنقاصا كبيرا. ومع ذلك لا يضمن المؤجر عيبا جرى العرف على التسامح فيه، كما أنه لا يضمن عيبا كان المستأجر يعلم به وقت التعاقد أو كان يستطيع أن يتبينه لو أنه فحص المأجور بما ينبغي من العناية إلا إذا أثبت المستأجر أن المؤجر قد أكد له خلو المأجور من هذا العيب، أو أنه قد تعمد إخفاءه غشا منه.» والمادة 583 تعطيك إذا ظهر العيب أن تطلب إصلاحه أو تصلحه على نفقة المؤجر إذا كان الإصلاح ما يرهق المؤجر، مع حقك في طلب فسخ الإيجار أو إنقاص الأجرة مع التعويض إن كان له مقتض. والمادة 584: أي شرط يعفي المؤجر من الضمان يقع باطل إذا كان متعمد يخفي سبب الضمان. ببساطة: العيب الخفي اللي يمنع الانتفاع أو ينقّصه نقص كبير — مثل تسريب مواسير أو رطوبة مخفية أو تكييف خربان ما يبين بالمعاينة — مضمون من المؤجر، بس ما يضمن العيب اللي جرى العرف على التسامح فيه أو اللي كنت تعرفه أو كان سهل تكتشفه بفحص عادي، إلا إذا أكد لك المؤجر خلو الشقة منه أو تعمّد يخفيه. وبلّغ المؤجر فور اكتشاف العيب (المادة 593)، والإصلاحات البسيطة من الاستعمال العادي على عاتقك أنت (المادة 594).",
          qEn:"I rented a flat and a hidden defect appeared that I didn't see during inspection — what are my rights?",
          aEn:"Article 582 of Civil Code No. 67 of 1980 provides: “The lessor warrants to the lessee that the leased property is free of defects that prevent its use or substantially diminish that use. However, the lessor does not warrant a defect that custom tolerates, nor a defect the lessee knew of at the time of contracting or could have discovered had he inspected the property with due care — unless the lessee proves that the lessor assured him the property was free of that defect, or deliberately concealed it in bad faith.” Article 583 gives you, if a defect appears, the right to ask for it to be repaired or to repair it yourself at the lessor's expense if the repair does not burden the lessor, together with the right to ask for the lease to be rescinded or the rent reduced, with compensation where applicable. Article 584: any clause exempting the lessor from the warranty is void if he deliberately concealed the cause of the warranty. In simple terms: a hidden defect that prevents use or substantially diminishes it — such as leaking pipes, hidden dampness or a broken air conditioner that does not show on inspection — is warranted by the landlord; but he does not warrant a defect custom tolerates, or one you knew of or could easily have discovered by ordinary inspection, unless he assured you the flat was free of it or deliberately concealed it. Notify the landlord as soon as you discover the defect (Article 593); minor repairs arising from ordinary use are on you (Article 594)." },
        { dept:"labor", q:"متى يقدر صاحب العمل يفصلني بدون إخطار؟",
          a:"تنص المادة 41 من قانون العمل في القطاع الأهلي (القانون رقم 6 لسنة 2010) — مع مراعاة إجراءات المادة 37 — على أن صاحب العمل يقدر يفصل العامل دون إخطار في حالتين: الفقرة (أ): إذا ارتكب العامل خطأ نتجت عنه خسارة جسيمة لصاحب العمل، أو ثبت أنه حصل على العمل نتيجة غش أو تدليس، أو أفشى أسرار المنشأة مما تسبب أو كان من شأنه أن يتسبب بخسارة محققة لها — وفي هذه الحالات يُفصل دون إخطار أو تعويض أو مكافأة نهاية خدمة. والفقرة (ب): إذا حكم عليه نهائيًا بجريمة ماسة بالشرف أو الأمانة أو الأخلاق، أو ارتكب عملًا مخلًا بالآداب العامة في مكان العمل، أو اعتدى على أحد زملائه أو على صاحب العمل أو من ينوب عنه أثناء العمل أو بسببه، أو أخل أو قصّر في الالتزامات المفروضة عليه بنصوص العقد وأحكام القانون، أو ثبتت مخالفته المتكررة لتعليمات صاحب العمل — وفي هذه الحالات لا يُحرم من مكافأة نهاية الخدمة. وللعامل المفصول حق الطعن في قرار الفصل أمام الدائرة العمالية، وإذا ثبت بموجب حكم نهائي أن الفصل تعسفي استحق المكافأة وتعويضًا عن الأضرار المادية والأدبية.",
          qEn:"When can my employer dismiss me without notice?",
          aEn:"Article 41 of the Private Sector Labour Law (Law No. 6 of 2010) — subject to the procedures of Article 37 — allows the employer to dismiss a worker without notice in two groups of cases. Paragraph (a): if the worker commits a mistake causing the employer serious loss, is proven to have obtained the job through fraud or deceit, or discloses the establishment's secrets in a way that caused or could have caused it a realised loss — in these cases the worker is dismissed without notice, compensation or end-of-service benefit. Paragraph (b): if he is finally convicted of a crime affecting honour, trust or morals; commits an act contrary to public morals at the workplace; assaults a colleague, the employer or the employer's representative during or because of work; breaches or falls short in the obligations imposed by the contract or the Law; or repeatedly violates the employer's instructions — in these cases he is not deprived of the end-of-service benefit. The dismissed worker may challenge the dismissal before the labour circuit, and if it is proven by a final judgment that the dismissal was arbitrary, he is entitled to the benefit and compensation for material and moral damage." },
        { dept:"labor", q:"انصبت أثناء شغلي، مين يتحمل نفقات علاجي؟",
          a:"صاحب العمل. تنص المادة 91 من قانون العمل في القطاع الأهلي (القانون رقم 6 لسنة 2010) على: «مع عدم الإخلال بأحكام القانون رقم (1) لسنة 1999 في شأن التأمين الصحي على الأجانب وفرض رسوم مقابل الخدمات الصحية يتحمل صاحب العمل نفقات علاج العامل المصاب من إصابات العمل وأمراض المهنة بأحد المستشفيات الحكومية أو دور العلاج الأهلية التي يحددها بما في ذلك قيمة الأدوية ومصروفات الانتقال.» ببساطة: العلاج على صاحب العمل حتى لو ما كنت مؤمّنًا عليك. والطبيب المعالج يحدد في تقريره مدة العلاج ونسبة العجز وقدرتك على الاستمرار بالعمل، ولك ولصاحب العمل الاعتراض على التقرير خلال شهر أمام لجنة التحكيم الطبي بوزارة الصحة. والمادة 93 تعطيك أجرك كاملًا طوال فترة العلاج، وإذا زادت على 6 أشهر فنصف الأجر حتى الشفاء أو ثبوت العاهة أو الوفاة.",
          qEn:"I was injured at work — who pays for my treatment?",
          aEn:"Your employer. Article 91 of the Private Sector Labour Law (Law No. 6 of 2010) provides: “Without prejudice to Law No. 1 of 1999 on health insurance for foreigners and the imposition of fees for health services, the employer shall bear the cost of treating a worker injured by a work injury or occupational disease at a government hospital or a private treatment facility designated by the employer, including the cost of medicines and transport expenses.” In simple terms: treatment is on the employer, even if you are not insured. The treating doctor sets the treatment period and the disability percentage in his report, and either side may object to it within a month before the Medical Arbitration Committee at the Ministry of Health. Article 93 also gives you your full wage throughout the treatment period; if it exceeds six months, you receive half pay until recovery, permanent disability or death." },
        { dept:"environment", q:"دخّنت في مول، شنو الغرامة؟",
          a:"تنص المادة 56 من قانون حماية البيئة رقم 42 لسنة 2014 على حظر التدخين في الأماكن العامة المغلقة وشبه المغلقة ووسائل النقل العام، إلا في الأماكن المخصصة لذلك وفق اللائحة التنفيذية. والعقوبة في المادة 138: غرامة لا تقل عن 50 دينارًا ولا تزيد على 100 دينار للمدخن، أما مدير المنشأة أو المسؤول عن إدارتها فتُفرض عليه غرامة لا تقل عن 1000 دينار ولا تزيد على 5000 دينار إذا سمح بالتدخين فيها. ببساطة: سيجارة في المول غرامتها 50–100 دينار عليك، و1,000–5,000 دينار على مدير المنشأة اللي يسمح بالتدخين.",
          qEn:"I smoked in a mall — what is the fine?",
          aEn:"Article 56 of Environmental Protection Law No. 42 of 2014 prohibits smoking in enclosed and semi-enclosed public places and in public means of transport, except in the places designated for that purpose under the Executive Regulation. The penalty under Article 138 is a fine of no less than 50 dinars and no more than 100 dinars for the smoker; the manager of the establishment or the person responsible for its management is fined no less than 1,000 dinars and no more than 5,000 dinars if he permits smoking in it. In simple terms: a cigarette in a mall costs you 50–100 dinars, and 1,000–5,000 dinars for the establishment's manager who allows smoking." },
        { dept:"consumer", q:"ما نص المادة 14 من قانون حماية المستهلك عن السلعة المعيبة؟",
          a:"تنص المادة 14 من القانون رقم 39 لسنة 2014 بشأن حماية المستهلك على: «يلتزم المزود بإرجاع السلعة مع رد قيمتها أو إبدالها أو إصلاحها بدون مقابل في حال اكتشاف عيب فيها أو كانت غير مطابقة للمواصفات القياسية المقررة أو الغرض الذي تم التعاقد عليها لأجله وذلك خلال المدة المحددة وفقا لشروط الضمان المعلنة من التاجر أو المدة التي جرى العرف عليها.» ولا يسري الحكم على السلع سريعة التلف، ولا اللي انصنعت بمواصفات حددها المستهلك، ولا الكتب والصحف والمجلات وبرامج المعلوماتية. ببساطة: السلعة المعيبة تُرجع أو تُبدل أو تُصلح مجانًا خلال مدة الضمان أو المدة المتعارف عليها، وانتبه أن المادة 10 تعطيك 14 يومًا من استلام أي سلعة لترجيعها.",
          qEn:"What does Article 14 of the Consumer Protection Law say about defective goods?",
          aEn:"Article 14 of Law No. 39 of 2014 on Consumer Protection provides: “The supplier shall return the product, refunding its value, replacing it or repairing it free of charge, if a defect is discovered in it or if it does not conform to the prescribed standard specifications or to the purpose for which it was contracted, within the period specified under the warranty conditions announced by the trader or the period established by custom.” The provision does not apply to fast-perishing goods, goods manufactured to specifications set by the consumer, or books, newspapers, magazines and computer software. In simple terms: a defective product is returned, replaced or repaired free of charge within the warranty or customary period; and note that Article 10 gives you 14 days from receiving any product to return it." },
        { dept:"cheques", q:"ما عقوبة الشيك بدون رصيد؟",
          a:"تنص المادة 237 من قانون الجزاء (القانون رقم 16 لسنة 1960) بعد تعديلها بالقانون رقم 84 لسنة 2003 على أنه يعاقب بالحبس مدة لا تزيد على ثلاث سنوات وبغرامة لا تجاوز خمسمائة دينار أو بإحدى هاتين العقوبتين من أقدم بسوء نية على إصدار شيك ليس له مقابل وفاء قائم وقابل للتصرف، أو استرد بعد إصدار الشيك كل المقابل أو بعضه بحيث لا يفي الباقي بقيمته، أو أمر المسحوب عليه بعدم صرف الشيك، أو تعمد تحرير الشيك أو التوقيع عليه بصورة تمنع صرفه، أو ظهر لغيره شيكا أو سلمه شيكا مستحق الدفع لحامله وهو يعلم أنه ليس له مقابل يفي بكامل قيمته أو أنه غير قابل للصرف. وانتبه: الدعوى الجزائية ما تُرفع إلا بشكوى من المجني عليه للنيابة العامة خلال 4 أشهر من التاريخ المكتوب على الشيك إذا كان مسحوبًا في الكويت (المادة 237 مكررًا أ)، ويجوز للمحكمة إعفاء الجاني من العقوبة إذا أوفى بقيمة الشيك قبل صدور الحكم النهائي.",
          qEn:"What is the penalty for a cheque without funds?",
          aEn:"Article 237 of the Penal Code (Law No. 16 of 1960), as amended by Law No. 84 of 2003, provides that whoever, in bad faith, issues a cheque with no existing and cashable payment consideration; withdraws, after issuing the cheque, all or part of the consideration so that the remainder does not cover its value; instructs the drawee not to pay the cheque; deliberately draws or signs the cheque in a manner that prevents its payment; or endorses to another, or delivers, a cheque payable to bearer while knowing that it has no consideration covering its full value or that it is not payable, shall be punished with imprisonment for no more than three years and a fine of no more than five hundred dinars, or either penalty. Note: the criminal case is only brought on a complaint by the victim to the Public Prosecution within four months of the date written on the cheque if it was drawn in Kuwait (Article 237 bis (a)), and the court may exempt the offender from punishment if he pays the value of the cheque before the final judgment." },
        { dept:"civil", q:"حوّلت فلوس لشخص وما رجّعها، شلون أستردها؟",
          a:"المادة 543 من القانون المدني رقم 67 لسنة 1980: «القرض عقد يلتزم فيه المقرض أن يؤدي إلى المقترض مبلغ من النقود على أن يرد إليه مثله نوعًا وصفة وقدرًا.» والمادة 548: على المقترض أن يرد المثل عند حلول الأجل المتفق عليه، وإذا ما اتفقتوا على أجل، أو اتفقتوا إن الرد يكون عند المقدرة أو الميسرة، القاضي يعيّن ميعاد مناسب للرد وفقًا للظروف. والقرض بغير فائدة، وأي شرط بفائدة باطل دون مساس بعقد القرض نفسه (المادة 547). ببساطة: طالب بفلوسك كتابة (واتساب) واحتفظ بإيصال التحويل وكشف الحساب وأي رسالة يعترف فيها بالدين، وبعدها ارفع دعوى مطالبة. وإذا أخذ الفلوس من البداية بخدعة فهذا نصب (المادة 231 قانون الجزاء) وعقوبته الحبس حتى 3 سنوات وغرامة حتى 3,000 دينار (المادة 232) — بلّغ الشرطة. وحتى لو ما قدرت تثبت إنه قرض، لك دعوى الإثراء بلا سبب (المادة 262).",
          qEn:"I transferred money to someone and he did not return it — how do I get it back?",
          aEn:"Article 543 of Civil Code No. 67 of 1980 provides: “A loan is a contract under which the lender undertakes to pay the borrower a sum of money, on condition that the borrower returns to him the like of it in kind, quality and quantity.” Article 548: the borrower must return the like when the agreed term falls due, and if you did not agree on a term, or agreed that repayment is when he is able, the judge sets a suitable time for repayment according to the circumstances. A loan is without interest, and any interest condition is void without affecting the loan contract itself (Article 547). In simple terms: demand your money in writing (WhatsApp) and keep the transfer receipt, your bank statement and any message in which he admits the debt, then file a claim. If he took the money from the start by a trick, that is fraud (Article 231 of the Penal Code), punishable by up to 3 years' imprisonment and a fine of up to 3,000 dinars (Article 232) — report it to the police. And even if you cannot prove it was a loan, you have an unjust-enrichment claim (Article 262)." },
        { dept:"civil", q:"اشتريت سيارة مستعملة وطلع فيها عيب خفي، شنو حقي؟",
          a:"المادة 489 من القانون المدني رقم 67 لسنة 1980: «يكون البائع ملزماً بالضمان وفقاً لأحكام المادة 485، إذا كان بالمبيع وقت البيع عيب ينقص من قيمته أو من نفعه بحسب الغاية المقصودة منه مستفادة مما هو مبين في العقد أو مما هو ظاهر من طبيعة المبيع أو الغرض الذي أعد له.» ببساطة: البايع يضمن العيب الخفي اللي كان موجود وقت البيع وينقّص من قيمة السيارة أو نفعها، مثل قير خربان أو مكينة فيها مشكلة ما تبين بالفحص العادي. بس ما يضمن العيب اللي كنت تعرفه أو اللي كان سهل تكتشفه بفحص عادي (المادة 491) — إلا إذا أكد لك إن السيارة سليمة منه أو تعمّد يخفيه غشًا — ولا العيب اللي جرى العرف على التسامح فيه مثل الاستهلاك العادي (المادة 490). وإذا اكتشفت العيب لازم تخطر البايع فورًا كتابة (المادة 492)، ولك تطلب فسخ البيع وتسترد فلوسك مع التعويض، أو تبقي السيارة وتطلب إنقاص الثمن مع التعويض. وانتبه: دعوى الضمان تسقط بعد سنة من تسليم السيارة حتى لو ما اكتشفت العيب إلا بعدها (المادة 496) — إلا إذا البايع تعمّد يخفيه غشًا. وحتى شرط «بعتها على حالتها» ما يحميه إذا كان متعمد يخفي العيب (المادة 495).",
          qEn:"I bought a used car and a hidden defect appeared — what are my rights?",
          aEn:"Article 489 of Civil Code No. 67 of 1980 provides: “The seller is bound by the warranty in accordance with Article 485 if, at the time of sale, the sold thing has a defect that diminishes its value or its usefulness according to the purpose intended from it, as gathered from what is stated in the contract, or from what is apparent from the nature of the thing sold or the purpose for which it was made.” In simple terms: the seller warrants a hidden defect that existed at the time of sale and diminishes the car's value or usefulness, such as a broken gearbox or an engine problem that does not show on an ordinary inspection. But he does not warrant a defect you knew of, or one that was easy to discover by ordinary inspection (Article 491) — unless he assured you the car was free of it or deliberately concealed it in bad faith — nor a defect custom tolerates, such as ordinary wear (Article 490). If you discover a defect, you must notify the seller immediately in writing (Article 492), and you may ask to rescind the sale and recover your money with compensation, or keep the car and ask for a price reduction with compensation. Note: a warranty claim lapses one year after the car is delivered, even if you discovered the defect only afterwards (Article 496) — unless the seller deliberately concealed it in bad faith. Even an 'as is' clause does not protect him if he deliberately concealed the defect (Article 495)." },
        { dept:"litig", q:"وش الفرق بين سند لأمر والشيك، ووش خطر التوقيع على بياض؟",
          a:"بحسب المادة 506 من قانون التجارة رقم 68 لسنة 1980، سند لأمر هو تعهد من المحرر إنه يدفع مبلغ معين لشخص معين في تاريخ معين، والمحرر ملتزم فيه مثل قابل الكمبيالة (المادة 509) — يعني دين مؤجل بتاريخ. أما الشيك فبحسب المادة 532: مستحق الوفاء بمجرد الاطلاع عليه — فلوسك الحين مو بعدين — ولا يُسحب إلا على بنك (المادة 513)، ولازم يكون للساحب رصيد وقت إصداره (المادة 514). والفرق الأهم: الشيك بدون رصيد جريمة — المادة 237 من قانون الجزاء: حبس حتى 3 سنوات وغرامة حتى 500 دينار، والشكوى للنيابة لازم تكون خلال 4 شهور من التاريخ المكتوب على الشيك (المادة 237 مكررًا أ)، والشيك المسحوب في الكويت لازم يُقدَّم للوفاء خلال شهر (المادة 533). أما سند لأمر فما عليه حماية جزائية مثل الشيك — تحصيله مدني بأمر أداء. وأخطر شي: التوقيع على بياض — المادة 262 من قانون الجزاء: اللي يُؤتمن على ورقة ممضاة على بياض ويكتب فوق توقيعك سند دين مخالف للمتفق عليه يعاقب بالحبس حتى 3 سنوات وغرامة حتى 225 دينار. ببساطة: قبل ما توقع سند لأمر اقرأ المبلغ والتاريخ واكتبهم بخطك، ولا توقع شيك ولا سند على بياض أبدًا — ولو اضطررت صوّر الورقة قبل ما توقع.",
          qEn:"What is the difference between a promissory note and a cheque, and what is the danger of signing in blank?",
          aEn:"Under Article 506 of Commercial Code No. 68 of 1980, a promissory note is a promise by the maker to pay a specific sum to a specific person on a specific date, and the maker is bound in it as the acceptor of a bill of exchange is bound (Article 509) — a debt deferred to a date. A cheque, under Article 532, is payable on sight — your money now, not later — it may only be drawn on a bank (Article 513), and the drawer must have funds at the time of issue (Article 514). The most important difference: a cheque without funds is a crime — Article 237 of the Penal Code: up to 3 years' imprisonment and a fine of up to 500 dinars, and the complaint to the Public Prosecution must be made within 4 months of the date written on the cheque (Article 237 bis (a)); a cheque drawn in Kuwait must be presented for payment within one month (Article 533). A promissory note has no criminal protection like the cheque — it is collected civilly by a payment order. And the most dangerous thing: signing in blank — Article 262 of the Penal Code: whoever is entrusted with a paper signed in blank and writes above your signature a debt instrument contrary to what was agreed is punished with up to 3 years' imprisonment and a fine of up to 225 dinars. In simple terms: before signing a promissory note, read the amount and the date and write them in your own hand, and never sign a cheque or a note in blank — if you must, photograph the paper before signing." },
        { dept:"consumer", q:"أبيع من بيتي على الإنستغرام، هل أحتاج رخصة؟",
          a:"نعم. المادة 1 من قانون تراخيص المحلات التجارية رقم 111 لسنة 2013: «لا يجوز فتح أو تملك أي منشأة أو مكتب بقصد الاشتغال بالتجارة أو مزاولة مهنة أو حرفة، إلا بعد الحصول على ترخيص في هذا الشأن من وزارة التجارة والصناعة.» ببساطة: عندك خيارين — رخصة تجارية بمحل أو مكتب (مدتها 4 سنوات، وشرطها تكون كويتي أو خليجي وعمرك 21 سنة فأكثر)، أو رخصة منزلية — رخصة الأعمال الحرة — بالقرار الوزاري 216 لسنة 2026: تشتغل من بيتك بدون محل، بس بشروط: شركة شخص واحد وأنت المؤسس والمدير، كويتي الجنسية، عمرك 21 فأكثر، كامل الأهلية، وما عليك حكم نهائي في جناية أو جريمة مخلة بالشرف والأمانة إلا إذا رُد إليك اعتبارك، والترخيص 4 سنوات قابلة للتجديد. والأهم: ممنوع تستقبل زباين في البيت — البيع أونلاين أو في المعارض والأسواق المؤقتة — ولازم حساب بنكي باسم الشركة ودفع إلكتروني معتمد من البنك المركزي فقط، وتظهر اسم الشركة ورقم السجل التجاري على موقعك وحساباتك. والأنشطة محددة بجدول معتمد بالقرار 217 لسنة 2026. والخطر: إذا اشتغلت برخصة غيرك أو أجّرت رخصتك لغيرك، هذا تستر تجاري — والمرسوم بقانون 78 لسنة 2026 يدخل حيز التنفيذ في فبراير 2027، وعقوبته حبس لا يقل عن سنة ولا يزيد على ثلاث سنوات، وغرامة لا تقل عن عشرة آلاف دينار ولا تزيد على مئة ألف دينار أو ما يعادل الأرباح أيهما أكبر.",
          qEn:"I sell from my home on Instagram — do I need a licence?",
          aEn:"Yes. Article 1 of Law No. 111 of 2013 on Commercial Shop Licences provides: “No establishment or office may be opened or owned for the purpose of engaging in trade or practising a profession or craft except after obtaining a licence to that effect from the Ministry of Commerce and Industry.” In simple terms: you have two options — a commercial licence with a shop or office (valid for four years, requiring Kuwaiti or GCC nationality and age 21 or over), or a home licence — the freelance business licence — under Ministerial Decision No. 216 of 2026: you work from your home without a shop, but with conditions: a single-person company with you as founder and manager, Kuwaiti national, aged 21 or over, of full capacity, with no final judgment of a custodial sentence for a felony or a crime against honour or trust unless rehabilitated, and the licence is for four years, renewable. Most importantly: you may not receive clients at home — sell online or at exhibitions and temporary markets — you must have a bank account in the company's name and use only electronic payment approved by the Central Bank, and display the company name and commercial registration number on your website and accounts. Activities are set by an approved table under Decision No. 217 of 2026. And the risk: if you work under someone else's licence or rent your licence to someone else, that is commercial concealment — Decree-Law No. 78 of 2026 enters into force in February 2027, and its penalty is imprisonment of no less than one year and no more than three years, and a fine of no less than ten thousand dinars and no more than one hundred thousand dinars, or the equivalent of the profits, whichever is greater." },
        { dept:"family", q:"اتفقنا على الطلاق بالتراضي، شنو لازم تتضمن التسوية؟",
          a:"الطلاق بالتراضي — الخلع — هو طلاق الزوج زوجته نظير عوض تراضيا عليه (المادة 111 من قانون الأحوال الشخصية رقم 51 لسنة 1984)، والطلاق على بدل بائن يزيل الزوجية في الحال (المادتان 98 و110). ببساطة: قبل ما توقعون، اتفقوا على خمس نقاط واكتبوها: الحضانة للأم (المادة 189)، وشرط إمساك الأب للولد مدة الحضانة باطل (المادة 118). النفقة: الأب الموسر ينفق على ولده الفقير العاجز عن الكسب لين يستغني (المادة 202)، والمتعة بما لا يجاوز نفقة سنة ما تستحق إذا الطلاق برضا الزوجة (المادة 165) إلا إذا اتفقتوا على مبلغ بديل. السكن: أجرة مسكن الحضانة على اللي تلزمه نفقة المحضون (المادة 198)، والحاضنة تقبض نفقة المحضون ومنها أجرة سكناه (المادة 197). الرؤية للأبوين والأجداد بس، والحاضن ما يقدر يمنع أحد منهم (المادة 196). المؤخر: المهر المؤجل يستحق بالبينونة — يعني بالطلاق (المادة 56) — فلازم يُكتب بالاتفاق: يندفع كامل، أو يُتنازل عنه صراحة كجزء من البدل. والقاعدة الذهبية (المادة 115): العوض المتفق عليه هو الواجب، وما جُعل عوضًا ما يسقط — يعني أي حق ما ذكرتوه بالاتفاق يبقى لك.",
          qEn:"We agreed on a divorce by mutual consent — what must the settlement cover?",
          aEn:"Divorce by agreement — khula — is the husband divorcing his wife for compensation they agree upon (Article 111 of Personal Status Law No. 51 of 1984), and a divorce for compensation is irrevocable and ends the marriage immediately (Articles 98 and 110). In simple terms: before you sign, agree on five points and write them down: custody belongs to the mother (Article 189), and a condition that the father keeps the child during the custody period is void (Article 118). Maintenance: a solvent father must maintain his poor child who is unable to earn until he becomes self-sufficient (Article 202), and the mut'a — no more than one year's maintenance — is not due if the divorce is with the wife's consent (Article 165), unless you agree on a substitute amount. Housing: the rent of the custody home is on whoever owes the child's maintenance (Article 198), and the custodian receives the child's maintenance, including his housing rent (Article 197). Visitation belongs to the parents and grandparents only, and the custodian may not prevent any of them (Article 196). The deferred dowry: the deferred dowry becomes due upon irrevocable divorce — that is, upon the divorce (Article 56) — so it must be written in the agreement: paid in full, or expressly waived as part of the compensation. And the golden rule (Article 115): the agreed compensation is what is due, and nothing that was not made compensation is dropped — any right you did not mention in the agreement remains yours." },
        { dept:"family", q:"أقدر أسافر بعيالي برا الكويت بدون موافقة الطرف الثاني؟",
          a:"لا، إذا كان السفر سفر إقامة. المادة 195 من قانون الأحوال الشخصية رقم 51 لسنة 1984: «ليس للحاضنة أن تسافر بالمحضون إلى دولة أخرى للإقامة إلا بإذن وليه، أو وصيه. وليس للولي أبا كان أو غيره أن يسافر بالمحضون سفر إقامة في مدة حضانته إلا بإذن حاضنته.» ببساطة: الإذن متبادل — الحاضنة (غالبًا الأم) ما تقدر تسافر بالمحضون لدولة ثانية عشان تقيم فيها إلا بإذن الولي (غالبًا الأب)، والأب ما يقدر يسافر بالمحضون سفر إقامة خلال مدة الحضانة إلا بإذن الحاضنة. والمادة 195 تتكلم عن سفر الإقامة، مو عن رحلة قصيرة — لكن إذا في خلاف بينكم أو منع سفر صادر، لا تسافر إلا بإذن. وإذا الطرف الثاني رفض، الحل إنك تطلب من قاضي الأمور الوقتية في محكمة الأسرة أمر على عريضة بالإذن بالسفر، ونفس القاضي يقدر يأمر بمنع سفر المحضون أو باستخراج جواز سفره وتجديده وتسليمه (المادة 11 من قانون محكمة الأسرة رقم 12 لسنة 2015). والسفر بدون إذن يخالف المادة 195، والطرف الثاني يقدر يلجأ للمحكمة ويطلب منع السفر — غير إن السفر يقطع حقه في الرؤية (المادة 196). ملاحظة: الأحكام أعلاه من قانون الأحوال الشخصية رقم 51 لسنة 1984 (القانون العام)؛ وأحكام الأسرة الجعفرية لها تنظيم خاص بموجب القانون رقم 124 لسنة 2019.",
          qEn:"Can I travel with my children outside Kuwait without the other parent's consent?",
          aEn:"No, if the travel is for residence. Article 195 of Personal Status Law No. 51 of 1984 provides: “The custodian may not travel with the child to another country for residence except with the permission of his guardian or his executor. The guardian, whether the father or another, may not travel with the child for residence during the period of custody except with the permission of the custodian.” In simple terms: the permission is mutual — the custodian (usually the mother) may not travel with the child to another country for residence except with the guardian's permission (usually the father), and the father may not travel with the child for residence during the custody period except with the custodian's permission. Article 195 speaks of residence travel, not a short trip — but if there is a dispute between you or a travel ban in force, do not travel except with permission. If the other party refuses, the solution is to ask the interim judge at the Family Court for an order on petition permitting the travel, and the same judge may order a ban on the child's travel or the issuance, renewal and delivery of his passport (Article 11 of Family Court Law No. 12 of 2015). Travelling without permission violates Article 195, and the other party may go to court and ask for a travel ban — besides which, travel cuts off his right of visitation (Article 196). Note: the rules above are from Personal Status Law No. 51 of 1984 (the general law); Jaafari family rules have a special regime under Law No. 124 of 2019." },
        { dept:"civil", q:"صار لي خطأ طبي، وين أشتكي ومتى؟",
          a:"مو وزارة الصحة — جهاز المسؤولية الطبية هو المختص دون غيره بالرأي الفني في الأخطاء الطبية، حكومي أو أهلي (المادة 37 من القانون رقم 70 لسنة 2020). قدّم شكواك إلكترونيًا على موقع الجهاز بهويتي، وارفق أوراقك، وتابعها على تطبيق سهل. واللجنة تصدر تقريرها خلال تسعين يوم (المادة 48)، ولك تعترض عليه خلال خمسطعش يوم من استلامه (المادة 49). ببساطة: الخطأ الطبي يقوم إذا خالف الطبيب أصول الطب الثابتة أو جهلها، أو قصّر في رعايتك ومتابعتك، أو سوى عملية وهو مو متخصص فيها — أما المضاعفات المعروفة فمو خطأ طبي، ولا إذا كان الضرر من إهمالك أنت أو رفضك للعلاج (المادة 34). وإذا ثبت الخطأ، العقوبات التأديبية توصل لغرامة ألف دينار ووقف الترخيص سنة أو إلغائه (المادة 75). أما التعويض فدعوى مدنية بالمحكمة — كل من أحدث بفعله الخاطئ ضررًا بغيره يلتزم بتعويضه (المادة 227 من القانون المدني). ولا تتأخر: الدعاوى تسقط بمضي ثلاث سنوات من تاريخ العمل الطبي (المادة 84).",
          qEn:"I suffered a medical error — where do I complain, and when?",
          aEn:"Not the Ministry of Health — the Medical Responsibility Authority is exclusively competent to give the technical opinion on medical errors, in the government or private sector (Article 37 of Law No. 70 of 2020). File your complaint online on the Authority's website with Hawiyati, attach your documents, and track it on the Sahel app. The committee issues its report within ninety days (Article 48), and you may object to it within fifteen days of receiving it (Article 49). In simple terms: a medical error arises if the doctor violates or is ignorant of established medical principles, falls short in your care and follow-up, or performs an operation outside his speciality — while known complications are not a medical error, nor is harm caused by your own negligence or refusal of treatment (Article 34). If the error is proven, the disciplinary penalties reach a fine of one thousand dinars and suspension of the licence for a year or its revocation (Article 75). Compensation, however, is a civil claim before the court — whoever causes harm to another by his wrongful act must compensate him (Article 227 of the Civil Code). And do not delay: claims lapse after three years from the date of the medical act (Article 84)." },
        { dept:"labor", q:"عندي عاملين في مؤسسة فردية، هل لازم أفتح حساب رواتب لهم؟",
          a:"لا. المادة 57 من قانون العمل رقم 6 لسنة 2010 (المعدلة بالقانون رقم 32 لسنة 2016) تلزم صاحب العمل اللي عنده 5 عمال فأكثر إنه يدفع مستحقات عماله في حساباتهم لدى المؤسسات المالية المحلية، والقوى العاملة تقدر تطلب منه كشف التحويلات. وأنت عندك عاملين بس، فالالتزام هذا ما ينطبق عليك، ونوع المنشأة (مؤسسة فردية) ما يغيّر الحكم — العبرة بعدد العمال مو بشكل المنشأة. بس الأجور لازم تندفع كاملة وفي وقتها (المادة 56: الأجر الشهري يندفع مرة على الأقل في الشهر، وما يتأخر عن اليوم السابع من تاريخ استحقاقه). ونصيحتي لك كصاحب عمل: حتى لو التحويل البنكي مو ملزم عليك، ادفع بطريقة تثبت الدفع — تحويل بنكي أو إيصال موقع من العامل كل شهر — عشان تحمي نفسك لو عامل ادعى بعدين إنه ما استلم أجره. ولو عدد العمال وصل 5 فأكثر، لازم تفتح حسابات رواتب لهم وتحوّل عليها.",
          qEn:"I have two workers in a sole proprietorship — must I open salary accounts for them?",
          aEn:"No. Article 57 of Labour Law No. 6 of 2010 (as amended by Law No. 32 of 2016) obliges an employer with five or more workers to pay their dues into their accounts with local financial institutions, and the Public Authority for Manpower may request transfer statements. With only two workers, that duty does not apply to you, and the type of establishment (a sole proprietorship) does not change the rule — what matters is the number of workers, not the form of the establishment. But wages must still be paid in full and on time (Article 56: a monthly wage is paid at least once a month, and no later than the seventh day after its due date). And a tip for you as an employer: even though a bank transfer is not obligatory for you, pay in a way that proves payment — a bank transfer or a receipt signed by the worker each month — to protect yourself if a worker later claims he did not receive his wage. And if the number of workers reaches five or more, you must open salary accounts for them and transfer to them." },
        { dept:"labor", q:"صاحب العمل يخصم من راتبي عشان دين عليه، كم أقصى خصم؟",
          a:"تنص المادة 59 من قانون العمل في القطاع الأهلي (القانون رقم 6 لسنة 2010) على: «أ- لا يجوز استقطاع أكثر من 10 في المئة من أجر العامل وفاء لديون أو قروض مستحقة لصاحب العمل ولا يتقاضى الأخير عنها أية فائدة.» ببساطة: إذا كان الدين أو القرض لصاحب العمل نفسه، ما يقدر يخصم من راتبك أكثر من 10%، وما يقدر ياخذ أي فائدة. والنسبة 10% تخص ديون وقروض صاحب العمل بس. وانتبه: الفقرة (ب) من نفس المادة تقول إن أجرك ما يجوز الحجز عليه أو الخصم منه إلا بحدود 25% لدين النفقة أو المأكل أو الملبس أو الديون الأخرى ومنها دين صاحب العمل، ويُقدَّم دين النفقة عند التزاحم.",
          qEn:"My employer deducts from my salary for a debt I owe him — what is the maximum deduction?",
          aEn:"Article 59 of the Private Sector Labour Law (Law No. 6 of 2010) provides: “(a) No more than 10 per cent of the worker's wage may be deducted in settlement of debts or loans owed to the employer, and the employer may not charge any interest on them.” In simple terms: if the debt or loan is owed to the employer himself, he may not deduct more than 10% of your wage, and he may not charge any interest. The 10% cap applies only to the employer's own debts and loans. Note: paragraph (b) of the same article says your wage may not be seized or deducted from beyond 25%, for maintenance, food, clothing or other debts — including the employer's debt — with maintenance debts taking priority when debts compete." },
        { dept:"labor", q:"انحبست احتياطيًا، هل يقدر صاحب العمل يفصلني؟",
          a:"لا، إلا إذا أُدنت بحكم نهائي. تنص المادة 43 من قانون العمل في القطاع الأهلي (القانون رقم 6 لسنة 2010) على: «إذا حبس العامل بسبب اتهام صاحب العمل له حبسا احتياطيا أو تنفيذا لحكم قضائي غير نهائي، اعتبر موقوفا عن العمل ولا يجوز لصاحب العمل إنهاء عقده إلا إذا أدين بحكم نهائي. وإذا صدر حكم ببراءته من التهمة أو التهم التي أسندها إليه صاحب العمل التزم هذا الأخير بصرف أجره عن مدة وقفه، مع تعويضه تعويضا عادلا تقدره المحكمة.» ببساطة: الحبس الاحتياطي أو تنفيذ حكم غير نهائي بسبب اتهام صاحب العمل لك يوقفك عن العمل بس وما ينهي عقدك، وإذا طلعت بريء يصرف لك أجرك عن مدة الوقف مع تعويض عادل تقدره المحكمة.",
          qEn:"I was held in precautionary detention — can my employer dismiss me?",
          aEn:"No, unless you are convicted by a final judgment. Article 43 of the Private Sector Labour Law (Law No. 6 of 2010) provides: “If a worker is imprisoned due to an accusation by his employer, whether in precautionary detention or in execution of a non-final court judgment, he shall be considered suspended from work, and the employer may not terminate his contract unless he is convicted by a final judgment. If a judgment of acquittal is issued for the charge or charges levelled against him by the employer, the employer shall pay him his wage for the period of his suspension, together with fair compensation assessed by the court.” In simple terms: precautionary detention, or detention under a non-final judgment, because of your employer's accusation only suspends you from work — it does not end your contract — and if you are acquitted, he must pay your wage for the suspension period plus fair compensation assessed by the court." },
        { dept:"consumer", q:"اشتريت ولم يعطوني فاتورة، شنو حقي؟",
          a:"تنص المادة 15 من القانون رقم 39 لسنة 2014 بشأن حماية المستهلك على: «يلتزم المزود بأن يقدم للمستهلك فاتورة مكتوبة باللغة العربية على الأقل تثبت التعامل أو التعاقد معه على المنتج، متضمنة بصفة خاصة تاريخ التعامل أو التعاقد وثمن المنتج ومواصفاته ومنشأه وطبيعته ونوعيته وكميته، وأية بيانات أخرى تحددها اللائحة التنفيذية لهذا القانون.» ببساطة: الفاتورة بالعربي حقك، ولازم تتضمن تاريخ الشراء والثمن والمواصفات والمنشأ والطبيعة والنوع والكمية — احتفظ فيها لأنها إثباتك إذا طلع بالمنتج عيب أو احتجت ترجّعه أو تشتكي.",
          qEn:"I bought something and they did not give me an invoice — what are my rights?",
          aEn:"Article 15 of Law No. 39 of 2014 on Consumer Protection provides: “The supplier must provide the consumer with an invoice written in Arabic at least, proving the dealing or contract with him for the product, including in particular the date of the dealing or contract, the price of the product, its specifications, origin, nature, type and quantity, and any other information specified by the Executive Regulation of this Law.” In simple terms: an invoice in Arabic is your right, and it must state the date of purchase, the price, the specifications, origin, nature, type and quantity — keep it, because it is your proof if the product turns out defective or if you need to return it or complain." },
        { dept:"consumer", q:"اشتريت منتج وطلع فيه خطر على سلامتي، شنو أسوي؟",
          a:"تنص المادة 16 من القانون رقم 39 لسنة 2014 بشأن حماية المستهلك على أن المزود ملزم خلال 7 أيام كحد أقصى من اكتشافه أو علمه بوجود عيب في سلعة أو منتج أن يبلغ اللجنة الوطنية لحماية المستهلك عن العيب وأضراره المحتملة، وإذا كان العيب يضر بصحة المستهلك أو سلامته فالإبلاغ يكون فورًا مع إعلان توقفه عن إنتاجه والتعامل عليه واستدعائه وتحذير المستهلكين. وبطلبك تقدر تطلب إبدال المنتج أو إصلاحه إذا كان قابلًا لذلك أو إرجاعه مع رد قيمته دون أي تكلفة إضافية، مع التعويض إذا أصبت بأضرار من الاستخدام. ببساطة: إذا اشتريت منتج وطلع خطر على سلامتك، بلّغ إدارة حماية المستهلك فورًا واحتفظ بالمنتج والفاتورة، واطلب الإبدال أو الإصلاح أو رد القيمة.",
          qEn:"I bought a product that turned out to be dangerous to my safety — what should I do?",
          aEn:"Article 16 of Law No. 39 of 2014 on Consumer Protection requires the supplier, within a maximum of seven days from discovering or learning of a defect in a good or product, to notify the National Consumer Protection Committee of the defect and its potential harm; if the defect may harm the consumer's health or safety, the notification must be immediate, together with announcing that production and dealing in it have stopped, recalling it and warning consumers. At your request, you may demand that the product be replaced or repaired if that is possible, or returned with a full refund at no extra cost, plus compensation if you were harmed by using it. In simple terms: if you bought a product that turns out to be dangerous to your safety, report it to the Consumer Protection Department immediately, keep the product and the invoice, and demand replacement, repair or a refund." },
        { dept:"consumer", q:"أبي أشتري بالتقسيط، شنو البيانات اللي لازم يعطيني إياها البايع قبل التوقيع؟",
          a:"تنص المادة 18 من القانون رقم 39 لسنة 2014 بشأن حماية المستهلك على أنه في حالة البيع بالتقسيط أو تقاضي مقابل الخدمة على أقساط، يلتزم المزود أو مقدم الخدمة قبل التعاقد بأحكام القانون رقم 2 لسنة 2001، وتقديم هذه البيانات للمستهلك: الجهة المقدمة للمنتج أو الخدمة، وسعره نقدًا، ومدة التقسيط، والتكلفة الإجمالية للبيع، وعدد الأقساط وقيمة كل قسط، والمبلغ المطلوب دفعه مقدمًا إن وُجد. ببساطة: لا توقّع عقد تقسيط قبل ما تشوف كل هالبيانات مكتوبة — خصوصًا التكلفة الإجمالية وقيمة كل قسط — عشان تعرف كم بتدفع فعليًا فوق سعر الكاش.",
          qEn:"I want to buy in instalments — what information must the seller give me before I sign?",
          aEn:"Article 18 of Law No. 39 of 2014 on Consumer Protection provides that, in a sale by instalments or where a service is charged for in instalments, the supplier or service provider must, before contracting, comply with the provisions of Law No. 2 of 2001 and give the consumer the following information: the entity providing the product or service, its cash price, the instalment duration, the total cost of the sale, the number of instalments and the value of each, and any advance payment required. In simple terms: do not sign an instalment contract before you see all of this in writing — especially the total cost and the value of each instalment — so you know how much you will actually pay above the cash price." },
        { dept:"labor", q:"كم ساعات العمل المسموح بها في قانون العمل؟",
          a:"تنص المادة 64 من قانون العمل في القطاع الأهلي (القانون رقم 6 لسنة 2010) على: «مع عدم الإخلال بأحكام المادة 21 من هذا القانون لا يجوز تشغيل العامل أكثر من ثماني وأربعين ساعة أسبوعيا أو ثماني ساعات يوميا إلا في الحالات المنصوص عليها في هذا القانون، وتكون ساعات العمل في شهر رمضان المبارك ستا وثلاثين ساعة أسبوعيا. ويجوز إنقاص ساعات العمل في الأعمال المرهقة أو المضرة بالصحة أو لظروف قاسية وذلك بقرار يصدر من الوزير.» ببساطة: الأصل 8 ساعات باليوم أو 48 ساعة بالأسبوع، وفي رمضان 36 ساعة بالأسبوع، والأعمال المرهقة أو المضرة بالصحة يجوز إنقاص ساعاتها بقرار من الوزير. والعمل الإضافي حدّه ساعتان في اليوم الواحد وبأمر كتابي من صاحب العمل (المادة 66).",
          qEn:"How many working hours are allowed under the Labour Law?",
          aEn:"Article 64 of the Private Sector Labour Law (Law No. 6 of 2010) provides: “Without prejudice to Article 21 of this Law, a worker may not be employed for more than forty-eight hours a week or eight hours a day except in the cases provided for in this Law; working hours in the blessed month of Ramadan shall be thirty-six hours a week. Working hours may be reduced in arduous or health-harming work or in harsh conditions, by a decision issued by the Minister.” In simple terms: the rule is 8 hours a day or 48 a week, 36 a week in Ramadan, and hours may be reduced for arduous or health-harming work by ministerial decision. Overtime is capped at two hours a day by written order of the employer (Article 66)." },
        { dept:"labor", q:"هل يجوز فصل العامل بسبب نشاطه النقابي أو مطالبته بحقوقه؟",
          a:"لا. تنص المادة 46 من قانون العمل في القطاع الأهلي (القانون رقم 6 لسنة 2010) على: «لا يجوز إنهاء خدمة العامل من دون مبرر أو بسبب نشاطه النقابي أو بسبب المطالبة أو التمتع بحقوقه المشروعة وفقا لأحكام القانون، كما لا يجوز إنهاء خدمة العامل بسبب الجنس أو الأصل أو الدين.» ببساطة: صاحب العمل ما يقدر ينهي خدمتك بدون مبرر، ولا بسبب نشاطك في النقابة، ولا لأنك طالبت بحقوقك القانونية أو تمتعت فيها، ولا بسبب جنسك أو أصلك أو دينك. وإذا ثبت أن الفصل تعسفي، لك حق الطعن في قرار الفصل أمام الدائرة العمالية المختصة، وإذا ثبت بحكم نهائي أن صاحب العمل تعسف في فصلك، استحققت مكافأة نهاية الخدمة وتعويضًا عما لحقك من أضرار مادية وأدبية (المادة 41).",
          qEn:"Can an employer dismiss a worker for union activity or for claiming his rights?",
          aEn:"No. Article 46 of the Private Sector Labour Law (Law No. 6 of 2010) provides: “A worker's service may not be terminated without cause, or because of his trade union activity, or because he claimed or enjoyed his lawful rights under the provisions of the law; nor may a worker's service be terminated because of sex, origin or religion.” In simple terms: your employer may not end your service without cause, because of your union activity, because you claimed or enjoyed your lawful rights, or because of your sex, origin or religion. If the dismissal is proven arbitrary, you may challenge the dismissal decision before the competent Labour Circuit, and if a final judgment finds the employer acted arbitrarily, you are entitled to your end-of-service benefit and compensation for the material and moral harm you suffered (Article 41)." },
        { dept:"criminal", q:"وصلني خبر عاجل على الواتساب، هل أعيد إرساله؟",
          a:"انتبه قبل ما تعيد الإرسال. تنص المادة 70 (ب) من القانون رقم 37 لسنة 2014 بإنشاء هيئة تنظيم الاتصالات وتقنية المعلومات (المعدل بالقانون رقم 98 لسنة 2015) على: «كل من أقدم بأي وسيلة من وسائل الاتصالات، على توجيه رسائل تهديد أو إهانة أو رسائل منافية للآداب أو نقل خبراً مختلقاً بقصد إثارة الفزع يعاقب بالحبس مدة لا تزيد على سنتين وبغرامة لا تزيد على خمسة آلاف دينار أو بإحدى هاتين العقوبتين.» ببساطة: نقل خبر مختلق بقصد إثارة الفزع جريمة — تأكد من الخبر من مصدر رسمي قبل ما تنشره أو تعيد إرساله، ونفس العقوبة على رسائل التهديد أو الإهانة أو الرسائل المنافية للآداب بأي وسيلة اتصالات.",
          qEn:"I received breaking news on WhatsApp — may I forward it?",
          aEn:"Be careful before you forward it. Article 70(b) of Law No. 37 of 2014 on the Establishment of the Communications and Information Technology Regulatory Authority (as amended by Law No. 98 of 2015) provides: “Whoever, by any means of communication, sends threatening or insulting messages, or messages contrary to morals, or conveys a fabricated story with the intent of causing panic shall be punished with imprisonment for a term not exceeding two years and a fine not exceeding five thousand dinars, or either of these two penalties.” In simple terms: spreading a fabricated story to cause panic is a crime — verify the story with an official source before you publish or forward it, and the same penalty applies to threatening or insulting messages or messages contrary to morals sent by any means of communication." },
        { dept:"criminal", q:"شخص أفشى رقم تلفوني غير المعلن، هل في ذلك عقوبة؟",
          a:"نعم. تنص المادة 72 من القانون رقم 37 لسنة 2014 بإنشاء هيئة تنظيم الاتصالات وتقنية المعلومات (المعدل بالقانون رقم 98 لسنة 2015) على: «كل من أقدم على كتم رسالة عليه نقلها بواسطة شبكات الاتصال إلى شخص آخر أو رفض نقل رسائل طلب منه نقلها سواء من قبل المرخص له أو الهيئة، أو نسخ أو أفشى رسالة أو عبث بالبيانات المتعلقة بأحد المشتركين بما في ذلك أرقام الهواتف غير المعلنة والرسائل المرسلة أو المستقبلة يعاقب بالحبس مدة لا تزيد على سنتين وبغرامة لا تزيد على خمسة آلاف دينار ولا تقل عن خمسمائة دينار أو بإحدى هاتين العقوبتين.» ببساطة: رقم تلفونك غير المعلن بيانات خاصة محمية بالقانون — اللي ينسخ أو يفشي رسالة، أو يعبث ببيانات مشترك ومنها أرقام الهواتف غير المعلنة والرسائل المرسلة أو المستقبلة، يعاقب بالحبس حتى سنتين وغرامة من 500 إلى 5,000 دينار أو إحدى العقوبتين.",
          qEn:"Someone disclosed my unlisted phone number — is that punishable?",
          aEn:"Yes. Article 72 of Law No. 37 of 2014 on the Establishment of the Communications and Information Technology Regulatory Authority (as amended by Law No. 98 of 2015) provides: “Whoever withholds a message he is required to convey by means of communications networks to another person, or refuses to convey messages he was asked to convey, whether by the licensee or the Authority, or copies or discloses a message, or tampers with the data of a subscriber, including unlisted telephone numbers and sent or received messages, shall be punished with imprisonment for a term not exceeding two years and a fine not exceeding five thousand dinars and not less than five hundred dinars, or either of these two penalties.” In simple terms: your unlisted phone number is protected personal data — whoever copies or discloses a message, or tampers with a subscriber's data, including unlisted phone numbers and sent or received messages, is punished with up to two years' imprisonment and a fine of 500 to 5,000 dinars, or either penalty." },
        { dept:"environment", q:"لقيت عش طيور أو قوقعة في الكشتة، هل أقدر آخذها؟",
          a:"لا. تنص المادة 100 من قانون حماية البيئة رقم 42 لسنة 2014 (المعدل بالقانون رقم 99 لسنة 2015) على: «يحظر صيد أو قتل أو إمساك أو جمع أو إيذاء أو حيازة أو نقل الكائنات الفطرية البرية والبحرية حية كانت أو ميتة أو المساس بصغار هذه الكائنات أو بيضها أو أعشاشها أو موائلها، وتحدد اللائحة التنفيذية لهذا القانون أنواع وأعداد الكائنات المسموح صيدها في مواسم وأماكن محددة، ويستثنى من ذلك الصيد للأغراض العلمية بعد موافقة الجهات المعنية المختصة بالتنسيق مع الهيئة.» والعقوبة في المادة 149: الحبس مدة لا تزيد على سنة وغرامة من 500 إلى 5,000 دينار أو بإحدى هاتين العقوبتين، مع مصادرة الكائنات المضبوطة والأدوات المستخدمة. ببساطة: إذا لقيت عش طيور أو قوقعة أو أي كائن فطري في الكشتة، لا تاخذه ولا تمسّه — صوّره من بعيد وخلّه مكانه.",
          qEn:"I found a bird's nest or a shell while camping — may I take it?",
          aEn:"No. Article 100 of Environmental Protection Law No. 42 of 2014 (as amended by Law No. 99 of 2015) provides: “It is prohibited to hunt, kill, catch, collect, harm, acquire or transport wild land and marine organisms, whether alive or dead, or to prejudice their juveniles, eggs, nests or their habitats; the Executive Regulation of this Law shall determine the types and numbers of organisms allowed to be hunted in certain seasons and specific areas. Hunting for scientific purposes shall be exempted after the approval of the competent concerned authorities in coordination with the Authority.” The penalty under Article 149 is imprisonment for no more than one year and a fine of 500 to 5,000 dinars, or either penalty, together with confiscation of the seized organisms and the tools used. In simple terms: if you find a bird's nest, a shell or any wild organism while camping, do not take it or touch it — photograph it from a distance and leave it where it is." },
        { dept:"civil", q:"كسرت مرآة سيارة ومشيت، هل يلزمني التعويض؟",
          a:"نعم. تنص المادة 227 من القانون المدني (المرسوم بقانون رقم 67 لسنة 1980) على: «كل من أحدث بفعله الخاطئ ضررا بغيره يلتزم بتعويضه، سواء كان في إحداثه الضرر مباشرا أو متسببا. ويلتزم الشخص بتعويض الضرر الناشئ عن فعله الخاطئ ولو كان غير مميز.» ببساطة: هذه القاعدة العامة للمسؤولية المدنية — أي شخص يحدث بفعله الخاطئ ضررًا بغيره يلتزم بتعويضه، سواء كان مباشرًا في إحداث الضرر أو متسببًا فيه، وحتى لو كان غير مميز. والتعويض يقوم على ثلاثة أركان: خطأ، وضرر، وعلاقة سببية بينهما.",
          qEn:"I broke a car's mirror and walked away — must I pay compensation?",
          aEn:"Yes. Article 227 of the Civil Code (Decree-Law No. 67 of 1980) provides: “Whoever causes harm to another by his wrongful act shall compensate him, whether he caused the harm directly or indirectly. A person shall compensate for the harm arising from his wrongful act even if he lacks discernment.” In simple terms: this is the general rule of civil liability — whoever causes harm to another by a wrongful act must compensate him, whether directly or indirectly, even if he lacks discernment. Compensation rests on three elements: fault, damage, and a causal link between them." },
        { dept:"traffic", q:"ما ربطت حزام الأمان لأن المشوار قصير، كم المخالفة؟",
          a:"بحسب جدول وزارة الداخلية لتعديلات المخالفات المرورية (المرسوم بقانون رقم 5 لسنة 2025 المعدل للمرسوم بقانون رقم 67 لسنة 1976 في شأن المرور): عدم ربط حزام الأمان، أمر الصلح 30 دينارًا. وبعد الإحالة للمحكمة: الحبس مدة لا تزيد على شهر وغرامة لا تقل عن 50 دينارًا ولا تزيد على 100 دينار، أو إحدى هاتين العقوبتين. ببساطة: حزام الأمان مو خيار حتى لو المشوار قصير — وأمر الصلح شيء، وما بعد الإحالة للمحكمة شيء آخر.",
          qEn:"I did not wear my seat belt because the trip was short — what is the fine?",
          aEn:"According to the Ministry of Interior's table of traffic-violation amendments (Decree-Law No. 5 of 2025 amending Decree-Law No. 67 of 1976 on Traffic): failure to wear a seat belt carries a reconciliation order of 30 dinars. After referral to court, the penalty is imprisonment for no more than one month and a fine of no less than 50 dinars and no more than 100 dinars, or either penalty. In simple terms: the seat belt is not optional, even for a short trip — and a reconciliation order is one thing; what follows a court referral is another." },
        { dept:"criminal", q:"هل يجوز التصالح مع المتهم في القضايا الجزائية؟",
          a:"نعم، في جرائم معينة. تنص المادة 240 من قانون الإجراءات والمحاكمات الجزائية (القانون رقم 17 لسنة 1960) على: «في الجرائم التي يشترط لرفع الدعوى فيها صدور شكوى من المجني عليه، وكذلك في جرائم الإيذاء والتعدي التي لا تزيد عقوبتها على الحبس لمدة خمس سنوات وجرائم انتهاك حرمة الملك والتخريب والإتلاف الواقع على أملاك الأفراد، والتهديد وابتزاز الأموال بالتهديد، يجوز للمجني عليه أن يعفو عن المتهم أو يتصالح معه على مال قبل صدور الحكم أو بعده. وتسري على هذا الصلح شروط الشكوى من حيث الشكل ومن حيث أهلية التصالح.» ببساطة: المجني عليه يقدر يعفو عن المتهم أو يتصالح معه على مال، قبل الحكم أو بعده، في الجرائم اللي يشترط القانون لرفعها شكوى، وجرائم الإيذاء والتعدي اللي عقوبتها ما تزيد على 5 سنوات، وانتهاك حرمة الملك والتخريب والإتلاف على أملاك الأفراد، والتهديد والابتزاز. ويترتب على الصلح أو العفو الفردي ما يترتب على الحكم بالبراءة من آثار (المادة 241).",
          qEn:"May I reconcile with the accused in a criminal case?",
          aEn:"Yes, in certain crimes. Article 240 of the Criminal Procedures Law (Law No. 17 of 1960) provides: “In crimes for which the filing of a case requires a complaint by the victim, as well as in crimes of assault and battery whose penalty does not exceed five years' imprisonment, crimes of violating the sanctity of property, sabotage and damage to the property of individuals, threats, and extortion of money by threat, the victim may pardon the accused or reconcile with him for money, before or after the judgment is issued. The conditions of a complaint, as to form and capacity to reconcile, apply to such reconciliation.” In simple terms: the victim may pardon the accused or reconcile with him for money, before or after judgment, in crimes that require a complaint to be filed, in assault crimes carrying no more than five years, in property-violation, sabotage and damage crimes, and in threats and extortion. Reconciliation or an individual pardon has the same effects as an acquittal (Article 241)." },
        { dept:"labor", q:"هل يقدر صاحب العمل يجبرني أشتري من محلاته أو من إنتاجه؟",
          a:"لا. تنص المادة 60 من قانون العمل في القطاع الأهلي (القانون رقم 6 لسنة 2010) على: «لا يجوز إلزام العامل بشراء أغذية أو سلع من محال معينة أو مما ينتجه صاحب العمل.» ببساطة: الاختيار لك أنت — صاحب العمل ما يقدر يجبرك تشتري أكل أو سلع من محل معين، ولا من اللي ينتجه هو. اشترِ من المكان اللي يناسبك، وأي إلزام من صاحب العمل مخالفة لنص المادة 60.",
          qEn:"Can my employer force me to buy from its shops or its own products?",
          aEn:"No. Article 60 of the Private Sector Labour Law (Law No. 6 of 2010) provides: “A worker may not be compelled to buy foodstuffs or goods from particular shops, or from what the employer produces.” In simple terms: the choice is yours — your employer may not force you to buy food or goods from a particular shop, or from what it produces. Buy wherever suits you; any such compulsion breaches Article 60." },
        { dept:"labor", q:"شلون فترة التجربة في عقد العمل؟ كم حدّها؟",
          a:"تنص المادة 32 من قانون العمل في القطاع الأهلي (القانون رقم 6 لسنة 2010) على: «تحدد فترة تجربة العامل في عقد العمل بشرط ألا تزيد على مائة يوم عمل ويكون لأي من طرفي العقد إنهاؤه خلال فترة التجربة دون إخطار. فإذا كان الإنهاء من جانب صاحب العمل التزم بدفع مكافأة نهاية الخدمة للعامل عن فترة عمله طبقا لأحكام هذا القانون. ولا يجوز استخدام العامل تحت التجربة لدى صاحب العمل أكثر من مرة، ويصدر الوزير قرارا ينظم شروط وضوابط العمل أثناء الفترة التجريبية.» ببساطة: فترة التجربة تُحدد في عقد العمل وما تزيد على 100 يوم عمل. وأي طرف — أنت أو صاحب العمل — يقدر ينهي العقد خلالها بدون إخطار. وإذا أنهاه صاحب العمل، لازم يدفع لك مكافأة نهاية الخدمة عن فترة عملك. وما يجوز يشغّلك تحت التجربة أكثر من مرة عند نفس صاحب العمل.",
          qEn:"How does the probation period work, and how long can it be?",
          aEn:"Article 32 of the Private Sector Labour Law (Law No. 6 of 2010) provides: “The worker's probation period shall be specified in the employment contract, provided it does not exceed one hundred working days, and either party to the contract may terminate it during the probation period without notice. If the termination is by the employer, he shall pay the worker the end-of-service benefit for his period of work in accordance with the provisions of this Law. A worker may not be employed on probation by the same employer more than once, and the Minister shall issue a decision regulating the terms and conditions of work during the probation period.” In simple terms: the probation period is set in the contract and may not exceed 100 working days. Either party — you or the employer — may end the contract during it without notice. If the employer ends it, he must pay you the end-of-service benefit for the period you worked. And he may not put you on probation more than once with the same employer." },
        { dept:"traffic", q:"تجاوزت السرعة المحددة، كم المخالفة؟",
          a:"بحسب جدول وزارة الداخلية لتعديلات المخالفات المرورية (المرسوم بقانون رقم 5 لسنة 2025 المعدل للمرسوم بقانون رقم 67 لسنة 1976 في شأن المرور): تجاوز السرعة المحددة، أمر الصلح من 70 إلى 150 دينارًا. وإذا أُحيلت المخالفة للمحكمة: الحبس من سنة إلى ثلاث سنوات والغرامة من 600 إلى 1,000 دينار أو بإحدى هاتين العقوبتين. ببساطة: تجاوز السرعة مو بس غرامة — أمر الصلح شيء، وما بعد الإحالة للمحكمة شيء آخر.",
          qEn:"I exceeded the speed limit — what is the fine?",
          aEn:"Under the Ministry of Interior's table of amended traffic violations (Decree-Law No. 5 of 2025 amending Decree-Law No. 67 of 1976 on Traffic): exceeding the set speed limit carries a reconciliation order of 70 to 150 dinars. If the violation is referred to court, the penalty is imprisonment of one to three years and a fine of 600 to 1,000 dinars, or either penalty. In simple terms: speeding is not just a fine — a reconciliation order is one thing, and what follows a court referral is another." },
        { dept:"residence", q:"رزقت بمولود في الكويت، شنو المطلوب وكم المهلة؟",
          a:"تنص المادة 6 من المرسوم بقانون رقم 114 لسنة 2024 في شأن قانون إقامة الأجانب على: «يجب على كل أجنبي يرزق بمولود في دولة الكويت أن يتقدم خلال أربعة أشهر من تاريخ الميلاد إلى الجهة المختصة في وزارة الداخلية بجواز سفر المولود أو وثيقة سفره لحصوله على ترخيص بالإقامة أو مهلة لمغادرة دولة الكويت.» والمخالفة (المادة 27): غرامة لا تقل عن 600 دينار ولا تزيد على 2,000 دينار. ويجوز الصلح (المادة 31): ديناران عن كل يوم تأخير في الشهر الأول، ثم أربعة دنانير عن كل يوم تأخير بعد ذلك. ببساطة: عندك 4 أشهر بس من تاريخ الميلاد تتقدم للداخلية بجواز المولود أو وثيقة سفره، عشان تحصل على ترخيص إقامة أو مهلة للمغادرة.",
          qEn:"I had a baby in Kuwait — what must I do, and by when?",
          aEn:"Article 6 of Decree-Law No. 114 of 2024 on the Foreigners' Residence Law provides: “Every foreigner who is blessed with a newborn in the State of Kuwait must, within four months from the date of birth, present himself to the competent authority at the Ministry of Interior with the newborn's passport or travel document, to obtain a residence permit or a grace period to leave the State of Kuwait.” The penalty (Article 27) is a fine of no less than 600 dinars and no more than 2,000 dinars. Reconciliation is allowed (Article 31): two dinars for each day of delay in the first month, then four dinars for each day of delay thereafter. In simple terms: you have only 4 months from the date of birth to present the newborn's passport or travel document to the Ministry of Interior, to obtain a residence permit or a grace period to leave." },
        { dept:"civil", q:"أعرت جاري شيئًا وما رجّعه، شنو حقي؟",
          a:"الإعارة عقد بلا مقابل يلتزم فيه المعير أن يسلّم المستعير شيئًا غير قابل للاستهلاك ليستعمله ويرجّعه بعد الاستعمال. تنص المادة 649 من القانون المدني (المرسوم بقانون رقم 67 لسنة 1980) على: «الإعارة عقد يلتزم به المعير أن يسلم المستعير شيئا غير قابل للاستهلاك، ليستعمله بنفسه من غير عوض لمدة معينة أو في غرض معين، على أن يرده بعد الاستعمال.» وتنتهي الإعارة بانقضاء الأجل المتفق عليه، فإذا لم يعين لها أجل انتهت باستعمال العارية فيما أعيرت من أجله، فإن لم يكن هناك سبيل لتعيين مدة الإعارة جاز للمعير أن يطلب إنهاءها في أي وقت (المادة 658). ببساطة: إذا أعرت جارك شيئًا — مثل سلّم أسبوع — وطلبته بعد انتهاء المدة أو الغرض، وجب عليه ردّه. وعند انتهاء الإعارة يجب رد الشيء بالحالة اللي كان عليها، دون إخلال بمسؤولية المستعير عن الهلاك أو التلف وفقًا للقانون (المادة 657). وملاحظة: حكم الرد ورد في المادة 658، أما المادة 651 فتتعلق بالمصروفات الاضطرارية التي أنفقها المستعير لحفظ العارية ويلتزم المعير بردّها.",
          qEn:"I lent my neighbour something and he won't return it — what are my rights?",
          aEn:"A loan for use (aariya) is a contract without consideration in which the lender undertakes to hand the borrower a non-consumable thing to use and return after use. Article 649 of the Civil Code (Decree-Law No. 67 of 1980) provides: “A loan for use is a contract by which the lender undertakes to deliver to the borrower a non-consumable thing, for him to use himself without consideration for a fixed period or for a fixed purpose, on condition that he returns it after use.” The loan ends when the agreed term expires; if no term was fixed, it ends when the thing has been used for the purpose for which it was lent, and if there is no way to fix its duration, the lender may ask for it to end at any time (Article 658). In simple terms: if you lent your neighbour something — a ladder for a week, for example — and you ask for it back after the term or purpose has ended, he must return it. On expiry, the borrower must return the thing in the condition it was in, without prejudice to his liability for loss or damage under the law (Article 657). Note: the return rule is in Article 658; Article 651 concerns the necessary expenses the borrower spent to preserve the thing, which the lender must reimburse." },
        { dept:"municipality", q:"زدت دور أو بنيت بدون ترخيص، كم الغرامة؟",
          a:"تنص المادة 38 من القانون رقم 33 لسنة 2016 بشأن بلدية الكويت على: «استثناء من العقوبات المنصوص عليها في الفقرات السابقة، ومع عدم الإخلال بأي عقوبة أشد منصوص عليها في قانون آخر، يعاقب كل من أقام بناء بدون ترخيص أو جاوز عدد الأدوار المرخصة أو تجاوز مساحة البناء المرخصة له أو استعمل المبنى بغير الغرض المخصص له بغرامة لا تقل عن ألف دينار كويتي ولا تجاوز خمسة آلاف دينار مع إزالة المخالفة ورد الشيء إلى أصله لكل متر مربع بناء أو استعمال مخالف للوائح المرعية في المباني الاستثمارية والتجارية والصناعية والحرفية والخدمية. ولا تقل الغرامة عن خمسين دينارا كويتيا ولا تجاوز خمسمائة دينار كويتي مع إزالة المخالفة ورد الشيء إلى أصله عن كل متر مربع بناء أو استعمال مخالف للوائح المرعية في مباني السكن الخاص والنموذجي وما في حكمها.» ببساطة: الغرامة لكل متر مخالف: 1,000 إلى 5,000 دينار للمباني الاستثمارية والتجارية والصناعية والحرفية والخدمية، و50 إلى 500 دينار للسكن الخاص والنموذجي وما في حكمه، مع إزالة المخالفة ورد الشيء لأصله. وإن لم تصحح وضعك في مهلة البلدية أُزيلت المخالفة على نفقتك. وانتبه: المادة تحدد كمان غرامة عامة من 100 إلى 5,000 دينار لمن يخالف أحكام المراسيم واللوائح البلدية.",
          qEn:"I built without a licence or added a floor — what is the fine?",
          aEn:"Article 38 of Law No. 33 of 2016 on the Kuwait Municipality provides: “As an exception to the penalties in the preceding paragraphs, and without prejudice to any more severe penalty in another law, anyone who erects a building without a licence, exceeds the licensed number of floors, exceeds the licensed building area, or uses the building for a purpose other than the one assigned to it, shall be fined no less than one thousand Kuwaiti dinars and no more than five thousand dinars, together with removal of the violation and restoration to the original state, for each square metre of building or use in breach of the applicable regulations in investment, commercial, industrial, craft and service buildings. The fine shall be no less than fifty Kuwaiti dinars and no more than five hundred Kuwaiti dinars, together with removal of the violation and restoration to the original state, for each square metre of building or use in breach of the applicable regulations in private and model housing and the like.” In simple terms: the fine is per square metre in breach — 1,000 to 5,000 dinars for investment, commercial, industrial, craft and service buildings, and 50 to 500 dinars for private and model housing and the like — together with removal of the violation and restoration to the original state. If you do not correct your position within the Municipality's deadline, the violation is removed at your expense. Note: the article also sets a general fine of 100 to 5,000 dinars for breaching the provisions of municipal decrees and regulations." },
        { dept:"criminal", q:"أمر حماية يمنع المعتدي من الاتصال، واتصل رغم ذلك — ما جزاؤه؟",
          a:"تنص المادة 21 من المرسوم بقانون رقم 11 لسنة 2026 في شأن الحماية من العنف الأسري على: «مع عدم الإخلال بأي عقوبة أشد ينص عليها في قانون آخر، يعاقب كل من يخالف أمر الحماية بالحبس مدة لا تقل عن شهر ولا تزيد على ثلاثة أشهر، وبغرامة لا تقل عن خمسمائة دينار ولا تزيد على ألف دينار أو بإحدى هاتين العقوبتين. وإذا اقترنت مخالفة أمر الحماية أو تدابيرها بارتكاب أي فعل من أفعال العنف الأسري في مواجهة أي من المشمولين به، تكون العقوبة الحبس مدة لا تقل عن ثلاثة أشهر ولا تزيد عن ستة أشهر، وبغرامة لا تقل عن ألف دينار ولا تزيد على ألفي دينار أو بإحدى هاتين العقوبتين.» ببساطة: أمر الحماية يصدر من جهة التحقيق أو المحكمة لحماية المعتدى عليه، وقد يشمل منع الاتصال بالمعتدى عليه (المادة 13). واللي يخالفه — مثلًا يتصل بالمعتدى عليها رغم المنع — يعاقب بالحبس من شهر إلى 3 أشهر وغرامة من 500 إلى 1,000 دينار أو إحداهما. وإذا اقترنت المخالفة بفعل عنف أسري، العقوبة حبس من 3 إلى 6 أشهر وغرامة من 1,000 إلى 2,000 دينار أو إحداهما.",
          qEn:"A protection order forbids the abuser from contacting the victim, but he called anyway — what is the penalty?",
          aEn:"Article 21 of Decree-Law No. 11 of 2026 on Protection from Domestic Violence provides: “Without prejudice to any more severe penalty in another law, anyone who violates a protection order shall be punished with imprisonment of no less than one month and no more than three months, and a fine of no less than five hundred dinars and no more than one thousand dinars, or either of these two penalties. If the violation of the protection order or its measures is accompanied by any act of domestic violence against any of the persons covered by it, the penalty shall be imprisonment of no less than three months and no more than six months, and a fine of no less than one thousand dinars and no more than two thousand dinars, or either of these two penalties.” In simple terms: a protection order is issued by the investigating authority or the court to protect the victim, and it may include banning contact with the victim (Article 13). Anyone who violates it — for example, by calling the victim despite the ban — is punished with one to three months' imprisonment and a fine of 500 to 1,000 dinars, or either penalty. If the violation is accompanied by an act of domestic violence, the penalty is three to six months' imprisonment and a fine of 1,000 to 2,000 dinars, or either penalty." },
        { dept:"labor", q:"نقلني صاحب العمل من الأجر الشهري لفئة ثانية بدون موافقتي، هل يجوز؟",
          a:"لا. تنص المادة 58 من القانون رقم 6 لسنة 2010 في شأن العمل في القطاع الأهلي على: «لا يجوز لصاحب العمل أن ينقل عاملًا بالأجر الشهري إلى فئة أخرى بغير موافقته الكتابية على ذلك دون الإخلال بالحقوق التي اكتسبها العامل خلال فترة عمله بالأجر الشهري.» ببساطة: إذا كنت تشتغل بأجر شهري، ما يجوز لصاحب العمل ينقلك لفئة ثانية — مثلًا من أجر شهري لأجر يومي — إلا بموافقتك الكتابية، والموافقة لازم تكون كتابية مو شفهية. وحتى لو وافقت، حقوقك اللي اكتسبتها وأنت بالأجر الشهري تبقى محفوظة، والموافقة على النقل مو تنازل عنها.",
          qEn:"My employer moved me from a monthly wage to another pay category without my consent — is that allowed?",
          aEn:"No. Article 58 of Law No. 6 of 2010 on Labour in the Private Sector provides: “An employer may not transfer a monthly-paid worker to another category without his written consent, without prejudice to the rights the worker acquired during his period of monthly-paid work.” In simple terms: If you work on a monthly wage, your employer may not move you to another category — for example, from a monthly to a daily wage — without your written consent, and the consent must be in writing, not verbal. Even if you consent, the rights you acquired while on a monthly wage remain protected; consenting to the transfer is not a waiver of them." },
        { dept:"labor", q:"عقدي غير محدد المدة، كم مهلة الإخطار قبل إنهائه؟",
          a:"تنص المادة 44 من القانون رقم 6 لسنة 2010 في شأن العمل في القطاع الأهلي على: «إذا كان عقد العمل غير محدد المدة جاز لكل من طرفيه إنهاؤه بعد إخطار الطرف الآخر على الوجه الآتي: (أ) قبل إنهاء العقد بثلاثة أشهر على الأقل بالنسبة للعمال المعينين بأجر شهري. (ب) قبل إنهاء العقد بشهر على الأقل بالنسبة للعمال الآخرين. فإذا لم يراع الطرف الذي أنهى العقد مدة الإخطار فإنه يلتزم بأن يدفع للطرف الآخر بدل مهلة الإخطار مساويًا لأجر العامل عن نفس المدة. (ج) إذا كان الإخطار من جانب صاحب العمل، يحق للعامل أن يتغيب يومًا كاملًا في الأسبوع أو ثماني ساعات أثناء الأسبوع وذلك للبحث عن عمل آخر مع استحقاقه لأجر عن يوم أو ساعات الغياب. ويكون للعامل تحديد يوم الغياب وساعاته بشرط أن يخطر صاحب العمل بذلك في اليوم السابق للغياب على الأقل. (د) لصاحب العمل أن يعفي العامل عن العمل أثناء مهلة الإخطار مع احتساب مدة خدمة العامل مستمرة إلى حين انتهاء تلك المهلة، مع ما يترتب على ذلك من آثار خصوصًا استحقاق العامل أجره عن مهلة الإخطار.» ببساطة: العقد غير محدد المدة ينتهي بالإخطار: 3 أشهر على الأقل لصاحب الأجر الشهري، وشهر على الأقل لباقي العمال. واللي ينهي العقد بدون ما يراعي المهلة يدفع للطرف الثاني بدل إخطار يساوي أجر نفس المدة. وإذا كان الإنهاء من صاحب العمل، لك يوم كامل بالأسبوع أو 8 ساعات للبحث عن شغل ثاني بأجر، وأنت اللي تحدد اليوم والساعات بشرط تخطر صاحب العمل قبلها بيوم على الأقل. ولصاحب العمل يعفيك من العمل أثناء المهلة مع استمرار خدمتك وأجرك.",
          qEn:"My contract is open-ended — how much notice is required before ending it?",
          aEn:"Article 44 of Law No. 6 of 2010 on Labour in the Private Sector provides: “If the employment contract is of indefinite duration, either party may terminate it after notifying the other party as follows: (a) at least three months before termination for monthly-paid workers; (b) at least one month before termination for other workers. If the party terminating the contract does not observe the notice period, it shall pay the other party a notice allowance equal to the worker's wage for the same period. (c) If the notice is given by the employer, the worker is entitled to be absent for one full day per week or eight hours during the week to look for another job, with pay for the day or hours of absence; the worker chooses the day and hours of absence, provided he notifies the employer at least the day before. (d) The employer may exempt the worker from work during the notice period, with the worker's service counted as continuing until the end of that period, together with its effects, in particular the worker's entitlement to his wage for the notice period.” In simple terms: An open-ended contract ends on notice — at least 3 months for monthly-paid workers and at least 1 month for other workers. Whoever ends the contract without observing the notice period pays the other party a notice allowance equal to the wage for that period. If the employer gives the notice, you get a full day a week or 8 hours to look for another job, with pay, and you choose the day and hours, provided you notify the employer at least a day before. The employer may also exempt you from work during the notice period while your service and wage continue." },
        { dept:"health", q:"أبي تقريري الطبي ونتايج تحاليلي من المستشفى، شنو حقي؟",
          a:"تنص المادة 28 من القانون رقم 70 لسنة 2020 في شأن مزاولة مهنة الطب والمهن المساعدة لها وحقوق المرضى والمنشآت الصحية على: «يجب أن يكون لكل مريض ملف خاص به لدى المنشأة الصحية التي قدمت له العلاج أو الاستشارة أو الخدمة أو الرعاية الصحية، توثق فيه كافة المعلومات والبيانات المتعلقة بالمريض وحالته الصحية، ويجب أن يقيد بالملف الإجراءات والفحوصات والتحاليل التي أجريت للمريض والنتائج والتشخيصات التي أسفرت عنها والعلاجات والإرشادات التي تلقاها والمراجعات والمتابعات التي تمت وكذلك بيان الأجهزة والمعدات والأدوات الطبية الدائمة والمؤقتة التي تم تركيبها واستخدامها بجسم المريض. ويحق للمريض أو من يمثله قانونًا طلب الحصول على تقرير طبي مفصل أو مختصر وذلك وفقًا للغرض من التقرير، وفي حدود طلبه من الطبيب المعالج أو المشرف على حالته أو من تكلفه إدارة المنشأة بذلك، ويلتزم الطبيب في هذه الحالة بتزويده بالتقرير من واقع ملفه الطبي شريطة تقديم طلب مكتوب منه أو من ممثله القانوني لإدارة المنشأة، وتحفظ نسخة من ذلك التقرير المقدم للمريض بالملف الطبي. ويحق للمريض أيضًا طلب الحصول على نسخة من التقارير أو نتائج الفحوصات أو التحاليل أو العلاجات وكذلك الفواتير والرسوم الطبية الخاصة به، وتلتزم إدارة المنشأة الصحية بتزويده بما طلب، ويصدر الوزير قرارًا بتحديد الرسوم والإجراءات المنظمة لما سبق.» ببساطة: لكل مريض ملف خاص في المنشأة الصحية يوثق حالته وفحوصاته وتحاليله وعلاجه. ولك — أو لمن يمثلك قانونًا — تطلب تقرير طبي مفصل أو مختصر بطلب مكتوب لإدارة المنشأة، والطبيب ملزم يزودك فيه من واقع ملفك. ولك أيضًا تطلب نسخ من التقارير ونتايج الفحوصات والتحاليل والعلاجات والفواتير والرسوم، والمنشأة ملزمة تزودك بها.",
          qEn:"I want my medical report and test results from the hospital — what is my right?",
          aEn:"Article 28 of Law No. 70 of 2020 on the Practice of Medicine, Allied Health Professions, Patients' Rights and Health Facilities provides: “Every patient shall have a dedicated file at the health facility that provided him with treatment, consultation, service or healthcare, documenting all information and data relating to the patient and his health condition; the file shall record the procedures, examinations and tests performed for the patient, their results and diagnoses, the treatments and guidance he received, the reviews and follow-ups made, and the permanent and temporary medical devices, equipment and instruments implanted in or used on the patient's body. The patient or his legal representative may request a detailed or summary medical report, according to the purpose of the report and within the limits of his request, from the treating physician, the physician supervising his case, or whoever the facility's administration assigns; in this case the physician shall provide him with the report based on his medical file, provided a written request from him or his legal representative is submitted to the facility's administration, and a copy of the report given to the patient shall be kept in the medical file. The patient may also request a copy of the reports, examination or test results, treatments, invoices and medical fees relating to him, and the health facility's administration shall provide him with what he requested; the Minister shall issue a decision setting the fees and procedures governing the above.” In simple terms: Every patient has a dedicated file at the health facility documenting his condition, examinations, tests and treatment. You — or your legal representative — may request a detailed or summary medical report with a written request to the facility's administration, and the physician must provide it from your file. You may also request copies of the reports, test and examination results, treatments, invoices and fees, and the facility must provide them." },
        { dept:"aviation", q:"رحلتي الدولية تأخرت، هل أستحق تعويضًا؟",
          a:"تنص المادة 19 من اتفاقية مونتريال 1999 (توحيد بعض قواعد النقل الجوي الدولي)، المقرّة في الكويت بالقانون رقم 30 لسنة 2002، على: «يكون الناقل مسؤولًا عن الضرر الناشئ عن التأخير في النقل الجوي للركاب أو الأمتعة أو البضائع، إلا إذا أثبت أنه وتابعوه ووكلاؤه اتخذوا كل التدابير التي كان من المعقول اتخاذها لتفادي الضرر، أو استحال عليهم اتخاذها.» ببساطة: إذا تأخرت رحلتك الدولية، شركة الطيران مسؤولة عن الضرر اللي سببه التأخير — مثل مصاريف الفندق أو التذكرة البديلة أو غيرها من الخسائر المثبتة — وما تُعفى إلا إذا أثبتت أنها اتخذت كل التدابير المعقولة لتفادي الضرر أو أن ذلك استحال عليها. والتعويض يُقدَّر بحسب الضرر، مو مبلغ ثابت. وللشكوى: قدّم أولًا لشركة الطيران، وإذا ما انحلت المشكلة صعّدها للطيران المدني عبر تطبيق «سهل» مع المستندات.",
          qEn:"My international flight was delayed — am I entitled to compensation?",
          aEn:"Article 19 of the Montreal Convention of 1999 (Convention for the Unification of Certain Rules for International Carriage by Air), approved in Kuwait by Law No. 30 of 2002, provides: “The carrier is liable for damage occasioned by delay in the carriage by air of passengers, baggage or cargo. Nevertheless, the carrier shall not be liable for damage occasioned by delay if it proves that it and its servants and agents took all measures that could reasonably be required to avoid the damage or that it was impossible for it or them to take such measures.” In simple terms: If your international flight was delayed, the airline is liable for the damage the delay caused — such as hotel costs, a replacement ticket, or other proven losses — and is only excused if it proves it took all reasonable measures to avoid the damage or that doing so was impossible. Compensation is assessed according to the damage; it is not a fixed amount. To complain: first submit your complaint to the airline, and if it is not resolved, escalate it to the Civil Aviation Authority via the “Sahel” app, with the supporting documents." },
        { dept:"rent", q:"أبي أأجر شقتي من الباطن، شنو المطلوب؟",
          a:"تنص المادة 14 من المرسوم بقانون رقم 35 لسنة 1978 في شأن إيجار العقارات على: «لا يحق للمستأجر التأجير من الباطن ولا التنازل عن الإيجار وذلك عن كل ما استأجره أو بعضه إلا بإذن كتابي صريح من المؤجر.» ومن أسباب الإخلاء (المادة 20 فقرة 2): «التأجير من الباطن أو التنازل عن العقد أو إخلاء العين لغير مالكها أو إسكان من ليس طرفًا في العقد، بغير إذن كتابي صريح، ويعتبر شغل العين بغير المستأجر قرينة لمصلحة المؤجر، وللمستأجر إثبات العكس.» ببساطة: كمستأجر ما يجوز لك تأجر العين — كلها أو بعضها — من الباطن، ولا تتنازل عن عقدك لغيرك، إلا بإذن كتابي صريح من المؤجر. وبدون هذا الإذن يجوز للمؤجر يطلب إخلاء العين، بل يُعتبر شغل العين بغير المستأجر قرينة لمصلحة المؤجر على قيام سبب الإخلاء، ولك أنت تثبت العكس.",
          qEn:"I want to sublet my flat — what is required?",
          aEn:"Article 14 of Decree-Law No. 35 of 1978 on the Lease of Real Estate provides: “The tenant may not sublet or assign the lease, for all or part of what he leased, except with the express written permission of the lessor.” And among the grounds for eviction (Article 20, paragraph 2): “Subletting, assigning the contract, vacating the property for someone other than its owner, or housing a person who is not a party to the contract, without express written permission; occupation of the property by someone other than the tenant is presumed in favour of the lessor, and the tenant may prove the contrary.” In simple terms: As a tenant, you may not sublet the property — in whole or in part — or assign your contract to someone else, except with the lessor's express written permission. Without that permission, the lessor may seek eviction of the property; indeed, occupation by someone other than the tenant is presumed in the lessor's favour as establishing the ground for eviction, and you may prove the contrary." },
        { dept:"litig", q:"وجهت اليمين الحاسمة لخصمي وحلف، هل أقدر أثبت كذبها؟",
          a:"لا. تنص المادة 65 من المرسوم بقانون رقم 39 لسنة 1980 بإصدار قانون الإثبات في المواد المدنية والتجارية على: «لا يجوز للخصم أن يثبت كذب اليمين بعد أن يؤديها الخصم الذي وجهت إليه أو ردت عليه، على أنه إذا ثبت كذب اليمين بحكم جنائي فإن للخصم الذي أصابه ضرر منها أن يطالب بالتعويض دون إخلال بما قد يكون له من حق في الطعن على الحكم الذي صدر ضده.» ببساطة: توجيه اليمين الحاسمة لخصمك قرار مصيري مو مجرد إجراء — فإذا حلف الخصم انحسم النزاع فيما حلف عليه ويُحكم لصالحه، وما يجوز لك بعدها تثبت كذب اليمين. ولا يبقى لك إلا المطالبة بالتعويض إذا ثبت كذب اليمين بحكم جنائي، مع حقك في الطعن على الحكم الصادر ضدك. ولا توجّه اليمين إلا بعد ما تستنفد أدلتك الثانية وتستشير محاميك.",
          qEn:"I tendered the decisive oath to my opponent and he took it — can I still prove it was false?",
          aEn:"No. Article 65 of Decree-Law No. 39 of 1980 issuing the Law of Evidence in Civil and Commercial Matters provides: “A litigant may not prove the falsity of the oath after it has been taken by the litigant to whom it was tendered or referred back; however, if the falsity of the oath is established by a criminal judgment, the litigant who has suffered damage as a result of it may claim compensation, without prejudice to any right he may have to challenge the judgment rendered against him.” In simple terms: Tendering the decisive oath to your opponent is a fateful decision, not a mere formality — once he takes the oath, the dispute is settled on what he swore to and judgment is given in his favour, and you may no longer prove the oath false. All that remains is a claim for compensation if the falsity of the oath is established by a criminal judgment, together with your right to challenge the judgment rendered against you. Do not tender the oath until you have exhausted your other evidence and consulted your lawyer." },
        { dept:"debts", q:"عندي دين مكتوب على شخص، هل أقدر أطالب فيه بأمر أداء؟",
          a:"نعم، إذا توافرت الشروط. تنص المادة 166 من قانون المرافعات المدنية والتجارية (المرسوم بقانون رقم 38 لسنة 1980، معدلة بالمرسوم بقانون رقم 71 لسنة 2025) على: «استثناءً من القواعد العامة في رفع الدعاوى يجوز اتباع الأحكام الواردة في المواد التالية عبر الطرق العادية أو الإلكترونية التي يصدر فيها قرار من وزير العدل متى ما كان حق الدائن ثابتًا بالكتابة وحال الأداء وكان ما يطالب به دينًا من النقود معين المقدار شاملًا فوائده القانونية أو من دونها. ويجب اتباع تلك الأحكام إذا كان صاحب الحق دائنًا بورقة تجارية واقتصر رجوعه على الساحب أو المحرر أو القابل أو الضامن الاحتياطي لأحدهم، أما إذا أراد الرجوع على غير هؤلاء وجب عليه اتباع القواعد العامة في رفع الدعوى.» ببساطة: إذا لك مبلغ عند شخص أو شركة وعندك ما يثبته كتابة (عقد، إقرار، شيك، كمبيالة)، تقدر تطالب فيه بطريق أمر الأداء — وهو طريق أسرع من الدعوى العادية — بشرط أن يكون الدين ثابتًا بالكتابة وحال الأداء (مستحق الآن مو مؤجل) ومعين المقدار. وقضت محكمة التمييز بأن الدين المؤجل الذي لم يحل أجله لا يُطالب به بأمر أداء بل بدعوى عادية (الطعن رقم 101 لسنة 2001 مدني، جلسة 26/11/2001). اجمع سندك المكتوب قبل ما تبدأ.",
          qEn:"I have a written debt owed to me — can I claim it by payment order?",
          aEn:"Yes, if the conditions are met. Article 166 of the Civil and Commercial Procedures Law (Decree-Law No. 38 of 1980, as amended by Decree-Law No. 71 of 2025) provides: “As an exception to the general rules for filing lawsuits, the provisions in the following articles may be followed through the ordinary or electronic channels specified by a decision of the Minister of Justice, where the creditor's right is established in writing and due for payment, and what is claimed is a debt of money of a definite amount, with or without its legal interest. These provisions must be followed where the right-holder is a creditor under a commercial paper and his recourse is limited to the drawer, the maker, the acceptor or the avalist of any of them; if he wishes to have recourse against others, he must follow the general rules for filing lawsuits.” In simple terms: If someone or a company owes you money and you have it in writing (a contract, an acknowledgment, a cheque, a bill of exchange), you can claim it by payment order — a faster route than an ordinary lawsuit — provided the debt is established in writing, due for payment now (not deferred), and of a definite amount. The Court of Cassation has held that a deferred debt whose term has not yet fallen due cannot be claimed by payment order, but only by an ordinary lawsuit (Appeal No. 101 of 2001, Civil, session of 26/11/2001). Gather your written evidence before you start." },
        { dept:"labor", q:"خلصت خدمتي، هل لي حق في شهادة نهاية خدمة؟",
          a:"نعم. تنص المادة 54 من القانون رقم 6 لسنة 2010 في شأن العمل في القطاع الأهلي على: «يحق للعامل الذي انتهى عقد عمله أن يحصل من صاحب العمل على شهادة نهاية الخدمة تتضمن بيانًا بمدة خدمته وعمله وآخر أجر تقاضاه، ولا يجوز أن تتضمن هذه الشهادة أي عبارات قد تسيء إلى العامل أو تصدر في شكل يقلل من فرص العمل أمامه صراحة أو دلالة، ويلتزم صاحب العمل بأن يرد للعامل ما يكون قد أودعه لديه من مستندات أو شهادات أو أدوات.» ببساطة: الشهادة حق لك عند انتهاء العقد، وتوضح مدة خدمتك وعملك وآخر أجر، وممنوع أن تتضمن عبارات تسيء لك أو تقلل فرص عملك، ووثائقك وشهاداتك وأدواتك المودعة ترجع لك.",
          qEn:"My service has ended — am I entitled to an end-of-service certificate?",
          aEn:"Yes. Article 54 of Law No. 6 of 2010 on Labour in the Private Sector provides: “A worker whose employment contract has ended is entitled to obtain from the employer an end-of-service certificate stating the period of his service, his work and the last wage he received. The certificate may not contain any expressions that may offend the worker or be issued in a form that reduces his employment opportunities, expressly or by implication. The employer is obliged to return to the worker any documents, certificates or tools he deposited with him.” In simple terms: the certificate is your right when the contract ends; it states your service period, work and last wage, may not offend you or harm your job prospects, and your deposited documents, certificates and tools must be returned to you." },
        { dept:"labor", q:"ابني عمره 14 ويبي يشتغل، هل يجوز؟ وشنو شروط تشغيل الأحداث؟",
          a:"لا. تنص المادة 19 من القانون رقم 6 لسنة 2010 في شأن العمل في القطاع الأهلي على: «يحظر تشغيل من يقل سنهم عن خمس عشرة سنة ميلادية.» وتنص المادة 20 على جواز تشغيل من بلغوا الخامسة عشرة ولم يبلغوا الثامنة عشرة بإذن من الوزارة، بشرط أن يكون تشغيلهم في غير الصناعات والمهن الخطرة أو المضرة بالصحة، وتوقيع الكشف الطبي عليهم قبل إلحاقهم بالعمل وبعد ذلك في فترات دورية لا تجاوز ستة أشهر. وتنص المادة 21 على أن الحد الأقصى لساعات عمل الأحداث ست ساعات يوميًا، بشرط عدم تشغيلهم أكثر من أربع ساعات متوالية تتلوها فترة راحة لا تقل عن ساعة، ويحظر تشغيلهم ساعات عمل إضافية أو في أيام الراحة الأسبوعية وأيام العطل الرسمية أو من الساعة السابعة مساءً حتى الساعة السادسة صباحًا. ببساطة: تحت 15 ممنوع تمامًا، ومن 15 إلى 18 بإذن الوزارة وبشروط السن والمهنة والكشف الطبي والساعات.",
          qEn:"My son is 14 and wants to work — is that allowed, and what are the conditions for employing minors?",
          aEn:"No. Article 19 of Law No. 6 of 2010 on Labour in the Private Sector provides: “Employing persons under fifteen Gregorian years of age is prohibited.” Article 20 allows employing those who have reached fifteen but not eighteen with the Ministry's permission, provided the work is not in dangerous or health-harming industries or occupations, and they undergo a medical examination before starting work and periodically at intervals not exceeding six months. Article 21 caps a minor's working hours at six a day, with no more than four consecutive hours followed by a rest of at least one hour, and prohibits overtime, work on weekly rest days or official holidays, and work from seven in the evening until six in the morning. In simple terms: under 15 is completely prohibited; 15 to 18 requires the Ministry's permission and the age, occupation, medical and hours conditions." },
        { dept:"criminal", q:"شنو عقوبة البلاغ المزيف عن حادث أو كارثة ما صارت؟",
          a:"تنص المادة 145 مكررًا من قانون الجزاء رقم 16 لسنة 1960 (المضافة بالقانون رقم 62 لسنة 1976) على: «كل من أزعج إحدى السلطات العامة أو الجهات الإدارية أو الأشخاص المكلفين بخدمة عمومية بأن أخبر بأي طريقة كانت عن وقوع كوارث أو حوادث أو أخطار لا وجود لها، يعاقب بالحبس مدة لا تتجاوز ثلاث سنوات وبغرامة لا تزيد على ألف دينار أو بإحدى هاتين العقوبتين، وتقضي المحكمة فوق ذلك بالمصاريف التي تسببت عن هذا الإزعاج.» ببساطة: البلاغ المزيف عن كارثة أو حادث أو خطر لا وجود له عقوبته الحبس حتى 3 سنوات وغرامة حتى 1,000 دينار أو إحداهما، مع المصاريف.",
          qEn:"What is the penalty for a false report of an accident or disaster that never happened?",
          aEn:"Article 145 bis of the Penal Code No. 16 of 1960 (added by Law No. 62 of 1976) provides: “Whoever disturbs a public authority, an administrative body or persons charged with a public service by reporting, by any means, the occurrence of disasters, accidents or dangers that do not exist shall be punished by imprisonment for a term not exceeding three years and a fine not exceeding one thousand dinars, or by either of these two penalties; the court shall, in addition, order payment of the expenses caused by this disturbance.” In simple terms: a false report of a non-existent disaster, accident or danger carries up to 3 years' imprisonment and a fine of up to 1,000 dinars, or either penalty, plus the expenses." },
        { dept:"municipality", q:"هل حيازة كلب تحتاج ترخيصًا؟ وشنو العقوبة؟",
          a:"نعم. قانون حيازة الكلاب والإجراءات الوقائية من مرض الكلب رقم 9 لسنة 1969 (المواد 1 و5 و6 و16) يلزم بالحصول على ترخيص من الجهة البيطرية المختصة قبل حيازة أي كلب، مع فحصه وتحصينه ضد مرض الكلب (السعار) وتسجيله وطوق بلوحة معدنية برقمه، وأن يكون في الأماكن العامة مكمّمًا أو مقودًا وإلا ضُبط وحُجز. والمخالفة يعاقب عليها بالحبس مدة لا تزيد على شهر وغرامة لا تزيد على 30 دينارًا أو بإحداهما. ببساطة: رخّص كلبك وحصّنه وحط الطوق برقمه، وبرا البيت كمامة أو مقود.",
          qEn:"Does owning a dog require a licence, and what is the penalty?",
          aEn:"Yes. The Law on Dog Ownership and Rabies Prevention Measures No. 9 of 1969 (Articles 1, 5, 6 and 16) requires a licence from the competent veterinary authority before owning any dog, together with its examination, vaccination against rabies, registration and a collar with a metal plate bearing its number; in public places it must be muzzled or leashed, otherwise it will be seized and impounded. A violation is punishable by up to one month's imprisonment and a fine of up to 30 dinars, or either penalty. In simple terms: license and vaccinate your dog, put the numbered collar on it, and use a muzzle or leash outside the home." },
        { dept:"residence", q:"جيت الكويت زيارة، كم أقدر أبقى؟ وشنو عقوبة تجاوز المدة؟",
          a:"تنص المادة 11 من المرسوم بقانون رقم 114 لسنة 2024 في شأن إقامة الأجانب على: «يجوز للأجنبي الذي دخل دولة الكويت بقصد الزيارة البقاء بها لمدة لا تجاوز ثلاثة أشهر، ويجب عليه المغادرة عند انتهائها ما لم يحصل على إذن بالإقامة من وزارة الداخلية.» وتنص المادة 27 على أن مخالفة المادة 11 يعاقب عليها بالحبس مدة لا تزيد على سنة والغرامة التي لا تقل عن ألف دينار ولا تزيد على ألفي دينار أو بإحدى هاتين العقوبتين. ببساطة: الزيارة حدها الأقصى ثلاثة أشهر، وبعدها المغادرة واجبة إلا بإذن إقامة من الداخلية.",
          qEn:"I came to Kuwait on a visit — how long can I stay, and what is the penalty for overstaying?",
          aEn:"Article 11 of Decree-Law No. 114 of 2024 on the Residence of Foreigners provides: “A foreigner who entered the State of Kuwait for the purpose of a visit may stay in it for a period not exceeding three months, and must leave when it ends unless he obtains a residence permit from the Ministry of Interior.” Article 27 provides that violating Article 11 is punishable by up to one year's imprisonment and a fine of 1,000 to 2,000 dinars, or either penalty. In simple terms: a visit lasts a maximum of three months, after which leaving is mandatory unless you have a residence permit from the Ministry of Interior." },
        { dept:"criminal", q:"شنو عقوبة تصوير شخص بدون علمه أو رضاه؟",
          a:"تنص المادة 1 مكررًا من القانون رقم 9 لسنة 2001 بشأن إساءة استعمال أجهزة الاتصالات الهاتفية وأجهزة التنصت (المضافة بالقانون رقم 40 لسنة 2007) على: «يعاقب بالحبس مدة لا تجاوز سنتين وبغرامة لا تجاوز ألفي دينار أو بإحدى هاتين العقوبتين كل من تعمد الإساءة أو التشهير بغيره عن طريق استعمال جهاز أو وسيلة من وسائل الاتصال الهاتفية أو غيرها في التقاط صورة أو أكثر أو مقاطع فيديو له دون علمه أو رضائه، أو استغل إمكانات هذه الأجهزة واستخرج صورًا منها دون إذن أو علم أصحابها، أو قام باصطناع صور مخلة بالآداب العامة لأشخاص آخرين.» ببساطة: التصوير بدون علم أو رضا بقصد الإساءة أو التشهير عقوبته الحبس حتى سنتين وغرامة حتى 2,000 دينار أو إحداهما، وتشتد عند النشر أو التهديد والابتزاز.",
          qEn:"What is the penalty for photographing a person without his knowledge or consent?",
          aEn:"Article 1 bis of Law No. 9 of 2001 on the Misuse of Telephone Communication and Eavesdropping Devices (added by Law No. 40 of 2007) provides: “Whoever deliberately offends or defames another by using a telephone communication device or means, or otherwise, to take one or more photographs or video clips of him without his knowledge or consent, or exploits the capabilities of these devices and extracts images from them without the permission or knowledge of their owners, or fabricates images offensive to public morals of other persons, shall be punished by imprisonment for a term not exceeding two years and a fine not exceeding two thousand dinars, or by either of these two penalties.” In simple terms: photographing without knowledge or consent, intending to offend or defame, carries up to two years and 2,000 dinars, or either, and increases with publication, threats or blackmail." },
        { dept:"environment", q:"هل يجوز بيع السجائر عبر تطبيقات التوصيل؟",
          a:"لا. القرار الوزاري رقم 27 لسنة 2026 الصادر عن وزارة التجارة والصناعة حظر بيع التبغ والسجائر والسجائر الإلكترونية والأدوات والملحقات المستخدمة في استهلاكها عبر منصات التوصيل أو أي وسيلة رقمية مماثلة، ويعمل به اعتبارًا من 15 مارس 2026، وللوزارة عند المخالفة فرض جزاءات تشمل الإنذار والإغلاق الإداري المؤقت وإلغاء الترخيص عند تكرار المخالفة. ببساطة: سجايرك ما توصلك بالتطبيق؛ البيع الرقمي للتبغ والسجائر ممنوع.",
          qEn:"Can cigarettes be sold through delivery apps?",
          aEn:"No. Ministerial Decision No. 27 of 2026, issued by the Ministry of Commerce and Industry, prohibits the sale of tobacco, cigarettes, electronic cigarettes and the tools and accessories used in consuming them through delivery platforms or any similar digital means, effective from 15 March 2026; for violations the Ministry may impose penalties including a warning, temporary administrative closure and licence cancellation if repeated. In simple terms: your cigarettes will not arrive by app — digital sale of tobacco and cigarettes is prohibited." },
        { dept:"criminal", q:"شفت عنف أسري قدامي، هل الإبلاغ واجب؟ وشنو عقوبة السكوت أو البلاغ الكاذب؟",
          a:"نعم، الإبلاغ واجب. المادة 11 من المرسوم بقانون رقم 11 لسنة 2026 في شأن الحماية من العنف الأسري أوجبت الإبلاغ على كل من شهد أو علم بوجود حالة عنف أسري، وقررت حماية قانونية لمقدم البلاغ مع الحفاظ على سرية هويته ما لم تقتضِ الإجراءات القضائية غير ذلك. والمادة 19 نصت على عقوبة للتخلف عن الإبلاغ عن وقائع العنف الأسري التي تقع على الأطفال أو فاقدي الأهلية أو ناقصيها تصل إلى الحبس مدة سنة وغرامة لا تجاوز 200 دينار أو إحدى العقوبتين. والمادة 20 نصت على عقوبة من يتقدم ببلاغ كاذب عن حصول حالة عنف أسري وهي الحبس مدة لا تجاوز سنتين وبغرامة لا تجاوز 500 دينار أو بإحدى هاتين العقوبتين. ببساطة: بلّغ، وهويتك محمية، والسكوت عن عنف ضد طفل أو فاقد أهلية له عقوبة، والبلاغ الكاذب له عقوبة أشد.",
          qEn:"I saw domestic violence in front of me — is reporting a duty, and what is the penalty for silence or a false report?",
          aEn:"Yes, reporting is a duty. Article 11 of Decree-Law No. 11 of 2026 on Protection from Domestic Violence makes reporting obligatory for anyone who witnesses or becomes aware of a case of domestic violence, with legal protection for the reporter and confidentiality of his identity unless judicial procedures require otherwise. Article 19 provides a penalty for failing to report domestic violence against children or persons lacking or with diminished capacity of up to one year's imprisonment and a fine not exceeding 200 dinars, or either penalty. Article 20 provides that filing a false domestic violence report is punishable by up to two years' imprisonment and a fine not exceeding 500 dinars, or either penalty. In simple terms: report it, your identity is protected, silence about violence against a child or a person lacking capacity is punishable, and a false report carries a heavier penalty." },
        { dept:"municipality", q:"شنو عقوبة البصق أو إلقاء المخلفات في الشارع؟",
          a:"تنص المادة 1 من المرسوم بقانون رقم 9 لسنة 1987 في شأن حظر بعض الأفعال المضرة بالنظافة العامة والمزروعات على: «يحظر إلقاء القمامة والأوراق والمحارم وعلب وأعقاب السجائر أو المخلفات أيًا كانت على الأرصفة وفي الشوارع والطرق والميادين والساحات والمواقف والحدائق والأراضي العامة، كما يحظر البصق في الأماكن المشار إليها أو التبول أو التغوط في غير الأماكن المعدة لذلك.» وتنص المادة 3 على أنه مع عدم الإخلال بأي عقوبة أشد يعاقب المخالف بالغرامة التي لا تقل عن خمسة دنانير ولا تزيد على مائتي دينار، ويجوز الصلح وفق المادة 5 بدفع الحد الأدنى للغرامة خلال أسبوع من عرض الصلح. ببساطة: البصق بالشارع مخالفة غرامتها من 5 إلى 200 دينار.",
          qEn:"What is the penalty for spitting or throwing waste in the street?",
          aEn:"Article 1 of Decree-Law No. 9 of 1987 prohibiting certain acts harmful to public cleanliness and plantings provides: “Throwing litter, papers, tissues, cigarette packs and butts, or waste of any kind, on pavements, streets, roads, squares, yards, parking areas, gardens and public land is prohibited; spitting in the places referred to, or urinating or defecating other than in places designated for that, is also prohibited.” Article 3 provides that, without prejudice to any harsher penalty, the violator is punished by a fine of 5 to 200 dinars, and reconciliation is possible under Article 5 by paying the minimum fine within a week of it being offered. In simple terms: spitting in the street is an offence fined 5 to 200 dinars." },
        { dept:"family", q:"ضرر من الزوج أو الزوجة يمنع العشرة، هل يجوز طلب التفريق؟",
          a:"نعم. تنص المادة 126 من قانون الأحوال الشخصية رقم 51 لسنة 1984 على: «لكل من الزوجين قبل الدخول أو بعده، أن يطلب التفريق، بسبب إضرار الآخر به قولاً أو فعلاً، بما لا يستطاع معه دوام العشرة بين أمثالهما.» والمحكمة تبذل وسعها للإصلاح أولاً، فإذا تعذر وثبت الضرر حكمت بالتفريق بطلقة بائنة، وإن لم يثبت الضرر عيّنت حكمين للتوفيق أو التفريق (المادة 127). ببساطة: الضرر القولي أو الفعلي اللي يمنع دوام العشرة سبب لطلب التفريق قبل الدخول أو بعده، وتقدير الضرر وأدلته لمحكمة الموضوع.",
          qEn:"Harm from a spouse that prevents cohabitation — may separation be sought?",
          aEn:"Yes. Article 126 of the Personal Status Law No. 51 of 1984 provides: “Either spouse, before or after consummation, may seek separation on the ground that the other has harmed them by word or deed, in a way that makes continued cohabitation between persons like them impossible.” The court first exerts its efforts to reconcile them; if that fails and the harm is proven, it decrees separation by an irrevocable divorce, and if the harm is not proven it appoints two arbitrators for reconciliation or separation (Article 127). In simple terms: verbal or physical harm that prevents continued cohabitation is a ground to seek separation before or after consummation, and assessing the harm and its evidence is for the trial court." },
        { dept:"labor", q:"هل الإجازة الدراسية حق للعامل؟ وشنو الالتزام بعدها؟",
          a:"تنص المادة 75 من قانون العمل في القطاع الأهلي رقم 6 لسنة 2010 على: «يجوز لصاحب العمل منح العامل إجازة دراسية بأجر للحصول على مؤهل أعلى في مجال عمله على أن يلتزم بأن يعمل لديه مدة مماثلة لفترة الإجازة الدراسية بحد أقصى قدره خمس سنوات، وفي حالة إخلال العامل بهذا الشرط يلتزم برد الأجور التي تقاضاها خلال فترة الإجازة بنسبة ما تبقى من المدة الواجب قضاؤها في العمل.» ببساطة: الإجازة مو حق تلقائي، تحتاج موافقة صاحب العمل، وبعدها تلتزم بالعمل عنده مدة مماثلة بحد أقصى 5 سنوات، وتركت قبل ما تكمّل ترد من الأجور بنسبة المدة الباقية.",
          qEn:"Is study leave a worker's right? What is the commitment afterwards?",
          aEn:"Article 75 of the Private Sector Labour Law No. 6 of 2010 provides: “The employer may grant the worker paid study leave to obtain a higher qualification in his field of work, provided the worker undertakes to work for the employer for a period equal to the study leave, up to a maximum of five years; if the worker breaches this condition, he must repay the wages he received during the leave in proportion to the remaining period he was required to spend at work.” In simple terms: the leave is not an automatic right — it needs the employer's agreement — and afterwards you are committed to work for him for an equal period, up to 5 years at most; leave early and you repay the wages in proportion to the remaining period." },
        { dept:"labor", q:"صاحب العمل خالف العقد أو القانون، هل أقدر أنهي عقدي دون إخطار؟",
          a:"نعم. تنص المادة 48 من قانون العمل في القطاع الأهلي رقم 6 لسنة 2010 على أن للعامل إنهاء عقد العمل دون إخطار مع استحقاقه لمكافأة نهاية الخدمة في حالات منها: إذا لم يلتزم صاحب العمل بنصوص العقد أو أحكام القانون، أو وقع على العامل اعتداء من صاحب العمل أو من ينوب عنه أو بتحريض من أي منهما، أو ارتكب صاحب العمل أو من ينوب عنه أمرًا مخلاً بالآداب نحو العامل. ببساطة: وثّق المخالفة واحتفظ بعقدك والمستندات، وحقك بمكافأة نهاية الخدمة محفوظ في هالحالات.",
          qEn:"The employer breached the contract or the law — can I end my contract without notice?",
          aEn:"Yes. Article 48 of the Private Sector Labour Law No. 6 of 2010 allows the worker to terminate the employment contract without notice, while remaining entitled to the end-of-service benefit, in cases including: where the employer does not abide by the contract terms or the provisions of the law; where the worker is assaulted by the employer, his deputy, or at the instigation of either; or where the employer or his deputy commits an act contrary to morals towards the worker. In simple terms: document the breach and keep your contract and papers; your end-of-service benefit is preserved in these cases." },
        { dept:"traffic", q:"حكيت سيارة واقفة وتلفت ومشيت، شنو العقوبة؟",
          a:"الهروب أو محاولة الهروب بعد حادث مروري نتج عنه تلفيات للممتلكات العامة أو للغير من الأفعال المعاقب عليها في المادة 33 بند 11 من المرسوم بقانون رقم 67 لسنة 1976 في شأن المرور، بعد تعديله بالمرسوم بقانون رقم 5 لسنة 2025، وعقوبتها الحبس مدة لا تزيد على ثلاثة أشهر وبغرامة لا تزيد على ثلاثمائة دينار ولا تقل عن مائة وخمسين دينارًا أو بإحدى هاتين العقوبتين. ويجوز قبول الصلح بمبلغ 75 دينارًا وفق المادة 41. ببساطة: وقف وبلّغ، ولا تمشِ.",
          qEn:"I scraped a parked car, damaged it and drove off — what is the penalty?",
          aEn:"Fleeing or attempting to flee after a traffic accident that caused damage to public property or to others is one of the acts punishable under Article 33(11) of Decree-Law No. 67 of 1976 on Traffic, as amended by Decree-Law No. 5 of 2025, with imprisonment of up to three months and a fine of no more than three hundred dinars and no less than one hundred and fifty dinars, or either penalty. Reconciliation may be accepted for 75 dinars under Article 41. In simple terms: stop and report it; do not drive off." },
        { dept:"traffic", q:"شنو عقوبة قيادة مركبة عكس اتجاه السير بالطرق السريعة والدائرية؟",
          a:"تنص المادة 33 مكررًا من المرسوم بقانون رقم 67 لسنة 1976 في شأن المرور، بعد تعديله بالمرسوم بقانون رقم 5 لسنة 2025، على أن قيادة مركبة عكس اتجاه السير بالطرق السريعة والدائرية من الأفعال المعاقب عليها بالحبس مدة تزيد عن سنة ولا تجاوز ثلاث سنوات وبغرامة لا تزيد على ألف دينار ولا تقل عن ستمائة دينار أو بإحدى هاتين العقوبتين، مع عدم الإخلال بأي عقوبة أشد. ويجوز قبول الصلح بمبلغ 150 دينارًا وفق المادة 41.",
          qEn:"What is the penalty for driving against the direction of traffic on highways and ring roads?",
          aEn:"Article 33 bis of Decree-Law No. 67 of 1976 on Traffic, as amended by Decree-Law No. 5 of 2025, makes driving a vehicle against the direction of traffic on highways and ring roads punishable by imprisonment exceeding one year and not exceeding three years and a fine of no more than one thousand dinars and no less than six hundred dinars, or either penalty, without prejudice to any harsher penalty. Reconciliation may be accepted for 150 dinars under Article 41." },
        { dept:"health", q:"وافقت على إجراء طبي وبعدين غيّرت رأيي، هل أقدر أرفض أو أعدل عن موافقتي؟",
          a:"نعم. تنص المادة 30 من القانون رقم 70 لسنة 2020 بشأن مزاولة مهنة الطب وحقوق المرضى على: «للمريض الحق في رفض الموافقة المستنيرة أو التوجيهات المسبقة أو العدول عنها في أي وقت دون حاجة لبيان السبب، ويجب على الفريق الطبي وإدارة المنشأة الصحية احترام إرادته وإثبات ذلك في ملفه بعد إعلامه بالعواقب.» ويظل الطبيب ملتزمًا بعرض بدائل طبية لرعاية صحتك. ببساطة: قرارك يُحترم ويُوثّق بملفك بعد توضيح العواقب، دون ما تذكر السبب.",
          qEn:"I consented to a medical procedure and then changed my mind — can I refuse or withdraw my consent?",
          aEn:"Yes. Article 30 of Law No. 70 of 2020 on the Practice of Medicine and Patients' Rights provides: “The patient has the right to refuse informed consent or advance directives, or to withdraw them, at any time without needing to state a reason; the medical team and the health facility's management must respect his will and record it in his file after informing him of the consequences.” The doctor remains bound to offer medical alternatives for your healthcare. In simple terms: your decision is respected and documented in your file after the consequences are explained, without you stating a reason." },
        { dept:"consumer", q:"هل يجوز بيع مواد أو منتجات خطرة لمن عمره أقل من 18 سنة؟",
          a:"لا. تنص المادة 21 من قانون حماية المستهلك رقم 39 لسنة 2014 على: «يحظر بيع أو تأجير المواد أو المنتجات الخطرة لمن تقل سنه عن ثمانية عشر عامًا عند التعاقد، وتحدد اللائحة التنفيذية المواد والمنتجات الخطرة.» والعقوبة وفق المادة 28: الحبس مدة لا تجاوز ستة أشهر وبغرامة لا تجاوز خمسة آلاف دينار أو بإحدى هاتين العقوبتين، والحبس وجوبي في حال العود لجريمة مماثلة خلال ثلاث سنوات من تاريخ انتهاء تنفيذ العقوبة.",
          qEn:"May hazardous materials or products be sold to someone under 18?",
          aEn:"No. Article 21 of the Consumer Protection Law No. 39 of 2014 provides: “It is prohibited to sell or rent hazardous materials or products to anyone under eighteen years of age at the time of contracting; the executive regulation specifies the hazardous materials and products.” The penalty under Article 28 is imprisonment not exceeding six months and a fine not exceeding five thousand dinars, or either, and imprisonment is mandatory if a similar offence is repeated within three years from the date of completing the sentence." },
        { dept:"litig", q:"ما ميعاد رفع دعوى إلغاء قرار إداري؟",
          a:"ستون يومًا من نشر القرار في الجريدة الرسمية أو نشرات المصالح الحكومية أو إعلان صاحب الشأن به أو ثبوت علمه به علمًا يقينيًا، وفق المادة 7 من المرسوم بقانون رقم 20 لسنة 1981. وينقطع الميعاد بالتظلم إلى الجهة مصدرة القرار أو الجهات الرئاسية لها، ويُبت في التظلم خلال ستين يومًا، وفواتها دون رد بمثابة رفض، ويُحسب ميعاد رفع الدعوى من تاريخ الرفض الصريح أو الضمني.",
          qEn:"What is the time limit for filing an action to annul an administrative decision?",
          aEn:"Sixty days from publication in the Official Gazette or government bulletins, notification to the person concerned, or proof of certain knowledge, under Article 7 of Decree-Law No. 20 of 1981. A grievance to the issuing body or its superiors interrupts the period; it must be decided within sixty days, silence counts as rejection, and the filing period runs from the express or implied rejection." },
        { dept:"traffic", q:"سقت سيارة بلا رخصة لنوعها ووقعت حادث، هل ترجع شركة التأمين عليّ؟",
          a:"نعم، يجوز للمؤمن الرجوع على المؤمن له بقيمة ما أداه من تعويض إذا كان قائد المركبة — المؤمن له أو شخص آخر يقود بموافقته — غير حائز على رخصة سوق لنوع المركبة، وفق المادة 76 من اللائحة التنفيذية لقانون المرور (قرار وزير الداخلية رقم 81 لسنة 1976).",
          qEn:"I drove a car without a licence for its type and had an accident; can the insurer claim back from me?",
          aEn:"Yes. The insurer may claim back from the insured the compensation it paid if the driver — the insured or another person driving with his consent — did not hold a driving licence for that type of vehicle, under Article 76 of the Traffic Law Executive Regulation (Minister of Interior Decision No. 81 of 1976)." },
        { dept:"labor", q:"هل يدخل دعم العمالة في حساب مكافأة نهاية الخدمة؟",
          a:"لا. الأجر وفق المادة 55 من قانون العمل رقم 6 لسنة 2010 هو الأجر الأساسي وعناصر العقد ولوائح صاحب العمل وما يتقاضاه العامل بصفة دورية من علاوات ومكافآت وبدلات ومزايا نقدية، أما العلاوة الاجتماعية وعلاوة الأولاد فمقررتان من الدولة بالقانون رقم 19 لسنة 2000 لا من صاحب العمل، فلا تدخلان في أجر المكافأة.",
          qEn:"Does labour support count in calculating the end-of-service benefit?",
          aEn:"No. Under Article 55 of Labour Law No. 6 of 2010, wage is the basic wage plus contract and employer-regulation elements and periodic allowances, bonuses and cash benefits; the social and children's allowances are granted by the State under Law No. 19 of 2000, not by the employer, so they do not form part of the benefit wage." },
        { dept:"labor", q:"ما الذي يجب أن يحتويه ملف عمل العامل؟",
          a:"وفق المادة 80 من قانون العمل رقم 6 لسنة 2010: نسخة إذن العمل وعقد العمل وصورة البطاقة المدنية، والمستندات الدالة على الإجازات السنوية والمرضية وساعات العمل الإضافية وإصابات العمل وأمراض المهنة والجزاءات، وتاريخ انتهاء الخدمة وأسبابها، ونسخ إيصالات الأوراق والأدوات المودعة لدى صاحب العمل، وشهادات الخبرة المسلمة بعد انتهاء العمل.",
          qEn:"What must a worker's work file contain?",
          aEn:"Under Article 80 of Labour Law No. 6 of 2010: copies of the work permit, employment contract and civil ID; documents on annual and sick leave, overtime, work injuries, occupational diseases and penalties; the service-end date and reasons; receipts for papers and tools deposited with the employer; and experience certificates delivered after work ended." },
        { dept:"labor", q:"عقد عملي بغير العربية، أي نص يُعتد به عند الخلاف؟",
          a:"النص العربي. تنص المادة 29 من قانون العمل رقم 6 لسنة 2010 على تحرير جميع العقود باللغة العربية، مع جواز إضافة ترجمة بلغة أخرى والاعتداد بالنص العربي عند وقوع أي خلاف، ويسري الحكم على مراسلات صاحب العمل ونشراته ولوائحه وتعاميمه.",
          qEn:"My employment contract is not in Arabic; which text prevails in a dispute?",
          aEn:"The Arabic text. Article 29 of Labour Law No. 6 of 2010 requires all contracts to be drawn up in Arabic, allows an added translation, and gives the Arabic text precedence in any dispute; the same applies to the employer's correspondence, bulletins, regulations and circulars." },
        { dept:"labor", q:"كم أقصى مدة لوقف العامل لمصلحة التحقيق، وما أجره عنها؟",
          a:"لا تجاوز عشرة أيام، وفق المادة 39 من قانون العمل رقم 6 لسنة 2010، فإذا انتهى التحقيق إلى عدم مسؤولية العامل صُرف له أجره عن مدة الوقف. والنص لا يقرر صرف نصف الأجر أثناء الوقف.",
          qEn:"What is the maximum suspension for investigation, and what wage is due for it?",
          aEn:"No more than ten days, under Article 39 of Labour Law No. 6 of 2010; if the investigation finds the worker not responsible, his wage for the suspension period is paid. The text does not provide for half pay during suspension." },
        { dept:"residence", q:"ما عقوبة تشغيل عامل ليس على كفالتي؟",
          a:"يحظر تشغيل الأجنبي في غير غرض استقدامه أو تمكينه من العمل لدى الغير بدون ترخيص من وزارة الداخلية، ويحظر على الغير إيواؤه أو استخدامه سواء كانت إقامته سارية أو منتهية (المادة 19 من المرسوم بقانون رقم 114 لسنة 2024). والعقوبة وفق المادة 27: الحبس مدة لا تزيد على سنتين وغرامة من خمسة آلاف إلى عشرة آلاف دينار أو بإحداهما، ويجوز الصلح بمبلغ ثلاثة آلاف دينار عن كل أجنبي وفق المادة 31.",
          qEn:"What is the penalty for employing a worker not under my sponsorship?",
          aEn:"Employing a foreigner outside his recruitment purpose or enabling him to work for others without a Ministry of Interior licence is prohibited, as is sheltering or employing him whether his residence is valid or expired (Article 19, Decree-Law No. 114 of 2024). The Article 27 penalty is imprisonment up to two years and a fine of five to ten thousand dinars, or either; reconciliation is three thousand dinars per foreigner under Article 31." },
        { dept:"labor", q:"ما السن المسموح به للعاملة المنزلية، وما عقوبة الاستقدام دون ترخيص؟",
          a:"يحظر استقدام أو تشغيل العمالة المنزلية ممن تقل أعمارهم عن 21 سنة أو تزيد على 60 سنة ميلادية، مع جواز استثناء الوزير المختص (المادة 21 من القانون رقم 68 لسنة 2015)، ومن استقدم عاملًا دون 21 سنة للعمل لديه يعاقب بالحبس حتى ستة أشهر وغرامة حتى خمسمائة دينار أو بإحداهما (المادة 29). ومزاولة نشاط الاستقدام دون ترخيص من وزارة الداخلية عقوبتها الحبس حتى ثلاث سنوات وغرامة حتى عشرة آلاف دينار، وتضاعف عند العود خلال سنتين (المادة 48).",
          qEn:"What age is allowed for a domestic worker, and what is the penalty for unlicensed recruitment?",
          aEn:"Recruiting or employing domestic workers under 21 or over 60 Gregorian years is prohibited, subject to ministerial exception (Article 21, Law No. 68 of 2015); recruiting an under-21 worker to work for you carries up to six months' imprisonment and a fine up to five hundred dinars, or either (Article 29). Unlicensed recruitment activity carries up to three years and a fine up to ten thousand dinars, doubled on recidivism within two years (Article 48)." },
        { dept:"traffic", q:"متى يكون تظليل زجاج السيارة مخالفة، وما عقوبته؟",
          a:"إذا خالف ضوابط لون زجاج المركبة أو شفافيته أو تظليله خلافًا للوائح الصادرة بذلك، وفق المادة 34 بند 9 من قانون المرور (معدلة بالمرسوم بقانون رقم 5 لسنة 2025)، والعقوبة الحبس مدة لا تزيد على شهرين وغرامة من 100 إلى 200 دينار أو بإحداهما، وأمر الصلح 50 دينارًا. وقد يصل حجز المركبة إلى 60 يومًا كحد أقصى وفق المادة 43 وضوابطها.",
          qEn:"When is car window tinting an offence, and what is its penalty?",
          aEn:"When it violates the controls on vehicle glass colour, transparency or tinting contrary to the regulations, under Article 34(9) of the Traffic Law (as amended by Decree-Law No. 5 of 2025); the penalty is imprisonment up to two months and a fine of 100 to 200 dinars, or either, with 50-dinar reconciliation. Impoundment may reach a 60-day maximum under Article 43 and its controls." },
        { dept:"contracts", q:"قبلت عقدًا جاهزًا فيه بند غامض، لمصلحة من يُفسر الشك؟",
          a:"لمصلحة الطرف المذعن دائمًا، وفق المادة 82 من القانون المدني (المرسوم بقانون رقم 67 لسنة 1980). وعقد الإذعان وفق المادة 80 هو قبول مشروع عقد وضعه الطرف الآخر مسبقًا ولا يقبل مناقشة في شروطه.",
          qEn:"I accepted a ready-made contract with an ambiguous clause; in whose favour is doubt interpreted?",
          aEn:"Always in favour of the adhering party, under Article 82 of the Civil Code (Decree-Law No. 67 of 1980). An adhesion contract under Article 80 is acceptance of a draft prepared in advance by the other party who does not accept discussion of its terms." },
        { dept:"civil", q:"دفعت نفس الفاتورة مرتين، هل يلتزم المستلم برد الدفعة الثانية؟",
          a:"نعم، إذا لم يكن مستحقًا لها؛ فالمادة 264 من القانون المدني (المرسوم بقانون رقم 67 لسنة 1980) تنص على أن كل من تسلم ما ليس مستحقًا له التزم برده. احتفظ بإيصال الدفعتين لإثبات أنهما لنفس الفاتورة.",
          qEn:"I paid the same bill twice; must the recipient return the second payment?",
          aEn:"Yes, if it was not due to him; Article 264 of the Civil Code (Decree-Law No. 67 of 1980) provides that anyone who receives what is not due to him is obliged to return it. Keep both receipts to prove they were for the same bill." },
        { dept:"consumer", q:"هل يجوز عرض بضاعة بدون سعر؟",
          a:"لا. المادة 13 من قانون حماية المستهلك رقم 39 لسنة 2014 تلزم المزود عند عرض السلع بوضع السعر على كل سلعة بشكل واضح ومباشر، ويلتزم مقدم الخدمة ببيان مقابل خدمته، ولا تخفيضات مؤقتة أو عروض خاصة إلا بترخيص من وزارة التجارة والصناعة. والعقوبة وفق المادة 27: غرامة لا تجاوز عشرين ألف دينار وحبس لا يجاوز سنتين أو بإحداهما، وتضاعف بحديها عند العود خلال خمس سنوات.",
          qEn:"May goods be displayed without a price?",
          aEn:"No. Article 13 of Consumer Protection Law No. 39 of 2014 requires the provider displaying goods to place the price on each item clearly and directly, requires service providers to state their charge, and allows temporary discounts or special offers only under a Ministry of Commerce and Industry licence. The Article 27 penalty is a fine up to twenty thousand dinars and imprisonment up to two years, or either, doubled at both limits on recidivism within five years." },
        { dept:"contracts", q:"عقدي فيه شرط يفسخ العقد من تلقاء نفسه دون حكم محكمة، هل يعمل دائمًا؟",
          a:"لا. المادة 210 من القانون المدني (المرسوم بقانون رقم 67 لسنة 1980) تقضي بأنه لا يعمل بهذا الشرط ما لم يتضح أن إرادة المتعاقدين كليهما انصرفت إليه صراحة وعلى بينة من حقيقة أثره، وأن الشرط لا يعفي في غير المواد التجارية من الإعذار ولو اتفق على الإعفاء منه.",
          qEn:"My contract says it terminates automatically without a court judgment; does that always work?",
          aEn:"No. Article 210 of the Civil Code (Decree-Law No. 67 of 1980) provides that such a clause is ineffective unless both parties clearly and expressly intended it with awareness of its true effect, and that outside commercial matters it does not dispense with formal notice even if exemption was agreed." },
        { dept:"family", q:"تزوجت الحاضنة بغير محرم للمحضون، هل تسقط حضانتها بمجرد العقد؟",
          a:"لا، لا يكفي مجرد العقد؛ فالمادة 191 فقرة أ من قانون الأحوال الشخصية رقم 51 لسنة 1984 تشترط أن يدخل الزوج بها حتى تسقط حضانتها. وبموجب الفقرة ب، سكوت من له حق الحضانة سنة بلا عذر بعد علمه بالدخول يسقط حقه، وادعاء الجهل بالحكم ليس عذرًا.",
          qEn:"If the custodian marries a non-mahram of the child, does her custody lapse on the contract alone?",
          aEn:"No, the contract alone is not enough; Article 191(a) of Personal Status Law No. 51 of 1984 requires consummation for custody to lapse. Under paragraph (b), a year of silence without excuse after learning of the consummation extinguishes the entitled person's right, and ignorance of the rule is no excuse." },
        { dept:"traffic", q:"ما عقوبة السير على كتف الطريق أو تجاوز السيارات منه؟",
          a:"السير على كتف الطريق من الأفعال المعاقب عليها بالمادة 33 بند 7 من قانون المرور (معدلة بالمرسوم بقانون رقم 5 لسنة 2025): الحبس مدة لا تزيد على ثلاثة أشهر وغرامة من مائة وخمسين إلى ثلاثمائة دينار أو بإحداهما، ويجوز الصلح وفق المادة 41 بند 1 بدفع خمسة وسبعين دينارًا خلال شهرين من الفعل أو من إعلان المتهم إذا حُرّر المحضر بغيبته.",
          qEn:"What is the penalty for driving on the road shoulder or overtaking via it?",
          aEn:"Driving on the road shoulder is punishable under Article 33(7) of the Traffic Law (as amended by Decree-Law No. 5 of 2025): imprisonment up to three months and a fine of 150 to 300 dinars, or either; reconciliation under Article 41(1) is 75 dinars payable within two months of the act or of notification if the report was made in the accused's absence." },
        { dept:"labor", q:"انتهت مدة عقدي محدد المدة واستمريت بالعمل دون تجديد، ما وضعي؟",
          a:"المادة 31 من قانون العمل في القطاع الأهلي رقم 6 لسنة 2010 تعتبر العقد في هذه الحالة مجددًا لمدد مماثلة وبالشروط الواردة فيه، ما لم يتفق الطرفان على تجديده بشروط أخرى، ويجب ألا يمس التجديد مستحقاتك المكتسبة من العقد السابق.",
          qEn:"My fixed-term contract expired and I kept working without renewal; what is my position?",
          aEn:"Article 31 of the Private Sector Labour Law No. 6 of 2010 deems the contract renewed for similar periods on the same terms, unless the parties agree other terms, and the renewal must not affect your acquired entitlements from the previous contract." },
        { dept:"labor", q:"هل يجوز لصاحب العمل خصم ثمن معدات الوقاية من أجري؟",
          a:"لا. المادة 83 من قانون العمل في القطاع الأهلي رقم 6 لسنة 2010 تلزم صاحب العمل باتخاذ احتياطات السلامة وتوفير وسائل السلامة والصحة المهنية، وتنص صراحة على أنه لا يجوز تحميل العامل أي نفقات أو اقتطاع مبالغ من أجره مقابل توفير وسائل الحماية له.",
          qEn:"May my employer deduct the cost of protective equipment from my wage?",
          aEn:"No. Article 83 of the Private Sector Labour Law No. 6 of 2010 obliges the employer to take safety precautions and provide occupational safety and health means, and expressly bars charging the worker any expenses or deducting amounts from his wage for protective means." },
        { dept:"civil", q:"سُرقت أغراضي من الفندق، متى أبلّغ وكم مهلة دعواي؟",
          a:"المادة 734 من القانون المدني (المرسوم بقانون رقم 67 لسنة 1980) تلزمك بإخطار صاحب الفندق بالسرقة أو الفقد أو التلف بمجرد اكتشافه، فالتأخير بلا سبب معقول قد ينفي مسؤوليته إذا أثبت أن الإخطار بوقته كان يمكّنه من تفادي الضرر، وتسقط دعواك بانقضاء ستة أشهر من مغادرتك الفندق.",
          qEn:"My belongings were stolen at a hotel; when must I report, and how long do I have to sue?",
          aEn:"Article 734 of the Civil Code (Decree-Law No. 67 of 1980) requires you to notify the hotelier of theft, loss or damage as soon as you discover it; unreasonable delay can defeat his liability if he proves timely notice would have let him avoid the harm, and your claim lapses six months after you leave the hotel." },
        { dept:"civil", q:"حدود أرضي وأرض جاري غير واضحة، هل أقدر ألزمه بوضع الحدود؟",
          a:"نعم؛ فالمادة 813 من القانون المدني (المرسوم بقانون رقم 67 لسنة 1980) تعطي كل مالك أن يجبر جاره على وضع حدود لأملاكهما المتلاصقة، وتكون نفقات التحديد مناصفة بينهما.",
          qEn:"The boundary between my land and my neighbour's is unclear; can I compel him to set it?",
          aEn:"Yes; Article 813 of the Civil Code (Decree-Law No. 67 of 1980) allows every owner to compel his neighbour to set boundaries for their adjoining properties, with demarcation costs shared equally." },
        { dept:"residence", q:"ما عقوبة مغادرة الكويت أو العودة إليها دون جواز سفر؟",
          a:"المادة 1 من قانون جوازات السفر رقم 11 لسنة 1962 لا تجيز للكويتي مغادرة الكويت والعودة إليها إلا إذا كان يحمل جواز سفر وفقًا لأحكام القانون، والمادة 20 (معدلة بالمرسوم بقانون رقم 15 لسنة 1977) تعاقب على مخالفة المادة الأولى بالحبس مدة لا تجاوز ثلاثة أشهر وبغرامة لا تزيد على مائتي دينار أو بإحداهما.",
          qEn:"What is the penalty for leaving or returning to Kuwait without a passport?",
          aEn:"Article 1 of Passports Law No. 11 of 1962 allows a Kuwaiti to leave and return to Kuwait only holding a passport in accordance with the law, and Article 20 (as amended by Decree-Law No. 15 of 1977) punishes violating Article 1 with imprisonment up to three months and a fine up to two hundred dinars, or either." },
        { dept:"criminal", q:"كتبت تغريدة مسيئة على حسابي، هل هي مجرد رأي شخصي؟",
          a:"لا؛ فالمادة 6 من قانون مكافحة جرائم تقنية المعلومات رقم 63 لسنة 2015 تعاقب بالعقوبة المنصوص عليها في البنود 1 و2 و3 من المادة 27 من قانون المطبوعات والنشر كل من ارتكب عبر الشبكة المعلوماتية أو وسائل تقنية المعلومات أحد الأفعال المبينة بالمواد 19 و20 و21 من قانون المطبوعات والنشر.",
          qEn:"I posted an offensive tweet on my account; is it just a personal opinion?",
          aEn:"No; Article 6 of Cybercrime Law No. 63 of 2015 punishes, with the penalty in Article 27(1)-(3) of the Press and Publications Law, whoever commits via the information network or IT means any act described in Articles 19, 20 and 21 of that Law." },
        { dept:"litig", q:"معاشي التقاعدي محسوب خطأ، كم أمامي لرفع دعوى تعديله؟",
          a:"المادة 108 من قانون التأمينات الاجتماعية رقم 61 لسنة 1976 لا تجيز رفع دعوى تعديل الحقوق بعد سنتين من الإخطار بربط المعاش بصفة نهائية أو من الصرف لباقي الحقوق، إلا في حالتي إعادة التسوية بالزيادة بناء على قانون أو حكم قضائي نهائي والأخطاء المادية في الحساب عند التسوية. وتراعي أيضًا المادة 107: مطالبة المؤسسة كتابة خلال خمس سنوات والتظلم خلال ثلاثين يومًا من الإخطار بالقرار قبل الدعوى.",
          qEn:"My pension is miscalculated; how long do I have to sue to amend it?",
          aEn:"Article 108 of Social Insurance Law No. 61 of 1976 bars an action to amend rights after two years from final notification of the pension assessment or from payment for other rights, except increase re-settlement under a law or final judgment and material calculation errors. Also mind Article 107: written claim to the Institution within five years and grievance within thirty days of notification before suing." },
        { dept:"labor", q:"أشتغل في منطقة بعيدة عن العمران، هل لي سكن على صاحب العمل؟",
          a:"نعم في الحالات التي بينتها المادة 34 من قانون العمل رقم 6 لسنة 2010: صاحب العمل المتعاقد لتنفيذ مشروع حكومي أو الذي يستخدم عماله في المناطق البعيدة عن العمران يلتزم بتوفير السكن المناسب ووسائل الانتقال دون مقابل، وإذا لم يوفّر السكن مُنح العمال بدل سكن مناسبًا وفق قرار الوزير.",
          qEn:"I work in an area far from urban development; am I entitled to employer housing?",
          aEn:"Yes in the cases in Article 34 of Labour Law No. 6 of 2010: an employer contracted for a government project or employing workers in remote areas must provide suitable housing and free transport; if housing is not provided, a suitable housing allowance is granted under the ministerial decision." },
        { dept:"municipality", q:"حطيت بضاعة محلي على الرصيف دون ترخيص، كم الغرامة؟",
          a:"المادة الأولى من لائحة إشغالات الطرق والأرصفة الصادرة بالقرار الوزاري رقم 30 لسنة 2021 تحظر إشغال الأرصفة بغير ترخيص من البلدية. والغرامة وفق المادة الثامنة من 100 إلى 500 دينار إذا لم تتجاوز المساحة المستغلة 4 أمتار مربعة مع الرسوم المستحقة للبلدية عند الإدانة إذا طلبتها، ووفق المادة التاسعة من 500 إلى 5,000 دينار في غير ذلك؛ ويجوز للمحكمة وفق المادة الثانية عشرة الحكم بسحب الترخيص والغلق والإزالة الفورية.",
          qEn:"I put my shop goods on the sidewalk without a licence; what is the fine?",
          aEn:"Article One of the occupation regulation issued by Ministerial Decision No. 30 of 2021 prohibits occupying sidewalks without a Municipality licence. The fine under Article Eight is 100 to 500 dinars if the occupied area does not exceed 4 square metres, plus Municipality fees on conviction if claimed, and under Article Nine 500 to 5,000 dinars otherwise; under Article Twelve the court may also withdraw the licence and order closure and immediate removal." },
        { dept:"labor", q:"انباعت المنشأة التي أعمل بها، هل ينتهي عقدي؟",
          a:"لا؛ فالمادة 50 من قانون العمل رقم 6 لسنة 2010 تقضي بأن عقد العمل يسري في مواجهة الخلف بالشروط ذاتها عند بيع المنشأة أو إدماجها أو انتقالها بالميراث أو الهبة أو غير ذلك من التصرفات القانونية، وتنتقل التزامات وحقوق صاحب العمل السابق تجاه العمال إلى من حل محله. وينتهي العقد بصدور حكم نهائي بإشهار إفلاس صاحب العمل أو إغلاق المنشأة نهائيًا.",
          qEn:"The establishment I work for was sold; does my contract end?",
          aEn:"No; Article 50 of Labour Law No. 6 of 2010 keeps the contract effective against the successor on the same terms on sale, merger, inheritance, gift or other legal transfer, with the previous employer's rights and obligations toward workers passing to the successor. It ends on a final bankruptcy judgment or final closure." },
        { dept:"consumer", q:"إعلان يقول إن السلعة ضد الماء والمواصفات تقول غير ذلك، ما حقي؟",
          a:"المادة 22 من قانون حماية المستهلك رقم 39 لسنة 2014 تحظر الإعلان عن بيع أو عرض أو تقديم أو ترويج السلع أو الخدمات بأي وسيلة تتضمن معلومات أو بيانات كاذبة، وتحظر الإعلان عن السلع الفاسدة. قارن الإعلان بالمواصفات واحتفظ بصورة منه قبل الشراء.",
          qEn:"An ad says a product is waterproof but the specs say otherwise; what is my right?",
          aEn:"Article 22 of Consumer Protection Law No. 39 of 2014 prohibits advertising goods or services with false information or data and advertising spoiled goods. Compare the ad with the specifications and keep a copy before buying." },
        { dept:"residence", q:"ضاع جوازي وأنا مقيم في الكويت، متى أبلّغ وما عقوبة التأخير؟",
          a:"المادة 7 فقرة 2 من المرسوم بقانون رقم 114 لسنة 2024 بشأن إقامة الأجانب تلزمك بإبلاغ الجهات المختصة بوزارة الداخلية خلال أسبوعين من فقد أو تلف جواز السفر أو الوثيقة التي تقوم مقامه. ومخالفة ذلك عقوبتها وفق المادة 27 الحبس حتى ثلاثة أشهر وغرامة من 200 إلى 400 دينار أو إحداهما، ويجوز الصلح وفق المادة 31 بدينارين عن كل يوم تأخير في الشهر الأول ثم أربعة دنانير عن كل يوم بعد ذلك بحد أقصى حد الغرامة.",
          qEn:"I lost my passport while residing in Kuwait; when must I report and what is the penalty for delay?",
          aEn:"Article 7(2) of Decree-Law No. 114 of 2024 on Foreigners' Residence requires reporting loss or damage of your passport or substitute document to the Ministry of Interior within two weeks. Breach carries under Article 27 imprisonment up to three months and a fine of 200 to 400 dinars, or either; reconciliation under Article 31 is two dinars per day of delay in the first month then four dinars per day, capped at the maximum fine." },
        { dept:"civil", q:"ظهر عيب يهدد متانة البناء بعد سنوات، هل ما زال المقاول ضامنًا؟",
          a:"المادة 692 من القانون المدني تضمن بها مسؤولية المقاول والمهندس عن التهدم أو الخلل الكلي أو الجزئي والعيوب التي تهدد متانة المباني وسلامتها خلال عشر سنوات من إتمام البناء، ما لم يثبت قصد بقائها مدة أقل فيكون الضمان لتلك المدة. وتسقط دعوى الضمان وفق المادة 696 بانقضاء ثلاث سنوات على حصول التهدم أو انكشاف العيب.",
          qEn:"A defect threatening the building's strength appeared years later; is the contractor still liable?",
          aEn:"Article 692 of the Civil Code makes the contractor and engineer guarantee total or partial collapse or failure and defects threatening buildings' strength and safety for ten years from completion, unless a shorter intended life is proved. Under Article 696 the warranty action lapses three years after collapse or discovery of the defect." },
        { dept:"health", q:"هل يقدر الطبيب إخبار زوجي أو زوجتي بأموري الطبية الزوجية دون موافقتي؟",
          a:"الأصل حظر إفشاء سر المريض وفق المادة 13 من القانون رقم 70 لسنة 2020؛ واستثناءً يجوز وفق البند 2 إفشاء المسائل والأمور الطبية الزوجية للزوج الآخر شخصيًا بعد موافقة كتابية من الزوج المعني، ولا تشترط الموافقة إذا كان الإفشاء درءًا لخطر صحي محدق عن الآخر.",
          qEn:"Can a doctor tell my spouse my marital medical matters without my consent?",
          aEn:"The rule under Article 13 of Law No. 70 of 2020 is no disclosure of a patient's secret; by exception under item 2, marital medical matters may be disclosed to the other spouse personally after the concerned spouse's written consent, unless disclosure averts an imminent health danger to the other." },
        { dept:"traffic", q:"عبرت الشارع مشيًا من غير المكان المخصص، كم المخالفة؟",
          a:"مخالفة المشاة لقواعد المرور من أفعال المادة 36 بند 3 من قانون المرور، وغرامتها عند الإحالة للمحكمة من 45 إلى 75 دينارًا دون إخلال بالتدابير المقررة أو بعقوبة أشد في قانون آخر؛ ووفق إرشاد وزارة الداخلية أمر الصلح فيها 20 دينارًا.",
          qEn:"I crossed the street on foot outside the designated place; what is the violation?",
          aEn:"Pedestrians violating traffic rules is an Article 36(3) Traffic Law act; the court fine is 45 to 75 dinars without prejudice to prescribed measures or a harsher penalty elsewhere, and per Ministry of Interior guidance the reconciliation order is 20 dinars." },
        { dept:"civil", q:"اتفقت على تجربة السلعة قبل قبول الشراء وسكت بعد انتهاء المدة، ما الحكم؟",
          a:"المادة 458 من القانون المدني تجيز اشتراط التجربة أو المذاق في مدة معلومة لقبول البيع أو رفضه، فإن لم تحدد المدة حملت على المدة المعتادة؛ وإذا انقضت المدة ولم يعلن المشتري رفضه مع تمكنه من تجربة المبيع أو مذاقه اعتبر سكوته قبولًا.",
          qEn:"I agreed to try the goods before accepting the sale and stayed silent after the period; what is the rule?",
          aEn:"Article 458 of the Civil Code allows stipulating trial or tasting for a known period to accept or reject the sale, or the customary period if none was fixed; if it expires without the buyer declaring rejection while able to try or taste the item, silence is acceptance." },
        { dept:"labor", q:"مو عضو بالنقابة، هل يشملني عقد العمل الجماعي؟",
          a:"المادة 121 من قانون العمل في القطاع الأهلي رقم 6 لسنة 2010 تجعل عقد العمل الجماعي الذي تبرمه نقابة المنشأة ساريًا على جميع عمال المنشأة ولو لم يكونوا أعضاء في النقابة، مع عدم الإخلال بالمادة 115 بشأن الشروط الأكثر فائدة للعامل؛ أما العقد الذي يبرمه اتحاد أو نقابة مع صاحب عمل معين فلا يسري إلا على عمال ذلك صاحب العمل. ولا يكون العقد نافذًا إلا بعد تسجيله لدى الوزارة المختصة ونشر ملخصه في الجريدة الرسمية (المادة 116).",
          qEn:"I am not a union member; does the collective labour agreement cover me?",
          aEn:"Article 121 of Private Sector Labour Law No. 6 of 2010 makes a collective agreement concluded by the establishment's union apply to all workers of the establishment even if they are not union members, without prejudice to Article 115 on terms more favourable to the worker; an agreement with a specific employer applies only to that employer's workers. It is effective only after registration with the competent ministry and publication of its summary in the Official Gazette (Article 116)." },
        { dept:"labor", q:"هل يقدر صاحب العمل يطبّق لائحة جزاءات بدون اعتماد الوزارة؟",
          a:"المادة 36 من قانون العمل في القطاع الأهلي رقم 6 لسنة 2010 توجب على صاحب العمل اعتماد لائحة الجزاءات من الوزارة قبل تطبيقها، وللوزارة أن تعدّل فيها بما يتفق وأحكام القانون، وعليها عرض اللوائح على المنظمة المختصة إن وجدت أو اللجوء للاتحاد العام لإبداء ملاحظاته واقتراحاته. أما المادة 32 فتتعلق بفترة التجربة.",
          qEn:"Can an employer apply penalty regulations without ministry approval?",
          aEn:"Article 36 of Private Sector Labour Law No. 6 of 2010 requires the employer to have the penalty regulations approved by the ministry before applying them; the ministry may amend them to comply with the law and must present them to the competent organisation if one exists, or resort to the General Union for its observations and proposals. Article 32, by contrast, concerns the probation period." },
        { dept:"criminal", q:"حساب منتحل طلب من رفيجي تحويل فلوس وأخذها، شنو العقوبة؟",
          a:"البند 5 من المادة 3 من القانون رقم 63 لسنة 2015 في شأن مكافحة جرائم تقنية المعلومات يعاقب بالحبس مدة لا تجاوز ثلاث سنوات وبغرامة لا تقل عن ثلاثة آلاف دينار ولا تجاوز عشرة آلاف دينار أو بإحدى هاتين العقوبتين من توصّل بوسيلة تقنية إلى الاستيلاء لنفسه أو لغيره على مال أو منفعة أو مستند أو توقيع على مستند بطريقة احتيالية أو باسم كاذب أو انتحال صفة غير صحيحة متى كان ذلك من شأنه خداع المجني عليه.",
          qEn:"An impersonating account asked my friend to transfer money and took it; what is the penalty?",
          aEn:"Article 3(5) of Law No. 63 of 2015 on Combating Information Technology Crimes punishes, by imprisonment not exceeding three years and a fine of 3,000 to 10,000 dinars or either penalty, whoever obtains by technical means, for himself or another, money, a benefit, a document or a signature on a document by a fraudulent method, a false name or impersonation apt to deceive the victim." },
        { dept:"traffic", q:"سقت باجي برا المكان المخصص له، كم الصلح وشنو عقوبة المحكمة؟",
          a:"البند 5 من المادة 33 مكررًا من قانون المرور (المرسوم بقانون رقم 67 لسنة 1976، معدلًا بالمرسوم بقانون رقم 5 لسنة 2025) يعاقب على قيادة مركبات الباجيات والدراجات في غير الأماكن المخصصة لها بالحبس مدة تزيد عن سنة ولا تجاوز ثلاث سنوات وبغرامة من ستمائة إلى ألف دينار أو بإحدى هاتين العقوبتين، دون إخلال بالتدابير أو بعقوبة أشد. ويجوز قبول الصلح بمبلغ مائة وخمسين دينارًا وفق المادة 41 بند 2، يُسدد خلال شهرين من الفعل أو إعلان المتهم إذا حُرّر المحضر بغيبته.",
          qEn:"I rode a buggy outside its designated place; how much is reconciliation and what is the court penalty?",
          aEn:"Article 33 bis(5) of the Traffic Law (Decree-Law No. 67 of 1976, as amended by Decree-Law No. 5 of 2025) punishes driving buggies and motorbikes outside their designated places by imprisonment exceeding one year and not exceeding three years and a fine of six hundred to one thousand dinars, or either penalty, without prejudice to measures or a harsher penalty. Reconciliation of one hundred and fifty dinars may be accepted under Article 41(2), payable within two months of the act or of notifying the accused if the report was drawn up in his absence." },
        { dept:"civil", q:"جاري يبي ينقل ممر لي عليه حق ارتفاق، هل يجوز؟",
          a:"المادة 964 من القانون المدني (المرسوم بقانون رقم 67 لسنة 1980) لا تجيز لمالك العقار المرتفق به أن يعمل شيئًا ينتقص من استعمال حق الارتفاق أو يجعله أكثر مشقة؛ لكن إذا أصبح الموضع الأصلي يزيد في عبء الارتفاق أو أصبح الارتفاق مانعًا من تحسينات في العقار، فلمالكه أن يطلب نقل الارتفاق إلى موضع آخر من العقار أو إلى عقار آخر يملكه أو يملكه غيره إذا قبل، متى كان الاستعمال في الوضع الجديد ميسورًا بالقدر السابق.",
          qEn:"My neighbour wants to move a passage I have an easement over; is that allowed?",
          aEn:"Article 964 of the Civil Code (Decree-Law No. 67 of 1980) bars the servient owner from anything diminishing use of the easement or making it more burdensome; but if the original place now increases the easement's burden or blocks improvements to the property, he may request moving it to another place on the property or to another property owned by him or by another who accepts, provided use in the new position is as easy as before." },
        { dept:"contracts", q:"اتفقت مع شخص شفهيًا، هل يكفي ولا أوثّق الاتفاق كتابةً؟",
          a:"وثّقه كتابةً قبل أي التزام؛ فالاتفاق الشفهي ممكن يُنسى أو يُفسَّر بأكثر من طريقة، أما المكتوب فيحفظ حق الطرفين ويوضّح الالتزامات من البداية. اكتب أطراف الاتفاق والمقابل والمدة وشروط الإنهاء واحتفظ بنسخة عندك.",
          qEn:"I agreed orally with someone; is that enough or should I document it in writing?",
          aEn:"Document it in writing before any commitment; an oral agreement can be forgotten or interpreted in more than one way, while a written one preserves both parties' rights and clarifies obligations from the start. Write the parties, consideration, duration and termination terms, and keep a copy." },
        { dept:"cheques", q:"وش الفرق بين الشيك والكمبيالة في ميعاد الاستحقاق؟",
          a:"الشيك بحسب المادة 532 من قانون التجارة رقم 68 لسنة 1980 مستحق الوفاء بمجرد الاطلاع عليه، حتى لو قُدّم قبل التاريخ المبين فيه كتاريخ لإصداره. أما الكمبيالة فميعاد استحقاقها بحسب المادة 453: لدى الاطلاع، أو بعد مدة معينة من الاطلاع أو من تاريخها، أو في يوم معين؛ فاقرأ ميعاد الاستحقاق المكتوب فيها.",
          qEn:"What is the difference between a cheque and a bill of exchange in maturity?",
          aEn:"A cheque under Article 532 of Commercial Code No. 68 of 1980 is payable at sight, even if presented before its shown issue date. A bill of exchange matures under Article 453 at sight, after a set period from sight or from its date, or on a set day; read the maturity written on it." },
        { dept:"rent", q:"المؤجر تأخر في إصلاح تسريب ضروري، هل أخصم كلفة الإصلاح من الأجرة بنفسي؟",
          a:"لا؛ المادة 8 من المرسوم بقانون رقم 35 لسنة 1978 تلزم المؤجر بصيانة العين والترميمات الضرورية، وعلى الأخص الأسطح والدرج والمصاعد وأنابيب المياه والمجاري، فإذا تأخر بعد إعذاره جاز للمستأجر الحصول على ترخيص من القضاء بإجراء الإصلاح واستيفاء تكاليفه من الأجرة. الخصم يكون بالترخيص القضائي، لا من نفسك.",
          qEn:"The landlord delayed repairing an essential leak; may I deduct the repair cost from rent myself?",
          aEn:"No; Article 8 of Decree-Law No. 35 of 1978 obliges the landlord to maintain the property and carry out necessary repairs, especially roofs, stairs, lifts, water pipes and sewage, and if he delays after notice the tenant may obtain court authorisation to repair and recover the cost from rent. Deduction needs court authorisation, not self-help." },
        { dept:"civil", q:"وكالتي عامة، هل يقدر الوكيل يبيع عقاري أو يرهنه؟",
          a:"لا بالوكالة العامة وحدها؛ المادة 701 من القانون المدني تقصر الوكالة الواردة في ألفاظ عامة على أعمال الإدارة، والمادة 702 تشترط وكالة خاصة للتصرفات غير الإدارية، وبوجه خاص التبرعات والبيع والصلح والرهن. حدّد الصلاحيات كتابةً واذكر كل تصرف تريده صراحةً وحدّد مدة للوكالة.",
          qEn:"My power of attorney is general; can the agent sell or mortgage my property?",
          aEn:"Not on a general power alone; Article 701 of the Civil Code limits a power in general words to administration, and Article 702 requires a special power for non-administrative acts, in particular donations, sale, settlement and mortgage. Define powers in writing, name each act expressly, and set a duration." },
        { dept:"consumer", q:"اشتريت بالتقسيط ونفذت أغلب التزاماتي ثم تأخرت عن قسط، هل يُفسخ البيع؟",
          a:"المادة 136 من قانون التجارة رقم 68 لسنة 1980 لا تجيز الحكم بفسخ البيع بالتقسيط إذا تبين أن المشتري نفذ الجزء الأكبر من التزاماته. وإذا احتفظ البائع بالملكية حتى أداء الأقساط بأجمعها اكتسبت الملكية بأداء القسط الأخير وفق المادة 137، ولا يجوز التصرف في المبيع قبلها إلا بموافقة البائع كتابةً وفق المادة 138.",
          qEn:"I bought on instalments, performed most obligations, then missed an instalment; is the sale rescinded?",
          aEn:"Article 136 of Commercial Code No. 68 of 1980 bars rescinding an instalment sale if the buyer performed the greater part of his obligations. If the seller retained ownership until all instalments are paid, ownership passes on the last instalment under Article 137, and disposal before then needs the seller's written consent under Article 138." },
        { dept:"debts", q:"حوّلت مبلغًا لشخص، هل كشف الحساب وحده يكفي لإثبات سبب التحويل؟",
          a:"كشف الحساب يثبت انتقال المبلغ لا سببه؛ فاكتب سبب التحويل في خانة البيان واحتفظ بإشعار التحويل ورسالة تأكيد المبلغ وموعد السداد. القاعدة في المادة 1 من قانون الإثبات رقم 39 لسنة 1980: على الدائن إثبات الالتزام وعلى المدين إثبات التخلص منه، وتأشير الدائن بخطه على سند الدين بما يفيد براءة الذمة حجة عليه وفق المادة 21.",
          qEn:"I transferred money to someone; is the bank statement alone enough to prove the reason?",
          aEn:"A statement proves the money moved, not why; write the reason in the statement field and keep the transfer notice and any confirmation of amount and repayment date. Article 1 of Evidence Law No. 39 of 1980: the creditor proves the obligation and the debtor proves discharge; the creditor's handwritten annotation on the instrument indicating discharge is evidence against him under Article 21." },
        { dept:"consumer", q:"أطلب من متجر إلكتروني ولا أعرف هوية البائع، ما حقي؟",
          a:"المادة 19 من قانون حماية المستهلك رقم 39 لسنة 2014 تلزم المزود بوضع البيانات التي تحدد شخصيته على جميع مراسلاته ومستنداته، بما فيها الإلكترونية، وخاصة بيانات قيده في سجل نشاطه وعلامته التجارية إن وجدت. قبل الدفع اطلب مستندًا يوضح بيانات المزود واحتفظ بنسخة منه.",
          qEn:"I am ordering from an online store and do not know the seller's identity; what is my right?",
          aEn:"Article 19 of Consumer Protection Law No. 39 of 2014 requires the provider to put identifying data on all his correspondence and documents, including electronic ones, in particular his activity-register data and trademark if any. Before paying, ask for a document showing the provider's data and keep a copy." },
        { dept:"labor", q:"مكتب الاستقدام طلب مبلغًا من العامل المنزلي مقابل تشغيله، هل يجوز؟",
          a:"لا؛ المادة 4 من قانون العمالة المنزلية رقم 68 لسنة 2015 والمادة 17 من لائحته التنفيذية الصادرة بالقرار رقم 22 لسنة 2022 تحظران على المرخص له والعاملين لديه والمتعاونين معه داخل الكويت وخارجها تقاضي أي مبالغ من العامل المنزلي، مباشرة أو غير مباشرة، مقابل تشغيله أو استبقائه لدى صاحب العمل. احتفظ بالرسائل وأي إيصال.",
          qEn:"The recruitment office asked the domestic worker for money to employ him; is that allowed?",
          aEn:"No; Article 4 of Domestic Workers Law No. 68 of 2015 and Article 17 of its Executive Regulation (Decision No. 22 of 2022) prohibit the licensee, staff and collaborators inside and outside Kuwait from taking any sums from the domestic worker, directly or indirectly, for employing or keeping him with the employer. Keep messages and any receipt." },
        { dept:"municipality", q:"مبنى عام جديد لا يناسب استخدام ذوي الإعاقة، ما القاعدة؟",
          a:"المادتان 1 بند 6 و20 من قانون حقوق الأشخاص ذوي الإعاقة رقم 8 لسنة 2010 تلزمان الجهات الحكومية والأهلية عند إنشاء المرافق والمباني عامة الاستخدام بالتقيد بالتصميم العام، أي تصميم المباني والمرافق بما يتلاءم واستخدام الأشخاص ذوي الإعاقة.",
          qEn:"A new public building does not suit use by persons with disabilities; what is the rule?",
          aEn:"Articles 1(6) and 20 of Disability Rights Law No. 8 of 2010 require governmental and private bodies creating public-use facilities and buildings to observe universal design — designing buildings and facilities to suit use by persons with disabilities." },
        { dept:"civil", q:"حيواني فلت وسبّب ضررًا لشخص، هل تنتهي مسؤوليتي لأنه هرب؟",
          a:"لا؛ المادة 243 من القانون المدني تبقي الحراسة على الحيوان ثابتة للحارس حتى لو ضل أو تسرب، إلى أن يسيطر عليه غيره لحساب نفسه، ويلتزم الحارس بتعويض الضرر ما لم يثبت سببًا أجنبيًا كقوة قاهرة أو فعل المضرور أو فعل الغير.",
          qEn:"My animal escaped and harmed someone; does my liability end because it ran away?",
          aEn:"No; Article 243 of the Civil Code keeps custody of the animal with the custodian even if it strays or escapes, until another controls it for his own account, and the custodian must compensate unless he proves an extraneous cause such as force majeure or the injured person's or a third party's act." },
        { dept:"labor", q:"أعمل عند مقاول من الباطن، هل لي حقوق عمال صاحب العمل الأصلي نفسها؟",
          a:"نعم إذا كانت ظروف العمل واحدة؛ المادة 33 من قانون العمل رقم 6 لسنة 2010 توجب على المقاول من الباطن المساواة بين عماله وعمال صاحب العمل الأصلي في جميع الحقوق، ويكون كل منهما متضامنًا مع الآخر في ذلك. وجود مقاول من الباطن وحده لا يكفي دون وحدة ظروف العمل.",
          qEn:"I work for a subcontractor; do I have the same rights as the original employer's workers?",
          aEn:"Yes if working conditions are the same; Article 33 of Labour Law No. 6 of 2010 requires the subcontractor to equalise his workers with the original employer's workers in all rights, both being jointly liable. A subcontract alone is not enough without the same working conditions." },
        { dept:"consumer", q:"الوكيل بدّل قطعة في صيانة الضمان، هل أراها قبل دفع الرسوم؟",
          a:"نعم؛ المادة 53 بند 10 من اللائحة التنفيذية لقانون حماية المستهلك الصادرة بالقرار رقم 27 لسنة 2015 تلزم الوكيل بالاحتفاظ بقطع الغيار المستبدلة وتقديمها للمستهلك قبل دفع الرسوم المستوجبة، ولك التنازل عنها للوكيل لإتلافها بالطرق المناسبة. ولك أيضًا طلب كشف بالكلفة التقديرية للصيانة وفق البند 6.",
          qEn:"The agent replaced a part in warranty maintenance; may I see it before paying the fees?",
          aEn:"Yes; Article 53(10) of the Consumer Protection Executive Regulation (Decision No. 27 of 2015) requires the agent to keep replaced parts and present them before payment of due fees; you may waive them to the agent for suitable disposal. You may also request an estimated-cost statement under item 6." },
        { dept:"civil", q:"كلفة صيانة المصعد المشترك، هل يدفع كل مالك المبلغ نفسه؟",
          a:"لا بالضرورة؛ المادة 858 من القانون المدني توزع نفقات حفظ الأجزاء المشتركة وصيانتها وإدارتها وتجديدها على الملاك بنسبة حصة كل منهم، ونفقات الخدمات المشتركة التي تخص بعض الملاك أو يتفاوت الانتفاع بها تفاوتًا واضحًا بنسبة المنفعة لكل طابق أو شقة، ما لم يتفق على خلاف ذلك.",
          qEn:"Shared lift maintenance cost; does every owner pay the same amount?",
          aEn:"Not necessarily; Article 858 of the Civil Code divides common-part preservation, maintenance, management and renewal expenses by each owner's share, and common services concerning some owners or clearly varying in benefit by the benefit to each floor or flat, unless otherwise agreed." },
        { dept:"civil", q:"رسوم التوصيل، هل الأصل أنها على البائع أم المشتري؟",
          a:"الأصل وفق المادة 477 من القانون المدني أن نفقات التسليم على البائع، ما لم يقض الاتفاق أو العرف بغير ذلك؛ فإذا اتفقتما على تحمل المشتري رسوم التوصيل عمل بالاتفاق.",
          qEn:"Delivery fees; are they in principle on the seller or the buyer?",
          aEn:"In principle under Article 477 of the Civil Code delivery expenses are on the seller, unless agreement or custom provides otherwise; if you agreed the buyer bears delivery fees, the agreement applies." },
        { dept:"litig", q:"ورقة تفيد دعواي عند خصمي، هل أطلب إلزامه بتقديمها؟",
          a:"يجوز وفق المادة 22 من قانون الإثبات رقم 39 لسنة 1980 إذا كان القانون يجيز مطالبته بتقديمها، أو كانت مشتركة بينكما، أو استند إليها خصمك في أي مرحلة من الدعوى. ويجب بيان أوصاف الورقة وفحواها والواقعة المستدل بها عليها ودلائل وجودها تحت يد الخصم ووجه إلزامه بتقديمها.",
          qEn:"A document helping my case is with my opponent; may I seek to compel its production?",
          aEn:"Yes under Article 22 of Evidence Law No. 39 of 1980 if the law permits demanding it, it is common between you, or your opponent relied on it at any stage. State its descriptions and contents, the fact to be proved, indications he holds it, and the ground for compelling production." },
        { dept:"litig", q:"أُرسل لي إعلان قضائي إلكتروني، من متى ينتج أثره؟",
          a:"من وقت ثبوت استلامك الإعلان، لا من مجرد إرساله؛ فالمادة 12 من قانون المرافعات المعدلة بالقانون رقم 9 لسنة 2020 تعتبر الإعلان الإلكتروني منتجًا لآثاره من وقت ثبوت استلام المعلن إليه الإعلان من الجهة المختصة المكلفة بتنفيذه والذي يمكن استخراجه منها لاحقًا.",
          qEn:"I was sent electronic judicial service; from when does it take effect?",
          aEn:"From proof that you received it, not mere sending; Article 12 of the Civil Procedure Law as amended by Law No. 9 of 2020 makes electronic service effective from proof of the served person's receipt, extractable later from the competent executing authority." },
        { dept:"municipality", q:"قدمت طلب اطلاع على معلومات، متى يجب الرد عليّ؟",
          a:"المادة 8 من قانون حق الاطلاع على المعلومات رقم 12 لسنة 2020 توجب الرد خلال عشرة أيام عمل من تاريخ تسلم الطلب، ويجوز التمديد لمدة مماثلة أو أكثر إذا تضمن الطلب معلومات كثيرة أو استوجب الوصول استشارة جهة أخرى مع إخطارك، على ألا يزيد مجموع المدد على ثلاثة أشهر. والرد لا يعني بالضرورة الموافقة.",
          qEn:"I filed an information-access request; when must I be answered?",
          aEn:"Article 8 of Right to Access Information Law No. 12 of 2020 requires a reply within ten working days of receipt, extendable by an equal period or more if the request includes much information or access requires consulting another entity, with notice to you, up to three months in total. A reply does not necessarily mean approval." },
        { dept:"consumer", q:"محلان متنافسان اتفقا على تثبيت السعر، هل مجرد تشابه الأسعار مخالفة؟",
          a:"المحظور وفق المادة 5 بند (أ) من قانون حماية المنافسة رقم 72 لسنة 2020 هو اتفاقات أو أعمال العلاقات الأفقية لتحديد أسعار المنتجات مباشرة أو غير مباشرة بالرفع أو الخفض أو التثبيت بما يتعارض مع آلية السوق؛ مجرد تشابه الأسعار وحده ليس هو الاتفاق.",
          qEn:"Two competing shops agreed to fix the price; is mere price similarity a violation?",
          aEn:"What Article 5(a) of Competition Protection Law No. 72 of 2020 prohibits is horizontal agreements or acts fixing product prices directly or indirectly by raising, lowering or stabilising them contrary to the market mechanism; mere price similarity alone is not the agreement." },
        { dept:"civil", q:"أقتبس فقرة من كتاب وأذكر المصدر، هل يكفي ذلك دائمًا؟",
          a:"لا؛ المادة 31 ثانيًا من قانون حقوق المؤلف رقم 75 لسنة 2019 تجيز الاستشهاد بفقرات بشرط أن يكون متمشيًا مع العرف الجاري وغير جوهري وبالقدر الذي يسوغه الهدف المنشود وأن يذكر المصدر واسم المؤلف، وألا يتعارض الاستعمال مع الاستغلال العادي للمصنف ولا يلحق ضررًا غير مبرر بالمصالح المشروعة لصاحب الحق.",
          qEn:"I quote a paragraph from a book and cite the source; is that always enough?",
          aEn:"No; Article 31, Second, of Copyright Law No. 75 of 2019 allows quoting passages only if it accords with current practice, is not substantial, is to the extent justified by the purpose, and mentions source and author, without conflicting with normal exploitation or unjustifiably harming the holder's legitimate interests." },
        { dept:"criminal", q:"وجدت محفظة ضائعة واحتفظت بها لنفسي، ما الحكم؟",
          a:"المادة 218 من قانون الجزاء رقم 16 لسنة 1960 تعد سارقًا من يلتقط شيئًا مفقودًا بنية امتلاكه، سواء توافرت النية وقت الالتقاط أو بعد ذلك؛ فالالتقاط بقصد الإرجاع شيء، وقرار الاحتفاظ بها لنفسك شيء آخر.",
          qEn:"I found a lost wallet and kept it for myself; what is the rule?",
          aEn:"Article 218 of Penal Code No. 16 of 1960 deems a thief whoever picks up a lost thing intending to own it, whether the intention existed at pickup or afterwards; picking it up to return it is one thing, deciding to keep it another." },
        { dept:"labor", q:"أجري شهري بالقطاع الأهلي، كيف تحسب مكافأة نهاية خدمتي؟",
          a:"وفق المادة 51 بند (ب) من قانون العمل رقم 6 لسنة 2010: أجر خمسة عشر يومًا عن كل سنة من السنوات الخمس الأولى وأجر شهر عن كل سنة من السنوات التالية، بحد أقصى أجر سنة ونصف، وتستحق مكافأة عن كسور السنة بنسبة ما قضيته منها في العمل.",
          qEn:"I am monthly-paid in the private sector; how is my end-of-service gratuity calculated?",
          aEn:"Under Article 51(b) of Labour Law No. 6 of 2010: fifteen days' wage for each of the first five years and one month's wage for each following year, capped at one and a half years' wage, with fractions of a year in proportion to time worked." },
        { dept:"rent", q:"انتهت مدة عقد إيجار سكني، هل يجوز للمؤجر إخلائي لمجرد انتهاء المدة؟",
          a:"لا؛ المادة 20 من المرسوم بقانون رقم 35 لسنة 1978 لا تجيز للمؤجر طلب إخلاء العين المؤجرة ولو عند انتهاء مدة الإيجار، عدا الأراضي الفضاء، إلا لأحد أسبابها. لكن في السكن يجوز للمؤجر وفق المادة 26 مكررًا (ب) إنهاء العقد بعد خمس سنوات من تاريخه ما لم تتفقا على مدة أطول، بتنبيه بواسطة مندوب الإعلان قبل انقضاء ثلاثة أشهر على الأقل من السنة الأخيرة؛ فإن لم ينبّه ولم تتفقا على شروط جديدة وبقيت منتفعًا بعلمه دون اعتراضه امتد العقد خمس سنوات أخرى بذات شروطه.",
          qEn:"My home lease term ended; may the landlord evict me merely because the term expired?",
          aEn:"No; Article 20 of Decree-Law No. 35 of 1978 bars the landlord from requesting eviction even on expiry of the lease term, except vacant land, other than for one of its grounds. But for housing, under Article 26bis(b) the landlord may terminate after five years from the contract date unless you agreed longer, by notification through the service officer at least three months before the end of the last year; if he did not notify, you agreed no new terms, and you stayed with his knowledge and without objection, the contract extends another five years on the same terms." },
        { dept:"consumer", q:"اشتريت سلعة وغيّرت رأيي، هل أقدر أرجعها وأسترد قيمتها؟",
          a:"نعم خلال أربعة عشر يومًا من تسلم السلعة وفق المادة 10 من قانون حماية المستهلك رقم 39 لسنة 2014: لك استبدالها أو إعادتها مع استرداد قيمتها دون أي تكلفة إضافية بشرط أن تكون بنفس حالتها عند الشراء. ولا يسري ذلك على السلع الاستهلاكية القابلة للتلف السريع ما لم يثبت فسادها أو انتهاء صلاحيتها للاستهلاك الآدمي في تاريخ الشراء.",
          qEn:"I bought a good and changed my mind; may I return it and recover its value?",
          aEn:"Yes, within fourteen days of receiving it under Article 10 of Consumer Protection Law No. 39 of 2014: you may exchange or return it and recover its value without any additional cost, provided it is in the same condition as at purchase. This does not apply to quickly perishable consumer goods unless spoilage or expiry for human consumption at the purchase date is proved." },
        { dept:"labor", q:"كم مدة إجازة الوضع للمرأة العاملة بالقطاع الأهلي؟",
          a:"سبعون يومًا مدفوعة الأجر لا تحسب من إجازاتها الأخرى بشرط أن يتم الوضع خلالها، وفق المادة 24 من قانون العمل رقم 6 لسنة 2010. وبعدها يجوز لصاحب العمل بطلبها منحها إجازة دون أجر لا تزيد على أربعة أشهر لرعاية الطفولة، ولا يجوز إنهاء خدمتها أثناء إجازة الوضع أو انقطاعها بسبب مرض يثبت بشهادة طبية أنه نتيجة للحمل أو الوضع.",
          qEn:"How long is maternity leave for a woman working in the private sector?",
          aEn:"Seventy days' paid leave, not counted against her other leave, provided childbirth occurs during it, under Article 24 of Labour Law No. 6 of 2010. Afterwards the employer may, at her request, grant unpaid leave of up to four months for childcare, and her service may not be terminated during maternity leave or absence due to illness medically certified as resulting from pregnancy or childbirth." },
        { dept:"family", q:"بعد الانفصال، من الأحق بحضانة الصغير ومتى تنتهي حضانة النساء؟",
          a:"المادة 189 من قانون الأحوال الشخصية رقم 51 لسنة 1984 ترتب المستحقين: الأم، ثم أمها وإن علت، ثم الخالة، ثم خالة الأم، ثم عمة الأم، ثم الجدة لأب، ثم الأب، ومن بعدهم بحسب الترتيب، بشرط شروط المادة 190 كالأمانة والقدرة على تربية المحضون وصيانته صحيًا وخلقيًا؛ فإن تساوى المستحقون اختار القاضي الأصلح للمحضون. وتنتهي حضانة النساء وفق المادة 194 للغلام بالبلوغ وللأنثى بزواجها ودخول الزوج بها.",
          qEn:"After separation, who has priority for custody of the child, and when does women's custody end?",
          aEn:"Article 189 of Personal Status Law No. 51 of 1984 orders those entitled: the mother, then her mother however high, then the maternal aunt, the mother's maternal aunt, the mother's paternal aunt, the paternal grandmother, then the father, and those after them in order, subject to Article 190 conditions such as trustworthiness and ability to raise and safeguard the child in health and morals; if they are equal, the judge chooses the most suitable. Women's custody ends under Article 194 for a boy at puberty and for a girl at her marriage and consummation." },
        { dept:"litig", q:"الإدارة سكتت أو امتنعت عن قرار كان يجب عليها اتخاذه، هل أطعن على امتناعها؟",
          a:"نعم؛ المادة 4 من المرسوم بقانون رقم 20 لسنة 1981 تعتبر في حكم القرارات الإدارية رفض السلطات الإدارية أو امتناعها عن اتخاذ قرار كان من الواجب اتخاذه وفقًا للقوانين واللوائح، ويكون الطعن بالإلغاء مبنيًا على عدم الاختصاص أو عيب في الشكل أو مخالفة القوانين واللوائح أو الخطأ في تأويلها أو تطبيقها أو إساءة استعمال السلطة، مع مراعاة ميعاد دعوى الإلغاء والتظلم في المادة 7.",
          qEn:"The administration stayed silent or abstained from a decision it had to take; may I challenge its abstention?",
          aEn:"Yes; Article 4 of Decree-Law No. 20 of 1981 deems administrative authorities' refusal or abstention from taking a decision they were bound to take under laws and regulations an administrative decision, challengeable for annulment on grounds of lack of jurisdiction, defect in form, violation of laws and regulations or error in interpreting or applying them, or abuse of power, subject to the Article 7 time limits for the annulment action and grievance." },
        { dept:"contracts", q:"انخدعت بحيل ودخلت عقدًا، متى أطلب إبطاله للتدليس؟",
          a:"وفق المادة 151 من القانون المدني إذا جاء رضاؤك نتيجة حيل قصدت تغريرك ودفعك للتعاقد وأثبتّ أنك ما كنت ترتضي العقد على نحو ما ارتضيته لولا الخديعة. والكذب أو السكوت عن معلومات التعاقد قد يكون تدليسًا وفق المادة 152 إذا أخلّ بواجب صدق أو مصارحة، ولازم تصدر الحيل ممن ذكرتهم المادة 153 أو يعلم بها المتعاقد الآخر أو يستطيع العلم إذا صدرت من الغير.",
          qEn:"I was tricked into a contract; when may I seek its annulment for fraud?",
          aEn:"Under Article 151 of the Civil Code, if your consent resulted from stratagems meant to deceive you into contracting and you prove you would not have accepted the contract as you did but for the deception. Lying or concealing contracting information may be fraud under Article 152 if it breaches a duty of honesty or frankness, and the stratagems must come from those Article 153 names, or the other party must know or be able to know of a third party's stratagems." },
        { dept:"labor", q:"من الملزم بالتأمين على العمال ضد إصابات العمل وأمراض المهنة؟",
          a:"صاحب العمل؛ فالمادة 88 من قانون العمل رقم 6 لسنة 2010 تلزمه، مع مراعاة أحكام قانون التأمينات الاجتماعية، بالتأمين على عماله لدى شركات التأمين ضد إصابات العمل وأمراض المهنة.",
          qEn:"Who must insure workers against work injuries and occupational diseases?",
          aEn:"The employer; Article 88 of Labour Law No. 6 of 2010 requires him, subject to the Social Insurance Law, to insure his workers with insurance companies against work injuries and occupational diseases." },
        { dept:"labor", q:"آلة بالمنشأة تهدد سلامة العمال، هل يجوز وقف استعمالها؟",
          a:"نعم وفق المادة 135 من قانون العمل رقم 6 لسنة 2010: إذا خالف صاحب العمل المواد 83 و84 و86 والقرارات المنفذة لها على نحو يهدد البيئة أو الصحة العامة أو صحة العمال أو سلامتهم، حرر مفتشو العمل محضرًا ورفعوه للوزير المختص، وله بالتنسيق مع الجهات المختصة غلق المحل كليًا أو جزئيًا أو وقف استعمال آلة أو آلات معينة لحين تلافي المخالفة.",
          qEn:"A machine at the establishment threatens workers' safety; may its use be stopped?",
          aEn:"Yes, under Article 135 of Labour Law No. 6 of 2010: if the employer violates Articles 83, 84 and 86 and their implementing decisions in a way threatening the environment, public health, or workers' health or safety, labour inspectors report it to the competent Minister, who may, with the competent bodies, close the premises wholly or partly or stop a specific machine or machines until the violation is remedied." },
        { dept:"traffic", q:"ما عقوبة نقل الركاب بالأجرة دون تصريح، وكم مبلغ الصلح؟",
          a:"المادة 33 مكررًا بند 8 من قانون المرور تعاقب على استعمال المركبة الآلية في نقل الركاب بالأجرة دون تصريح بالحبس أكثر من سنة وحتى ثلاث سنوات وبغرامة من 600 إلى 1,000 دينار أو بإحدى العقوبتين، دون إخلال بالتدابير أو بعقوبة أشد، وللمحكمة مصادرة المركبة عند الإدانة. ويجوز قبول الصلح وفق المادة 41 بند 2 بدفع 150 دينارًا خلال شهرين، ويجوز رفضه عند تعدد المخالفات الجسيمة أو المخالفات.",
          qEn:"What is the penalty for carrying passengers for a fare without a permit, and how much is reconciliation?",
          aEn:"Article 33bis(8) of the Traffic Law punishes using a motor vehicle to carry passengers for a fare without a permit with imprisonment of more than one year up to three years and a fine of 600 to 1,000 dinars, or either penalty, without prejudice to measures or a harsher penalty, and the court may confiscate the vehicle on conviction. Reconciliation may be accepted under Article 41(2) on payment of 150 dinars within two months, and may be refused for multiple serious violations or violations." },
        { dept:"consumer", q:"المزود سحب البضاعة المغشوشة من الرف وتركها بالمخزن، هل يكفي؟",
          a:"لا؛ المادة 3 من قانون مكافحة الغش التجاري رقم 20 لسنة 2019 تلزم المزود بسحب البضائع المغشوشة أو الفاسدة من الأسواق والمخازن وإبلاغ السلطة المختصة والإعلان بالطرق المناسبة، وللسلطة سحبها والتصرف فيها أو إتلافها على نفقته دون إخلال بالعقوبة. ومخالفة المادة 3 تعاقب وفق المادة 11 المعدلة بالمرسوم بقانون 93 لسنة 2026 بالحبس حتى سنتين وبغرامة من 5,000 إلى 1,000,000 ريال سعودي أو ما يعادلها أو بإحدى العقوبتين، والمعادل بالدينار بسعر البنك المركزي يوم الحكم.",
          qEn:"The supplier took adulterated goods off the shelf but left them in the warehouse; is that enough?",
          aEn:"No; Article 3 of Anti-Commercial Fraud Law No. 20 of 2019 requires withdrawing adulterated or spoiled goods from markets and warehouses, notifying the competent authority and announcing it appropriately, and the authority may withdraw and dispose of or destroy them at his expense, without prejudice to the penalty. Violating Article 3 is punished under Article 11 as amended by Decree-Law No. 93 of 2026 with imprisonment up to two years and a fine of 5,000 to 1,000,000 Saudi riyals or equivalent, or either penalty, the dinar equivalent at the Central Bank rate on judgment day." },
        { dept:"health", q:"حالة طارئة والطبيب ليس من نفس التخصص، هل يجوز له الامتناع عن المساعدة؟",
          a:"لا؛ المادة 14 من قانون مزاولة مهنة الطب رقم 70 لسنة 2020 توجب في الحالات الطارئة تقديم المساعدة الطبية اللازمة وإجراء الإسعافات الأولية ما لم يتأكد وجود ومتابعة أطباء مختصين وقادرين على تقديم الرعاية المطلوبة. وخارج الطوارئ لا يجوز الامتناع إلا إذا كانت الحالة خارجة تمامًا عن اختصاصه أو لديه أسباب ومبررات جدية ومعقولة.",
          qEn:"An emergency and the doctor is not of the same specialty; may he refrain from assisting?",
          aEn:"No; Article 14 of Medical Practice Law No. 70 of 2020 requires in emergencies providing the necessary medical assistance and first aid unless specialist physicians able to provide the required care are present and following the case. Outside emergencies, refraining is allowed only if the condition is entirely outside his specialty or he has serious and reasonable grounds." },
        { dept:"civil", q:"اشتريت مالًا ثم تبين أن البائع لا يملكه، هل تنتقل إليّ الملكية؟",
          a:"لا بمجرد البيع؛ فالمادة 509 من القانون المدني تنص على أنه إذا باع شخص مالًا للغير فإن الملكية لا تنتقل إلى المشتري إلا إذا آلت إلى البائع أو أقر المالك البيع.",
          qEn:"I bought property and it turned out the seller does not own it; does ownership pass to me?",
          aEn:"Not by the sale alone; Article 509 of the Civil Code provides that if a person sells another's property, ownership does not pass to the buyer unless it devolves to the seller or the owner ratifies the sale." },
        { dept:"family", q:"زوجي ممتنع عن الإنفاق منذ سنوات، هل أطالب بكل المدة؟",
          a:"المادة 78 من قانون الأحوال الشخصية رقم 51 لسنة 1984 تجعل نفقة الزوجة من تاريخ الامتناع عن الإنفاق مع وجوبه دينًا على الزوج لا يسقط إلا بالأداء أو الإبراء، لكنها لا تسمع الدعوى بها عن مدة سابقة تزيد على سنتين نهايتهما تاريخ رفع الدعوى، إلا إذا كانت مفروضة بالتراضي، والتراضي الذي ينكره الزوج لا يثبت إلا بالكتابة.",
          qEn:"My husband has withheld maintenance for years; can I claim the whole period?",
          aEn:"Article 78 of Personal Status Law No. 51 of 1984 makes a wife's maintenance, from the date it is withheld though due, a debt lapsing only by payment or release, but a claim is not heard for more than the two years preceding the filing date, unless fixed by agreement, and an agreement the husband denies is proved only in writing." },
        { dept:"criminal", q:"هل يحق لي الدفاع عن نفسي أو مالي بالقوة؟",
          a:"نعم بشروط؛ المادة 32 من قانون الجزاء رقم 16 لسنة 1960 تقرر أنه لا جريمة إذا ارتكب الفعل دفاعًا عن النفس أو المال أو نفس الغير أو ماله، والمادة 33 تشترط أن يكون الخطر حالًا لا يمكن دفعه بالالتجاء في الوقت المناسب إلى حماية السلطات العامة، ومن جاوز حدود الدفاع بحسن نية جاز للقاضي، إذا كان الفعل جناية، أن يعده معذورًا ويحكم عليه بعقوبة الجنحة وفق المادة 36.",
          qEn:"May I defend myself or my property by force?",
          aEn:"Yes, with conditions; Article 32 of Penal Code No. 16 of 1960 provides there is no crime in defending one's person or property or another's, Article 33 requires an imminent danger that cannot be averted by timely recourse to the public authorities, and under Article 36 exceeding the limits in good faith may be excused in a felony with a misdemeanour penalty." },
        { dept:"residence", q:"ترك العامل المنزلي عمله، ما واجب صاحب العمل ومهلته؟",
          a:"المادة 14 فقرة 2 من المرسوم بقانون رقم 114 لسنة 2024 في شأن إقامة الأجانب توجب على صاحب العمل إخطار الجهة المختصة بوزارة الداخلية بترك العامل المنزلي أو من في حكمه لعمله خلال أسبوعين من تركه، ومخالفة ذلك عقوبتها وفق المادة 27 غرامة لا تقل عن 600 دينار ولا تزيد على 2,000 دينار.",
          qEn:"A domestic worker left; what must the employer do and by when?",
          aEn:"Article 14(2) of Decree-Law No. 114 of 2024 on the Residence of Foreigners requires the employer to notify the competent Ministry of Interior authority within two weeks of the domestic worker leaving, and violating this carries under Article 27 a fine of 600 to 2,000 dinars." },
        { dept:"labor", q:"كم ساعة رضاعة للعاملة بالقطاع الأهلي؟ ومتى تلزم حضانة بمقر العمل؟",
          a:"المادة 25 من قانون العمل في القطاع الأهلي رقم 6 لسنة 2010 توجب منح المرأة العاملة ساعتين للرضاعة أثناء العمل وفق الشروط والأوضاع التي يحددها قرار الوزارة، وتوجب على صاحب العمل إنشاء دور حضانة للأطفال أقل من 4 سنوات في مراكز العمل التي يزيد عدد العاملات بها على 50 عاملة أو يتجاوز عدد العاملين بها 200 عامل.",
          qEn:"How many breastfeeding hours does a private-sector worker get, and when is a workplace nursery required?",
          aEn:"Article 25 of Private Sector Labour Law No. 6 of 2010 requires granting a working woman two breastfeeding hours during work under ministerial-decision conditions, and requires the employer to establish nurseries for children under 4 in work centres with more than 50 female workers or more than 200 workers." },
        { dept:"labor", q:"غيّروا وقت دوامي وما أدري متى الراحة، شنو يلزم صاحب العمل؟",
          a:"المادة 82 من قانون العمل في القطاع الأهلي رقم 6 لسنة 2010 توجب على صاحب العمل أن يعلق في مكان ظاهر بمقر العمل لائحة معتمدة من إدارة العمل المختصة تتضمن على وجه الخصوص أوقات العمل اليومية وفترة الراحة خلالها والراحة الأسبوعية والإجازات الرسمية.",
          qEn:"They changed my working hours and I do not know when my break is; what must the employer do?",
          aEn:"Article 82 of Private Sector Labour Law No. 6 of 2010 requires the employer to post visibly at the workplace a regulation approved by the competent labour department stating in particular daily working hours, the rest period within them, weekly rest and official holidays." },
        { dept:"traffic", q:"وقفت بالليل على طريق غير مضاء وأنوار السيارة طافية، شنو المخالفة؟",
          a:"المادة 35 بند 7 من قانون المرور رقم 67 لسنة 1976 بعد المرسوم بقانون 5 لسنة 2025 تعاقب على الوقوف بالمركبة ليلًا في الطرق السريعة أو الطرق غير المضاءة بدون إضاءة الأنوار الصغيرة أو عاكس الأنوار المقرر بالحبس مدة لا تزيد على شهر وبغرامة من 50 إلى 100 دينار أو إحدى العقوبتين، وأمر الصلح فيها 30 دينارًا وفق جدول مخالفات المرور.",
          qEn:"I parked at night on an unlit road with my lights off; what is the violation?",
          aEn:"Article 35(7) of Traffic Law No. 67 of 1976, as amended by Decree-Law No. 5 of 2025, punishes parking at night on highways or unlit roads without small lights or the prescribed reflector with up to one month's imprisonment and a fine of 50 to 100 dinars or either penalty; its reconciliation order is 30 dinars under the traffic violations table." },
        { dept:"municipality", q:"هل الشواء مسموح على شاطئ أنجفة أو الفنطاس؟",
          a:"لا؛ قرار مدير عام بلدية الكويت بتنظيم أماكن الشواء (2024) يحظر الشواء في الشواطئ الخاضعة للبلدية ومنها أنجفة بلاج 17 مقابل سلوى ق 12 والفنطاس بلاج 8 بجانب منتزه العقيلة، ويسمح به في الشواطئ الخاضعة لشركة المشروعات السياحية المحددة بالقرار من 1 نوفمبر إلى 31 مارس من 12 ظهرًا حتى 4 عصرًا.",
          qEn:"Is barbecuing allowed on Anjafa or Fintas beach?",
          aEn:"No; the Kuwait Municipality Director General's barbecue-places decision (2024) prohibits barbecuing on municipality beaches including Anjafa No. 17 opposite Salwa Block 12 and Fintas No. 8 beside Egaila Park, and allows it on the Tourism Enterprises Company beaches named in the decision from 1 November to 31 March, 12 noon to 4 pm." },
        { dept:"litig", q:"الشاهد قريب خصمي، هل تُرد شهادته لهذا السبب؟",
          a:"لا؛ المادة 43 فقرة أولى من قانون الإثبات رقم 39 لسنة 1980 تقرر أنه لا يجوز رد الشاهد ولو كان قريبًا أو صهرًا لأحد الخصوم إلا أن يكون غير قادر على التمييز بسبب هرم أو حداثة سن أو مرض أو لأي سبب آخر، وتسمع أقوال من لم يبلغ أربع عشرة سنة بغير يمين وعلى سبيل الاستئناس.",
          qEn:"The witness is my opponent's relative; is his testimony barred for that reason?",
          aEn:"No; Article 43, first paragraph, of Evidence Law No. 39 of 1980 provides a witness may not be challenged even if a relative or in-law of a party, unless unable to discern due to old or young age, illness or another reason, and one under fourteen is heard without oath by way of guidance." },
        { dept:"contracts", q:"وكّلت شخصًا يبيع ما أملكه، هل يجوز أن يبيعه لنفسه؟",
          a:"المادة 62 من القانون المدني رقم 67 لسنة 1980 تقرر أنه لا يجوز للنائب بدون إذن خاص أن يتعاقد مع نفسه باسم من ينوب عنه ولو لحساب شخص آخر، فإذا فعل كان تصرفه غير نافذ في مواجهة الأصيل ما لم يحصل إقراره، ما لم يقض القانون أو عرف التجارة بما يخالفه.",
          qEn:"I authorised someone to sell my property; may he sell it to himself?",
          aEn:"Article 62 of Civil Code No. 67 of 1980 provides a representative may not without special permission contract with himself in the principal's name even for another's account; if he does, the act is ineffective against the principal unless ratified, unless law or commercial custom provides otherwise." },
        { dept:"consumer", q:"المحل كاتب شرطًا يسقط حقي كمستهلك، هل يلزمني؟",
          a:"لا؛ المادة 11 من قانون حماية المستهلك رقم 39 لسنة 2014 تقرر بطلان كل شرط في عقد أو وثيقة أو مستند متعلق بالتعاقد مع المستهلك إذا كان من شأنه إعفاء مورد السلعة أو مقدم الخدمة من أي من التزاماته أو الانتقاص من حقوق المستهلك الواردة بهذا القانون.",
          qEn:"The shop wrote a clause waiving my consumer rights; does it bind me?",
          aEn:"No; Article 11 of Consumer Protection Law No. 39 of 2014 voids any condition in a contract or document relating to contracting with the consumer that exempts the supplier or service provider from his obligations or diminishes the consumer's rights under that Law." },
        { dept:"contracts", q:"وقّعت عقدًا إلكترونيًا، هل له أثر العقد الورقي؟",
          a:"نعم؛ المادتان 2 و3 من قانون المعاملات الإلكترونية رقم 20 لسنة 2014 بعد استبدالهما بالمرسوم بقانون 148 لسنة 2025 تجعلان السجل والمستند والرسالة والمعاملة والتوقيع الإلكتروني في المعاملات المدنية والتجارية والإدارية منتجة لذات آثار الوثائق الورقية والتوقيعات الكتابية، ولا يعتد بإنكار آثارها القانونية لأي سبب، ما لم يتفق الأطراف على غير ذلك وبمراعاة الأحكام الخاصة في القوانين الأخرى.",
          qEn:"I signed an electronic contract; does it have the effect of a paper contract?",
          aEn:"Yes; Articles 2 and 3 of Electronic Transactions Law No. 20 of 2014, replaced by Decree-Law No. 148 of 2025, give electronic records, documents, messages, transactions and signatures in civil, commercial and administrative dealings the same effects as paper documents and written signatures, and denial of their legal effects is not recognised for any reason, unless the parties agree otherwise and subject to special provisions in other laws." },
        { dept:"consumer", q:"المحل يخفي السلعة أو يمتنع عن بيعها ليرفع سعرها، هل يجوز؟",
          a:"لا؛ المادة 24 من قانون حماية المستهلك رقم 39 لسنة 2014 تحظر على المزود إخفاء أي سلعة أو الامتناع عن بيعها بقصد التحكم في سعر السوق، كما تحظر فرض شراء كميات معينة أو شراء سلعة أخرى معها أو تقاضى ثمن أعلى من ثمنها، مع مراعاة قانوني الإشراف على الاتجار وحماية المنافسة.",
          qEn:"The shop hides goods or refuses to sell them to raise the price; is that allowed?",
          aEn:"No; Article 24 of Consumer Protection Law No. 39 of 2014 prohibits a supplier hiding goods or refraining from selling them to control the market price, and prohibits forcing specific quantities, requiring another purchase with them, or charging above their price, subject to the trade-supervision and competition laws." },
        { dept:"family", q:"متى يحق لي المطالبة بمؤخر الصداق المؤجل في عقد الزواج؟",
          a:"المادة 56 من قانون الأحوال الشخصية رقم 51 لسنة 1984 تجيز تأجيل بعض المهر، وعند عدم النص يتبع العرف، ويسقط الأجل المعين في العقد لاستحقاق المهر بالبينونة أو الوفاة فيصبح المؤخر حالًا واجب الأداء.",
          qEn:"When may I claim the deferred dowry in my marriage contract?",
          aEn:"Article 56 of Personal Status Law No. 51 of 1984 allows part of the dowry to be deferred, with custom applying where the contract is silent, and the term fixed for it to fall due lapses upon irrevocable divorce or death, making it immediately payable." },
        { dept:"labor", q:"عقدي محدد المدة وأُنهي قبل موعده بغير حق، ما التعويض؟",
          a:"المادة 47 من قانون العمل في القطاع الأهلي رقم 6 لسنة 2010 تلزم الطرف الذي ينهي العقد محدد المدة بغير حق بتعويض الطرف الآخر عما أصابه من ضرر بما لا يجاوز أجر العامل عن المدة المتبقية من العقد، مع مراعاة العرف وطبيعة العمل ومدة العقد، ويخصم من التعويض ما قد يكون مستحقًا للطرف الآخر من ديون.",
          qEn:"My fixed-term contract was ended early without right; what compensation applies?",
          aEn:"Article 47 of Private Sector Labour Law No. 6 of 2010 requires the party who wrongfully terminates a fixed-term contract to compensate the other for the damage, capped at the worker's wage for the remaining term, considering custom, the nature of the work and contract duration, less any debts owed." },
        { dept:"consumer", q:"ركّبت مكينة لسيارتي، كم مدة ضمانها؟",
          a:"المادة 3 من قرار وزارة التجارة والصناعة رقم 415 لسنة 2019 تجعل ضمان المكينة المعاد إصلاحها 90 يومًا على الأقل والمستعملة 30 يومًا على الأقل من تاريخ تركيبها المبين بفاتورة ورشة الإصلاح، ويفقد الضمان وفق المادة 16 إذا ثبت بالتقرير الفني أن العطل بسبب سوء استعمال المستهلك أو إهماله أو حادث أو تخريب.",
          qEn:"I fitted an engine to my car; how long is its warranty?",
          aEn:"Article 3 of Ministry of Commerce and Industry Decision No. 415 of 2019 sets at least 90 days for a rebuilt engine and 30 days for a used one, from the installation date on the workshop invoice, and under Article 16 the warranty is lost if a technical report proves misuse, negligence, an accident or sabotage." },
        { dept:"labor", q:"باشرت العمل ولم يُشرح لي مخاطره، ما واجب صاحب العمل؟",
          a:"المادة 84 من قانون العمل في القطاع الأهلي رقم 6 لسنة 2010 توجب على صاحب العمل أن يبين للعامل قبل مزاولة العمل المخاطر التي قد يتعرض لها ووسائل الوقاية التي يجب عليه اتخاذها، ويصدر الوزير قرارات بالتعليمات والعلامات التحذيرية في أماكن ظاهرة بمكان العمل وأدوات السلامة الشخصية الواجب توفيرها.",
          qEn:"I started work without the risks explained; what must the employer do?",
          aEn:"Article 84 of Private Sector Labour Law No. 6 of 2010 requires the employer to explain, before work starts, the risks the worker may face and the preventive means to take, with ministerial decisions on warning signs displayed visibly and personal safety equipment to be provided." },
        { dept:"cheques", q:"على وجه الشيك مكتوب «للقيد في الحساب»، هل يُصرف نقدًا؟",
          a:"لا؛ المادة 545 من قانون التجارة رقم 68 لسنة 1980 تجيز لساحب الشيك أو حامله اشتراط عدم وفائه نقدًا بعبارة «للقيد في الحساب» أو ما يفيد معناها، فلا يكون للمسحوب عليه إلا تسويته بقيود كتابية كالقيد في الحساب أو النقل المصرفي أو المقاصة وتقوم مقام الوفاء، ولا يعتد بشطب العبارة، ومخالفة البنك توجب تعويض الضرر بما لا يجاوز قيمة الشيك.",
          qEn:"The cheque is marked 'for credit to account'; can it be paid in cash?",
          aEn:"No; Article 545 of Commercial Code No. 68 of 1980 lets the drawer or holder stipulate non-cash payment by that phrase or its equivalent, so the drawee settles only by book entries such as account credit, transfer or clearing, standing in place of payment; striking out the phrase is disregarded, and breach makes the bank liable up to the cheque value." },
        { dept:"family", q:"هل للجد والجدة حق رؤية أحفادهما المحضونين؟",
          a:"نعم؛ المادة 196 من قانون الأحوال الشخصية رقم 51 لسنة 1984 تجعل حق الرؤية للأبوين وللأجداد فقط، وليس للحاضن أن يمنع أحدًا منهم من رؤية المحضون، وفي حالة المنع يعين القاضي موعدًا دوريًا ومكانًا مناسبًا لرؤية الولد.",
          qEn:"Do grandparents have the right to see their grandchildren in custody?",
          aEn:"Yes; Article 196 of Personal Status Law No. 51 of 1984 gives visitation to the parents and grandparents only, the custodian may not prevent any of them from seeing the child, and if prevented the judge sets a periodic time and suitable place." },
        { dept:"civil", q:"أريد تعديل جزء مشترك في البناية، هل يجوز من نفسي؟",
          a:"المادة 856 من القانون المدني رقم 67 لسنة 1980 تجيز لكل مالك أن يحدث على نفقته تعديلًا في الأجزاء المشتركة يحسّن الانتفاع بها دون تغيير تخصيصها أو إضرار بالملاك الآخرين، بشرط الحصول قبل التعديل على موافقة الجمعية العمومية للاتحاد، أو أغلبية ثلاثة أرباع الأنصبة عند عدم وجود اتحاد، وإلا طلب تصريح المحكمة.",
          qEn:"I want to alter a common part of the building; may I do it on my own?",
          aEn:"Article 856 of Civil Code No. 67 of 1980 allows an owner, at his own expense, to alter common parts to improve their use without changing their allocation or harming other owners, provided he first obtains the union general assembly's approval, or a three-quarters majority of shares if there is no union, otherwise court authorisation." },
        { dept:"traffic", q:"رخصتي مسحوبة أو موقوفة وسقت، ما العقوبة؟",
          a:"المادة 33 بند 1 من قانون المرور رقم 67 لسنة 1976 بعد المرسوم بقانون 5 لسنة 2025 تعاقب على قيادة مركبة آلية بدون رخصة سوق أو برخصة لا تجيز قيادة مثل هذه المركبة أو تقرر سحبها أو وقف سريانها بالحبس مدة لا تزيد على ثلاثة أشهر وبغرامة من 150 إلى 300 دينار أو بإحداهما، ويجوز الصلح وفق المادة 41 بند 1 بدفع 75 دينارًا خلال شهرين.",
          qEn:"My licence is withdrawn or suspended and I drove; what is the penalty?",
          aEn:"Article 33(1) of Traffic Law No. 67 of 1976, as amended by Decree-Law No. 5 of 2025, punishes driving without a licence, with a licence not permitting that vehicle, or with a withdrawn or suspended licence, with up to three months' imprisonment and a 150–300 dinar fine or either penalty; reconciliation under Article 41(1) is 75 dinars within two months." },
        { dept:"contracts", q:"أنا شريك في شركة ذ.م.م، هل أسأل عن ديونها من مالي الخاص؟",
          a:"المادة 92 من قانون الشركات رقم 1 لسنة 2016 تقرر أن الشركة ذات المسؤولية المحدودة لا يزيد عدد شركائها على خمسين شريكًا ولا يكون كل منهم مسؤولًا عن التزامات الشركة إلا بقدر حصته في رأس المال، ويتبع اسمها عبارة «ذات مسؤولية محدودة» أو مصطلح «ذ.م.م».",
          qEn:"I am a partner in an LLC; am I liable for its debts from my own money?",
          aEn:"Article 92 of Companies Law No. 1 of 2016 provides that a limited liability company has at most fifty partners, none liable for its obligations beyond his share in the capital, and its name is followed by 'limited liability' or 'LLC'." },
        { dept:"family", q:"زوجتي لها راتب، هل تسقط نفقتها عني؟",
          a:"لا؛ المادة 74 من قانون الأحوال الشخصية رقم 51 لسنة 1984 توجب نفقة الزوجة على زوجها بالعقد الصحيح ولو كانت موسرة أو مختلفة معه في الدين، إذا سلمت نفسها إليه ولو حكمًا.",
          qEn:"My wife has a salary; does her maintenance drop?",
          aEn:"No; Article 74 of Personal Status Law No. 51 of 1984 makes a wife's maintenance due from her husband under a valid contract even if she is wealthy or of a different religion, if she surrendered herself to him even constructively." },
        { dept:"debts", q:"عليّ دين قديم، هل مرور السنين وحده يمنع سماع الدعوى؟",
          a:"المادة 438 من القانون المدني رقم 67 لسنة 1980 تقرر أنه لا تسمع عند الإنكار الدعوى بحق من الحقوق الشخصية بمضي خمس عشرة سنة إلا إذا عين القانون مدة أخرى، وتبدأ المدة وفق المادة 445 من اليوم الذي يصبح فيه الدين مستحق الأداء، ولا تقضي المحكمة بعدم سماع الدعوى من تلقاء نفسها وفق المادة 452 بل بناء على طلب المدين أو من له مصلحة، ويجوز التمسك بالدفع ولو لأول مرة أمام المحكمة الاستئنافية.",
          qEn:"I have an old debt; does time alone bar the claim?",
          aEn:"Article 438 of Civil Code No. 67 of 1980 bars, if denied, a personal-right claim after fifteen years unless the law sets another period; under Article 445 time runs from when the debt fell due, and under Article 452 the court cannot apply the bar itself — the debtor or an interested person must plead it, even first on appeal." },
        { dept:"labor", q:"عقدي يعطيني أقل مما في قانون العمل، أيهما يطبق؟",
          a:"المادة 6 من قانون العمل في القطاع الأهلي رقم 6 لسنة 2010 تجعل أحكام القانون الحد الأدنى لحقوق العمال، مع عدم الإخلال بأي مزايا أو حقوق أفضل تتقرر في عقود العمل الفردية أو الجماعية أو النظم الخاصة أو اللوائح المعمول بها لدى صاحب العمل أو عرف المهنة أو العرف العام.",
          qEn:"My contract gives me less than the Labour Law; which applies?",
          aEn:"Article 6 of Private Sector Labour Law No. 6 of 2010 makes the Law the minimum of workers' rights, without prejudice to any better benefits in individual or collective contracts, special systems, employer regulations, or professional or general custom." },
        { dept:"litig", q:"شُطبت دعواي، ما المدة لتجديدها وإعلان خصمي؟",
          a:"وفق المادة 59 من قانون المرافعات المدنية والتجارية رقم 38 لسنة 1980، تعتبر الدعوى كأن لم تكن إذا لم يعلن أحد الخصوم الخصم الآخر بالسير فيها خلال تسعين يومًا من شطبها، ولا يعتبر الميعاد مرعيًا إلا بوصول الإعلان إلى الخصم قبل انقضائه، وتدخل مدة الشطب في الحساب إذا تكرر ولو لم يكن متصلًا. توعية عامة وليست استشارة قانونية.",
          qEn:"My case was struck off; how long do I have to renew it and notify my opponent?",
          aEn:"Under Article 59 of the Civil and Commercial Procedures Law No. 38 of 1980, the case is deemed as if it had never been brought if neither party notifies the other of resuming it within ninety days of its being struck off, and the period is only observed if the notice reaches the opponent before it expires; any repeated striking-off period counts toward it even if not consecutive. General awareness, not legal advice." },
        { dept:"civil", q:"كم مقدار الدية الكاملة في الكويت؟",
          a:"وفق المادة 251 من القانون المدني رقم 67 لسنة 1980، بصيغتها المستبدلة بالمرسوم بقانون رقم 8 لسنة 2025، تقدر الدية الكاملة بعشرين ألف دينار، ويصدر بمرسوم جدول للديات وفق أحكام الشريعة الإسلامية تتحدد بمقتضاه حالات استحقاق الدية كليًا أو جزئيًا. توعية عامة وليست استشارة قانونية.",
          qEn:"How much is the full diya in Kuwait?",
          aEn:"Under Article 251 of Civil Code No. 67 of 1980, as replaced by Decree-Law No. 8 of 2025, the full diya is assessed at twenty thousand dinars, and a diya table issued by decree in accordance with Islamic Sharia determines the cases in which diya is due in full or in part. General awareness, not legal advice." },
        { dept:"labor", q:"أُصبت بحادث بسبب العمل، منو يبلّغ ولمن؟",
          a:"وفق المادتين 89 و90 من قانون العمل في القطاع الأهلي رقم 6 لسنة 2010، على صاحب العمل إبلاغ الحادث فور وقوعه أو فور علمه به إلى مخفر الشرطة وإدارة العمل المختصين بمحل العمل، والمؤسسة العامة للتأمينات الاجتماعية أو شركة التأمين المؤمَّن لديها العمال ضد إصابات العمل، ويجوز للعامل أو من يمثله القيام بالإبلاغ. توعية عامة وليست استشارة قانونية.",
          qEn:"I was injured in a work-related accident; who reports it, and to whom?",
          aEn:"Under Articles 89 and 90 of Private Sector Labour Law No. 6 of 2010, the employer must report the accident immediately upon its occurrence or upon learning of it to the competent police station and labour department, and to the Public Institution for Social Security or the insurer covering the workers against work injuries; the worker or their representative may also report it. General awareness, not legal advice." },
        { dept:"family", q:"أغراضي الشخصية ظلّت بالبيت بعد عنف أسري، شلون أستردها؟",
          a:"وفق المادتين 16 و17 من المرسوم بقانون رقم 11 لسنة 2026 بشأن الحماية من العنف الأسري، يجوز للمعتدى عليه طلب أمر من قاضي الأمور المستعجلة بالمحكمة المختصة يتيح له أو لمن ينوب عنه تسلّم أغراضه الشخصية أو دخول المسكن لاستردادها بمرافقة قوة الشرطة وأحد الضباط القضائيين، ويُنفَّذ الأمر بطريق التنفيذ الجبري، وإذا ثار نزاع حول ملكية الأغراض عُرضت على مصدر الأمر. توعية عامة وليست استشارة قانونية.",
          qEn:"My personal belongings remained at home after domestic violence; how do I retrieve them?",
          aEn:"Under Articles 16 and 17 of Decree-Law No. 11 of 2026 on Protection from Domestic Violence, the victim may request an order from the urgent matters judge at the competent court allowing them or their representative to receive their personal belongings or enter the home to retrieve them accompanied by a police force and a judicial officer; the order is enforced by compulsory execution, and any ownership dispute is presented to the issuer of the order. General awareness, not legal advice." },
        { dept:"labor", q:"عندنا نزاع جماعي بالعمل، هل يجوز وقف العمل؟",
          a:"وفق المادتين 123 و132 من قانون العمل في القطاع الأهلي رقم 6 لسنة 2010، منازعات العمل الجماعية هي التي تنشأ بين صاحب عمل أو أكثر وجميع عماله أو فريق منهم بسبب العمل أو شروطه، ويحظر على طرفي المنازعة وقف العمل كليًا أو جزئيًا أثناء المفاوضة المباشرة أو أمام لجنة التوفيق أو هيئة التحكيم. توعية عامة وليست استشارة قانونية.",
          qEn:"We have a collective labour dispute; may work be stopped?",
          aEn:"Under Articles 123 and 132 of Private Sector Labour Law No. 6 of 2010, collective labour disputes arise between one or more employers and all their workers or a group of them over work or working conditions, and the parties are prohibited from stopping work wholly or partially during direct negotiation, before the conciliation committee, or before the arbitration panel. General awareness, not legal advice." },
        { dept:"criminal", q:"أحد سبّني أو قذفني، هل تتحرك الدعوى بدون شكوى مني؟",
          a:"لا؛ وفق المادة 109 من قانون الإجراءات والمحاكمات الجزائية رقم 17 لسنة 1960، لا يجوز رفع الدعوى الجزائية في جرائم السب والقذف وإفشاء الأسرار إلا بناءً على شكوى المجني عليه، وكذلك في جرائم أخرى حددتها المادة. توعية عامة وليست استشارة قانونية.",
          qEn:"Someone insulted or defamed me; can a case proceed without my complaint?",
          aEn:"No; under Article 109 of the Criminal Procedures and Trials Law No. 17 of 1960, a criminal case for insult, defamation or disclosure of secrets may only be brought upon the victim's complaint, as with the other offences listed in the article. General awareness, not legal advice." },
        { dept:"municipality", q:"بشيل أنقاض من موقع بناء، شنو شروط نقلها؟",
          a:"لا يجوز نقل الأنقاض والمخلفات إلا بترخيص، وبواسطة سيارات مخصصة ومغطاة، إلى المواقع المخصصة من البلدية، ويُحظر إلقاؤها في غير الأماكن المخصصة. توعية عامة وليست استشارة قانونية.",
          qEn:"I am removing debris from a construction site; what are the transport conditions?",
          aEn:"Debris and waste may only be transported under licence, by dedicated covered vehicles, to the sites designated by the Municipality, and dumping them anywhere other than the designated places is prohibited. General awareness, not legal advice." },
        { dept:"litig", q:"كتب بدفتره إنه قبض الدين، هل ينحسب دليلًا عليه؟",
          a:"وفق المادة 20 من قانون الإثبات رقم 39 لسنة 1980، لا تكون الدفاتر والأوراق المنزلية حجة على من صدرت منه إلا إذا ذكر فيها صراحة أنه استوفى دينه، أو قصد بما دونه أن يقوم مقام السند لمن أثبت حقًا لمصلحته، وإذا كان المكتوب غير موقع جاز إثبات عكسه بكافة طرق الإثبات. توعية عامة وليست استشارة قانونية.",
          qEn:"He wrote in his notebook that he collected the debt; is that evidence against him?",
          aEn:"Under Article 20 of Evidence Law No. 39 of 1980, domestic books and papers are only evidence against their maker if they expressly state he collected his debt, or that he intended the entry to stand in place of a deed for the right-holder; if unsigned, the contrary may be proved by all means of evidence. General awareness, not legal advice." },
        { dept:"consumer", q:"بنقل رقمي لشركة اتصالات ثانية، هل ينتقل رصيدي القديم؟",
          a:"لا؛ وفق المادتين 7(أ) و9(أ) من لائحة نقل أرقام الهواتف المتنقلة الصادرة بقرار هيئة الاتصالات رقم 404 لسنة 2025، بعد إتمام النقل لا ينتقل رصيد الاشتراك القديم مع الرقم ويفقد المشترك أي رصيد متبقٍّ، ويجوز للشركة الجديدة فرض رسوم لا تتجاوز 5 دنانير لكل عملية نقل ناجحة ولها الإعفاء منها. توعية عامة وليست استشارة قانونية.",
          qEn:"I am porting my number to another operator; does my old balance move with it?",
          aEn:"No; under Articles 7(a) and 9(a) of the Mobile Number Portability Regulation issued by CITRA Decision No. 404 of 2025, after porting the old subscription balance does not move with the number and any remaining balance is lost; the new operator may charge up to 5 dinars per successful port and may waive it. General awareness, not legal advice." },
        { dept:"civil", q:"انتهى حق الانتفاع والأرض فيها زرع ما نضج، شنو الحكم؟",
          a:"وفق المادة 952 من القانون المدني رقم 67 لسنة 1980، ينتهي حق الانتفاع بانقضاء أجله أو بموت المنتفع، وإذا كانت الأرض مشغولة بزرع قائم عند انتهاء الأجل أو الوفاة تُركت للمنتفع أو ورثته إلى حين إدراك الزرع مقابل دفع أجرة الأرض عن هذه الفترة. توعية عامة وليست استشارة قانونية.",
          qEn:"Usufruct ended while the land has unripe crops; what is the rule?",
          aEn:"Under Article 952 of Civil Code No. 67 of 1980, usufruct ends upon expiry of its term or the usufructuary's death; if the land is occupied by standing crops at that time, it is left to the usufructuary or their heirs until the crops ripen, against payment of the land rent for that period. General awareness, not legal advice." },
        { dept:"contracts", q:"عندي مهنة حرة، هل أقدر أؤسس شركة مهنية بروحي؟",
          a:"نعم؛ وفق المادة 80 من قانون الشركات رقم 1 لسنة 2016، بصيغتها المستبدلة بالمرسوم بقانون رقم 136 لسنة 2026، يجوز تأسيس شركة مهنية من شخص واحد من أصحاب مهنة حرة واحدة متى توافرت فيه شروط وضوابط مزاولتها، وتتخذ شكل شركة الشخص الواحد، وتبين اللائحة التنفيذية المهن التي يجوز لها تأسيس هذا النوع من الشركات. توعية عامة وليست استشارة قانونية.",
          qEn:"I practise a free profession; can I establish a professional company on my own?",
          aEn:"Yes; under Article 80 of Companies Law No. 1 of 2016, as replaced by Decree-Law No. 136 of 2026, a professional company may be established by a single free-profession practitioner who meets the profession's practice conditions and controls, taking the form of a one-person company; the executive regulation specifies which professions may establish this type of company. General awareness, not legal advice." },
        { dept:"civil", q:"أعلنت جائزة للجمهور على عمل معيّن، متى ألتزم بدفعها؟",
          a:"وفق المادة 221 من القانون المدني رقم 67 لسنة 1980، من وجه للجمهور وعدًا بجائزة عن عمل معين التزم بإعطاء الجائزة لمن قام بهذا العمل وفقًا للشروط المعلنة، ولو كان قد أداه قبل الوعد أو دون نظر إليه أو دون العلم به. توعية عامة وليست استشارة قانونية.",
          qEn:"I announced a public prize for a specific act; when must I pay it?",
          aEn:"Under Article 221 of Civil Code No. 67 of 1980, whoever promises the public a prize for a specific act must give the prize to whoever performs that act in accordance with the announced conditions, even if they performed it before the promise, without regard to it, or without knowledge of it. General awareness, not legal advice." },
        { dept:"labor", q:"عندي مؤتمر عمالي، هل إجازته مدفوعة الأجر؟",
          a:"وفق المادة 78 من قانون العمل في القطاع الأهلي رقم 6 لسنة 2010، يجوز لصاحب العمل منح العامل إجازة مدفوعة الأجر لحضور المؤتمرات واللقاءات الدورية والاجتماعية العمالية، ويصدر الوزير قرارًا بشروط وقواعد منح هذه الإجازة؛ فهي جوازية وليست حقًا تلقائيًا. توعية عامة وليست استشارة قانونية.",
          qEn:"I have a workers' conference; is the leave paid?",
          aEn:"Under Article 78 of Private Sector Labour Law No. 6 of 2010, the employer may grant the worker paid leave to attend workers' conferences and periodic and social meetings, with conditions and rules set by ministerial decision; it is discretionary, not an automatic right. General awareness, not legal advice." },
        { dept:"civil", q:"لي حق حبس شيء تحت يدي، هل يعطيني أولوية عليه؟",
          a:"لا؛ وفق المادتين 319 و320 من القانون المدني رقم 67 لسنة 1980، مجرد الحق في حبس الشيء لا يعطي الحابس حق امتياز عليه، وعلى الحابس أن يحافظ على الشيء وأن يقدم حسابًا عن غلته. توعية عامة وليست استشارة قانونية.",
          qEn:"I have a right to retain a thing in my hands; does that give me priority over it?",
          aEn:"No; under Articles 319 and 320 of Civil Code No. 67 of 1980, the mere right to retain a thing does not give the retainer a privilege over it, and the retainer must preserve the thing and render an account of its yield. General awareness, not legal advice." },
        { dept:"family", q:"الأب ممتنع عن الإنفاق على أولاده منذ سنتين، هل تطالب الأم بنفقة كل الفترة؟",
          a:"وفق المادة 205 من قانون الأحوال الشخصية رقم 51 لسنة 1984، تستحق النفقة من تاريخ رفع الدعوى أو التراضي عليها، وتعتبر دينًا في ذمة من وجبت عليه لا يسقط إلا بالأداء أو الإبراء؛ فلا تؤجلي رفع الدعوى. توعية عامة وليست استشارة قانونية.",
          qEn:"The father has not paid his children's maintenance for two years; can the mother claim for the whole period?",
          aEn:"Under Article 205 of Personal Status Law No. 51 of 1984, maintenance is due from the date the claim is filed or agreed, and is a debt extinguished only by payment or release; do not delay filing. General awareness, not legal advice." },
        { dept:"family", q:"هل نفقة الأولاد مبلغ ثابت للجميع؟",
          a:"لا؛ وفق المادة 202 من قانون الأحوال الشخصية رقم 51 لسنة 1984، يجب على الأب الموسر نفقة ولده الفقير العاجز عن الكسب حتى يستغني، وتُقدَّر بحسب حاجة الولد وقدرة أبيه. توعية عامة وليست استشارة قانونية.",
          qEn:"Is children's maintenance a fixed sum for everyone?",
          aEn:"No; under Article 202 of Personal Status Law No. 51 of 1984, a solvent father must maintain his poor child who is unable to earn until he becomes self-sufficient, assessed by the child's need and the father's ability. General awareness, not legal advice." },
        { dept:"litig", q:"قرضت صديقي 6000 دينار بدون ورقة، هل تكفي شهادة الشهود؟",
          a:"وفق المادة 39 من قانون الإثبات رقم 39 لسنة 1980، في غير المواد التجارية إذا زادت قيمة التصرف على خمسة آلاف دينار فلا تجوز شهادة الشهود في إثبات وجوده أو انقضائه ما لم يوجد اتفاق أو نص يقضي بغير ذلك. توعية عامة وليست استشارة قانونية.",
          qEn:"I lent my friend 6,000 dinars without paper; is witness testimony enough?",
          aEn:"Under Article 39 of Evidence Law No. 39 of 1980, in non-commercial matters, if a transaction exceeds five thousand dinars, witness testimony is not admissible to prove its existence or extinction unless an agreement or a text provides otherwise. General awareness, not legal advice." },
        { dept:"labor", q:"انتهت إجازتي المرضية، كم مجموعها في السنة؟",
          a:"وفق المادة 69 من قانون العمل رقم 6 لسنة 2010، الإجازة المرضية 75 يومًا في السنة: 15 يومًا بأجر كامل، و10 أيام بثلاثة أرباع الأجر، و10 بنصف الأجر، و10 بربع الأجر، و30 يومًا دون أجر، وتُثبت بشهادة طبية. توعية عامة وليست استشارة قانونية.",
          qEn:"My sick leave has ended; how much is it in total per year?",
          aEn:"Under Article 69 of Labour Law No. 6 of 2010, sick leave is 75 days a year: 15 days on full pay, 10 at three-quarters pay, 10 at half, 10 at a quarter, and 30 unpaid, proved by a medical certificate. General awareness, not legal advice." },
        { dept:"labor", q:"متى ينتهي عقد العمل بالوفاة أو العجز؟",
          a:"وفق المادة 49 من قانون العمل رقم 6 لسنة 2010، ينتهي عقد العمل بوفاة العامل أو ثبوت عجزه عن تأدية عمله أو بسبب مرض استنفد إجازته المرضية، بشهادة معتمدة من الجهات الطبية المختصة الرسمية. توعية عامة وليست استشارة قانونية.",
          qEn:"When does the employment contract end by death or incapacity?",
          aEn:"Under Article 49 of Labour Law No. 6 of 2010, the contract ends on the worker's death, proof of his incapacity to perform his work, or an illness that has exhausted his sick leave, by a certificate approved by the competent official medical authorities. General awareness, not legal advice." },
        { dept:"labor", q:"حصيلة الخصم من أجور العمال وين تروح؟",
          a:"وفق المادة 40 من قانون العمل رقم 6 لسنة 2010، يضع صاحب العمل حصيلة الخصم في صندوق يخصص للصرف على النواحي الاجتماعية والاقتصادية والثقافية التي تعود على العمال بالفائدة، وتُقيَّد الجزاءات بالخصم في سجل خاص. توعية عامة وليست استشارة قانونية.",
          qEn:"Where do deductions from workers' wages go?",
          aEn:"Under Article 40 of Labour Law No. 6 of 2010, the employer places deduction proceeds in a fund allocated to social, economic and cultural aspects benefiting the workers, and deduction penalties are recorded in a special register. General awareness, not legal advice." },
        { dept:"traffic", q:"طاح كرتون من سيارتي بالطريج، شنو العقوبة؟",
          a:"وفق المادة 33 بند 10 من قانون المرور رقم 67 لسنة 1976 بعد تعديله بالمرسوم بقانون رقم 5 لسنة 2025، قيادة مركبة يتساقط منها ما يشكل خطرًا على مستعملي الطريق يعاقب عليها بالحبس مدة لا تزيد على ثلاثة أشهر وبغرامة من 150 إلى 300 دينار أو بإحدى هاتين العقوبتين، ويجوز الصلح بدفع 75 دينارًا وفق المادة 41 بند 1. توعية عامة وليست استشارة قانونية.",
          qEn:"A box fell from my car on the road; what is the penalty?",
          aEn:"Under Article 33(10) of Traffic Law No. 67 of 1976 as amended by Decree-Law No. 5 of 2025, driving a vehicle from which things fall endangering road users is punishable by up to three months' imprisonment and a fine of 150 to 300 dinars, or either penalty, with reconciliation by paying 75 dinars under Article 41(1). General awareness, not legal advice." },
        { dept:"civil", q:"جاري يقول هذا بيتي وأسوي فيه اللي أبيه، هل استعمال حقه مشروع دائمًا؟",
          a:"لا؛ وفق المادة 30 من القانون المدني رقم 67 لسنة 1980، يكون استعمال الحق غير مشروع إذا انحرف به صاحبه عن الغرض منه أو وظيفته الاجتماعية، وبوجه خاص إذا كان من شأنه أن يلحق بالغير ضررًا فاحشًا غير مألوف. توعية عامة وليست استشارة قانونية.",
          qEn:"My neighbour says this is my house and I will do what I want; is exercising his right always lawful?",
          aEn:"No; under Article 30 of Civil Code No. 67 of 1980, exercising a right is unlawful if its holder deviates from its purpose or social function, in particular if it would cause another gross and unusual harm. General awareness, not legal advice." },
        { dept:"civil", q:"بند بالعقد واضح، هل يجوز تفسيره بمعنى ثاني؟",
          a:"لا؛ وفق المادة 193 من القانون المدني رقم 67 لسنة 1980، إذا كانت عبارة العقد واضحة فلا يجوز الانحراف عنها عن طريق تفسيرها، وإذا كان هناك محل للتفسير وجب تقصي النية المشتركة للمتعاقدين من مجموع وقائع العقد وظروف إبرامه. توعية عامة وليست استشارة قانونية.",
          qEn:"A contract clause is clear; may it be interpreted differently?",
          aEn:"No; under Article 193 of Civil Code No. 67 of 1980, clear contract wording may not be departed from by interpretation, and if interpretation is needed the parties' common intent is sought from all the contract's facts and the circumstances of its conclusion. General awareness, not legal advice." },
        { dept:"rent", q:"استأجرت العين كلها من الباطن، متى تصير علاقتي مباشرة مع المؤجر؟",
          a:"وفق المادة 15 من قانون إيجار العقارات رقم 35 لسنة 1978، تقوم العلاقة مباشرة بين المؤجر والمستأجر من الباطن إذا كان التأجير من الباطن للعين كلها بإذن كتابي ثم تخلى المستأجر الأصلي عنها منهيًا عقد إيجاره بعد وفاء الأجرة المستحقة عليه. توعية عامة وليست استشارة قانونية.",
          qEn:"I subleased the whole premises; when does my relationship become direct with the lessor?",
          aEn:"Under Article 15 of Real Estate Leasing Law No. 35 of 1978, the relationship arises directly between the lessor and subtenant if the whole premises were subleased with written permission and the original tenant then vacated, ending his lease after paying the rent due from him. General awareness, not legal advice." },
        { dept:"traffic", q:"أقدر أصلّح ضرر الحادث بدون إذن؟",
          a:"لا؛ وفق المادة 33 بند 3 من قانون المرور رقم 67 لسنة 1976 بعد تعديله بالمرسوم بقانون رقم 5 لسنة 2025، إجراء أي إصلاحات ناجمة عن حادث بدون إذن كتابي من الجهة المختصة بوزارة الداخلية يعاقب عليه بالحبس مدة لا تزيد على ثلاثة أشهر وبغرامة من 150 إلى 300 دينار أو بإحدى هاتين العقوبتين، ويجوز الصلح بدفع 75 دينارًا وفق المادة 41 بند 1. توعية عامة وليست استشارة قانونية.",
          qEn:"Can I repair accident damage without permission?",
          aEn:"No; under Article 33(3) of Traffic Law No. 67 of 1976 as amended by Decree-Law No. 5 of 2025, carrying out accident repairs without written permission from the competent Ministry of Interior authority is punishable by up to three months' imprisonment and a fine of 150 to 300 dinars, or either penalty, with reconciliation by paying 75 dinars under Article 41(1). General awareness, not legal advice." },
        { dept:"labor", q:"أصابني مرض مهني بعد أكثر من وظيفة، من يتحمّل المسؤولية؟",
          a:"وفق المادة 97 من قانون العمل رقم 6 لسنة 2010، يحدد التقرير الطبي أو قرار لجنة التحكيم الطبي مسؤولية أصحاب الأعمال السابقين، ويلتزم كل منهم بنسبة المدة التي قضاها العامل في خدمته إذا كانت أعمالهم مما ينشأ عنه المرض، ويتقاضى العامل أو المستحقون التعويض من المؤسسة العامة للتأمينات الاجتماعية أو شركة التأمين بحسب الأحوال. توعية عامة وليست استشارة قانونية.",
          qEn:"I contracted an occupational disease after more than one job; who bears responsibility?",
          aEn:"Under Article 97 of Labour Law No. 6 of 2010, the medical report or Medical Arbitration Committee decision determines the former employers' responsibility, each liable in proportion to the worker's service with him if his work can cause the disease, and the worker or those entitled receive compensation from the Public Institution for Social Security or the insurer, as applicable. General awareness, not legal advice." },
        { dept:"contracts", q:"اتفقنا نرجع عن العقد، شنو شرط الإقالة؟",
          a:"وفق المادة 217 من القانون المدني رقم 67 لسنة 1980، للمتعاقدين أن يتقايلا العقد برضائهما بعد انعقاده ما بقي المعقود عليه قائمًا وموجودًا في يد أحدهما، وإذا هلك أو تلف بعضه جازت الإقالة في الباقي بقدر حصته من العوض. توعية عامة وليست استشارة قانونية.",
          qEn:"We agreed to go back on the contract; what is the condition for mutual rescission?",
          aEn:"Under Article 217 of Civil Code No. 67 of 1980, the parties may mutually rescind by consent after conclusion while the subject matter remains existing in one party's hands; if part perishes or is damaged, rescission is permitted for the remainder in proportion to its share of the consideration. General awareness, not legal advice." },
        { dept:"litig", q:"تضرّرت من جريمة، أقدر أطالب بالتعويض في القضية الجزائية نفسها؟",
          a:"نعم؛ وفق المادة 111 من قانون الإجراءات والمحاكمات الجزائية رقم 17 لسنة 1960، يجوز لمن أصابه ضرر بسبب الجريمة أن يرفع دعواه المدنية أمام المحكمة التي تنظر الدعوى الجزائية في أية حالة كانت عليها الدعوى إلى أن تتم المرافعة، ويجوز له المطالبة بحقه أثناء التحقيق الابتدائي بطلب يقدمه للمحقق. توعية عامة وليست استشارة قانونية.",
          qEn:"I was harmed by a crime; can I claim compensation in the criminal case itself?",
          aEn:"Yes; under Article 111 of Criminal Procedures Law No. 17 of 1960, a person harmed by a crime may bring his civil action before the court hearing the criminal case at any stage until pleadings conclude, and may claim his right during the preliminary investigation by a request to the investigator. General awareness, not legal advice." },
        { dept:"contracts", q:"اشتريت عقارًا بعقد غير مسجّل، هل انتقلت لي الملكية؟",
          a:"لا؛ وفق المادة 7 من قانون التسجيل العقاري الصادر بالمرسوم رقم 5 لسنة 1959، التصرفات المنشئة أو الناقلة للحقوق العينية العقارية الأصلية يجب تسجيلها، وعدم التسجيل يترتب عليه أن الحقوق لا تنشأ ولا تنتقل لا بين ذوي الشأن ولا بالنسبة إلى غيرهم، ولا يكون للتصرف غير المسجّل سوى الالتزامات الشخصية بين طرفيه. توعية عامة وليست استشارة قانونية.",
          qEn:"I bought real estate under an unregistered contract; has ownership passed to me?",
          aEn:"No; under Article 7 of the Real Estate Registration Law issued by Decree No. 5 of 1959, dispositions creating or transferring principal real rights in immovable property must be registered, and without registration the rights neither arise nor pass, neither between the parties nor against others; an unregistered disposition creates only personal obligations between its parties. General awareness, not legal advice." },
        { dept:"civil", q:"أستغل أرضًا للدولة من سنوات، هل لي حق عليها بطول المدة؟",
          a:"لا؛ وفق المادة 19 من المرسوم بقانون رقم 105 لسنة 1980 في شأن نظام أملاك الدولة، لا ينشأ أي حق على أملاك الدولة بالمخالفة لأحكام القانون، ولا يترتب أي أثر قانوني على وضع اليد عليها، وللدولة إزالة أي تعدٍّ بالطرق الإدارية دون حق للمتعدي في التعويض. توعية عامة وليست استشارة قانونية.",
          qEn:"I have been using State land for years; does the long period give me a right over it?",
          aEn:"No; under Article 19 of Decree-Law No. 105 of 1980 on the State Property Regime, no right arises over State property in violation of the law, possession of it has no legal effect, and the State may remove any encroachment administratively with no right to compensation for the encroacher. General awareness, not legal advice." },
        { dept:"municipality", q:"هل نشر الغسيل على شرفة تطلّ على الشارع ممنوع؟",
          a:"نعم؛ المادة 9(ب) من لائحة إدارة النفايات البلدية والنظافة العامة الصادرة بقرار البلدية رقم 354 لسنة 2023 تحظر وضع أو نشر الملابس أو أية أشياء أخرى في المطلات والفتحات الواقعة على الطرق والميادين أو الساحات العامة بقصد تجفيفها أو تهويتها أو لأي غرض آخر، والعقوبة وفق المادة 27(1) غرامة لا تقل عن 100 دينار وتقل عن 500 دينار، من غير إخلال بأي عقوبة أشد ينص عليها قانون آخر. توعية عامة وليست استشارة قانونية.",
          qEn:"Is hanging laundry on a balcony overlooking the street prohibited?",
          aEn:"Yes; Article 9(b) of the Municipal Waste Management and Public Cleanliness Regulation issued by Municipality Decision No. 354 of 2023 prohibits placing or hanging clothes or any other things on openings overlooking roads, squares or public places for drying, ventilation or any other purpose, and the penalty under Article 27(1) is a fine of not less than 100 dinars and less than 500 dinars, without prejudice to any severer penalty under another law. General awareness, not legal advice." },
        { dept:"residence", q:"العامل المنزلي سافر وبيقعد برّه الكويت أكثر من أربعة أشهر، شنو المطلوب؟",
          a:"وفق الفقرة الأخيرة من المادة 14 من المرسوم بقانون رقم 114 لسنة 2024 بشأن إقامة الأجانب، لا يجوز للعامل المنزلي البقاء خارج الكويت أكثر من أربعة أشهر ما لم يحصل قبل انتهاء المهلة على إذن بذلك من وزارة الداخلية، وإلا سقط حقه في الإقامة المرخص له بها. توعية عامة وليست استشارة قانونية.",
          qEn:"The domestic worker travelled and will stay outside Kuwait for more than four months; what is required?",
          aEn:"Under the final paragraph of Article 14 of Decree-Law No. 114 of 2024 on Foreigners' Residence, a domestic worker may not stay outside Kuwait for more than four months unless he obtains permission from the Ministry of Interior before that period ends; otherwise his licensed residence right lapses. General awareness, not legal advice." },
        { dept:"contracts", q:"إذا صار تنفيذ التزامي مستحيلًا، هل ينتهي تلقائيًا؟",
          a:"وفق المادة 437 من القانون المدني رقم 67 لسنة 1980، ينقضي الالتزام إذا أثبت المدين أن الوفاء به أصبح مستحيلًا عليه لسبب أجنبي لا يد له فيه؛ فالاستحالة تحتاج إثباتًا وسببًا أجنبيًا، ومجرد صعوبة التنفيذ أو ارتفاع كلفته لا يكفي. توعية عامة وليست استشارة قانونية.",
          qEn:"If performance of my obligation became impossible, does it end automatically?",
          aEn:"Under Article 437 of Civil Code No. 67 of 1980, an obligation is extinguished if the debtor proves performance became impossible due to a foreign cause beyond his control; impossibility needs proof and a foreign cause, and mere difficulty or higher cost is not enough. General awareness, not legal advice." },
        { dept:"traffic", q:"وين تنحط لوحات المركبة وهي ماشية على الطريق؟",
          a:"وفق المادة 8 من قانون المرور رقم 67 لسنة 1976، تحمل المركبة الآلية أثناء سيرها لوحتين تصرفهما الإدارة العامة للمرور، إحداهما في مقدمتها والثانية في مؤخرتها، ويكتفى للمقطورة وشبه المقطورة بلوحة واحدة في مؤخرتها، ويجب أن تكون اللوحات ظاهرة وبياناتها واضحة، ولا يجوز تغيير مكانها أو استعمالها لغير المركبة المنصرفة لها أو تغيير بياناتها أو شكلها. توعية عامة وليست استشارة قانونية.",
          qEn:"Where do vehicle plates go while travelling on the road?",
          aEn:"Under Article 8 of Traffic Law No. 67 of 1976, a motor vehicle while travelling carries two plates issued by the General Traffic Department, one at its front and one at its rear, while a trailer and semi-trailer need one plate at the rear; plates must be visible with clear data, and their placement may not be changed, nor may they be used for another vehicle or have their data or shape altered. General awareness, not legal advice." },
        { dept:"consumer", q:"هل المزوّد ملزم بتوفير قطع غيار أصلية وخدمات ما بعد البيع؟",
          a:"نعم؛ وفق المادة 17 من قانون حماية المستهلك رقم 39 لسنة 2014، يلتزم المزود بتقديم خدمات ما بعد البيع من إصلاح وصيانة للسلع وبتوفير قطع الغيار الأصلية وفقًا لنوعها ومنشئها، للمدة والكيفية التي تحددها اللائحة التنفيذية. توعية عامة وليست استشارة قانونية.",
          qEn:"Is the provider obliged to provide original spare parts and after-sales services?",
          aEn:"Yes; under Article 17 of Consumer Protection Law No. 39 of 2014, the provider must provide after-sales repair and maintenance services and original spare parts according to type and origin, for the period and in the manner set by the executive regulation. General awareness, not legal advice." },
        { dept:"rent", q:"باعوا العقار اللي أستأجره، هل يستمر عقدي مع المالك الجديد؟",
          a:"وفق المادة 16 من المرسوم بقانون رقم 35 لسنة 1978 في شأن إيجار العقارات، إذا انتقلت ملكية العين المؤجرة إلى شخص آخر فإن الإيجار ينفذ في حق المالك الجديد ولو لم يكن له تاريخ ثابت سابق على التصرف الناقل للملكية، بشرط أن يكون المستأجر شاغلًا العين في تاريخ انتقال الملكية، ولا ينفذ إذا أثبت المالك الجديد صورية العقد أو غشًا يبطله. توعية عامة وليست استشارة قانونية.",
          qEn:"The property I rent was sold; does my lease continue with the new owner?",
          aEn:"Under Article 16 of Decree-Law No. 35 of 1978 on Property Rent, if ownership of the leased property passes to another person the lease is effective against the new owner even without a fixed date before the transfer, provided the tenant occupies the property on the transfer date; it is not effective if the new owner proves the contract is sham or proves invalidating fraud. General awareness, not legal advice." },
        { dept:"donations", q:"أقدر أهب حصتي الشائعة في عقار مشترك قبل القسمة؟",
          a:"نعم؛ وفق المادة 528 من القانون المدني رقم 67 لسنة 1980، هبة المشاع جائزة ولو كان الموهوب قابلًا للقسمة، فلا يلزم إفراز حصتك قبل هبتها لمجرد أنها شائعة. توعية عامة وليست استشارة قانونية.",
          qEn:"Can I gift my undivided share in a jointly owned property before partition?",
          aEn:"Yes; under Article 528 of Civil Code No. 67 of 1980, gifting an undivided share is permitted even if the gifted property is capable of partition, so your share need not be separated before gifting it merely because it is undivided. General awareness, not legal advice." },
        { dept:"labor", q:"وقّعت مخالصة إني استلمت كل مستحقاتي، هل أقدر أطالب بعدها؟",
          a:"نعم، إذا كانت المخالصة تتضمن إنقاصًا أو إبراء من حقوقك أثناء سريان عقد العمل أو خلال ثلاثة أشهر من انتهائه وكانت مخالفة لقانون العمل، فهي باطلة بنص المادة 115 فقرة 2 من القانون رقم 6 لسنة 2010، والتوقيع وحده لا يضيّع حقك. توعية عامة وليست استشارة قانونية.",
          qEn:"I signed a settlement stating I received all my dues; can I still claim afterwards?",
          aEn:"Yes; if the settlement reduces or waives your rights during the employment contract or within three months of its end and violates the Labour Law, it is void under Article 115(2) of Law No. 6 of 2010, and the signature alone does not forfeit your right. General awareness, not legal advice." },
        { dept:"rent", q:"الشقة مغلقة، هل يصح إعلاني باللصق على الباب في دعوى إيجار؟",
          a:"نعم؛ وفق المادة 25 من المرسوم بقانون رقم 35 لسنة 1978 في شأن إيجار العقارات، يجوز الإعلان بطريق اللصق على باب العين المؤجرة أو على حائط في مكان ظاهر عند مدخلها إذا كانت العين مغلقة أو لم يوجد من يصح تسليمه صورة الإعلان، ويُعتبر الإعلان منتجًا لآثاره من وقت إجراء اللصق، والإعلان في منازعات الإيجار لمرة واحدة. توعية عامة وليست استشارة قانونية.",
          qEn:"The unit is closed; can I be served by posting on the door in a rent case?",
          aEn:"Yes; under Article 25 of Decree-Law No. 35 of 1978 on Property Rent, service may be by posting on the door of the leased property or on a visible wall at its entrance if the unit is closed or no one can validly receive the copy; service takes effect from the posting, and service in rent disputes is made once. General awareness, not legal advice." },
        { dept:"criminal", q:"نشرت كلامًا مسيئًا دون ذكر الاسم، هل أُسأل عنه؟",
          a:"نعم، قد تُسأل؛ فالمادة 21 بند 7 من قانون المطبوعات والنشر رقم 3 لسنة 2006 تحظر نشر ما من شأنه المساس بكرامة الأشخاص أو حياتهم أو معتقداتهم الدينية، وعدم ذكر الاسم صراحة لا يمنع محكمة الموضوع من التعرف على المقصود من واقع العبارات ذاتها وظروف الواقعة وملابساتها. توعية عامة وليست استشارة قانونية.",
          qEn:"I published offensive words without naming the person; can I be liable?",
          aEn:"Yes, you may be; Article 21(7) of Press and Publications Law No. 3 of 2006 prohibits publishing anything that harms persons' dignity, life or religious beliefs, and not naming the person expressly does not prevent the trial court from identifying the intended person from the statements themselves and the circumstances. General awareness, not legal advice." },
        { dept:"labor", q:"تقدر النقابة ترفع دعوى عني دون توكيل مني؟",
          a:"نعم، في حدود المادة 122 من قانون العمل في القطاع الأهلي رقم 6 لسنة 2010: لمنظمات العمال وأصحاب الأعمال التي تكون طرفًا في عقد العمل الجماعي أن ترفع جميع الدعاوى الناشئة عن الإخلال بأحكام العقد لمصلحة أي عضو من أعضائها دون الحاجة إلى توكيل منه بذلك. توعية عامة وليست استشارة قانونية.",
          qEn:"Can the union sue for me without my power of attorney?",
          aEn:"Yes, within Article 122 of Private Sector Labour Law No. 6 of 2010: workers' and employers' organisations party to a collective labour contract may bring all actions arising from breach of the contract for any member without needing his power of attorney. General awareness, not legal advice." },
        { dept:"labor", q:"ما استخدمت معدات الوقاية وأصبت، هل يسقط تعويضي؟",
          a:"قد يسقط؛ فالمادة 87 من قانون العمل رقم 6 لسنة 2010 تلزم العامل باستعمال وسائل الوقاية وتنفيذ تعليمات السلامة، والمادة 95 تُسقط حق العامل في التعويض عن الإصابة إذا ثبت أن الإصابة حدثت بسبب سوء سلوك فاحش ومقصود، ومنه مخالفة تعليمات الوقاية المعلقة في مكان ظاهر، ما لم تنشأ عن الإصابة وفاة أو عجز مستديم تزيد نسبته على 25% من العجز الكلي. توعية عامة وليست استشارة قانونية.",
          qEn:"I didn't use protective equipment and was injured; is my compensation lost?",
          aEn:"It may be; Article 87 of Labour Law No. 6 of 2010 requires the worker to use protective means and follow safety instructions, and Article 95 forfeits injury compensation if the injury was due to gross deliberate misconduct, including violating posted protection instructions, unless it causes death or permanent disability exceeding 25% of total disability. General awareness, not legal advice." },
        { dept:"family", q:"أجبروني أتراجع عن شكوى العنف الأسري، شنو حكم القانون؟",
          a:"الإكراه على الرجوع عن الشكوى جريمة؛ فالمادة 18 من المرسوم بقانون رقم 11 لسنة 2026 في شأن الحماية من العنف الأسري تعاقب من يكره المعتدى عليه بقصد حمله على الرجوع عن شكواه بالحبس مدة لا تقل عن أسبوع ولا تزيد على ستة أشهر وغرامة لا تقل عن مائة دينار ولا تزيد على ألف دينار أو بإحدى هاتين العقوبتين، ما لم ينص قانون آخر على عقوبة أشد. توعية عامة وليست استشارة قانونية.",
          qEn:"I was forced to withdraw a domestic-violence complaint; what does the law say?",
          aEn:"Coercion to withdraw is a crime; Article 18 of Decree-Law No. 11 of 2026 on Protection from Domestic Violence punishes coercing the victim to withdraw the complaint with one week to six months' imprisonment and a fine of one hundred to one thousand dinars, or either, unless another law provides a harsher penalty. General awareness, not legal advice." },
        { dept:"family", q:"متى ما يجوز التراجع عن شكوى العنف الأسري أو التصالح؟",
          a:"وفق المادة 9 من المرسوم بقانون رقم 11 لسنة 2026 في شأن الحماية من العنف الأسري، لا يجوز للمعتدى عليه أو ممثله القانوني العدول عن الشكوى أو التصالح مع المعتدي أو العفو عنه في جرائم وأفعال الإيذاء الجنسي، وجرائم العنف الأسري ضد طفل أو فاقد أو ناقص الأهلية، وجرائم العنف الأسري من أحد الأبناء ضد أحد الوالدين. توعية عامة وليست استشارة قانونية.",
          qEn:"When may a domestic-violence complaint not be withdrawn or settled?",
          aEn:"Under Article 9 of Decree-Law No. 11 of 2026 on Protection from Domestic Violence, the victim or legal representative may not withdraw, settle or pardon in sexual-abuse crimes and acts, domestic violence against a child or a person lacking or of diminished capacity, and domestic violence by a child against a parent. General awareness, not legal advice." },
        { dept:"civil", q:"الدائن رفض يقبل الوفاء، شنو أقدر أسوي؟",
          a:"وفق المادة 401 من القانون المدني رقم 67 لسنة 1980، إذا رفض الدائن بغير مبرر مقبول الوفاء المعروض عليه عرضًا صحيحًا أو أعلن رفضه، كان للمدين أن ينذره مسجلًا عليه هذا الرفض، وبعد الإنذار يتحمل الدائن تبعة هلاك الشيء أو تلفه، وللمدين إيداعه على نفقة الدائن والمطالبة بالتعويض إن كان له مقتضٍ. توعية عامة وليست استشارة قانونية.",
          qEn:"The creditor refused to accept performance; what can I do?",
          aEn:"Under Article 401 of Civil Code No. 67 of 1980, if the creditor unjustifiably refuses duly offered performance or declares refusal, the debtor may serve notice recording it; after notice the creditor bears the risk of loss or damage, and the debtor may deposit the thing at the creditor's expense and claim compensation if warranted. General awareness, not legal advice." },
        { dept:"traffic", q:"أقدر أجدّد ترخيص سيارتي إذا تأميني ينتهي قبل انتهاء الترخيص؟",
          a:"لا؛ فالمادة 6 من قانون المرور رقم 67 لسنة 1976، بصيغتها المعدلة بالمرسوم بقانون رقم 5 لسنة 2025، تشترط لترخيص أية مركبة آلية أو لتجديده التأمين من المسؤولية المدنية الناشئة عن حوادث المركبة تأمينًا ساري المفعول مدة الترخيص. توعية عامة وليست استشارة قانونية.",
          qEn:"Can I renew my car licence if my insurance expires before the licence does?",
          aEn:"No; Article 6 of Traffic Law No. 67 of 1976, as amended by Decree-Law No. 5 of 2025, requires insurance against civil liability arising from the vehicle's accidents, valid for the licence period, to license or renew any motor vehicle. General awareness, not legal advice." },
      ];

      var lang = "ar";
      try { var __savedLang = window.localStorage.getItem("qbk-lang"); if (__savedLang === "en" || __savedLang === "ar") lang = __savedLang; } catch (e) {}
      function deptName(id){
        for (var i = 0; i < DEPARTMENTS.length; i++) if (DEPARTMENTS[i].id === id) return lang === "en" ? DEPARTMENTS[i].nameEn : DEPARTMENTS[i].name;
        return "";
      }
      function deptDisplayName(d){ return lang === "en" ? d.nameEn : d.name; }

      /* ============ بناء بطاقات الأقسام ============ */
      var deptGrid = document.getElementById("deptGrid");
      function renderDepts(){
        if (!deptGrid) return;
        deptGrid.innerHTML = "";
        DEPARTMENTS.forEach(function(d){
          var name = deptDisplayName(d);
          var desc = lang === "en" ? d.descEn : d.desc;
          var b = document.createElement("button");
          b.type = "button";
          b.className = "dept";
          b.setAttribute("data-search", d.name + " " + d.desc + " " + d.keys + " " + d.nameEn + " " + d.descEn + " " + d.keysEn);
          b.setAttribute("data-dept", d.id);
          b.setAttribute("aria-label", name + (lang === "en" ? " — show the FAQs for this section" : " — عرض الأسئلة الشائعة لهذا القسم"));
          b.innerHTML =
            '<span class="ic">' + icon(d.icon) + '</span>' +
            "<h3>" + name + "</h3>" +
            "<p>" + desc + "</p>" +
            '<span class="go">' + (lang === "en" ? "View questions " : "عرض الأسئلة ") + icon("arrow") + "</span>";
          b.addEventListener("click", function(){
            window.location.href = "faq.html?q=" + encodeURIComponent(name);
          });
          deptGrid.appendChild(b);
        });
      }
      renderDepts();

      /* قائمة الأقسام في التذييل */
      var footDepts = document.getElementById("footDepts");
      function renderFootDepts(){
        if (!footDepts) return;
        footDepts.innerHTML = "";
        DEPARTMENTS.slice(0, 6).forEach(function(d){
          var li = document.createElement("li");
          var a = document.createElement("a");
          a.href = "departments.html";
          a.textContent = deptDisplayName(d);
          li.appendChild(a);
          footDepts.appendChild(li);
        });
      }
      renderFootDepts();

      /* خيارات نموذج الاستشارة */
      var deptSelect = document.getElementById("fDept");
      function renderDeptOptions(){
        if (!deptSelect) return;
        var current = deptSelect.value;
        while (deptSelect.options.length > 1) deptSelect.remove(1);
        DEPARTMENTS.forEach(function(d){
          var o = document.createElement("option");
          o.value = d.name;
          o.textContent = deptDisplayName(d);
          deptSelect.appendChild(o);
        });
        var otherOpt = document.createElement("option");
        otherOpt.value = "موضوع آخر";
        otherOpt.textContent = lang === "en" ? "Another topic / not sure" : "موضوع آخر / غير متأكد";
        deptSelect.appendChild(otherOpt);
        deptSelect.value = current;
      }
      renderDeptOptions();

      /* ============ بناء الأسئلة الشائعة ============ */
      var faqList = document.getElementById("faqList");
      function renderFaqs(){
        if (!faqList) return;
        faqList.innerHTML = "";
        FAQS.forEach(function(f){
          var q = lang === "en" ? f.qEn : f.q;
          var a = lang === "en" ? f.aEn : f.a;
          var det = document.createElement("details");
          det.className = "faq";
          det.setAttribute("data-search", f.q + " " + f.a + " " + f.qEn + " " + f.aEn + " " + deptName(f.dept));
          det.innerHTML =
            "<summary>" +
              '<span class="q-ic">' + icon("qmark") + "</span>" +
              "<span>" + q + "</span>" +
              icon("chev", "chev") +
            "</summary>" +
            '<div class="a-body"><p>' + a + '</p><span class="cat">' + deptName(f.dept) + "</span></div>";
          faqList.appendChild(det);
        });
      }
      renderFaqs();

      /* ============ المكتبة القانونية ============ */
      var LIB_CATS = {
        laws:       { ar: "قوانين وتشريعات", en: "Laws & Legislation" },
        amendments: { ar: "تعديلات", en: "Amendments" },
        judgments:  { ar: "أحكام صدرت لنا", en: "Our Judgments" }
      };
      var LIB_STR = {
        free:    { ar: "مجاني", en: "Free" },
        paid:    { ar: "مدفوع", en: "Paid" },
        soon:    { ar: "للمشتركين", en: "Subscribers" },
        soonBtn: { ar: "للمشتركين", en: "For subscribers" },
        view:    { ar: "اطّلع على الملف (PDF)", en: "View the file (PDF)" },
        request: { ar: "اطلب الملف", en: "Request the file" },
        download:{ ar: "تنزيل الملف", en: "Download file" },
        downloadShort:{ ar: "تنزيل PDF", en: "Download PDF" },
        close:   { ar: "إغلاق", en: "Close" },
        loading: { ar: "جارٍ تحميل الملف…", en: "Loading the file…" },
        openNew: { ar: "فتح الملف كاملًا", en: "Open the full file" },
        zoomIn:  { ar: "تكبير", en: "Zoom in" },
        zoomOut: { ar: "تصغير", en: "Zoom out" },
        pages:   { ar: "صفحة", en: "pages" },
        pageOf:  { ar: "الصفحة {cur} من {total}", en: "Page {cur} of {total}" },
        preparing:{ ar: "جارٍ تجهيز الملف الكامل للتنزيل…", en: "Preparing the complete file for download…" },
        scrollHint:{ ar: "مرّر للأسفل لتصفّح كل صفحات الملف ({total} صفحة).", en: "Scroll down to browse all {total} pages of the file." },
        loadError:{ ar: "تعذّر عرض الملف داخل الصفحة. استخدم زر «تنزيل الملف» أو «فتح الملف كاملًا» للاطلاع على الملف كاملًا بكل صفحاته.", en: "The file could not be displayed in-page. Use “Download file” or “Open the full file” to see the complete file with all its pages." }
      };
      function L(o){ return lang === "en" ? o.en : o.ar; }

      /* ============ المشاركة ============
         روابط المشاركة الرسمية: واتساب وفيسبوك وإكس.
         كل مشاركة تحمل عنوان المقال/القانون + رابط الصفحة الحقيقي على
         النطاق الجديد https://alqanunbilkuwaiti.github.io/ (بدون أي رابط قديم).
         مقالات topics.html تُشارك برابط مباشر للمقال عبر #id عنوانه،
         وملفات library.html تُشارك برابط library.html?q=<العنوان> الذي
         يصفّي المكتبة على ذلك الملف عند فتحه. */
      var SITE_URL = "https://alqanunbilkuwaiti.github.io/";
      var SHARE_STR = {
        label:    { ar: "شارك:", en: "Share:" },
        whatsapp: { ar: "واتساب", en: "WhatsApp" },
        facebook: { ar: "فيسبوك", en: "Facebook" },
        x:        { ar: "إكس", en: "X" }
      };
      var SHARE_ICONS = {
        whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>',
        facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
        x: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>'
      };
      function shareUrls(title, pageUrl){
        var text = title + "\n" + pageUrl;
        return {
          wa: "https://wa.me/?text=" + encodeURIComponent(text),
          fb: "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(pageUrl),
          x:  "https://twitter.com/intent/tweet?text=" + encodeURIComponent(title) + "&url=" + encodeURIComponent(pageUrl)
        };
      }
      function shareRowHtml(title, pageUrl){
        var u = shareUrls(title, pageUrl);
        function link(href, key){
          var name = L(SHARE_STR[key]);
          return '<a class="share-btn share-' + key + '" href="' + href + '" target="_blank" rel="noopener" aria-label="' + L(SHARE_STR.label) + " " + name + '">' + SHARE_ICONS[key] + "<span>" + name + "</span></a>";
        }
        return '<span class="share-label">' + L(SHARE_STR.label) + "</span>" + link(u.wa, "whatsapp") + link(u.fb, "facebook") + link(u.x, "x");
      }

      /* لإضافة ملف جديد إلى المكتبة: انسخ أي عنصر وعدّل بياناته، وضع ملف الـ PDF داخل assets/library واكتب مساره في حقل pdf */
      var LIBRARY = [
        { cat:"laws", access:"free", pdf:"assets/library/labour-articles-61-68-76-77.pdf",
          title:"قانون العمل في القطاع الأهلي — مواد مختارة (61، 68، 76، 77)",
          titleEn:"Private Sector Labour Law — Selected Articles (61, 68, 76, 77)",
          ref:"القانون رقم 6 لسنة 2010", refEn:"Law No. 6 of 2010",
          desc:"مواد مختارة من قانون العمل: دفع الأجور أثناء الإغلاق (61)، الإجازات الرسمية والعمل فيها (68)، إجازة الحج (76)، وإجازة الوفاة والعدة (77).",
          descEn:"Selected Labour Law articles: payment of wages during closure (61), official holidays and working on them (68), Hajj leave (76), and bereavement and iddah leave (77).",
          meta:"ملف PDF — صفحة واحدة", metaEn:"PDF file — 2 page" },
        { cat:"laws", access:"free", pdf:"assets/library/residence-articles-8-19-27.pdf",
          title:"قانون إقامة الأجانب — مواد مختارة (8، 19، 27)",
          titleEn:"Foreigners' Residence Law — Selected Articles (8, 19, 27)",
          ref:"المرسوم بقانون رقم 114 لسنة 2024", refEn:"Decree-Law No. 114 of 2024",
          desc:"الإبلاغ عن نزلاء الفنادق والمساكن المفروشة خلال 24 ساعة (8)، حظر التشغيل في غير غرض الاستقدام ومنع المستحقات (19)، وعقوبة مخالفة الإبلاغ (27).",
          descEn:"Reporting hotel and furnished-flat guests within 24 hours (8), the ban on employing a foreigner outside the purpose of recruitment or withholding entitlements (19), and the penalty for breaching the reporting duty (27).",
          meta:"ملف PDF — صفحة واحدة", metaEn:"PDF file — 2 page" },
        { cat:"laws", access:"free", pdf:"assets/library/cybercrime-articles-1-2.pdf",
          title:"قانون مكافحة جرائم تقنية المعلومات — الدخول غير المشروع (المادتان 1 و2)",
          titleEn:"Cybercrime Law — Unlawful Access (Articles 1 and 2)",
          ref:"القانون رقم 63 لسنة 2015", refEn:"Law No. 63 of 2015",
          desc:"تعريف الدخول غير المشروع في المادة 1، وعقوبته وتشديدها في المادة 2 — من فتح جوال غيرك بدون إذن إلى إتلاف البيانات أو استغلال الوظيفة.",
          descEn:"The definition of unlawful access in Article 1, and its penalty and aggravated penalties in Article 2 — from opening someone's phone without permission to destroying data or abusing one's job.",
          meta:"ملف PDF — صفحة واحدة", metaEn:"PDF file — 2 page" },
        { cat:"laws", access:"free", pdf:"assets/library/consumer-protection-article-13.pdf",
          title:"قانون حماية المستهلك — الأسعار والتخفيضات (المادة 13)",
          titleEn:"Consumer Protection Law — Prices and Discounts (Article 13)",
          ref:"القانون رقم 39 لسنة 2014", refEn:"Law No. 39 of 2014",
          desc:"إلزام المزود بوضع السعر واضحًا على كل سلعة، وحظر التخفيضات والعروض الخاصة بدون ترخيص من وزارة التجارة والصناعة أو الإعلان عنها بصورة مضللة.",
          descEn:"The supplier's duty to display the price clearly on every item, and the ban on discounts and special offers without a licence from the Ministry of Commerce and Industry or on advertising them misleadingly.",
          meta:"ملف PDF — صفحة واحدة", metaEn:"PDF file — 1 page" },
        { cat:"laws", access:"free", pdf:"assets/library/consumer-protection-39-2014.pdf",
          title:"قانون حماية المستهلك رقم 39 لسنة 2014 — النص الكامل",
          titleEn:"Consumer Protection Law No. 39 of 2014 — Full Text",
          ref:"النص الرسمي الكامل", refEn:"Complete official text",
          desc:"النص الكامل لقانون حماية المستهلك: حقوق المستهلك، والتزامات المزود، والأسعار والتخفيضات والعروض، واللجنة الوطنية لحماية المستهلك، والعقوبات على المخالفات.",
          descEn:"The full text of the Consumer Protection Law: consumer rights, supplier obligations, prices, discounts and offers, the National Committee for Consumer Protection, and penalties for violations.",
          meta:"ملف PDF كامل — 9 صفحات", metaEn:"Complete PDF file — 9 pages" },
        { cat:"laws", access:"free", pdf:"assets/library/charity-article-21.pdf",
          title:"قانون تنظيم العمل الخيري والإنساني — ترخيص جمع التبرعات (المادة 21)",
          titleEn:"Charitable and Humanitarian Work Law — Donation Collection Licence (Article 21)",
          ref:"المرسوم بقانون رقم 87 لسنة 2026", refEn:"Decree-Law No. 87 of 2026",
          desc:"حظر إقامة حملات جمع التبرعات قبل الحصول على ترخيص، واستثناء الجهات الحكومية، واشتراط موافقة وزارة الخارجية لحملات الخارج.",
          descEn:"The ban on running donation-collection campaigns before obtaining a licence, the exemption for government entities, and the Foreign Ministry approval required for campaigns abroad.",
          meta:"ملف PDF — صفحة واحدة", metaEn:"PDF file — 1 page" },
        { cat:"laws", access:"free", pdf:"assets/library/waste-regulation-article-12.pdf",
          title:"لائحة إدارة النفايات البلدية والنظافة العامة — المركبات المهملة (المادة 12)",
          titleEn:"Municipal Waste Management and Public Cleanliness Regulation — Neglected Vehicles (Article 12)",
          ref:"القرار الوزاري رقم 354 لسنة 2023", refEn:"Ministerial Decision No. 354 of 2023",
          desc:"حظر ترك المركبات المهملة والمعطوبة والقوارب البحرية والبيوت والشاليهات الجاهزة والمتنقلة في الشوارع وعلى الأرصفة وفي الساحات والميادين العامة المفتوحة.",
          descEn:"The ban on leaving neglected or broken-down vehicles, boats, and ready-made or mobile houses and chalets in streets, on pavements, or in open public squares and plazas.",
          meta:"ملف PDF — صفحة واحدة", metaEn:"PDF file — 1 page" },
        { cat:"laws", access:"free", pdf:"assets/library/constitution-1962.pdf",
          title:"دستور دولة الكويت",
          titleEn:"Constitution of the State of Kuwait",
          ref:"الدستور الصادر سنة 1962", refEn:"Issued in 1962",
          desc:"النص الكامل لدستور دولة الكويت: نظام الحكم، والحقوق والواجبات العامة، والسلطات التشريعية والتنفيذية والقضائية، وأحكام تعديل الدستور، والمذكرة التفسيرية للدستور.",
          descEn:"The full text of the Constitution of the State of Kuwait: the system of government, public rights and duties, the legislative, executive and judicial powers, the rules for amending the Constitution, and the Constitution's explanatory memorandum.",
          meta:"ملف PDF كامل — 365 صفحة", metaEn:"Complete PDF file — 365 pages" },
        { cat:"laws", access:"free", pdf:"assets/library/family-court-12-2015.pdf",
          title:"قانون محكمة الأسرة رقم 12 لسنة 2015",
          titleEn:"Family Court Law No. 12 of 2015",
          ref:"النص الرسمي الكامل", refEn:"Complete official text",
          desc:"النص الكامل لقانون إنشاء محكمة الأسرة: تشكيل المحكمة ودوائرها، واختصاصها بنظر منازعات الأحوال الشخصية، وإجراءات التقاضي أمامها، ومرفقة به المذكرة الإيضاحية للقانون من ملف وزارة العدل الرسمي.",
          descEn:"The full text of the law establishing the Family Court: the court's formation and circuits, its jurisdiction over personal status disputes, and the litigation procedures before it, with the law's explanatory memorandum from the official Ministry of Justice file attached.",
          meta:"ملف PDF كامل — 9 صفحات (مع المذكرة الإيضاحية)", metaEn:"Complete PDF file — 9 pages (with explanatory memorandum)" },
        { cat:"laws", access:"free", pdf:"assets/library/civil-code-67-1980.pdf",
          title:"القانون المدني رقم 67 لسنة 1980",
          titleEn:"Civil Code No. 67 of 1980",
          ref:"النص الرسمي الكامل", refEn:"Complete official text",
          desc:"النص الكامل للقانون المدني: مصادر الالتزام وأحكامه، والعقود، والمسؤولية، والحقوق العينية — وهو أساس المعاملات المدنية في الكويت.",
          descEn:"The full text of the Civil Code: the sources and rules of obligations, contracts, liability, and rights in rem — the foundation of civil transactions in Kuwait.",
          meta:"ملف PDF كامل — 1014 صفحة", metaEn:"Complete PDF file — 1,014 pages" },
        { cat:"laws", access:"free", pdf:"assets/library/capital-markets-7-2010.pdf",
          title:"قانون إنشاء هيئة أسواق المال وتنظيم نشاط الأوراق المالية رقم 7 لسنة 2010",
          titleEn:"Capital Markets Authority and Securities Activity Law No. 7 of 2010",
          ref:"النص الرسمي الكامل", refEn:"Complete official text",
          desc:"النص الكامل لقانون إنشاء هيئة أسواق المال وتنظيم نشاط الأوراق المالية: صلاحيات الهيئة، والترخيص، والإفصاح، والرقابة، والعقوبات، والمذكرة الإيضاحية للقانون.",
          descEn:"The full text of the law establishing the Capital Markets Authority and regulating securities activity: the Authority's powers, licensing, disclosure, supervision, penalties, and the law's explanatory memorandum.",
          meta:"ملف PDF كامل — 42 صفحة", metaEn:"Complete PDF file — 42 pages" },
        { cat:"laws", access:"free", pdf:"assets/library/electronic-transactions-20-2014.pdf",
          title:"قانون المعاملات الإلكترونية رقم 20 لسنة 2014",
          titleEn:"Electronic Transactions Law No. 20 of 2014",
          ref:"النص الرسمي الكامل", refEn:"Complete official text",
          desc:"النص الكامل لقانون المعاملات الإلكترونية: حجية المستندات والسجلات الإلكترونية، والتوقيع الإلكتروني، والمعاملات الحكومية الإلكترونية، ومرفقة به المذكرة الإيضاحية للقانون ولائحته التنفيذية من ملف وزارة العدل الرسمي.",
          descEn:"The full text of the Electronic Transactions Law: the evidential value of electronic documents and records, electronic signatures, and electronic government transactions, with the law's explanatory memorandum and its executive regulation from the official Ministry of Justice file attached.",
          meta:"ملف PDF كامل — 21 صفحة (مع المذكرة الإيضاحية)", metaEn:"Complete PDF file — 21 pages (with explanatory memorandum)" },
        { cat:"laws", access:"free", pdf:"assets/library/anti-money-laundering-106-2013.pdf",
          title:"قانون مكافحة غسل الأموال رقم 106 لسنة 2013",
          titleEn:"Anti-Money Laundering Law No. 106 of 2013",
          ref:"النص الرسمي الكامل", refEn:"Complete official text",
          desc:"النص الكامل لقانون مكافحة غسل الأموال وتمويل الإرهاب: التزامات المؤسسات المالية والأعمال والمهن غير المالية، ووحدة التحريات المالية، والعقوبات.",
          descEn:"The full text of the Anti-Money Laundering and Combating the Financing of Terrorism Law: the obligations of financial institutions and designated non-financial businesses, the Financial Intelligence Unit, and the penalties.",
          meta:"ملف PDF كامل — 12 صفحة", metaEn:"Complete PDF file — 12 pages" },
        { cat:"laws", access:"free", pdf:"assets/library/human-trafficking-91-2013.pdf",
          title:"قانون مكافحة الاتجار بالأشخاص رقم 91 لسنة 2013",
          titleEn:"Anti-Human Trafficking Law No. 91 of 2013",
          ref:"النص الرسمي الكامل", refEn:"Complete official text",
          desc:"النص الكامل لقانون مكافحة الاتجار بالأشخاص وتهريب المهاجرين: تجريم الاتجار والتهريب، وحماية الضحايا، والعقوبات المقررة، ومرفقة به المذكرة الإيضاحية للقانون من ملف وزارة العدل الرسمي.",
          descEn:"The full text of the law combating trafficking in persons and the smuggling of migrants: criminalising trafficking and smuggling, protecting victims, and the prescribed penalties, with the law's explanatory memorandum from the official Ministry of Justice file attached.",
          meta:"ملف PDF كامل — 11 صفحة (مع المذكرة الإيضاحية)", metaEn:"Complete PDF file — 11 pages (with explanatory memorandum)" },
        { cat:"laws", access:"free", pdf:"assets/library/domestic-workers-68-2015.pdf",
          title:"قانون العمالة المنزلية رقم 68 لسنة 2015",
          titleEn:"Domestic Workers Law No. 68 of 2015",
          ref:"النص الرسمي الكامل", refEn:"Complete official text",
          desc:"النص الكامل لقانون العمالة المنزلية: حقوق العامل المنزلي، والتزامات صاحب العمل ومكاتب الاستقدام، وساعات العمل والراحة والإجازات، ومرفقة به المذكرة الإيضاحية كما وردت في ملف وزارة العدل الرسمي.",
          descEn:"The full text of the Domestic Workers Law: the domestic worker's rights, the obligations of employers and recruitment offices, working hours, rest and leave, with the explanatory memorandum as it appears in the official Ministry of Justice file attached.",
          meta:"ملف PDF كامل — 9 صفحات (مع المذكرة الإيضاحية)", metaEn:"Complete PDF file — 9 pages (with explanatory memorandum)" },
        { cat:"laws", access:"free", pdf:"assets/library/residence-114-2024.pdf",
          title:"قانون إقامة الأجانب رقم 114 لسنة 2024",
          titleEn:"Foreigners' Residence Law No. 114 of 2024",
          ref:"النص الرسمي الكامل", refEn:"Complete official text",
          desc:"النص الكامل لقانون إقامة الأجانب الجديد الصادر بالمرسوم بقانون رقم 114 لسنة 2024: سمات الدخول والإقامة، والتزامات المستقدِم، وحالات الإبعاد، والعقوبات، ومرفقة به المذكرة الإيضاحية للمرسوم بقانون من ملف وزارة العدل الرسمي.",
          descEn:"The full text of the new Foreigners' Residence Law issued by Decree-Law No. 114 of 2024: entry visas and residence, the sponsor's obligations, deportation cases, and penalties, with the Decree-Law's explanatory memorandum from the official Ministry of Justice file attached.",
          meta:"ملف PDF كامل — 9 صفحات (مع المذكرة الإيضاحية)", metaEn:"Complete PDF file — 9 pages (with explanatory memorandum)" },
        { cat:"laws", access:"free", pdf:"assets/library/personal-status-51-1984.pdf",
          title:"قانون الأحوال الشخصية رقم 51 لسنة 1984",
          titleEn:"Personal Status Law No. 51 of 1984",
          ref:"النص الرسمي الكامل", refEn:"Complete official text",
          desc:"النص الكامل لقانون الأحوال الشخصية: الزواج وآثاره، والفرقة بين الزوجين، والحضانة، والنفقات، والوصية، والميراث.",
          descEn:"The full text of the Personal Status Law: marriage and its effects, separation between spouses, custody, maintenance, wills, and inheritance.",
          meta:"ملف PDF كامل — 307 صفحات", metaEn:"Complete PDF file — 307 pages" },
        { cat:"laws", access:"free", pdf:"assets/library/child-rights-21-2015.pdf",
          title:"قانون حقوق الطفل رقم 21 لسنة 2015",
          titleEn:"Child Rights Law No. 21 of 2015",
          ref:"النص الرسمي الكامل", refEn:"Complete official text",
          desc:"النص الكامل لقانون حقوق الطفل: حقوق الطفل في الرعاية والتعليم والصحة، وحمايته من الإهمال والإساءة والاستغلال، والعقوبات.",
          descEn:"The full text of the Child Rights Law: the child's rights to care, education and health, protection from neglect, abuse and exploitation, and the penalties.",
          meta:"ملف PDF كامل — 21 صفحة", metaEn:"Complete PDF file — 21 pages" },
        { cat:"laws", access:"free", pdf:"assets/library/environment-42-2014.pdf",
          title:"قانون حماية البيئة رقم 42 لسنة 2014",
          titleEn:"Environment Protection Law No. 42 of 2014",
          ref:"النص الرسمي الكامل", refEn:"Complete official text",
          desc:"النص الكامل لقانون حماية البيئة: حماية الهواء والماء والبيئة البرية والبحرية، وإدارة المخلفات، والجزاءات المقررة على المخالفات البيئية، ومرفقة به المذكرة الإيضاحية للقانون من ملف وزارة العدل الرسمي.",
          descEn:"The full text of the Environment Protection Law: protecting air, water and the terrestrial and marine environment, waste management, and the sanctions for environmental violations, with the law's explanatory memorandum from the official Ministry of Justice file attached.",
          meta:"ملف PDF كامل — 25 صفحة (مع المذكرة الإيضاحية)", metaEn:"Complete PDF file — 25 pages (with explanatory memorandum)" },
        { cat:"laws", access:"free", pdf:"assets/library/notarization-10-2020.pdf",
          title:"قانون التوثيق رقم 10 لسنة 2020",
          titleEn:"Notarization Law No. 10 of 2020",
          ref:"النص الرسمي الكامل", refEn:"Complete official text",
          desc:"النص الكامل لقانون التوثيق: توثيق المحررات والعقود، واختصاصات الموثقين، وحجية المحررات الموثقة، ومرفقة به المذكرة الإيضاحية للقانون من ملف وزارة العدل الرسمي.",
          descEn:"The full text of the Notarization Law: notarising instruments and contracts, the notaries' competencies, and the evidential value of notarised instruments, with the law's explanatory memorandum from the official Ministry of Justice file attached.",
          meta:"ملف PDF كامل — 16 صفحة (مع المذكرة الإيضاحية)", metaEn:"Complete PDF file — 16 pages (with explanatory memorandum)" },
        { cat:"amendments", access:"free", pdf:"assets/library/labour-articles-61-68-76-77.pdf",
          title:"من تعديلات قانون العمل: المادة 61 المستحدثة — دفع الأجور أثناء الإغلاق",
          titleEn:"From the Labour Law Amendments: the Newly Introduced Article 61 — Wages During Closure",
          ref:"القانون رقم 6 لسنة 2010 — مادة مستحدثة", refEn:"Law No. 6 of 2010 — newly introduced article",
          desc:"المادة 61 استُحدثت في قانون العمل الحالي رقم 6 لسنة 2010 ولم يكن لها وجود في قانون العمل القديم: أجر العامل محفوظ أثناء إغلاق المنشأة أو تعطيلها لسبب لا دخل له فيه. النص الكامل داخل ملف مواد قانون العمل.",
          descEn:"Article 61 was newly introduced by the current Labour Law No. 6 of 2010 and did not exist in the previous labour law: the worker's wages are protected while the establishment is closed or suspended for a reason beyond their control. The full text is inside the Labour Law articles file.",
          meta:"ضمن ملف PDF: مواد مختارة من قانون العمل — صفحة واحدة", metaEn:"Inside the PDF file: Selected Articles of the Labour Law — 2 page" },
        { cat:"amendments", access:"free", pdf:"assets/library/amend-penal-65-2025.pdf",
          title:"مرسوم بقانون رقم 65 لسنة 2025 بتعديل قانون الجزاء",
          titleEn:"Decree-Law No. 65 of 2025 Amending the Penal Code",
          ref:"يعدّل قانون الجزاء رقم 16 لسنة 1960", refEn:"Amending Penal Code No. 16 of 1960",
          desc:"النص الكامل للمرسوم بقانون الصادر سنة 2025 بتعديل أحكام من قانون الجزاء رقم 16 لسنة 1960.",
          descEn:"The full text of the Decree-Law issued in 2025 amending provisions of the Penal Code No. 16 of 1960.",
          meta:"ملف PDF كامل — 3 صفحات", metaEn:"Complete PDF file — 3 pages" },
        { cat:"amendments", access:"free", pdf:"assets/library/amend-procedures-59-2025.pdf",
          title:"قانون رقم 59 لسنة 2025 بتعديل المرافعات",
          titleEn:"Law No. 59 of 2025 Amending the Civil and Commercial Procedures Law",
          ref:"يعدّل قانون المرافعات المدنية والتجارية رقم 38 لسنة 1980", refEn:"Amending the Civil and Commercial Procedures Law No. 38 of 1980",
          desc:"النص الكامل للقانون الصادر سنة 2025 بتعديل أحكام من قانون المرافعات المدنية والتجارية رقم 38 لسنة 1980.",
          descEn:"The full text of the law issued in 2025 amending provisions of the Civil and Commercial Procedures Law No. 38 of 1980.",
          meta:"ملف PDF كامل — 4 صفحات", metaEn:"Complete PDF file — 4 pages" },
        { cat:"amendments", access:"free", pdf:"assets/library/decree-9-2025-penal-153.pdf",
          title:"مرسوم بقانون رقم 9 لسنة 2025 بشأن إلغاء المادة 153 من قانون الجزاء",
          titleEn:"Decree-Law No. 9 of 2025 Repealing Article 153 of the Penal Code",
          ref:"يلغي المادة 153 من قانون الجزاء رقم 16 لسنة 1960", refEn:"Repealing Article 153 of Penal Code No. 16 of 1960",
          desc:"النص الكامل للمرسوم بقانون القاضي بإلغاء المادة 153 من قانون الجزاء رقم 16 لسنة 1960.",
          descEn:"The full text of the Decree-Law repealing Article 153 of the Penal Code No. 16 of 1960.",
          meta:"ملف PDF كامل — صفحة واحدة", metaEn:"Complete PDF file — 1 page" },
        { cat:"amendments", access:"free", pdf:"assets/library/amend-bankruptcy-58-2025.pdf",
          title:"قانون رقم 58 لسنة 2025 بتعديل المادة 5 من قانون الإفلاس",
          titleEn:"Law No. 58 of 2025 Amending Article 5 of the Bankruptcy Law",
          ref:"يعدّل المادة 5 من قانون الإفلاس رقم 71 لسنة 2020", refEn:"Amending Article 5 of Bankruptcy Law No. 71 of 2020",
          desc:"النص الكامل للقانون القاضي بتعديل المادة 5 من قانون الإفلاس رقم 71 لسنة 2020.",
          descEn:"The full text of the law amending Article 5 of the Bankruptcy Law No. 71 of 2020.",
          meta:"ملف PDF كامل — صفحة واحدة", metaEn:"Complete PDF file — 1 page" },
        { cat:"amendments", access:"free", pdf:"assets/library/amend-personal-status-10-2025.pdf",
          title:"قانون رقم 10 لسنة 2025 بتعديل المادة 26 من الأحوال الشخصية",
          titleEn:"Law No. 10 of 2025 Amending Article 26 of the Personal Status Law",
          ref:"يعدّل المادة 26 من قانون الأحوال الشخصية رقم 51 لسنة 1984", refEn:"Amending Article 26 of Personal Status Law No. 51 of 1984",
          desc:"النص الكامل للقانون القاضي بتعديل المادة 26 من قانون الأحوال الشخصية رقم 51 لسنة 1984.",
          descEn:"The full text of the law amending Article 26 of the Personal Status Law No. 51 of 1984.",
          meta:"ملف PDF كامل — صفحة واحدة", metaEn:"Complete PDF file — 1 page" },
        { cat:"amendments", access:"free", pdf:"assets/library/small-claims-72-2025.pdf",
          title:"مرسوم بقانون رقم 72 لسنة 2025 بشأن الدعاوى قليلة القيمة",
          titleEn:"Decree-Law No. 72 of 2025 on Small-Value Claims",
          ref:"مرسوم بقانون — الدعاوى قليلة القيمة", refEn:"Decree-Law — small-value claims",
          desc:"النص الكامل للمرسوم بقانون بشأن الدعاوى قليلة القيمة وإجراءات نظرها والفصل فيها.",
          descEn:"The full text of the Decree-Law on small-value claims and the procedures for hearing and deciding them.",
          meta:"ملف PDF كامل — صفحتان", metaEn:"Complete PDF file — 2 pages" },
        { cat:"judgments", access:"paid", pdf:"",
          title:"أحكام تحصلنا عليها — ملف الأحكام",
          titleEn:"Judgments We Have Obtained — The Judgments File",
          ref:"أحكام قضائية", refEn:"Court judgments",
          desc:"أحكام تحصلنا عليها من محاكم الكويت، والاطلاع الكامل للمشتركين.",
          descEn:"Judgments we have obtained from the Kuwaiti courts, with full access for subscribers.",
          meta:"للمشتركين", metaEn:"For subscribers" },
        { cat:"laws", access:"free", pdf:"assets/library/social-insurance-61-1976.pdf",
          title:"قانون التأمينات الاجتماعية رقم 61 لسنة 1976",
          titleEn:"Social Insurance Law No. 61 of 1976",
          ref:"القانون المرافق — المواد 1 إلى 132", refEn:"The attached law — Articles 1 to 132",
          desc:"النص الكامل لقانون التأمينات الاجتماعية المرافق (المواد من 1 إلى 132): التعاريف، وإنشاء المؤسسة وإدارتها، وتأمين الشيخوخة والعجز والمرض والوفاة. ومرفقة به المذكرات الإيضاحية للقوانين المعدِّلة له.",
          descEn:"The full text of the attached Social Insurance Law (Articles 1 to 132): definitions, the establishment and administration of the Institution, and old-age, disability, sickness and death insurance. with the explanatory memoranda of the laws amending it attached.",
          meta:"ملف PDF كامل — 96 صفحة (مع مذكرات القوانين المعدِّلة)", metaEn:"Complete PDF file — 96 pages (with amending laws' memoranda)" },
        { cat:"laws", access:"free", pdf:"assets/library/pifss-guide.pdf",
          title:"دليل التأمينات الاجتماعية — المؤسسة العامة للتأمينات الاجتماعية",
          titleEn:"Social Insurance Guide — The Public Institution for Social Security (PIFSS)",
          ref:"دليل رسمي مختصر من المؤسسة العامة للتأمينات الاجتماعية", refEn:"Official summary guide from PIFSS",
          desc:"الدليل الرسمي المختصر الصادر عن المؤسسة العامة للتأمينات الاجتماعية (PIFSS): شرح مبسط لأحكام التأمينات — الاشتراكات، والمعاش التقاعدي، ومكافأة نهاية الخدمة، وإصابات العمل.",
          descEn:"The official summary guide issued by the Public Institution for Social Security (PIFSS): a simplified explanation of social insurance rules — contributions, retirement pensions, end-of-service indemnity, and work injuries.",
          meta:"ملف PDF — 136 صفحة", metaEn:"PDF file — 136 pages" },
        { cat:"laws", access:"free", pdf:"assets/library/disability-8-2010.pdf",
          title:"قانون حقوق الأشخاص ذوي الإعاقة رقم 8 لسنة 2010",
          titleEn:"Rights of Persons with Disabilities Law No. 8 of 2010",
          ref:"النص الكامل — المواد 1 إلى 72", refEn:"Full text — Articles 1 to 72",
          desc:"النص الكامل لقانون حقوق الأشخاص ذوي الإعاقة (المواد من 1 إلى 72): التعاريف، والحقوق الصحية والتعليمية وحقوق التوظيف، والرعاية الاجتماعية، والهيئة العامة لشؤون ذوي الإعاقة، ومرفقة به المذكرة الإيضاحية للقانون من مجموعة التشريعات الكويتية (وزارة العدل).",
          descEn:"The full text of the Rights of Persons with Disabilities Law (Articles 1 to 72): definitions, health, education and employment rights, social care, and the Public Authority for Disability Affairs, with the law's explanatory memorandum from the Kuwaiti Legislation Collection (Ministry of Justice) attached.",
          meta:"ملف PDF كامل — 35 صفحة (مع المذكرة الإيضاحية)", metaEn:"Complete PDF file — 35 pages (with explanatory memorandum)" },
        { cat:"laws", access:"free", pdf:"assets/library/traffic-67-1976.pdf",
          title:"قانون المرور رقم 67 لسنة 1976",
          titleEn:"Traffic Law No. 67 of 1976",
          ref:"النص الكامل — المواد 1 إلى 49", refEn:"Full text — Articles 1 to 49",
          desc:"النص الكامل لقانون المرور الصادر بالمرسوم بقانون رقم 67 لسنة 1976 (المواد من 1 إلى 49): ترخيص تسيير المركبات، ورخص القيادة، وقواعد المرور وآدابه، والعقوبات — شاملًا التعديلات حتى المرسوم بقانون رقم 5 لسنة 2025.",
          descEn:"The full text of the Traffic Law issued by Decree-Law No. 67 of 1976 (Articles 1 to 49): vehicle licensing, driving licences, traffic rules and etiquette, and penalties — including amendments up to Decree-Law No. 5 of 2025.",
          meta:"ملف PDF كامل — 12 صفحة", metaEn:"Complete PDF file — 12 pages" },
        { cat:"laws", access:"free", pdf:"assets/library/procedures-38-1980.pdf",
          title:"قانون المرافعات المدنية والتجارية رقم 38 لسنة 1980",
          titleEn:"Civil and Commercial Procedures Law No. 38 of 1980",
          ref:"النص الكامل — المواد 1 إلى 304", refEn:"Full text — Articles 1 to 304",
          desc:"النص الكامل لقانون المرافعات المدنية والتجارية (مواد الإصدار 1 إلى 5، والقانون المرافق المواد 1 إلى 304): الاختصاص، والإعلان، وإجراءات التقاضي، والطعن في الأحكام وتنفيذها — نص محدَّث حتى سنة 2025، ومرفقة به المذكرة الإيضاحية للقانون من مجموعة التشريعات الكويتية (وزارة العدل).",
          descEn:"The full text of the Civil and Commercial Procedures Law (issuing articles 1 to 5, and the attached law Articles 1 to 304): jurisdiction, service of process, litigation procedures, appeals and enforcement — updated text up to 2025, with the law's explanatory memorandum from the Kuwaiti Legislation Collection (Ministry of Justice) attached.",
          meta:"ملف PDF كامل — 287 صفحة (مع المذكرة الإيضاحية)", metaEn:"Complete PDF file — 287 pages (with explanatory memorandum)" },
        { cat:"laws", access:"free", pdf:"assets/library/evidence-39-1980.pdf",
          title:"قانون الإثبات في المواد المدنية والتجارية رقم 39 لسنة 1980 — النص الكامل ومذكرته الإيضاحية",
          titleEn:"Evidence in Civil and Commercial Matters Law No. 39 of 1980 — Full Text and Explanatory Memorandum",
          ref:"النص الكامل — المواد 1 إلى 73، مع تعديلي 1997 و2013", refEn:"Full text — Articles 1 to 73, with the 1997 and 2013 amendments",
          desc:"النص الكامل لقانون الإثبات في المواد المدنية والتجارية (المواد من 1 إلى 73) من مجموعة التشريعات الكويتية (وزارة العدل)، مدمجًا بتعديل القانون رقم 1 لسنة 1997، ومرفقًا به نص القانون رقم 107 لسنة 2013 المعدِّل للمواد 31 و36 و43 و44 و70، والمذكرة الإيضاحية للقانون.",
          descEn:"The full text of the Evidence in Civil and Commercial Matters Law (Articles 1 to 73) from the Kuwaiti Legislation Collection (Ministry of Justice), incorporating the amendment by Law No. 1 of 1997, with the text of Law No. 107 of 2013 amending Articles 31, 36, 43, 44 and 70 attached, and the law's explanatory memorandum.",
          meta:"ملف PDF كامل — 53 صفحة (مع المذكرة الإيضاحية)", metaEn:"Complete PDF file — 53 pages (with explanatory memorandum)" },
        { cat:"laws", access:"free", pdf:"assets/library/court-fees-17-1973.pdf",
          title:"قانون الرسوم القضائية رقم 17 لسنة 1973 — النص الكامل",
          titleEn:"Judicial Fees Law No. 17 of 1973 — Full Text",
          ref:"النص الكامل — المواد 1 إلى 24، مع تعديل المرسوم بقانون رقم 78 لسنة 2025", refEn:"Full text — Articles 1 to 24, with the amendment by Decree-Law No. 78 of 2025",
          desc:"النص الكامل لقانون الرسوم القضائية (المواد من 1 إلى 24): تقدير قيمة الدعوى، والرسم النسبي على الدعاوى معلومة القيمة، والرسم الثابت على غير مقدرة القيمة، ورد الرسوم والإعفاء منها — شاملاً تعديل المرسوم بقانون رقم 78 لسنة 2025 المنشور في الجريدة الرسمية «الكويت اليوم».",
          descEn:"The full text of the Judicial Fees Law (Articles 1 to 24): valuing claims, the proportional fee on claims of known value, the fixed fee on unvalued claims, and refund and exemption from fees — including the amendment by Decree-Law No. 78 of 2025 published in the Official Gazette (Kuwait Al-Youm).",
          meta:"ملف PDF كامل — 8 صفحات", metaEn:"Complete PDF file — 8 pages" },
        { cat:"laws", access:"free", pdf:"assets/library/advocacy-42-1964.pdf",
          title:"قانون تنظيم مهنة المحاماة أمام المحاكم رقم 42 لسنة 1964 — النص الكامل",
          titleEn:"Regulation of the Legal Profession before the Courts Law No. 42 of 1964 — Full Text",
          ref:"النص الكامل — المواد 1 إلى 46، مع تعديلي القانونين رقمي 30 لسنة 1968 و62 لسنة 1996", refEn:"Full text — Articles 1 to 46, with the amendments by Laws No. 30 of 1968 and No. 62 of 1996",
          desc:"النص الكامل لقانون تنظيم مهنة المحاماة أمام المحاكم (المواد من 1 إلى 46): شروط القيد بجدول المحامين وفترة التمرين، وحقوق المحامين وواجباتهم والأتعاب، والعقوبات التأديبية — شاملاً تعديلي القانونين رقمي 30 لسنة 1968 و62 لسنة 1996، مع بيان حكم المحكمة الدستورية في الطعن رقم 21 لسنة 2015 دستوري بشأن الفقرة الأولى من المادة 32.",
          descEn:"The full text of the Regulation of the Legal Profession before the Courts Law (Articles 1 to 46): conditions for enrolment on the roll of advocates and the training period, advocates' rights, duties and fees, and disciplinary penalties — including the amendments by Laws No. 30 of 1968 and No. 62 of 1996, with a note on the Constitutional Court judgment in Petition No. 21 of 2015 regarding the first paragraph of Article 32.",
          meta:"ملف PDF كامل — 16 صفحة", metaEn:"Complete PDF file — 16 pages" },
        { cat:"laws", access:"free", pdf:"assets/library/expertise-40-1980.pdf",
          title:"قانون تنظيم الخبرة — المرسوم بالقانون رقم 40 لسنة 1980 — النص الكامل",
          titleEn:"Expertise Organisation Law — Decree-Law No. 40 of 1980 — Full Text",
          ref:"النص الكامل — مواد الإصدار 1 إلى 4، والقانون المرافق المواد 1 إلى 54، مع تعديلات 1995 و2016 و2025", refEn:"Full text — issuing articles 1 to 4, and the attached law Articles 1 to 54, with the 1995, 2016 and 2025 amendments",
          desc:"النص الكامل لقانون تنظيم الخبرة (مواد الإصدار 1 إلى 4، والقانون المرافق المواد 1 إلى 54): ندب الخبير وأمانة الخبرة وأتعابه ورد الخبير، وخبراء الإدارة العامة للخبراء وتأديبهم، وخبراء الجدول — شاملاً تعديل القانون رقم 14 لسنة 1995، والقانون رقم 25 لسنة 2016، والمرسوم بقانون رقم 149 لسنة 2025 المنشور في الجريدة الرسمية «الكويت اليوم» (العدد 1763، 2 نوفمبر 2025) الذي ألغى المادتين 26 و27 وأضاف المادة 54 بنظام الخبرة الإلكتروني.",
          descEn:"The full text of the Expertise Organisation Law (issuing articles 1 to 4, and the attached law Articles 1 to 54): appointing experts, the expertise deposit and fees, recusing experts, experts of the General Administration of Experts and their discipline, and roster experts — including the amendments by Law No. 14 of 1995, Law No. 25 of 2016, and Decree-Law No. 149 of 2025 published in the Official Gazette «Kuwait Al-Youm» (Issue 1763, 2 November 2025), which repealed Articles 26 and 27 and added Article 54 on the electronic expertise system.",
          meta:"ملف PDF كامل — 17 صفحة", metaEn:"Complete PDF file — 17 pages" },
        { cat:"laws", access:"free", pdf:"assets/library/jaafari-personal-status-124-2019.pdf",
          title:"قانون الأحوال الشخصية الجعفرية رقم 124 لسنة 2019",
          titleEn:"Jaafari Personal Status Law No. 124 of 2019",
          ref:"النص الكامل — قانون الإصدار والمواد 1 إلى 510، شاملاً تعديل المرسوم بقانون رقم 11 لسنة 2025", refEn:"Full text — promulgation law and Articles 1–510, including Decree-Law No. 11 of 2025",
          desc:"أحكام الزواج والطلاق والحضانة والوصية والوقف والمواريث وفق المذهب الجعفري، مع منع توثيق الزواج لمن لم يبلغ ثمانية عشر عاماً.",
          descEn:"Marriage, divorce, custody, wills, waqf and inheritance under Jaafari jurisprudence, including the ban on documenting marriage under eighteen.",
          meta:"87 صفحة — المصدر الرسمي: الجريدة الرسمية «الكويت اليوم»", metaEn:"87 pages — Official source: Kuwait Al-Youm Official Gazette" },
        { cat:"laws", access:"free", pdf:"assets/library/penal-16-1960.pdf",
          title:"قانون الجزاء رقم 16 لسنة 1960",
          titleEn:"Penal Code No. 16 of 1960",
          ref:"النص الرسمي الكامل — 282 مادة", refEn:"Complete official text — 282 articles",
          desc:"النص الكامل لقانون الجزاء (282 مادة، بنص مرجعي محدّث من وزارة العدل): الأحكام العامة للجريمة والعقوبة، والجرائم الواقعة على النفس والمال والعرض، والجرائم المخلة بالأمن العام.",
          descEn:"The full text of the Penal Code (282 articles, in an updated reference text from the Ministry of Justice): the general rules of crime and punishment, offences against persons, property and honour, and offences against public security.",
          meta:"ملف PDF كامل — 115 صفحة", metaEn:"Complete PDF file — 115 pages" },
        { cat:"laws", access:"free", pdf:"assets/library/criminal-procedures-17-1960.pdf",
          title:"قانون الإجراءات والمحاكمات الجزائية رقم 17 لسنة 1960",
          titleEn:"Code of Criminal Procedure and Trials No. 17 of 1960",
          ref:"النص الرسمي الكامل", refEn:"Complete official text",
          desc:"النص الكامل لقانون الإجراءات والمحاكمات الجزائية: التحقيق وجمع الأدلة، والقبض والتفتيش، وإجراءات المحاكمة، وطرق الطعن في الأحكام وتنفيذها، ومرفقة به المذكرة التفسيرية للقانون والمذكرات الإيضاحية لتعديلاته من مجموعة التشريعات الكويتية (وزارة العدل).",
          descEn:"The full text of the Code of Criminal Procedure and Trials: investigation and evidence gathering, arrest and search, trial procedures, appeals against judgments, and their enforcement, with the law's interpretive memorandum and the explanatory memoranda of its amendments from the Kuwaiti Legislation Collection (Ministry of Justice) attached.",
          meta:"ملف PDF كامل — 593 صفحة (مع المذكرة التفسيرية)", metaEn:"Complete PDF file — 593 pages (with interpretive memorandum)" },
        { cat:"laws", access:"free", pdf:"assets/library/commerce-68-1980.pdf",
          title:"قانون التجارة رقم 68 لسنة 1980",
          titleEn:"Commercial Code No. 68 of 1980",
          ref:"المواد السارية 1 إلى 554", refEn:"In-force articles 1 to 554",
          desc:"النص الكامل لقانون التجارة (المواد السارية 1 إلى 554): الأعمال التجارية، والتاجر، والمتجر، والشركات التجارية، والأوراق التجارية، والسمسرة والوكالة. تنبيه: المواد 61 إلى 85 والمواد 93 إلى 95 ملغاة بالقانون رقم 13 لسنة 2015، والمواد 555 إلى 800 (الإفلاس والتسوية الوقائية) ملغاة بقانون الإفلاس رقم 71 لسنة 2020.",
          descEn:"The full text of the Commercial Code (in-force Articles 1 to 554): commercial acts, traders, commercial stores, commercial companies, commercial papers, brokerage and agency. Note: Articles 61 to 85 and Articles 93 to 95 were repealed by Law No. 13 of 2015, and Articles 555 to 800 (bankruptcy and preventive settlement) were repealed by Bankruptcy Law No. 71 of 2020.",
          meta:"ملف PDF كامل — 126 صفحة", metaEn:"Complete PDF file — 126 pages" },
        { cat:"laws", access:"free", pdf:"assets/library/maritime-trade-28-1980.pdf",
          title:"قانون التجارة البحرية رقم 28 لسنة 1980",
          titleEn:"Maritime Commerce Law No. 28 of 1980",
          ref:"النص الرسمي الكامل", refEn:"Complete official text",
          desc:"النص الكامل لقانون التجارة البحرية: السفن وتسجيلها وملكيتها، وعقود النقل البحري، والحوادث البحرية والتصادم، والتأمين البحري.",
          descEn:"The full text of the Maritime Commerce Law: ships, their registration and ownership, maritime transport contracts, maritime accidents and collisions, and marine insurance.",
          meta:"ملف PDF كامل — 51 صفحة", metaEn:"Complete PDF file — 51 pages" },
        { cat:"laws", access:"free", pdf:"assets/library/companies-1-2016.pdf",
          title:"قانون الشركات رقم 1 لسنة 2016",
          titleEn:"Companies Law No. 1 of 2016",
          ref:"النص الرسمي الكامل", refEn:"Complete official text",
          desc:"النص الكامل لقانون الشركات: تأسيس الشركات بأنواعها وإدارتها، وشركات المساهمة والتوصية وذات المسؤولية المحدودة، والاندماج والتصفية، والمذكرة الإيضاحية للقانون.",
          descEn:"The full text of the Companies Law: incorporating and managing all types of companies, joint-stock, limited partnership and limited liability companies, mergers and liquidation, and the law's explanatory memorandum.",
          meta:"ملف PDF كامل — 37 صفحة", metaEn:"Complete PDF file — 37 pages" },
        { cat:"laws", access:"free", pdf:"assets/library/bankruptcy-71-2020.pdf",
          title:"قانون الإفلاس رقم 71 لسنة 2020",
          titleEn:"Bankruptcy Law No. 71 of 2020",
          ref:"النص الرسمي الكامل", refEn:"Complete official text",
          desc:"النص الكامل لقانون الإفلاس: إجراءات التسوية الوقائية وإعادة الهيكلة، وشهر الإفلاس وآثاره، وحقوق الدائنين وتصفية أموال المدين.",
          descEn:"The full text of the Bankruptcy Law: preventive settlement and restructuring procedures, declaring bankruptcy and its effects, creditors' rights, and liquidating the debtor's assets.",
          meta:"ملف PDF كامل — 81 صفحة", metaEn:"Complete PDF file — 81 pages" },
        { cat:"laws", access:"free", pdf:"assets/library/constitutional-court-14-1973.pdf",
          title:"قانون إنشاء المحكمة الدستورية رقم 14 لسنة 1973",
          titleEn:"Constitutional Court Establishment Law No. 14 of 1973",
          ref:"النص الرسمي الكامل", refEn:"Complete official text",
          desc:"النص الكامل لقانون إنشاء المحكمة الدستورية: تشكيل المحكمة واختصاصاتها في الرقابة على دستورية القوانين واللوائح، وتفسير النصوص الدستورية، والفصل في تنازع الاختصاص، ومرفقة به المذكرة الإيضاحية للقانون والمذكرة التفسيرية للاقتراح به، وتعديل سنة 2014 ومذكرته الإيضاحية، ولائحة المحكمة الدستورية، من ملف وزارة العدل الرسمي.",
          descEn:"The full text of the law establishing the Constitutional Court: the court's formation and its jurisdiction over the constitutionality of laws and regulations, interpreting constitutional provisions, and resolving jurisdictional conflicts, with the law's explanatory memorandum, the explanatory memorandum to the proposal for it, the 2014 amendment and its explanatory memorandum, and the Constitutional Court Regulation, from the official Ministry of Justice file attached.",
          meta:"ملف PDF كامل — 12 صفحة (مع المذكرة الإيضاحية)", metaEn:"Complete PDF file — 12 pages (with explanatory memorandum)" },
        { cat:"laws", access:"free", pdf:"assets/library/judiciary-80-2026.pdf",
          title:"قانون تنظيم القضاء — المرسوم بقانون رقم 80 لسنة 2026",
          titleEn:"Judiciary Organisation Law — Decree-Law No. 80 of 2026",
          ref:"المرسوم بقانون رقم 80 لسنة 2026 — المواد 1 إلى 75", refEn:"Decree-Law No. 80 of 2026 — Articles 1 to 75",
          desc:"النص الكامل لقانون تنظيم القضاء الصادر بالمرسوم بقانون رقم 80 لسنة 2026 (مواد الإصدار 1 إلى 11، والقانون المرافق المواد 1 إلى 75): تشكيل المحاكم واختصاصاتها، والمجلس الأعلى للقضاء، وأعضاء السلطة القضائية. نُشر في ملحق الجريدة الرسمية «الكويت اليوم» (العدد 1805، 26 أغسطس 2026)، ويلغي المرسوم بقانون رقم 23 لسنة 1990.",
          descEn:"The full text of the Judiciary Organisation Law issued by Decree-Law No. 80 of 2026 (issuing articles 1 to 11, and the attached law Articles 1 to 75): the formation and jurisdiction of the courts, the Supreme Judicial Council, and members of the judiciary. Published in the supplement to the Official Gazette «Kuwait Al-Youm» (Issue 1805, 26 August 2026); it repeals Decree-Law No. 23 of 1990.",
          meta:"ملف PDF كامل — 29 صفحة", metaEn:"Complete PDF file — 29 pages" },
        { cat:"laws", access:"free", pdf:"assets/library/nationality-15-1959.pdf",
          title:"قانون الجنسية الكويتية رقم 15 لسنة 1959",
          titleEn:"Kuwaiti Nationality Law No. 15 of 1959",
          ref:"المرسوم الأميري رقم 15 لسنة 1959", refEn:"Amiri Decree No. 15 of 1959",
          desc:"النص الكامل لقانون الجنسية الكويتية: من هو الكويتي، والتجنس، وفقد الجنسية وسحبها وإسقاطها واستردادها. تنبيه: هذا الملف نسخة سنة 2013 من القانون، أي قبل تعديلات سنة 2024 — انظر بطاقة التعديل رقم 116 لسنة 2024 في قسم التعديلات.",
          descEn:"The full text of the Kuwaiti Nationality Law: who is a Kuwaiti, naturalisation, and the loss, withdrawal, revocation and recovery of nationality. Note: this file is the 2013 edition of the law, i.e. before the 2024 amendments — see the amendment card No. 116 of 2024 in the Amendments section.",
          meta:"ملف PDF كامل — 5 صفحات (نسخة 2013)", metaEn:"Complete PDF file — 5 pages (2013 edition)" },
        { cat:"laws", access:"free", pdf:"assets/library/labour-6-2010.pdf",
          title:"قانون العمل في القطاع الأهلي رقم 6 لسنة 2010 — النص الكامل",
          titleEn:"Private Sector Labour Law No. 6 of 2010 — Full Text",
          ref:"النص الكامل — المواد 1 إلى 150", refEn:"Full text — Articles 1 to 150",
          desc:"النص الكامل لقانون العمل في القطاع الأهلي (المواد من 1 إلى 150): الاستخدام، وعقد العمل، والأجور، وساعات العمل والإجازات، وإصابات العمل، وتفتيش العمل، والعقوبات — ومرفقة به المذكرة الإيضاحية للقانون من الهيئة العامة للقوى العاملة.",
          descEn:"The full text of the Private Sector Labour Law (Articles 1 to 150): employment, the employment contract, wages, working hours and leave, work injuries, labour inspection, and penalties — with the law's explanatory memorandum from the Public Authority for Manpower attached.",
          meta:"ملف PDF كامل — 80 صفحة (مع المذكرة الإيضاحية)", metaEn:"Complete PDF file — 80 pages (with explanatory memorandum)" },
        { cat:"amendments", access:"free", pdf:"assets/library/amend-labour-32-2016.pdf",
          title:"قانون رقم 32 لسنة 2016 بتعديل قانون العمل في القطاع الأهلي",
          titleEn:"Law No. 32 of 2016 Amending the Private Sector Labour Law",
          ref:"يعدّل قانون العمل في القطاع الأهلي رقم 6 لسنة 2010", refEn:"Amending Private Sector Labour Law No. 6 of 2010",
          desc:"النص الكامل للقانون رقم 32 لسنة 2016 بتعديل بعض أحكام قانون العمل — استبدال المواد 57 و138 و140 و142 (تشديد العقوبات على استقدام العمالة دون تشغيلها، ومنع المفتشين، ومخالفة أوامر الوقف والإغلاق)، وإضافة فقرة إلى المادة 146 بتعويض قدره 1% شهريًا عن تأخر صرف مستحقات العامل. نُشر في الجريدة الرسمية «الكويت اليوم»، العدد 1297، 17 يوليو 2016.",
          descEn:"The full text of Law No. 32 of 2016 amending certain provisions of the Labour Law — replacing Articles 57, 138, 140 and 142 (tougher penalties for recruiting workers without employing them, obstructing inspectors, and breaching stop/closure orders), and adding a paragraph to Article 146 awarding 1% monthly compensation for delayed payment of the worker's dues. Published in the Official Gazette «Kuwait Al-Youm», Issue 1297, 17 July 2016.",
          meta:"ملف PDF كامل — صفحتان", metaEn:"Complete PDF file — 3 pages" },
        { cat:"laws", access:"free", pdf:"assets/library/cybercrime-63-2015.pdf",
          title:"قانون مكافحة جرائم تقنية المعلومات رقم 63 لسنة 2015 — النص الكامل",
          titleEn:"Cybercrime Law No. 63 of 2015 — Full Text",
          ref:"النص الكامل — المواد 1 إلى 21", refEn:"Full text — Articles 1 to 21",
          desc:"النص الكامل لقانون مكافحة جرائم تقنية المعلومات (المواد من 1 إلى 21): التعاريف، والجرائم والعقوبات — الدخول غير المشروع، والتنصت، والتزوير الإلكتروني، والاعتداء على الأنظمة والبيانات، والمذكرة الإيضاحية للقانون.",
          descEn:"The full text of the Cybercrime Law (Articles 1 to 21): definitions, offences and penalties — unlawful access, interception, electronic forgery, attacks on systems and data, and the law's explanatory memorandum.",
          meta:"ملف PDF كامل — 12 صفحات", metaEn:"Complete PDF file — 12 pages" },
        { cat:"amendments", access:"free", pdf:"assets/library/amend-insurance-10-2019.pdf",
          title:"قانون رقم 10 لسنة 2019 بتعديل قانون التأمينات الاجتماعية",
          titleEn:"Law No. 10 of 2019 Amending the Social Insurance Law",
          ref:"يعدّل قانون التأمينات الاجتماعية رقم 61 لسنة 1976", refEn:"Amending Social Insurance Law No. 61 of 1976",
          desc:"النص الكامل للقانون رقم 10 لسنة 2019 بتعديل بعض أحكام قانون التأمينات الاجتماعية — صورة من الجريدة الرسمية «الكويت اليوم» (العدد 1434، 3 مارس 2019)، المواد الأولى إلى السابعة.",
          descEn:"The full text of Law No. 10 of 2019 amending certain provisions of the Social Insurance Law — a copy from the Official Gazette «Kuwait Al-Youm» (Issue 1434, 3 March 2019), Articles One to Seven.",
          meta:"ملف PDF — صفحتان (صورة الجريدة الرسمية)", metaEn:"PDF file — 2 pages (Official Gazette scan)" },
        { cat:"amendments", access:"free", pdf:"assets/library/amend-insurance-121-2023.pdf",
          title:"قانون رقم 121 لسنة 2023 بتعديل قانون التأمينات الاجتماعية",
          titleEn:"Law No. 121 of 2023 Amending the Social Insurance Law",
          ref:"يعدّل قانون التأمينات الاجتماعية رقم 61 لسنة 1976", refEn:"Amending Social Insurance Law No. 61 of 1976",
          desc:"النص الكامل للقانون رقم 121 لسنة 2023 بتعديل قانون التأمينات الاجتماعية وقانون معاشات ومكافآت تقاعد العسكريين — رفع الحد الأدنى للمعاش التقاعدي إلى 1615 دينارًا شهريًا لمن يعول سبعة أولاد فأكثر.",
          descEn:"The full text of Law No. 121 of 2023 amending the Social Insurance Law and the Military Pensions Law — raising the minimum retirement pension to 1,615 dinars per month for those supporting seven or more children.",
          meta:"ملف PDF كامل — صفحتان", metaEn:"Complete PDF file — 3 pages" },
        { cat:"amendments", access:"free", pdf:"assets/library/amend-procedures-9-2020.pdf",
          title:"قانون رقم 9 لسنة 2020 بتعديل قانون المرافعات",
          titleEn:"Law No. 9 of 2020 Amending the Civil and Commercial Procedures Law",
          ref:"يعدّل قانون المرافعات المدنية والتجارية رقم 38 لسنة 1980", refEn:"Amending the Civil and Commercial Procedures Law No. 38 of 1980",
          desc:"النص الكامل للقانون رقم 9 لسنة 2020 بتعديل قانون المرافعات المدنية والتجارية — الإعلان الإلكتروني والتقاضي الإلكتروني: تعديل المواد 5 و8 و9 و10 و11 و12 و204 و230 و231، وإضافة المادة 45 مكررًا.",
          descEn:"The full text of Law No. 9 of 2020 amending the Civil and Commercial Procedures Law — electronic service of process and electronic litigation: amending Articles 5, 8, 9, 10, 11, 12, 204, 230 and 231, and adding Article 45 bis.",
          meta:"ملف PDF كامل — 7 صفحات", metaEn:"Complete PDF file — 7 pages" },
        { cat:"amendments", access:"free", pdf:"assets/library/traffic-amendments-5-2025.pdf",
          title:"تعديلات قانون المرور الصادرة سنة 2025",
          titleEn:"Traffic Law Amendments Issued in 2025",
          ref:"المرسوم بقانون رقم 5 لسنة 2025 — يعدّل قانون المرور رقم 67 لسنة 1976", refEn:"Decree-Law No. 5 of 2025 — amending Traffic Law No. 67 of 1976",
          desc:"أبرز تعديلات المخالفات المرورية بعد صدور المرسوم بقانون رقم 5 لسنة 2025 (من وزارة الداخلية): جدول المخالفات المعدّلة، وقيمة أمر الصلح، والعقوبة بعد إحالة المخالفة إلى المحكمة.",
          descEn:"The key traffic-violation amendments following Decree-Law No. 5 of 2025 (from the Ministry of Interior): the amended violations table, the settlement (Amr Al-Sulh) amounts, and the penalty once a violation is referred to court.",
          meta:"ملف PDF كامل — 8 صفحات", metaEn:"Complete PDF file — 8 pages" },
        { cat:"amendments", access:"free", pdf:"assets/library/amend-nationality-116-2024.pdf",
          title:"مرسوم بقانون رقم 116 لسنة 2024 بتعديل قانون الجنسية الكويتية",
          titleEn:"Decree-Law No. 116 of 2024 Amending the Kuwaiti Nationality Law",
          ref:"يعدّل قانون الجنسية الكويتية رقم 15 لسنة 1959", refEn:"Amending Kuwaiti Nationality Law No. 15 of 1959",
          desc:"النص الكامل للمرسوم بقانون رقم 116 لسنة 2024 بتعديل بعض أحكام قانون الجنسية الكويتية — تعديل المواد 7 و8 و13، وإضافة المادة 7 مكررًا (أ)، وإلغاء بعض أحكام المادتين 5 و9. وملف قانون الجنسية المتاح في المكتبة حاليًا هو نسخة سنة 2013، أي قبل هذا التعديل.",
          descEn:"The full text of Decree-Law No. 116 of 2024 amending certain provisions of the Kuwaiti Nationality Law — amending Articles 7, 8 and 13, adding Article 7 bis (a), and repealing certain provisions of Articles 5 and 9. The Nationality Law file currently in the library is the 2013 edition, i.e. before this amendment.",
          meta:"ملف PDF كامل — 3 صفحات", metaEn:"Complete PDF file — 3 pages" }
      ];


      /* ============ ترتيب نتائج البحث بمسمى القانون ============
         أمر المستشار: البحث العام بمسمى أي قانون (قانون العمل، جزاء، مدني،
         مرافعات...) يُظهر القانون نفسه كاملًا من المكتبة أولًا، ثم تعديلاته
         ومذكراته، ثم المواد المختارة والموضوعات والأسئلة. */
      var LAW_ALIASES = {
        "labour-6-2010.pdf": ["قانون العمل","العمل","العمل في القطاع الاهلي","labour law","labor law","private sector labour"],
        "penal-16-1960.pdf": ["قانون الجزاء","الجزاء","جزاء","جنائي","القانون الجنائي","penal code","penal law","criminal law"],
        "civil-code-67-1980.pdf": ["القانون المدني","المدني","مدني","civil code","civil law"],
        "procedures-38-1980.pdf": ["قانون المرافعات","المرافعات","مرافعات","المرافعات المدنيه والتجاريه","civil and commercial procedures","procedures law"],
        "evidence-39-1980.pdf": ["قانون الاثبات","الاثبات","اثبات","evidence law"],
        "advocacy-42-1964.pdf": ["قانون المحاماة","تنظيم مهنة المحاماة","مهنة المحاماة","المحاماة","advocacy law","legal profession law"],
        "expertise-40-1980.pdf": ["قانون الخبرة","تنظيم الخبرة","الخبراء","expertise law","experts law"],
        "jaafari-personal-status-124-2019.pdf": ["قانون الأحوال الشخصية الجعفرية","الأحوال الجعفرية","الجعفرية","jaafari personal status law"],
        "court-fees-17-1973.pdf": ["قانون الرسوم القضائية","الرسوم القضائية","رسوم المحاكم","رسوم قضائية","judicial fees law","court fees law"],
        "commerce-68-1980.pdf": ["قانون التجاره","التجاره","تجاره","القانون التجاري","commerce law","commercial code"],
        "maritime-trade-28-1980.pdf": ["قانون التجاره البحريه","التجاره البحريه","تجاره بحريه","maritime trade","maritime commerce"],
        "personal-status-51-1984.pdf": ["قانون الاحوال الشخصيه","الاحوال الشخصيه","احوال شخصيه","احوال","personal status"],
        "companies-1-2016.pdf": ["قانون الشركات","الشركات","شركات","companies law"],
        "traffic-67-1976.pdf": ["قانون المرور","المرور","مرور","traffic law"],
        "social-insurance-61-1976.pdf": ["قانون التامينات الاجتماعيه","التامينات الاجتماعيه","تامينات","التامينات","social insurance"],
        "disability-8-2010.pdf": ["قانون ذوي الاعاقه","ذوي الاعاقه","الاعاقه","اعاقه","حقوق الاشخاص ذوي الاعاقه","disability"],
        "environment-42-2014.pdf": ["قانون حمايه البيئه","حمايه البيئه","البيئه","بيئه","environment law"],
        "notarization-10-2020.pdf": ["قانون التوثيق","التوثيق","توثيق","notarization"],
        "nationality-15-1959.pdf": ["قانون الجنسيه","الجنسيه","جنسيه","الجنسيه الكويتيه","nationality law"],
        "residence-114-2024.pdf": ["قانون اقامه الاجانب","اقامه الاجانب","الاقامه","اقامه","residence law","foreigners residence"],
        "domestic-workers-68-2015.pdf": ["قانون العماله المنزليه","العماله المنزليه","عماله منزليه","domestic workers"],
        "constitution-1962.pdf": ["الدستور","دستور دوله الكويت","دستور","constitution"],
        "family-court-12-2015.pdf": ["قانون محكمه الاسره","محكمه الاسره","family court"],
        "capital-markets-7-2010.pdf": ["قانون هيئه اسواق المال","هيئه اسواق المال","اسواق المال","capital markets"],
        "electronic-transactions-20-2014.pdf": ["قانون المعاملات الالكترونيه","المعاملات الالكترونيه","معاملات الكترونيه","electronic transactions"],
        "anti-money-laundering-106-2013.pdf": ["قانون مكافحه غسل الاموال","غسل الاموال","anti money laundering","money laundering"],
        "human-trafficking-91-2013.pdf": ["قانون مكافحه الاتجار بالاشخاص","الاتجار بالاشخاص","اتجار بالاشخاص","human trafficking"],
        "child-rights-21-2015.pdf": ["قانون حقوق الطفل","حقوق الطفل","الطفل","child rights"],
        "consumer-protection-39-2014.pdf": ["قانون حمايه المستهلك","حمايه المستهلك","المستهلك","consumer protection"],
        "criminal-procedures-17-1960.pdf": ["قانون الاجراءات الجزائيه","الاجراءات الجزائيه","الاجراءات والمحاكمات الجزائيه","اجراءات جزائيه","criminal procedure"],
        "bankruptcy-71-2020.pdf": ["قانون الافلاس","الافلاس","افلاس","bankruptcy"],
        "constitutional-court-14-1973.pdf": ["قانون المحكمه الدستوريه","المحكمه الدستوريه","محكمه دستوريه","constitutional court"],
        "judiciary-80-2026.pdf": ["قانون تنظيم القضاء","تنظيم القضاء","القضاء","judiciary"],
        "cybercrime-63-2015.pdf": ["قانون مكافحه جرائم تقنيه المعلومات","جرائم تقنيه المعلومات","تقنيه المعلومات","الجرائم الالكترونيه","cybercrime"]
      };
      function lawFileKey(item){ return (item.pdf || "").split("/").pop(); }
      function isFullLaw(item){ return !!LAW_ALIASES[lawFileKey(item)]; }
      function cleanLawQuery(q){
        return normalize(q).replace(/\s+/g, " ").trim()
          .replace(/^(ابحث عن|بحث عن|اريد|عايز|هات|اعرض)\s+/, "")
          .replace(/\s+(الكويتي|الكويت)$/, "").trim();
      }
      /* هل البحث مسمى قانون بصفة عامة؟ يعيد مفتاح ملف القانون الكامل أو "" */
      function lawNameMatch(rawQ){
        var q = cleanLawQuery(rawQ);
        if (!q) return "";
        var best = "", bestLen = -1;
        Object.keys(LAW_ALIASES).forEach(function(key){
          LAW_ALIASES[key].forEach(function(a){
            var na = normalize(a);
            if (q === na && na.length > bestLen) { best = key; bestLen = na.length; }
          });
        });
        if (best) return best;
        /* «قانون العمل كاملا» ونحوها: مسمى القانون داخل عبارة قصيرة */
        if (q.split(" ").length <= 5) {
          Object.keys(LAW_ALIASES).forEach(function(key){
            LAW_ALIASES[key].forEach(function(a){
              var na = normalize(a);
              var pos = q.indexOf(na);
              var after = pos === -1 ? "" : q.charAt(pos + na.length);
              if (na.length >= 5 && pos !== -1 && !/[a-z0-9ء-ي]/.test(after) && na.length > bestLen) { best = key; bestLen = na.length; }
            });
          });
        }
        return best;
      }
      /* رتبة ملف مكتبة لبحث معين: القانون الكامل أولًا، ثم تعديلاته، ثم المواد */
      function libRank(item, rawQ){
        var key = lawNameMatch(rawQ);
        var fk = lawFileKey(item);
        if (key) {
          if (fk === key) return 0;
          var aliases = LAW_ALIASES[key];
          var hay = normalize(item.title + " " + item.ref + " " + item.titleEn + " " + item.refEn);
          var related = aliases.some(function(a){ return normalize(a).length >= 4 && hay.indexOf(normalize(a)) !== -1; });
          if (related && item.cat === "amendments") return 1;
          if (related) return 2;
          return 5;
        }
        if (isFullLaw(item)) return 2;
        if (item.cat === "amendments") return 3;
        return 4;
      }
      function sortLibHits(hits, rawQ){
        return hits.map(function(item, i){ return { item: item, i: i, r: libRank(item, rawQ) }; })
          .sort(function(a, b){ return (a.r - b.r) || (a.i - b.i); })
          .map(function(x){ return x.item; });
      }

      var libGrid = document.getElementById("libGrid");
      var libEmpty = document.getElementById("libEmpty");
      var libSearchInput = document.getElementById("libSearch");
      var libFilter = "all";

      function applyLibFilter(){
        if (!libGrid || !libSearchInput || !libEmpty) return;
        var rawQ = libSearchInput.value;
        var q = normalize(rawQ);
        var lawKey = lawNameMatch(rawQ);
        var visible = 0;
        var cards = Array.prototype.slice.call(libGrid.children);
        cards.forEach(function(card){
          var idx = parseInt(card.getAttribute("data-lib-idx"), 10);
          var item = LIBRARY[idx] || {};
          var catOk = libFilter === "all" || card.getAttribute("data-cat") === libFilter;
          var qOk = !q || normalize(card.getAttribute("data-search")).indexOf(q) !== -1 ||
            (lawKey && libRank(item, rawQ) <= 2);
          var show = catOk && qOk;
          card.classList.toggle("hidden-by-filter", !show);
          if (show) visible++;
        });
        /* القانون الكامل أولًا عند البحث بمسماه، ثم تعديلاته، ثم المواد */
        if (q) {
          cards.map(function(card, i){
            var idx = parseInt(card.getAttribute("data-lib-idx"), 10);
            return { card: card, i: i, r: libRank(LIBRARY[idx] || {}, rawQ) };
          }).sort(function(a, b){ return (a.r - b.r) || (a.i - b.i); })
            .forEach(function(x){ libGrid.appendChild(x.card); });
        }
        libEmpty.classList.toggle("show", visible === 0);
      }

      function renderLibrary(){
        if (!libGrid) return;
        libGrid.innerHTML = "";
        LIBRARY.forEach(function(item, idx){
          var paid = item.access === "paid";
          var soon = item.access === "soon";
          var title = L({ ar: item.title, en: item.titleEn });
          var ref = L({ ar: item.ref, en: item.refEn });
          var libUrl = SITE_URL + "library.html?q=" + encodeURIComponent(title);
          var action;
          if (soon) {
            action = '<button type="button" class="btn btn-outline-navy" disabled aria-disabled="true">' + icon("clock") + "<span>" + L(LIB_STR.soonBtn) + "</span></button>";
          } else if (paid) {
            var msg = lang === "en"
              ? "Hello, I would like to obtain the file: " + item.titleEn + " (" + item.refEn + ") from the Legal Library."
              : "مرحبًا، أرغب في الحصول على ملف: " + item.title + " (" + item.ref + ") من المكتبة القانونية.";
            action = '<a class="btn btn-outline-navy" href="https://wa.me/96551795131?text=' + encodeURIComponent(msg) + '" target="_blank" rel="noopener">' + icon("lock") + "<span>" + L(LIB_STR.request) + "</span></a>";
          } else {
            action = '<button type="button" class="btn btn-navy" data-pdf-open="' + idx + '">' + icon("eye") + "<span>" + L(LIB_STR.view) + "</span></button>" +
              '<a class="btn btn-outline-navy" href="' + item.pdf + '" download="' + item.pdf.split("/").pop() + '">' + icon("download") + "<span>" + L(LIB_STR.downloadShort) + "</span></a>";
          }
          var card = document.createElement("article");
          card.className = "lib-card";
          card.setAttribute("data-cat", item.cat);
          card.setAttribute("data-lib-idx", idx);
          card.setAttribute("data-search", item.title + " " + item.ref + " " + item.desc + " " + item.titleEn + " " + item.refEn + " " + item.descEn + " " + LIB_CATS[item.cat].ar + " " + LIB_CATS[item.cat].en);
          card.innerHTML =
            '<div class="lib-top">' +
              '<span class="lib-badge cat">' + L(LIB_CATS[item.cat]) + "</span>" +
              '<span class="lib-badge ' + (paid ? "paid" : soon ? "soon" : "free") + '">' + (paid ? L(LIB_STR.paid) : soon ? L(LIB_STR.soon) : L(LIB_STR.free)) + "</span>" +
            "</div>" +
            "<h3>" + title + "</h3>" +
            '<div class="lib-ref">' + ref + "</div>" +
            "<p>" + L({ ar: item.desc, en: item.descEn }) + "</p>" +
            '<div class="lib-meta">' + L({ ar: item.meta, en: item.metaEn }) + "</div>" +
            '<div class="lib-actions">' + action + "</div>" +
            '<div class="share-row">' + shareRowHtml(title, libUrl) + "</div>";
          libGrid.appendChild(card);
        });
        applyLibFilter();
      }
      renderLibrary();

      /* أزرار مشاركة مقالات topics.html: تُبنى من نص عنوان المقال الحي
         (فيتغيّر مع تبديل اللغة) ومن رابط مباشر للمقال topics.html#id-العنوان. */
      function renderTopicShares(){
        Array.prototype.forEach.call(document.querySelectorAll(".share-row[data-share-anchor]"), function(row){
          var anchor = row.getAttribute("data-share-anchor");
          var h = document.getElementById(anchor);
          if (!h) return;
          var title = (h.textContent || "").trim();
          if (!title) return;
          row.innerHTML = shareRowHtml(title, SITE_URL + "topics.html#" + anchor);
        });
      }

      /* ============ عارض PDF داخل الصفحة ============
         السبب الجذري لمشكلة «الصفحة الأولى فقط»: العارض القديم كان يضع الملف
         داخل <iframe> بعنوان blob، ومتصفحات الجوال (سفاري iOS والويب‌فيو داخل
         التطبيقات) لا تعرض داخل الإطارات إلا الصفحة الأولى من أي PDF دون إمكانية
         التمرير لباقي الصفحات، رغم أن الملف نفسه كامل.
         الحل: مكتبة PDF.js ترسم كل صفحة من صفحات الملف على <canvas> داخل حاوية
         قابلة للتمرير، فتظهر الصفحات كلها على أي جهاز. والتنزيل يأخذ بايتات
         المستند الكاملة (getData) أو يجلب الملف كاملًا، لا الصفحة الأولى أبدًا. */
      var pdfModal = document.getElementById("pdfModal");
      var pdfFrame = document.getElementById("pdfFrame");
      var pdfPagesEl = document.getElementById("pdfPages");
      var pdfTitle = document.getElementById("pdfTitle");
      var pdfStatus = document.getElementById("pdfStatus");
      var pdfCount = document.getElementById("pdfCount");
      var pdfDownloadBtn = document.getElementById("pdfDownload");
      var pdfCloseBtn = document.getElementById("pdfClose");
      var pdfOpenNew = document.getElementById("pdfOpenNew");
      var pdfCurrent = null;
      var pdfDoc = null;
      var pdfZoom = 1;
      var pdfObserver = null;
      var pdfRenderToken = 0;

      if (window.pdfjsLib) {
        try { window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"; } catch (e) {}
      }

      function pdfPageLabel(num, total){
        return L(LIB_STR.pageOf).replace("{cur}", num).replace("{total}", total);
      }

      var pdfRenderedWidth = 0;

      function renderPdfPage(pageNum){
        if (!pdfDoc || !pdfPagesEl) return;
        var holder = pdfPagesEl.querySelector('[data-page="' + pageNum + '"]');
        if (!holder || holder.getAttribute("data-rendered") === "1") return;
        holder.setAttribute("data-rendered", "1");
        var token = pdfRenderToken;
        pdfDoc.getPage(pageNum).then(function(page){
          if (token !== pdfRenderToken || !pdfDoc) return;
          var containerW = Math.min(pdfPagesEl.clientWidth - 20, 880);
          if (containerW < 200) containerW = 200;
          pdfRenderedWidth = containerW;
          var base = page.getViewport({ scale: 1 });
          var cssW = containerW * pdfZoom;
          var scale = cssW / base.width;
          /* رسم فائق الدقة (Supersampling) — علاج مشكلة «الكلام المتقطع وهو مصغّر»:
             الرسم القديم كان بدقة حجم العرض نفسه مضروبًا في كثافة الشاشة بحد أقصى 2،
             فعلى الشاشات العادية (كثافة 1) تُرسم الصفحة بعرض 880 بكسل فقط، ووصلات
             الحروف العربية شعيرات رفيعة تخرج ببكسل واحد باهت فتنقطع وتتكسّر كلما
             صغُرت الصفحة على الشاشة. الحل: نرسم دائمًا بدقة عالية (2.5 ضعف حجم
             العرض على الأقل)، وعند التصغير نرفع الدقة أكثر بحيث لا تنخفض دقة الرسم
             أبدًا عن دقة العرض الكامل، ثم يُصغّر المتصفح الرسم بسلاسة فتبقى الحروف
             متصلة ومتماسكة وواضحة في كل مقاسات العرض. وسقف 3200 بكسل لعرض اللوحة
             يحمي ذاكرة الجهاز في الملفات الكبيرة. */
          var factor = Math.max(window.devicePixelRatio || 1, 2.5);
          if (pdfZoom < 1) factor = factor / pdfZoom;
          var renderScale = scale * factor;
          var maxCanvasW = 3200;
          if (base.width * renderScale > maxCanvasW) renderScale = maxCanvasW / base.width;
          var viewport = page.getViewport({ scale: renderScale });
          var canvas = document.createElement("canvas");
          /* إصلاح عرض العربية المعكوسة/المتقطعة في العارض:
             الصفحة كلها dir="rtl"، ولوحة الرسم ترث هذا الاتجاه، فسياق الرسم
             ثنائي الأبعاد يصبح direction:rtl و textAlign الافتراضي "start"
             يعني عندها الحافة اليمنى للحرف. و PDF.js يرسم كل حرف على حدة
             بـ fillText(حرف، x، y) مفترضًا أن x هي الحافة اليسرى للحرف،
             فينزاح كل حرف يسارًا بعرضه وتتبعثر الكلمات وتنفصل الحروف —
             وهذا ما كان يظهر في العارض رغم أن ملفات PDF نفسها سليمة.
             الحل: نجعل اللوحة ltr قبل إنشاء سياق الرسم، فيعود "start"
             إلى الحافة اليسرى وتُرسم الحروف في مواضعها الصحيحة. */
          canvas.setAttribute("dir", "ltr");
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          canvas.style.width = cssW + "px";
          canvas.style.height = Math.floor(cssW * base.height / base.width) + "px";
          holder.style.width = cssW + "px";
          holder.style.aspectRatio = base.width + " / " + base.height;
          var loading = holder.querySelector(".pg-loading");
          if (loading) loading.remove();
          holder.insertBefore(canvas, holder.firstChild);
          var ctx = canvas.getContext("2d");
          page.render({ canvasContext: ctx, viewport: viewport }).promise.catch(function(){
            holder.setAttribute("data-rendered", "0");
          });
        }).catch(function(){
          holder.setAttribute("data-rendered", "0");
        });
      }

      function buildPdfPages(doc){
        if (!pdfPagesEl) return;
        pdfPagesEl.innerHTML = "";
        var total = doc.numPages;
        for (var i = 1; i <= total; i++) {
          var holder = document.createElement("div");
          holder.className = "pdf-page";
          holder.setAttribute("data-page", i);
          holder.setAttribute("data-rendered", "0");
          holder.innerHTML = '<div class="pg-loading">' + pdfPageLabel(i, total) + "…</div>" +
            '<span class="pg-num">' + i + " / " + total + "</span>";
          pdfPagesEl.appendChild(holder);
        }
        /* اضبط نسبة أبعاد العناصر النائبة من الصفحة الأولى حتى لا يقفز التخطيط أثناء التمرير */
        doc.getPage(1).then(function(page){
          var vp = page.getViewport({ scale: 1 });
          var ratio = vp.width + " / " + vp.height;
          Array.prototype.forEach.call(pdfPagesEl.children, function(h){ h.style.aspectRatio = ratio; });
        }).catch(function(){});
        if (pdfObserver) pdfObserver.disconnect();
        if ("IntersectionObserver" in window) {
          pdfObserver = new IntersectionObserver(function(entries){
            entries.forEach(function(en){
              if (en.isIntersecting) renderPdfPage(parseInt(en.target.getAttribute("data-page"), 10));
            });
          }, { root: pdfPagesEl, rootMargin: "900px 0px" });
          Array.prototype.forEach.call(pdfPagesEl.children, function(h){ pdfObserver.observe(h); });
        }
        /* ارسم أول صفحات فورًا دون انتظار المراقب */
        for (var j = 1; j <= Math.min(3, total); j++) renderPdfPage(j);
        pdfPagesEl.scrollTop = 0;
      }

      function updatePdfCount(){
        if (!pdfCount || !pdfPagesEl) return;
        if (!pdfDoc) { pdfCount.textContent = ""; return; }
        var total = pdfDoc.numPages;
        /* قدّر الصفحة الحالية من موضع التمرير */
        var current = 1;
        var cRect = pdfPagesEl.getBoundingClientRect();
        var children = pdfPagesEl.children;
        for (var i = 0; i < children.length; i++) {
          if (children[i].getBoundingClientRect().top - cRect.top <= pdfPagesEl.clientHeight * 0.4) current = i + 1;
          else break;
        }
        pdfCount.textContent = pdfPageLabel(current, total) + " • " + total + " " + L(LIB_STR.pages);
      }

      var pdfScrollTick = false;
      if (pdfPagesEl) pdfPagesEl.addEventListener("scroll", function(){
        if (pdfScrollTick) return;
        pdfScrollTick = true;
        window.requestAnimationFrame(function(){ pdfScrollTick = false; updatePdfCount(); });
      });

      function showPdfFallback(item){
        if (!pdfPagesEl || !pdfFrame) return;
        /* بديل أخير: إطار بالرابط المباشر + تنبيه باستخدام الفتح الكامل/التنزيل */
        pdfPagesEl.innerHTML = "";
        pdfPagesEl.style.display = "none";
        pdfFrame.hidden = false;
        pdfFrame.src = item.pdf;
        pdfStatus.textContent = L(LIB_STR.loadError);
        pdfDownloadBtn.disabled = false;
      }

      function openPdf(item){
        if (!pdfModal) return;
        pdfCurrent = item;
        pdfDoc = null;
        pdfZoom = 1;
        pdfRenderToken++;
        pdfTitle.textContent = L({ ar: item.title, en: item.titleEn });
        document.getElementById("pdfDownloadLabel").textContent = L(LIB_STR.download);
        document.getElementById("pdfCloseLabel").textContent = L(LIB_STR.close);
        document.getElementById("pdfOpenNewLabel").textContent = L(LIB_STR.openNew);
        document.getElementById("pdfZoomInLabel").textContent = L(LIB_STR.zoomIn);
        document.getElementById("pdfZoomOutLabel").textContent = L(LIB_STR.zoomOut);
        pdfOpenNew.href = item.pdf;
        pdfStatus.textContent = L(LIB_STR.loading);
        pdfCount.textContent = "";
        pdfDownloadBtn.disabled = true;
        pdfFrame.hidden = true;
        pdfFrame.removeAttribute("src");
        pdfPagesEl.style.display = "";
        pdfPagesEl.innerHTML = "";
        pdfModal.hidden = false;
        document.body.style.overflow = "hidden";
        pdfCloseBtn.focus();

        if (!window.pdfjsLib) { showPdfFallback(item); return; }
        var token = pdfRenderToken;
        var loadingTask = window.pdfjsLib.getDocument({ url: item.pdf, disableFontFace: true, useSystemFonts: false });
        loadingTask.onProgress = function(prog){
          if (pdfCurrent !== item || token !== pdfRenderToken) return;
          if (prog && prog.total > 0) {
            pdfStatus.textContent = L(LIB_STR.loading) + " " + Math.round((prog.loaded / prog.total) * 100) + "%";
          }
        };
        loadingTask.promise.then(function(doc){
          if (pdfCurrent !== item || token !== pdfRenderToken) { doc.destroy(); return; }
          pdfDoc = doc;
          pdfDownloadBtn.disabled = false;
          pdfStatus.textContent = doc.numPages > 1
            ? L(LIB_STR.scrollHint).replace("{total}", doc.numPages)
            : "";
          buildPdfPages(doc);
          updatePdfCount();
        }).catch(function(){
          if (pdfCurrent !== item || token !== pdfRenderToken) return;
          showPdfFallback(item);
        });
      }

      function rerenderPdfPages(){
        if (!pdfDoc || !pdfPagesEl) return;
        pdfRenderToken++;
        Array.prototype.forEach.call(pdfPagesEl.children, function(h){
          h.setAttribute("data-rendered", "0");
          var old = h.querySelector("canvas");
          if (old) old.remove();
          if (!h.querySelector(".pg-loading")) {
            var d = document.createElement("div");
            d.className = "pg-loading";
            d.textContent = pdfPageLabel(parseInt(h.getAttribute("data-page"), 10), pdfDoc.numPages) + "…";
            h.insertBefore(d, h.firstChild);
          }
        });
        /* أعد رسم الصفحات القريبة من موضع التمرير الحالي */
        var cRect2 = pdfPagesEl.getBoundingClientRect();
        Array.prototype.forEach.call(pdfPagesEl.children, function(h){
          var top = h.getBoundingClientRect().top - cRect2.top;
          if (top > -pdfPagesEl.clientHeight && top < pdfPagesEl.clientHeight * 2) {
            renderPdfPage(parseInt(h.getAttribute("data-page"), 10));
          }
        });
        if (pdfObserver) {
          Array.prototype.forEach.call(pdfPagesEl.children, function(h){ pdfObserver.observe(h); });
        }
      }

      var __pdfZoomIn = document.getElementById("pdfZoomIn");
      if (__pdfZoomIn) __pdfZoomIn.addEventListener("click", function(){
        if (!pdfDoc) return;
        pdfZoom = Math.min(pdfZoom + 0.25, 2.5);
        rerenderPdfPages();
      });
      var __pdfZoomOut = document.getElementById("pdfZoomOut");
      if (__pdfZoomOut) __pdfZoomOut.addEventListener("click", function(){
        if (!pdfDoc) return;
        pdfZoom = Math.max(pdfZoom - 0.25, 0.5);
        rerenderPdfPages();
      });

      /* عند تغيّر حجم النافذة (تدوير الجوال أو تغيير مقاس النافذة) أعد رسم الصفحات
         بالدقة المناسبة للحجم الجديد، حتى لا تُمدَّد لوحة مرسومة بدقة صغيرة على
         مقاس أكبر فتعود الحروف متقطعة */
      var pdfResizeTimer = null;
      window.addEventListener("resize", function(){
        if (!pdfModal || pdfModal.hidden || !pdfDoc) return;
        if (pdfResizeTimer) clearTimeout(pdfResizeTimer);
        pdfResizeTimer = setTimeout(function(){
          var w = Math.min(pdfPagesEl.clientWidth - 20, 880);
          if (w >= 200 && Math.abs(w - pdfRenderedWidth) > 40) rerenderPdfPages();
        }, 250);
      });

      function closePdf(){
        if (!pdfModal) return;
        pdfModal.hidden = true;
        pdfRenderToken++;
        if (pdfObserver) { pdfObserver.disconnect(); pdfObserver = null; }
        if (pdfDoc) { pdfDoc.destroy(); pdfDoc = null; }
        pdfFrame.hidden = true;
        pdfFrame.removeAttribute("src");
        pdfPagesEl.innerHTML = "";
        pdfCurrent = null;
        document.body.style.overflow = "";
      }

      if (libGrid) libGrid.addEventListener("click", function(ev){
        var btn = ev.target.closest ? ev.target.closest("[data-pdf-open]") : null;
        if (!btn) return;
        var item = LIBRARY[parseInt(btn.getAttribute("data-pdf-open"), 10)];
        if (item && item.pdf) openPdf(item);
      });

      function triggerPdfDownload(blob, filename){
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.setTimeout(function(){ URL.revokeObjectURL(url); }, 4000);
      }

      if (pdfDownloadBtn) pdfDownloadBtn.addEventListener("click", function(){
        if (!pdfCurrent) return;
        var item = pdfCurrent;
        var filename = item.pdf.split("/").pop();
        pdfStatus.textContent = L(LIB_STR.preparing);
        pdfDownloadBtn.disabled = true;
        function done(){
          if (pdfCurrent === item) { pdfDownloadBtn.disabled = false; pdfStatus.textContent = ""; }
        }
        function fetchFull(){
          /* جلب الملف كاملًا من مساره عندنا ثم تنزيله بكل صفحاته */
          fetch(item.pdf).then(function(res){
            if (!res.ok) throw new Error("HTTP " + res.status);
            return res.blob();
          }).then(function(blob){
            triggerPdfDownload(new Blob([blob], { type: "application/pdf" }), filename);
            done();
          }).catch(function(){
            var a = document.createElement("a");
            a.href = item.pdf;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            a.remove();
            done();
          });
        }
        if (pdfDoc) {
          /* بايتات المستند المحمّل كاملة كما هي — تضمن كل الصفحات */
          pdfDoc.getData().then(function(data){
            triggerPdfDownload(new Blob([data], { type: "application/pdf" }), filename);
            done();
          }).catch(fetchFull);
        } else {
          fetchFull();
        }
      });
      if (pdfCloseBtn) pdfCloseBtn.addEventListener("click", closePdf);
      if (pdfModal) pdfModal.querySelector("[data-pdf-close]").addEventListener("click", closePdf);
      document.addEventListener("keydown", function(ev){
        if (ev.key === "Escape" && pdfModal && !pdfModal.hidden) closePdf();
      });

      Array.prototype.forEach.call(document.querySelectorAll("[data-lib-filter]"), function(btn){
        btn.addEventListener("click", function(){
          libFilter = btn.getAttribute("data-lib-filter");
          Array.prototype.forEach.call(document.querySelectorAll("[data-lib-filter]"), function(b){
            b.setAttribute("aria-pressed", b === btn ? "true" : "false");
          });
          applyLibFilter();
        });
      });
      var libDebounce;
      if (libSearchInput) libSearchInput.addEventListener("input", function(){
        clearTimeout(libDebounce);
        libDebounce = setTimeout(applyLibFilter, 160);
      });

      /* ============ البحث ============ */
      var searchInput = document.getElementById("siteSearch");
      var searchStatus = document.getElementById("searchStatus");
      var faqEmpty = document.getElementById("faqEmpty");

      function normalize(s){
        return (s || "")
          .replace(/[ً-ٰٟ]/g, "")
          .replace(/إ|أ|آ/g, "ا")
          .replace(/ة/g, "ه")
          .replace(/ى/g, "ي")
          .trim()
          .toLowerCase();
      }

      function applySearch(raw){
        if (!searchInput) return;
        var q = normalize(raw);
        var deptHits = [], faqHits = [], libHits = [];
        if (q) {
          DEPARTMENTS.forEach(function(d){
            var hay = normalize(d.name + " " + d.desc + " " + d.keys + " " + d.nameEn + " " + d.descEn + " " + d.keysEn);
            if (hay.indexOf(q) !== -1) deptHits.push(d);
          });
          FAQS.forEach(function(f){
            var hay = normalize(f.q + " " + f.a + " " + f.qEn + " " + f.aEn + " " + deptName(f.dept));
            if (hay.indexOf(q) !== -1) faqHits.push(f);
          });
          var lawKey = lawNameMatch(raw);
          LIBRARY.forEach(function(item){
            var hay = normalize(item.title + " " + item.ref + " " + item.desc + " " + item.titleEn + " " + item.refEn + " " + item.descEn);
            if (hay.indexOf(q) !== -1 || (lawKey && libRank(item, raw) <= 2)) libHits.push(item);
          });
          libHits = sortLibHits(libHits, raw);
        }
        var statusHtml = "";
        if (q !== "") {
          if (lang === "en") {
            statusHtml = "Results for &ldquo;<b>" + raw.replace(/</g, "&lt;") + "</b>&rdquo;: " +
              deptHits.length + " sections, " + faqHits.length + " FAQs and " + libHits.length + " library files.";
          } else {
            statusHtml = "نتائج البحث عن «<b>" + raw.replace(/</g, "&lt;") + "</b>»: " +
              deptHits.length + " قسم، و" + faqHits.length + " سؤال شائع، و" + libHits.length + " ملف في المكتبة.";
          }
        }
        if (searchStatus) searchStatus.innerHTML = statusHtml;
        var ss2 = document.getElementById("searchStatus2");
        if (ss2) ss2.innerHTML = statusHtml;
        var box = document.getElementById("searchResults");
        if (!box) return;
        var list = document.getElementById("searchResultsList");
        if (list) {
          list.innerHTML = "";
          if (!q) {
            box.classList.remove("show");
            return;
          }
          if (deptHits.length === 0 && faqHits.length === 0 && libHits.length === 0) {
            var none = document.createElement("p");
            none.textContent = lang === "en" ? "No results match your search." : "لا توجد نتائج مطابقة لبحثك.";
            list.appendChild(none);
          }
          function addGroup(label, hits, hrefFor, textFor){
            if (!hits.length) return;
            var g = document.createElement("div");
            g.className = "sr-group";
            var h = document.createElement("h3");
            h.textContent = label;
            g.appendChild(h);
            hits.forEach(function(item){
              var a = document.createElement("a");
              a.className = "sr-item";
              a.href = hrefFor(item);
              a.textContent = textFor(item);
              g.appendChild(a);
            });
            list.appendChild(g);
          }
          var libFirst = !!lawNameMatch(raw);
          function addLibGroup(){
            addGroup(lang === "en" ? "Library" : "المكتبة القانونية", libHits,
              function(item){ return "library.html?q=" + encodeURIComponent(lang === "en" ? item.titleEn : item.title); },
              function(item){ return lang === "en" ? item.titleEn : item.title; });
          }
          if (libFirst) addLibGroup();
          addGroup(lang === "en" ? "Sections" : "الأقسام", deptHits,
            function(d){ return "departments.html?q=" + encodeURIComponent(lang === "en" ? d.nameEn : d.name); },
            function(d){ return lang === "en" ? d.nameEn : d.name; });
          addGroup(lang === "en" ? "FAQs" : "الأسئلة الشائعة", faqHits,
            function(f){ return "faq.html?q=" + encodeURIComponent(lang === "en" ? f.qEn : f.q); },
            function(f){ return lang === "en" ? f.qEn : f.q; });
          if (!libFirst) addLibGroup();
        }
        box.classList.add("show");
      }

      function applyPageQuery(){
        var q = "";
        try { q = new URLSearchParams(window.location.search).get("q") || ""; } catch (e) { q = ""; }
        if (!q) return;
        var nq = normalize(q);
        function filterChildren(container, emptyEl){
          var visible = 0;
          Array.prototype.forEach.call(container.children, function(el){
            var hit = normalize(el.getAttribute("data-search") || el.textContent || "").indexOf(nq) !== -1;
            el.classList.toggle("hidden-by-search", !hit);
            if (hit) visible++;
          });
          if (emptyEl) emptyEl.classList.toggle("show", visible === 0);
        }
        if (deptGrid) filterChildren(deptGrid, null);
        if (faqList) filterChildren(faqList, faqEmpty);
        if (libGrid && libSearchInput) { libSearchInput.value = q; applyLibFilter(); }
        if (searchInput) { searchInput.value = q; applySearch(q); }
      }

      function setSearch(value){
        if (!searchInput) return;
        searchInput.value = value;
        applySearch(value);
      }

      var debounce;
      if (searchInput) {
        searchInput.addEventListener("input", function(){
          clearTimeout(debounce);
          debounce = setTimeout(function(){ applySearch(searchInput.value); }, 160);
        });
        var __searchBtn = document.getElementById("searchBtn");
        if (__searchBtn) __searchBtn.addEventListener("click", function(){ applySearch(searchInput.value); });
        var __clearSearch = document.getElementById("clearSearch");
        if (__clearSearch) __clearSearch.addEventListener("click", function(){ setSearch(""); searchInput.focus(); });
        var __clearSearch2 = document.getElementById("clearSearch2");
        if (__clearSearch2) __clearSearch2.addEventListener("click", function(){ setSearch(""); });
        Array.prototype.forEach.call(document.querySelectorAll(".chip"), function(chip){
          chip.addEventListener("click", function(){
            var qVal = lang === "en" ? (chip.getAttribute("data-q-en") || chip.getAttribute("data-q")) : chip.getAttribute("data-q");
            if (searchInput.value === qVal) {
              setSearch("");
              chip.setAttribute("aria-pressed", "false");
            } else {
              setSearch(qVal);
              Array.prototype.forEach.call(document.querySelectorAll(".chip"), function(c){ c.setAttribute("aria-pressed", "false"); });
              chip.setAttribute("aria-pressed", "true");
            }
          });
        });
      }

      /* ============ نموذج الاستشارة ============ */
      var form = document.getElementById("consultForm");
      var formOk = document.getElementById("formOk");
      var PHONE_INTL = "96551795131";
      var EMAIL = "info.iAbozaidLaw@gmail.com";
      var PHONE_DISPLAY = "+965 517 95131";

      /* إظهار الرقم والبريد عند الضغط على أيقونتيهما — مخفيان قبل ذلك */
      Array.prototype.forEach.call(document.querySelectorAll("[data-reveal]"), function(btn){
        btn.addEventListener("click", function(){
          var type = btn.getAttribute("data-reveal");
          var a = document.createElement("a");
          if (type === "phone") {
            a.href = "tel:+" + PHONE_INTL;
            a.setAttribute("dir", "ltr");
            a.textContent = PHONE_DISPLAY;
          } else {
            a.href = "mailto:" + EMAIL;
            a.textContent = EMAIL;
          }
          if (btn.classList.contains("rb-card")) {
            a.className = "big" + (type === "email" ? " mail" : "");
          }
          btn.replaceWith(a);
          a.focus();
        });
      });

      function buildMessage(){
        if (!document.getElementById("fName") || !document.getElementById("fPhone") || !document.getElementById("fMsg") || !deptSelect) return null;
        var name = document.getElementById("fName").value.trim();
        var phone = document.getElementById("fPhone").value.trim();
        var dept = deptSelect.value;
        var msg = document.getElementById("fMsg").value.trim();
        if (!name || !phone || !dept || !msg) return null;
        if (lang === "en") {
          var deptEn = dept;
          for (var i = 0; i < DEPARTMENTS.length; i++) if (DEPARTMENTS[i].name === dept) deptEn = DEPARTMENTS[i].nameEn;
          if (dept === "موضوع آخر") deptEn = "Another topic";
          return {
            text: "Consultation request — Alqanun Balkuwaiti website\n" +
                  "Name: " + name + "\n" +
                  "Phone: " + phone + "\n" +
                  "Section: " + deptEn + "\n" +
                  "Details:\n" + msg,
            subject: "Consultation request: " + deptEn + " — " + name
          };
        }
        return {
          text: "طلب استشارة — موقع القانون بالكويتي\n" +
                "الاسم: " + name + "\n" +
                "رقم الهاتف: " + phone + "\n" +
                "القسم: " + dept + "\n" +
                "تفاصيل الموضوع:\n" + msg,
          subject: "طلب استشارة: " + dept + " — " + name
        };
      }
      function validate(){
        if (!form) return false;
        if (!form.checkValidity()) {
          form.reportValidity();
          return false;
        }
        return true;
      }
      function showOk(text){
        if (!formOk) return;
        formOk.textContent = text;
        formOk.classList.add("show");
      }
      if (form) form.addEventListener("submit", function(e){
        e.preventDefault();
        if (!validate()) return;
        var data = buildMessage();
        if (!data) return;
        window.open("https://wa.me/" + PHONE_INTL + "?text=" + encodeURIComponent(data.text), "_blank", "noopener");
        showOk(lang === "en"
          ? "Your request has been prepared and opened in WhatsApp — review the message, then press Send inside WhatsApp to complete your request."
          : "تم تجهيز طلبك وفتحه في واتساب — راجع الرسالة ثم اضغط إرسال داخل واتساب لإتمام الطلب.");
      });
      var __sendMailBtn = document.getElementById("sendMail");
      if (__sendMailBtn) __sendMailBtn.addEventListener("click", function(){
        if (!validate()) return;
        var data = buildMessage();
        if (!data) return;
        window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(data.subject) + "&body=" + encodeURIComponent(data.text);
        showOk(lang === "en"
          ? "Your request has been prepared in your email app — review the message, then send it to complete your request."
          : "تم تجهيز طلبك في بريدك الإلكتروني — راجع الرسالة ثم أرسلها لإتمام الطلب.");
      });

      /* ============ صفحات منفصلة: كل قسم صفحة تُفتح من القائمة ============
         التنقّل بالهاش: كل رابط في القائمة يفتح صفحته الخاصة، والهيدر والفوتر ثابتان.
         صفحة «نتائج البحث» (#search) تعرض الأقسام والأسئلة وملفات المكتبة المطابقة معًا. */
      var ROUTE_LABEL = {
        home: "navHome", about: "navAbout", departments: "navDepts", latest: "navLatest", faq: "navFaq",
        library: "navLibrary", portal: "navPortal", follow: "navFollow", consult: "navConsult", search: "searchResultsTitle"
      };
      var PAGE = document.body.getAttribute("data-page") || "home";
      /* وصف كل صفحة (SEO) بالعربي والإنجليزي — يُبدَّل مع اللغة */
      var PAGE_META = { home:"metaDesc", about:"metaDescAbout", departments:"metaDescDepts",
        latest:"metaDescLatest", faq:"metaDescFaq", library:"metaDescLibrary",
        follow:"metaDescFollow", consult:"metaDescConsult", portal:"metaDescPortal" };
      function setSeoMeta(){
        if (typeof I18N === "undefined" || !I18N[lang]) return;
        var dict = I18N[lang];
        var desc = dict[PAGE_META[PAGE] || "metaDesc"] || dict.metaDesc;
        var m = document.querySelector('meta[name="description"]');
        if (m) m.setAttribute("content", desc);
        var og = document.querySelector('meta[property="og:description"]');
        if (og) og.setAttribute("content", desc);
        var tw = document.querySelector('meta[name="twitter:description"]');
        if (tw) tw.setAttribute("content", desc);
        var ogt = document.querySelector('meta[property="og:title"]');
        if (ogt) ogt.setAttribute("content", document.title);
        var twt = document.querySelector('meta[name="twitter:title"]');
        if (twt) twt.setAttribute("content", document.title);
        var ogl = document.querySelector('meta[property="og:locale"]');
        if (ogl) ogl.setAttribute("content", lang === "en" ? "en_US" : "ar_KW");
      }
      function setPageTitle(){
        if (typeof I18N === "undefined" || !I18N[lang]) return;
        var dict = I18N[lang];
        if (PAGE === "home") { document.title = dict.docTitle; }
        else {
          var lbl = dict[ROUTE_LABEL[PAGE]] || "";
          document.title = lbl + " — " + (lang === "en" ? "Alqanun Balkuwaiti" : "القانون بالكويتي");
        }
        setSeoMeta();
      }

      /* ============ اللغتان: عربي / English ============ */
      var I18N = {
        ar: {
          docTitle: "القانون بالكويتي — القانون الكويتي ببساطة",
          metaDesc: "القانون بالكويتي — القانون الكويتي ببساطة: معلومة قانونية يومية بنص المادة ورقم حكم التمييز، في كافة أقسام القانون الكويتي، مع إمكانية طلب استشارة.",
          metaDescAbout: "تعرّف على «القانون بالكويتي»: توعية قانونية مبسطة باللهجة الكويتية، معلومة قانونية يومية بنص المادة ورقم حكم التمييز. المحتوى توعية عامة وليس استشارة قانونية.",
          metaDescDepts: "أقسام القانون الكويتي: العمل، الأحوال الشخصية، الجزائي، المدني، الإيجارات، التقاضي، المرور، حماية المستهلك، التبرعات، الشيكات، العقود والديون — كل قسم بنص المادة وحكم التمييز.",
          metaDescLatest: "أحدث مواضيعنا في القانون الكويتي: مواد قانونية مبسطة باللهجة الكويتية مع نص المادة ورقم حكم التمييز، تُحدَّث يوميًا.",
          metaDescFaq: "الأسئلة الشائعة في القانون الكويتي: إجابات مبسطة عن قانون العمل والإيجارات والأحوال الشخصية والمرور وغيرها، بنص المادة وحكم التمييز.",
          metaDescLibrary: "المكتبة القانونية: ملفات القوانين والتشريعات الكويتية وتعديلاتها بصيغة PDF — الدستور وقانون العمل والمدني والجزائي وغيرها — للاطلاع والتنزيل مجانًا.",
          metaDescPortal: "بوابة القانون بالكويتي — مكتبة المذكرات والصيغ القانونية: مذكرات وصحف وحافظات وأحكام من واقع العمل القانوني في الكويت، منسقة ومتحققة، مع معاينة مجانية للصفحة الأولى والملف الكامل للمشتركين.",
          metaDescFollow: "تابع «القانون بالكويتي» على فيسبوك وتيك توك وإنستغرام: معلومة قانونية يومية بنص المادة ورقم حكم التمييز.",
          metaDescConsult: "اطلب استشارة قانونية من «القانون بالكويتي»: تواصل معنا عبر واتساب أو الهاتف أو البريد الإلكتروني، وسنرد عليك في أقرب وقت.",
          city: "مدينة الكويت",
          showPhone: "إظهار الرقم",
          showEmail: "إظهار البريد الإلكتروني",
          brandName: "القانون بالكويتي",
          navAria: "التنقل الرئيسي",
          brandSub: "محامٍ ومستشار قانوني",
          brandAria: "القانون بالكويتي — الرئيسية",
          navHome: "الرئيسية",
          navGroupAbout: "عن الموقع",
          navGroupContent: "المحتوى القانوني",
          navGroupLibrary: "المكتبة والتشريعات",
          navGroupServices: "الأدوات والخدمات",
          navMenu: "القائمة",
          navAbout: "نبذة",
          navDepts: "أقسام القانون",
          navLatest: "أحدث مواضيعنا",
          navFaq: "الأسئلة الشائعة",
          navFollow: "تابعنا",
          navDesign: "الهوية البصرية",
          navLibrary: "المكتبة القانونية",
          navTools: "الأدوات القانونية",
          navGuide: "دليلك القانوني",
          navCourts: "خريطة المحاكم والجهات",
          navDictionary: "قاموس المصطلحات القانونية",
          navQawaed: "مجموعة القواعد القانونية",
          navOfficialLinks: "الروابط الرسمية",
          navUpdates: "جديد التشريعات",
          navQuiz: "اختبر معلوماتك القانونية",
          navJudgments: "أحكام التمييز",
          navPortal: "بوابة القانون بالكويتي",
          navLogin: "تسجيل الدخول",
          navRegister: "مشترك جديد",
          libTitle: "المكتبة القانونية",
          libDesc: "ملفات القوانين والتشريعات الكويتية وتعديلاتها بصيغة PDF، وأحكام صدرت لنا — تُحدَّث المكتبة يوميًا بكل جديد، وكل ملف متاح للاطلاع بضغطة واحدة.",
          libFiltersAria: "تصنيفات المكتبة",
          libAll: "الكل",
          libCatLaws: "قوانين وتشريعات",
          libCatAmend: "تعديلات",
          libCatJudg: "أحكام صدرت لنا",
          libSearchPh: "ابحث في المكتبة: اسم قانون أو رقمه…",
          libSearchAria: "بحث في المكتبة القانونية",
          libEmpty: "لا توجد ملفات مطابقة لبحثك في هذا التصنيف.",
          libNote: "<strong>المجاني والمدفوع:</strong> الملفات المعلّمة بـ«مجاني» متاحة للاطلاع والتنزيل فورًا بضغطة واحدة. والملفات المعلّمة بـ«مدفوع» تُطلب عبر واتساب.",
          libNoteTitle: "المجاني والمدفوع:",
          libNoteFree: "الملفات المعلّمة بـ«مجاني» متاحة للاطلاع والتنزيل فورًا بضغطة واحدة.",
          libNotePaid: "الملفات المعلّمة بـ«مدفوع» تُطلب عبر واتساب.",
          navConsult: "اطلب استشارة",
          heroTitle: 'القانون الكويتي… <span class="gold">ببساطة</span><br />وباللهجة الكويتية',
          heroLede: "معلومة قانونية يومية مبسّطة، مدعومة بنص المادة ورقم حكم التمييز، في كافة أقسام القانون الكويتي — من قانون العمل والأحوال الشخصية إلى المرور والشيكات والعقود.",
          heroSlogan: "معلومة قانونية يومية… بنص المادة… ورقم حكم التمييز",
          heroCtaConsult: "اطلب استشارتك",
          heroCtaBrowse: "تصفّح أقسام القانون",
          statFb: "متابع على فيسبوك",
          statTt: "متابع على تيك توك",
          statVideos: "فيديو توعوي منشور",
          statDepts: "قسمًا من أقسام القانون",
          heroImgAlt: "رسم بخطوط ذهبية على خلفية كحلية: أبراج الكويت وأفق مدينة الكويت، وميزان عدالة فوق كتاب قانون مفتوح",
          aboutTitle: "نبذة عن القانون بالكويتي",
          aboutP1: "«القانون بالكويتي» منصة للتوعية القانونية، هدفها تبسيط القانون الكويتي وشرحه باللهجة الكويتية القريبة من الناس، حتى تصل المعلومة القانونية إلى الجميع بلغة سهلة وواضحة.",
          aboutP2: "ننشر معلومة قانونية يومية مدعومة بنص المادة ورقم حكم التمييز، في مختلف أقسام القانون الكويتي، عبر هذا الموقع وصفحاتنا على منصات التواصل.",
          aboutArea1: "قانون العمل",
          aboutArea2: "الأحوال الشخصية",
          aboutArea3: "القانون الجزائي",
          aboutArea4: "القانون المدني",
          aboutArea5: "الإيجارات",
          aboutArea6: "المرور",
          aboutArea7: "حماية المستهلك",
          aboutArea8: "وغيرها من الأقسام",
          aboutP3: "كل ما يُنشر هنا توعية قانونية عامة لزيادة المعرفة، وليس استشارة قانونية؛ فلكل حالة ظروفها الخاصة، ومن يحتاج رأيًا قانونيًا في موضوعه يمكنه طلب استشارة عبر قسم التواصل في الموقع.",
          searchTitle: "ابحث في الأسئلة والأقسام",
          searchResultsTitle: "نتائج البحث",
          searchDesc: "اكتب كلمة من موضوعك، وسنعرض لك الأسئلة والأقسام وملفات المكتبة المطابقة فورًا.",
          searchPh: "ابحث عن سؤال أو قسم قانوني…",
          searchAria: "بحث في الموقع",
          searchBtn: "بحث",
          clearBtn: "مسح البحث",
          quickLabel: "بحث سريع:",
          chipLabor: "قانون العمل",
          chipCheques: "الشيكات",
          chipRent: "الإيجارات",
          chipTraffic: "المرور",
          chipFamily: "الأحوال الشخصية",
          chipDebts: "الديون",
          deptTitle: "كافة أقسام القانون الكويتي",
          deptDesc: "اثنا عشر قسمًا نغطيها بالتوعية المبسطة ونستقبل فيها طلبات الاستشارة. اضغط أي قسم لعرض أسئلته الشائعة.",
          latestTitle: "أحدث مواضيعنا",
          latestDesc: "أحدث ما نشرناه على صفحاتنا من موضوعات قانونية مبسطة — بنص المادة وشرح بسيط باللهجة الكويتية.",
          dailyTitle: "من أحدث مواضيعنا: الوقوف في مواقف ذوي الإعاقة",
          dailyText: "تناولنا في أحد أحدث منشوراتنا حكم الوقوف في المواقف المخصصة لذوي الإعاقة، والعقوبة المقررة لها، ومتى يجوز الصلح فيها — بأسلوب سؤال وجواب مبسط كما عودناكم.",
          dailyRef1: "بنص المادة",
          dailyRef2: "ورقم حكم التمييز",
          dailyRef3: "قانون المرور",
          art61Title: "المادة 61 من قانون العمل في القطاع الأهلي — دفع الأجور أثناء الإغلاق",
          art61Text: "يلتزم صاحب العمل بدفع أجور عماله خلال فترة الإغلاق إذا تعمد إغلاق المنشأة لإجبار العمال على الرضوخ والإذعان لمطالبه، كما يلتزم بدفع أجور عماله طوال فترة تعطيل المنشأة كليًا أو جزئيًا لأي سبب آخر لا دخل للعمال فيه، طالما رغب صاحب العمل في استمرار عملهم لديه.",
          art61Simple: "<strong>ببساطة:</strong> إذا كان الإغلاق متعمدًا من صاحب العمل للضغط على العمال، أو كان تعطيل المنشأة كليًا أو جزئيًا لسبب لا دخل للعمال فيه، وصاحب العمل يرغب في استمرار عملهم لديه — فهو ملزم بدفع أجورهم كاملة طوال فترة الإغلاق أو التعطيل. وهي مادة مستحدثة في القانون رقم 6 لسنة 2010، ولم يكن لها وجود في قانون العمل القديم.",
          art61Ref1: "القانون رقم 6 لسنة 2010",
          art61Ref2: "قانون العمل في القطاع الأهلي",
          art61Ref3: "نص المادة 61",
          art77Title: "المادة 77 من قانون العمل — إجازة الوفاة والعدة",
          art77Text: "للعامل في حالة وفاة أحد أقاربه من الدرجة الأولى أو الثانية الحق في إجازة بأجر كامل مدتها ثلاثة أيام. وللمرأة العاملة المسلمة التي يتوفى زوجها الحق في إجازة عدة بأجر كامل لمدة أربعة أشهر وعشرة أيام من تاريخ الوفاة، على ألا تمارس أي عمل لدى الغير طوال فترة الإجازة وتنظم شروط منح هذه الإجازة بقرار من الوزير. وتمنح المرأة العاملة غير المسلمة المتوفى عنها زوجها إجازة لمدة واحد وعشرين يوما مدفوعة الراتب.",
          art77Simple: "<strong>ببساطة:</strong> إذا توفي قريب لك من الدرجة الأولى أو الثانية لك 3 أيام إجازة بأجر كامل. وإذا توفي زوج العاملة المسلمة فلها إجازة عدة 4 أشهر و10 أيام بأجر كامل بشرط ألا تعمل لدى الغير خلالها، أما غير المسلمة فلها 21 يومًا.",
          art77Ref1: "القانون رقم 6 لسنة 2010",
          art77Ref2: "قانون العمل في القطاع الأهلي",
          art77Ref3: "نص المادة 77",
          art76Title: "المادة 76 من قانون العمل — إجازة الحج",
          art76Text: "للعامل الذي أمضى سنتين متصلتين في خدمة صاحب العمل الحق في إجازة مدفوعة الأجر مدتها واحد وعشرون يوما لأداء فريضة الحج شريطة ألا يكون قد أدى الفريضة قبل ذلك.",
          art76Simple: "<strong>ببساطة:</strong> إذا كملت سنتين متصلتين عند نفس صاحب العمل وما حجيت من قبل، لك إجازة حج 21 يوم مدفوعة الأجر، مرة واحدة طول خدمتك.",
          art76Ref1: "القانون رقم 6 لسنة 2010",
          art76Ref2: "قانون العمل في القطاع الأهلي",
          art76Ref3: "نص المادة 76",
          art68Title: "المادة 68 من قانون العمل — الإجازات الرسمية والعمل فيها",
          art68Text: "الإجازات الرسمية المقررة للعامل بأجر كامل هي: يوم رأس السنة الهجرية يوم واحد. يوم الإسراء والمعراج يوم واحد. عيد الفطر السعيد ثلاثة أيام. وقفة عيد الأضحى المبارك يوم واحد. عيد الأضحى المبارك ثلاثة أيام. المولد النبوي الشريف يوم واحد. اليوم الوطني 25 فبراير يوم واحد. يوم التحرير 26 فبراير يوم واحد. يوم رأس السنة الميلادية يوم واحد. وإذا استدعت ظروف العمل تشغيل العامل في أحد هذه الأيام قرر له أجر مضاعف عنه مع تعويضه بيوم بديل.",
          art68Simple: "<strong>ببساطة:</strong> الإجازات الرسمية مدفوعة الأجر: رأس السنة الهجرية، الإسراء والمعراج، عيد الفطر 3 أيام، وقفة عيد الأضحى، عيد الأضحى 3 أيام، المولد النبوي، اليوم الوطني، يوم التحرير، رأس السنة الميلادية. وإذا شغّلك صاحب العمل في أحد هذه الأيام، لك أجر مضاعف عن ذلك اليوم مع يوم بديل.",
          art68Ref1: "القانون رقم 6 لسنة 2010",
          art68Ref2: "قانون العمل في القطاع الأهلي",
          art68Ref3: "نص المادة 68",
          art827Title: "المادتان 8 و27 من قانون إقامة الأجانب — الإبلاغ عن نزلاء الشقق المفروشة خلال 24 ساعة",
          art827Text: "نص المادة 8: «يجب على مديري الفنادق والمساكن المفروشة المعدة للإيجار إبلاغ الجهة المختصة في وزارة الداخلية عن الأجانب الذين ينزلون في منشآتهم أو يغادرونها خلال أربعة وعشرين ساعة من وقت نزولهم أو مغادرتهم، وأن يحتفظوا بالدفاتر والسجلات المتعلقة بإقامتهم فيها.»",
          art827Penalty: "العقوبة (المادة 27): «ويعاقب بالحبس مدة لا تزيد على ثلاثة أشهر والغرامة التي لا تقل عن 200 دينار ولا تزيد على 400 دينار أو بإحدى هاتين العقوبتين، كل من يخالف أحكام أي من المواد (5)، (7 فقرة 2)، (8) من هذا المرسوم بقانون.»",
          art827Simple: "<strong>ببساطة:</strong> إذا تدير شققًا مفروشة للإيجار، لازم تبلغ الداخلية عن أي أجنبي ينزل عندك أو يغادر خلال 24 ساعة، وتحتفظ بالسجلات. والمخالفة عقوبتها حبس لحد 3 أشهر وغرامة من 200 إلى 400 دينار.",
          art827Ref1: "المرسوم بقانون رقم 114 لسنة 2024",
          art827Ref2: "قانون إقامة الأجانب",
          art827Ref3: "نص المادتين 8 و27",
          art2Title: "المادة 2 من قانون مكافحة جرائم تقنية المعلومات — الدخول غير المشروع",
          art2Text: "يعاقب بالحبس مدة لا تجاوز ستة أشهر وبغرامة لا تقل عن خمسمائة دينار ولا تجاوز ألفي دينار أو بإحدى هاتين العقوبتين، كل من ارتكب دخولا غير مشروع إلى جهاز حاسب آلي أو إلى نظامه أو إلى نظام معالجة إلكترونية للبيانات أو إلى نظام إلكتروني مؤتمت أو إلى شبكة معلوماتية. فإذا ترتب على هذا الدخول إلغاء أو حذف أو إتلاف أو تدمير أو إفشاء أو تغيير أو إعادة نشر بيانات أو معلومات، فتكون العقوبة الحبس مدة لا تجاوز سنتين والغرامة التي لا تقل عن ألفي دينار ولا تجاوز خمسة آلاف دينار أو بإحدى هاتين العقوبتين. فإذا كانت تلك البيانات أو المعلومات شخصية فتكون العقوبة الحبس مدة لا تجاوز ثلاث سنوات والغرامة التي لا تقل عن ثلاثة آلاف دينار ولا تجاوز عشرة آلاف دينار أو بإحدى هاتين العقوبتين. ويعاقب بالحبس مدة لا تجاوز خمس سنوات وبغرامة لا تقل عن ثلاثة آلاف دينار ولا تجاوز عشرين ألف دينار أو بإحدى هاتين العقوبتين، كل من ارتكب أيا من الجرائم المنصوص عليها أعلاه أو سهل ذلك للغير وكان ذلك أثناء أو بسبب تأدية وظيفته.",
          art2Def: "<strong>تعريف الدخول غير المشروع (المادة 1):</strong> النفاذ المتعمد غير المشروع لأجهزة وأنظمة الحاسب الآلي أو لنظام معلوماتي أو شبكة معلوماتية أو موقع إلكتروني من خلال اختراق وسائل وإجراءات الحماية لها بشكل جزئي أو كلي لأي غرض كان بدون تفويض في ذلك أو بالتجاوز للتفويض الممنوح.",
          art2Simple: "<strong>ببساطة:</strong> فتحت جوال أحد بدون إذنه؟ هذه جريمة اسمها «الدخول غير المشروع»: حبس لحد 6 أشهر وغرامة من 500 إلى 2000 دينار، وتتشدد العقوبة إذا حذفت أو نشرت بيانات، أو كانت البيانات شخصية، أو استغليت وظيفتك.",
          art2Ref1: "القانون رقم 63 لسنة 2015",
          art2Ref2: "مكافحة جرائم تقنية المعلومات",
          art2Ref3: "نص المادة 2",
          art12Title: "المادة 12 من لائحة إدارة النفايات البلدية — السيارة المعطلة في الشارع",
          art12Text: "يحظر على أصحاب المركبات المهملة والمعطوبة والقوارب البحرية والبيوت والشاليهات الجاهزة والمتنقلة وما شابهها تركها في الشوارع وعلى الأرصفة وفي الساحات والميادين العامة المفتوحة.",
          art12Simple: "<strong>ببساطة:</strong> ما يصير تترك سيارتك المعطلة بالشارع؛ البلدية تلصق عليها ملصق وتمهلك 48 ساعة قبل سحبها — وهذه المهلة من شرح المنشور نفسه.",
          art12Ref1: "القرار الوزاري 354 لسنة 2023",
          art12Ref2: "لائحة إدارة النفايات البلدية والنظافة العامة",
          art12Ref3: "نص المادة 12",
          art21Title: "المادة 21 من قانون تنظيم العمل الخيري — الترخيص أولًا قبل جمع التبرعات",
          art21Text: "يحظر على الأشخاص إقامة حملات جمع التبرعات إلا بعد الحصول على ترخيص، ويستثنى من ذلك الأشخاص الاعتبارية الحكومية، مع موافقة وزارة الخارجية في حال كانت تلك الحملات لتمويل أنشطة العمل الخيري والإنساني خارج الدولة.",
          art21Simple: "<strong>ببساطة:</strong> ما يصير تجمع تبرعات — حتى لو النية طيبة وحتى لو عن طريق السوشيال ميديا — إلا بعد ما تأخذ ترخيصًا من المركز الوطني للعمل الخيري والإنساني. الجهات الحكومية مستثناة، وحملات الخارج تحتاج موافقة وزارة الخارجية.",
          art21Ref1: "المرسوم بقانون رقم 87 لسنة 2026",
          art21Ref2: "قانون تنظيم العمل الخيري والإنساني",
          art21Ref3: "نص المادة 21",
          art13Title: "المادة 13 من قانون حماية المستهلك — التخفيضات لازم تكون بترخيص",
          art13Text: "على المزود عند عرض السلع وضع السعر على كل سلعة بشكل واضح ومباشر، ويقع هذا الالتزام على مقدم الخدمة ببيان مقابل الخدمة التي يقدمها للمستهلك. ولا يجوز بأي حال من الأحوال إجراء أية تخفيضات مؤقتة أو عروض خاصة على أسعار السلع المعروضة للجمهور إلا بترخيص من وزارة التجارة والصناعة. ويحظر بث أي إعلانات تجارية عن هذه التخفيضات أو العروض الخاصة بغير الترخيص المشار إليه في الفقرة السابقة وبصورة مضللة للمستهلك أو على وجه ينافي الحقيقة، وتوضح اللائحة التنفيذية الإجراءات المنظمة لفترة العروض المجانية والتخفيضات.",
          art13Simple: "<strong>ببساطة:</strong> التاجر لازم يحط السعر واضحًا على كل سلعة، وما يسوي تخفيضات أو عروضًا خاصة إلا بترخيص من وزارة التجارة والصناعة، وما يعلن عنها بصورة مضللة أو مخالفة للحقيقة. وإذا شكيت أن السعر قبل التخفيض مو حقيقي، تقدر تبلغ إدارة حماية المستهلك.",
          art13Ref1: "القانون رقم 39 لسنة 2014",
          art13Ref2: "قانون حماية المستهلك",
          art13Ref3: "نص المادة 13",
          art19Title: "المادة 19 من قانون إقامة الأجانب — لا تشغيل خارج غرض الاستقدام ولا منع للمستحقات",
          art19Text: "يحظر على صاحب العمل أو مستقدم الأجنبي تشغيله في غير غرض استقدامه، أو تمكينه أو تسهيل عمله لدى الغير من دون ترخيص من وزارة الداخلية أو الامتناع دون وجه حق عن سداد مستحقاته. ويحظر على الأجنبي العمل لدى الغير من دون إذن من جهة عمله الحكومية أو من الجهات المختصة. وفي جميع الأحوال، يحظر على الغير إيواء أو استخدام الأجنبي سواء كانت إقامته سارية أو منتهية، كما يحظر عليه إسكانه إذا لم تكن له إقامة صالحة في البلاد.",
          art19Simple: "<strong>ببساطة:</strong> صاحب العمل ما يقدر يشغّلك بغير الشغل اللي جابك عشانه، ولا يخليك تشتغل عند غيره بدون ترخيص، ولا يمتنع عن دفع مستحقاتك بدون وجه حق. وأنت كعامل ما تشتغل عند غير كفيلك بدون إذن.",
          art19Ref1: "المرسوم بقانون رقم 114 لسنة 2024",
          art19Ref2: "قانون إقامة الأجانب",
          art19Ref3: "نص المادة 19",
          art41Title: "المادة 41 من قانون العمل — الفصل دون إخطار أو تعويض",
          art41Text: "مع مراعاة أحكام المادة (37) من هذا القانون: أ- لصاحب العمل أن يفصل العامل دون إخطار أو تعويض أو مكافأة إذا ارتكب العامل أحد الأفعال الآتية: 1- إذا ارتكب العامل خطأ نتجت عنه خسارة جسيمة لصاحب العمل. 2- إذا ثبت أن العامل قد حصل على العمل نتيجة غش أو تدليس. 3- إذا أفشى العامل الأسرار الخاصة بالمنشأة مما تسبب أو كان من شأنه أن يتسبب بخسارة محققة لها. ب- لصاحب العمل فصل العامل في إحدى الحالات الآتية: 1- إذا حكم عليه نهائيا بجريمة ماسة بالشرف أو الأمانة أو الأخلاق. 2- إذا ارتكب عملا مخلا بالآداب العامة في مكان العمل. 3- إذا وقع منه اعتداء على أحد زملائه أو على صاحب العمل أو من ينوب عنه أثناء العمل أو بسببه. 4- إذا أخل أو قصر في أي من الالتزامات المفروضة عليه بنصوص العقد وأحكام هذا القانون. 5- إذا ثبتت مخالفته المتكررة لتعليمات صاحب العمل. وفي هذه الحالات لا يترتب على قرار الفصل حرمان العامل من مكافأة نهاية الخدمة. ج- للعامل المفصول لإحدى الحالات المذكورة في هذه المادة حق الطعن في قرار الفصل أمام الدائرة العمالية المختصة وذلك وفقا للإجراءات المنصوص عليها في هذا القانون وإذا ثبت بموجب حكم نهائي أن صاحب العمل قد تعسف في فصله للعامل استحق الأخير مكافأة نهاية الخدمة وتعويضا عما لحقه من أضرار مادية وأدبية. وفي جميع الأحوال يجب أن يبلغ صاحب العمل الوزارة بقرار الفصل وأسبابه وتتولى الوزارة إبلاغ جهاز إعادة هيكلة القوى العاملة.",
          art41Simple: "<strong>ببساطة:</strong> المادة 41 تقسّم الفصل دون إخطار لفئتين: الفقرة (أ) — خطأ نتجت عنه خسارة جسيمة لصاحب العمل، أو الحصول على العمل بالغش والتدليس، أو إفشاء أسرار المنشأة — وفيها يُفصل العامل دون إخطار أو تعويض أو مكافأة نهاية خدمة. والفقرة (ب) — حكم نهائي بجريمة ماسة بالشرف، أو عمل مخل بالآداب في مكان العمل، أو اعتداء على زميل أو صاحب العمل، أو إخلال بالالتزامات، أو مخالفة متكررة للتعليمات — وفيها يُفصل دون إخطار لكنه يحتفظ بمكافأة نهاية الخدمة. ولصحة الفصل لازم تُراعى إجراءات المادة 37، وللعامل المفصول حق الطعن أمام الدائرة العمالية، وإذا ثبت أن الفصل تعسفي استحق المكافأة وتعويضًا عن الأضرار المادية والأدبية.",
          art41Ref1: "القانون رقم 6 لسنة 2010",
          art41Ref2: "قانون العمل في القطاع الأهلي",
          art41Ref3: "نص المادة 41",
          art91Title: "المادة 91 من قانون العمل — نفقات علاج إصابة العمل على صاحب العمل",
          art91Text: "مع عدم الإخلال بأحكام القانون رقم (1) لسنة 1999 في شأن التأمين الصحي على الأجانب وفرض رسوم مقابل الخدمات الصحية يتحمل صاحب العمل نفقات علاج العامل المصاب من إصابات العمل وأمراض المهنة بأحد المستشفيات الحكومية أو دور العلاج الأهلية التي يحددها بما في ذلك قيمة الأدوية ومصروفات الانتقال ويحدد الطبيب المعالج في تقريره فترة العلاج ونسبة العجز المتخلف عن الإصابة ومدى قدرة العامل على الاستمرار في مباشرة العمل. ويجوز لكل من العامل وصاحب العمل، بطلب يقدم للإدارة المختصة، الاعتراض على التقرير الطبي خلال شهر من تاريخ العلم به أمام لجنة التحكيم الطبي بوزارة الصحة.",
          art91Simple: "<strong>ببساطة:</strong> إذا انصبت أثناء شغلك أو صار لك مرض مهنة، صاحب العمل يتحمل نفقات علاجك كاملة — الأدوية ومصروفات الانتقال — في مستشفى حكومي أو منشأة علاجية يحددها، وهذا الالتزام عليه حتى لو ما كنت مؤمّنًا عليك. والطبيب المعالج يحدد في تقريره مدة العلاج ونسبة العجز وقدرتك على الاستمرار بالعمل، ولك ولصاحب العمل الاعتراض على التقرير خلال شهر أمام لجنة التحكيم الطبي بوزارة الصحة. وانتبه: المادة 93 تعطيك أجرك كاملًا طوال فترة العلاج، وإذا زادت على 6 أشهر فنصف الأجر حتى الشفاء أو ثبوت العاهة أو الوفاة.",
          art91Ref1: "القانون رقم 6 لسنة 2010",
          art91Ref2: "قانون العمل في القطاع الأهلي",
          art91Ref3: "نص المادة 91",
          art56envTitle: "التدخين في الأماكن العامة المغلقة — المادتان 56 و138 من قانون حماية البيئة",
          art56envText: "المادة 56: يحظر التدخين في الأماكن العامة المغلقة وشبه المغلقة ووسائل النقل العام، إلا في الأماكن المخصصة لذلك وفق اللائحة التنفيذية. وعلى جميع الجهات اتخاذ كافة التدابير اللازمة لمنع التدخين في هذه الأماكن بما يضمن عدم الإضرار بالغير. والعقوبة (المادة 138): غرامة لا تقل عن 50 دينارًا ولا تزيد على 100 دينار لمن يخالف حظر التدخين، أما مدير المنشأة أو المسؤول عن إدارتها فتُفرض عليه غرامة لا تقل عن 1000 دينار ولا تزيد على 5000 دينار إذا سمح بالتدخين فيها.",
          art56envSimple: "<strong>ببساطة:</strong> سيجارة في المول أو أي مكان عام مغلق؟ المدخن نفسه غرامته من 50 إلى 100 دينار، ومدير المنشأة أو المسؤول عن إدارتها اللي يسمح بالتدخين فيها غرامته من 1,000 إلى 5,000 دينار. والتدخين مسموح بس في الأماكن المخصصة لذلك وفق اللائحة التنفيذية.",
          art56envRef1: "القانون رقم 42 لسنة 2014",
          art56envRef2: "قانون حماية البيئة",
          art56envRef3: "نص المادتين 56 و138",
          art14cTitle: "المادة 14 من قانون حماية المستهلك — السلعة المعيبة تُرجع أو تُبدل أو تُصلح مجانًا",
          art14cText: "يلتزم المزود بإرجاع السلعة مع رد قيمتها أو إبدالها أو إصلاحها بدون مقابل في حال اكتشاف عيب فيها أو كانت غير مطابقة للمواصفات القياسية المقررة أو الغرض الذي تم التعاقد عليها لأجله وذلك خلال المدة المحددة وفقا لشروط الضمان المعلنة من التاجر أو المدة التي جرى العرف عليها. ولا تطبق أحكام هذا النص على السلع الاستهلاكية القابلة للتلف السريع، والسلع التي تصنع بناء على مواصفات حددها المستهلك، والكتب والصحف والمجلات، وبرامج المعلوماتية وما يماثلها، وذلك وفقا لما تنظمه اللائحة التنفيذية لهذا القانون.",
          art14cSimple: "<strong>ببساطة:</strong> اشتريت سلعة وطلع فيها عيب أو ما طابقت المواصفات أو الغرض اللي اشتريتها عشانه؟ المزوّد ملزم يرجّعها لك مع رد قيمتها، أو يبدّلها، أو يصلّحها بدون مقابل — خلال مدة الضمان المعلنة من التاجر أو المدة اللي جرى عليها العرف. وما يسري هالحكم على السلع سريعة التلف، ولا اللي انصنعت بمواصفات حددتها أنت، ولا الكتب والصحف والمجلات وبرامج المعلوماتية. وانتبه: المادة 10 تعطيك 14 يومًا من استلام أي سلعة لترجيعها.",
          art14cRef1: "القانون رقم 39 لسنة 2014",
          art14cRef2: "قانون حماية المستهلك",
          art14cRef3: "نص المادة 14",
          art237Title: "المادة 237 من قانون الجزاء — الشيك بدون رصيد: حبس حتى 3 سنوات وغرامة حتى 500 دينار",
          art237Text: "يعاقب بالحبس مدة لا تزيد على ثلاث سنوات وبغرامة لا تجاوز خمسمائة دينار أو بإحدى هاتين العقوبتين من أقدم بسوء نية على ارتكاب أحد الأفعال الآتية: إذا أصدر شيكا ليس له مقابل وفاء قائم وقابل للتصرف. إذا استرد بعد إصدار الشيك كل المقابل أو بعضه بحيث لا يفي الباقي بقيمته. إذا أمر المسحوب عليه بعدم صرف الشيك. إذا تعمد تحرير الشيك أو التوقيع عليه بصورة تمنع صرفه. إذا ظهر لغيره شيكا أو سلمه شيكا مستحق الدفع لحامله وهو يعلم أنه ليس له مقابل يفي بكامل قيمته أو أنه غير قابل للصرف.",
          art237Simple: "<strong>ببساطة:</strong> الشيك بدون رصيد جريمة — بس بشرط سوء النية: إصدار شيك بدون مقابل وفاء، أو سحب الرصيد بعد إصداره، أو الأمر بعدم صرفه، أو تحريره بصورة تمنع صرفه، أو تداوله مع العلم بعدم كفاية الرصيد. والعقوبة حبس حتى 3 سنوات وغرامة حتى 500 دينار أو إحدى العقوبتين. وانتبه: الدعوى الجزائية ما تُرفع إلا بشكوى من المجني عليه للنيابة العامة خلال 4 أشهر من التاريخ المكتوب على الشيك إذا كان مسحوبًا في الكويت (المادة 237 مكررًا أ)، ويجوز للمحكمة إعفاء الجاني من العقوبة إذا أوفى بقيمة الشيك قبل صدور الحكم النهائي.",
          art237Ref1: "القانون رقم 16 لسنة 1960",
          art237Ref2: "قانون الجزاء",
          art237Ref3: "نص المادة 237",
          art15cTitle: "المادة 15 من قانون حماية المستهلك — الفاتورة بالعربي حقك",
          art15cText: "يلتزم المزود بأن يقدم للمستهلك فاتورة مكتوبة باللغة العربية على الأقل تثبت التعامل أو التعاقد معه على المنتج، متضمنة بصفة خاصة تاريخ التعامل أو التعاقد وثمن المنتج ومواصفاته ومنشأه وطبيعته ونوعيته وكميته، وأية بيانات أخرى تحددها اللائحة التنفيذية لهذا القانون.",
          art15cSimple: "<strong>ببساطة:</strong> إذا اشتريت أي سلعة لازم يعطونك فاتورة مكتوبة بالعربي على الأقل، وفيها تاريخ الشراء وثمن المنتج ومواصفاته ومنشأه وطبيعته ونوعيته وكميته. الفاتورة هي إثباتك إذا طلع بالمنتج عيب أو احتجت ترجّعه أو تشتكي — لا تطلع من المحل بدونها.",
          art15cRef1: "القانون رقم 39 لسنة 2014",
          art15cRef2: "قانون حماية المستهلك",
          art15cRef3: "نص المادة 15",
          art43Title: "المادة 43 من قانون العمل — حبس العامل: متى يجوز إنهاء عقده ومتى يُرد له أجره",
          art43Text: "إذا حبس العامل بسبب اتهام صاحب العمل له حبسا احتياطيا أو تنفيذا لحكم قضائي غير نهائي، اعتبر موقوفا عن العمل ولا يجوز لصاحب العمل إنهاء عقده إلا إذا أدين بحكم نهائي. وإذا صدر حكم ببراءته من التهمة أو التهم التي أسندها إليه صاحب العمل التزم هذا الأخير بصرف أجره عن مدة وقفه، مع تعويضه تعويضا عادلا تقدره المحكمة.",
          art43Simple: "<strong>ببساطة:</strong> إذا انحبس العامل احتياطيًا أو تنفيذًا لحكم غير نهائي بسبب اتهام صاحب العمل له، يُعتبر موقوفًا عن العمل ويستمر عقده قائمًا — ما يجوز لصاحب العمل ينهي عقده إلا إذا أُدين بحكم نهائي. وإذا طلع بريء، صاحب العمل ملزم يصرف له أجره عن مدة وقفه مع تعويض عادل تقدره المحكمة. وانتبه: هذه المادة تتكلم عن الحبس بسبب اتهام صاحب العمل له، مو عن أي حبس.",
          art43Ref1: "القانون رقم 6 لسنة 2010",
          art43Ref2: "قانون العمل في القطاع الأهلي",
          art43Ref3: "نص المادة 43",
          art16cTitle: "المادة 16 من قانون حماية المستهلك — المنتج الخطر: الإبلاغ خلال 7 أيام والاستدعاء فورًا",
          art16cText: "يلتزم المزود خلال مدة أقصاها سبعة أيام من اكتشافه أو علمه بوجود عيب في سلعة أو منتج أن يبلغ اللجنة عن هذا العيب وأضراره المحتملة، فإذا كان يترتب عليه إضرار بصحة أو سلامة المستهلك يلتزم المزود بإبلاغ اللجنة بهذا العيب فور اكتشافه أو علمه به وأن يعلن توقفه عن إنتاجه أو التعامل عليه واستدعاءه بكل سبل الإعلان الممكنة مع تحذير المستهلكين من استخدام السلعة المعيبة. وفي هذه الأحوال يلتزم المورد - بناء على طلب المستهلك - بإبدال المنتج أو إصلاح العيب إذا كانت السلعة أو المنتج قابلة لذلك أو إرجاعها مع رد قيمتها للمستهلك دون أي تكلفة إضافية وتعويضه - إذا اقتضى الأمر - حال إصابته بأضرار ناشئة عن الاستخدام. فإذا حدث خلاف في تطبيق الفقرتين السابقتين يحال الأمر إلى اللجنة لتصدر قرارا ملزما في هذا الشأن وفقا للإجراءات المبينة في اللائحة التنفيذية لهذا القانون.",
          art16cSimple: "<strong>ببساطة:</strong> إذا اكتشف المزوّد عيبًا في سلعة أو منتج لازم يبلّغ اللجنة الوطنية لحماية المستهلك خلال 7 أيام كحد أقصى، وإذا كان العيب يضر بصحة المستهلك أو سلامته فالإبلاغ يكون فورًا، مع إعلان توقفه عن إنتاجه والتعامل عليه واستدعائه وتحذير المستهلكين. وأنت كمستهلك تقدر تطلب إبدال المنتج أو إصلاحه إذا كان قابلًا لذلك، أو إرجاعه مع رد قيمته بدون أي تكلفة إضافية، مع التعويض إذا أصبت بأضرار من الاستخدام.",
          art16cRef1: "القانون رقم 39 لسنة 2014",
          art16cRef2: "قانون حماية المستهلك",
          art16cRef3: "نص المادة 16",
          art59Title: "المادة 59 من قانون العمل — لا يجوز استقطاع أكثر من 10% من أجرك لدين صاحب العمل",
          art59Text: "أ- لا يجوز استقطاع أكثر من 10 في المئة من أجر العامل وفاء لديون أو قروض مستحقة لصاحب العمل ولا يتقاضى الأخير عنها أية فائدة. ب- لا يجوز الحجز على الأجر المستحق للعامل أو النزول عنه أو الخصم منه إلا في حدود 25 في المئة من الأجر وذلك لدين النفقة أو لدين المأكل أو الملبس أو الديون الأخرى بما في ذلك دين صاحب العمل وعند التزاحم يقدم دين النفقة على الديون الأخرى.",
          art59Simple: "<strong>ببساطة:</strong> إذا كان عليك دين أو قرض لصاحب العمل نفسه، ما يقدر يخصم من راتبك أكثر من 10% وفاءً لهالدين، وما يقدر ياخذ منك أي فائدة عليه. والنسبة 10% تخص ديون وقروض صاحب العمل بس. أما الفقرة (ب): فأجرك ما يجوز الحجز عليه أو التنازل عنه أو الخصم منه إلا بحدود 25%، وذلك لدين النفقة أو دين المأكل أو الملبس أو الديون الأخرى — ومنها دين صاحب العمل — وإذا تزاحمت الديون يُقدَّم دين النفقة على غيره.",
          art59Ref1: "القانون رقم 6 لسنة 2010",
          art59Ref2: "قانون العمل في القطاع الأهلي",
          art59Ref3: "نص المادة 59",
          art18cTitle: "المادة 18 من قانون حماية المستهلك — اشترِ بالتقسيط وأنت تعرف كل التفاصيل قبل التوقيع",
          art18cText: "يلتزم المزود أو مقدم الخدمة في حالة البيع بالتقسيط أو تقاضي مقابل الخدمة على أقساط وقبل التعاقد بالآتي: 1- أحكام القانون رقم (2) لسنة 2001 المشار إليه. 2- تقديم البيانات الآتية للمستهلك: أ- الجهة المقدمة للمنتج \"السلعة\" أو الخدمة بالتقسيط. ب- سعر بيع السلع \"المنتج\" أو الخدمة نقدا. ج- مدة التقسيط. د- التكلفة الإجمالية للبيع. هـ- عدد الأقساط وقيمة كل قسط. و- المبلغ الذي يتعين على المستهلك دفعه مقدما إن وجد.",
          art18cSimple: "<strong>ببساطة:</strong> قبل ما توقّع عقد تقسيط، البايع أو مقدم الخدمة ملزم يعطيك: الجهة اللي تقدّم المنتج أو الخدمة بالتقسيط، وسعر البيع نقدًا، ومدة التقسيط، والتكلفة الإجمالية للبيع، وعدد الأقساط وقيمة كل قسط، والمبلغ اللي تدفعه مقدّمًا إن وُجد — إضافة إلى أحكام القانون رقم 2 لسنة 2001 الخاص بالقروض الاستهلاكية والتسهيلات الائتمانية المرتبطة بالبيع بالتقسيط. لا توقّع قبل ما تشوف كل هالبيانات مكتوبة.",
          art18cRef1: "القانون رقم 39 لسنة 2014",
          art18cRef2: "قانون حماية المستهلك",
          art18cRef3: "نص المادة 18",
          art64HoursTitle: "المادة 64 من قانون العمل — 8 ساعات يوميًا أو 48 أسبوعيًا، وفي رمضان 36 ساعة",
          art64HoursText: "مع عدم الإخلال بأحكام المادة 21 من هذا القانون لا يجوز تشغيل العامل أكثر من ثماني وأربعين ساعة أسبوعيا أو ثماني ساعات يوميا إلا في الحالات المنصوص عليها في هذا القانون، وتكون ساعات العمل في شهر رمضان المبارك ستا وثلاثين ساعة أسبوعيا. ويجوز إنقاص ساعات العمل في الأعمال المرهقة أو المضرة بالصحة أو لظروف قاسية وذلك بقرار يصدر من الوزير.",
          art64HoursSimple: "<strong>ببساطة:</strong> الأصل 8 ساعات باليوم أو 48 ساعة بالأسبوع، وما يجوز لصاحب العمل يشغّلك أكثر إلا في الحالات اللي نص عليها القانون. وفي شهر رمضان ساعات العمل 36 ساعة بالأسبوع. والأعمال المرهقة أو المضرة بالصحة أو الظروف القاسية يجوز إنقاص ساعاتها بقرار من الوزير. وانتبه: العمل الإضافي حدّه ساعتان في اليوم الواحد وبأمر كتابي من صاحب العمل (المادة 66)، ولك راحة أسبوعية 24 ساعة متواصلة مدفوعة الأجر (المادة 67).",
          art64HoursRef1: "القانون رقم 6 لسنة 2010",
          art64HoursRef2: "قانون العمل في القطاع الأهلي",
          art64HoursRef3: "نص المادة 64",
          art46DismissalTitle: "المادة 46 من قانون العمل — لا يجوز إنهاء خدمتك دون مبرر أو بسبب النقابة أو الجنس أو الدين",
          art46DismissalText: "لا يجوز إنهاء خدمة العامل من دون مبرر أو بسبب نشاطه النقابي أو بسبب المطالبة أو التمتع بحقوقه المشروعة وفقا لأحكام القانون، كما لا يجوز إنهاء خدمة العامل بسبب الجنس أو الأصل أو الدين.",
          art46DismissalSimple: "<strong>ببساطة:</strong> صاحب العمل ما يقدر ينهي خدمتك بدون مبرر، ولا بسبب نشاطك في النقابة، ولا لأنك طالبت بحقوقك القانونية أو تمتعت فيها، ولا بسبب جنسك أو أصلك أو دينك. وإذا ثبت أن الفصل تعسفي، لك حق الطعن في قرار الفصل أمام الدائرة العمالية المختصة، وإذا ثبت بحكم نهائي أن صاحب العمل تعسف في فصلك، استحققت مكافأة نهاية الخدمة وتعويضًا عما لحقك من أضرار مادية وأدبية (المادة 41).",
          art46DismissalRef1: "القانون رقم 6 لسنة 2010",
          art46DismissalRef2: "قانون العمل في القطاع الأهلي",
          art46DismissalRef3: "نص المادة 46",
          art70bTelecomTitle: "المادة 70 (ب) من قانون الاتصالات — رسائل التهديد والإهانة ونقل خبر مختلق: حبس حتى سنتين وغرامة حتى 5,000 دينار",
          art70bTelecomText: "كل من أقدم بأي وسيلة من وسائل الاتصالات، على توجيه رسائل تهديد أو إهانة أو رسائل منافية للآداب أو نقل خبراً مختلقاً بقصد إثارة الفزع يعاقب بالحبس مدة لا تزيد على سنتين وبغرامة لا تزيد على خمسة آلاف دينار أو بإحدى هاتين العقوبتين.",
          art70bTelecomSimple: "<strong>ببساطة:</strong> إذا وصلك خبر عاجل على الواتساب، لا تعيد إرساله قبل ما تتأكد منه — نقل خبر مختلق بقصد إثارة الفزع جريمة، وعقوبتها حبس حتى سنتين وغرامة حتى 5,000 دينار أو إحدى العقوبتين. ونفس العقوبة على رسائل التهديد أو الإهانة أو الرسائل المنافية للآداب بأي وسيلة اتصالات. ونفس المادة تعاقب أيضًا على سوء استعمال وسائل الاتصالات الهاتفية (البند أ: حبس حتى سنة وغرامة من 200 إلى 2,000 دينار) وعلى التشهير بالصور والفيديو بدون رضا (البند ج: حبس حتى سنتين وغرامة من 500 إلى 5,000 دينار).",
          art70bTelecomRef1: "القانون رقم 37 لسنة 2014",
          art70bTelecomRef2: "قانون إنشاء هيئة تنظيم الاتصالات وتقنية المعلومات",
          art70bTelecomRef3: "نص المادة 70 (ب)",
          art72TelecomTitle: "المادة 72 من قانون الاتصالات — إفشاء رقم هاتف غير معلن أو العبث ببيانات مشترك: حبس حتى سنتين وغرامة حتى 5,000 دينار",
          art72TelecomText: "كل من أقدم على كتم رسالة عليه نقلها بواسطة شبكات الاتصال إلى شخص آخر أو رفض نقل رسائل طلب منه نقلها سواء من قبل المرخص له أو الهيئة، أو نسخ أو أفشى رسالة أو عبث بالبيانات المتعلقة بأحد المشتركين بما في ذلك أرقام الهواتف غير المعلنة والرسائل المرسلة أو المستقبلة يعاقب بالحبس مدة لا تزيد على سنتين وبغرامة لا تزيد على خمسة آلاف دينار ولا تقل عن خمسمائة دينار أو بإحدى هاتين العقوبتين.",
          art72TelecomSimple: "<strong>ببساطة:</strong> رقم تلفونك غير المعلن بيانات خاصة محمية بالقانون — اللي ينسخ أو يفشي رسالة، أو يعبث ببيانات مشترك ومنها أرقام الهواتف غير المعلنة والرسائل المرسلة أو المستقبلة، يعاقب بالحبس حتى سنتين وغرامة من 500 إلى 5,000 دينار أو إحدى العقوبتين. ونفس المادة تعاقب اللي يكتم رسالة عليه نقلها أو يرفض نقل رسائل طُلب منه نقلها من المرخص له أو الهيئة.",
          art72TelecomRef1: "القانون رقم 37 لسنة 2014",
          art72TelecomRef2: "قانون إنشاء هيئة تنظيم الاتصالات وتقنية المعلومات",
          art72TelecomRef3: "نص المادة 72",
          art100EnvTitle: "المادتان 100 و149 من قانون حماية البيئة — لقيت عش طيور أو قوقعة في الكشتة؟ لا تاخذها",
          art100EnvText: "يحظر صيد أو قتل أو إمساك أو جمع أو إيذاء أو حيازة أو نقل الكائنات الفطرية البرية والبحرية حية كانت أو ميتة أو المساس بصغار هذه الكائنات أو بيضها أو أعشاشها أو موائلها، وتحدد اللائحة التنفيذية لهذا القانون أنواع وأعداد الكائنات المسموح صيدها في مواسم وأماكن محددة، ويستثنى من ذلك الصيد للأغراض العلمية بعد موافقة الجهات المعنية المختصة بالتنسيق مع الهيئة.",
          art100EnvSimple: "<strong>ببساطة:</strong> في الكشتة إذا لقيت عش طيور أو قوقعة أو أي كائن فطري، لا تاخذه ولا تمسّه — القانون يمنع صيد الكائنات الفطرية البرية والبحرية أو قتلها أو إمساكها أو جمعها أو إيذاءها أو حيازتها أو نقلها، حية أو ميتة، ويمنع المساس بصغارها أو بيضها أو أعشاشها أو موائلها. والعقوبة (المادة 149): حبس حتى سنة وغرامة من 500 إلى 5,000 دينار أو إحدى العقوبتين، مع مصادرة الكائنات المضبوطة والأدوات المستخدمة. والاستثناء الوحيد الصيد للأغراض العلمية بموافقة الجهات المختصة.",
          art100EnvRef1: "القانون رقم 42 لسنة 2014",
          art100EnvRef2: "قانون حماية البيئة",
          art100EnvRef3: "نص المادتين 100 و149",
          art227CivilTitle: "المادة 227 من القانون المدني — كسرت مرآة سيارة مركونة ومشيت؟ يلزمك التعويض",
          art227CivilText: "كل من أحدث بفعله الخاطئ ضررا بغيره يلتزم بتعويضه، سواء كان في إحداثه الضرر مباشرا أو متسببا. ويلتزم الشخص بتعويض الضرر الناشئ عن فعله الخاطئ ولو كان غير مميز.",
          art227CivilSimple: "<strong>ببساطة:</strong> هذه القاعدة العامة للمسؤولية المدنية: أي شخص يحدث بفعله الخاطئ ضررًا بغيره يلتزم بتعويضه، سواء كان مباشرًا في إحداث الضرر أو متسببًا فيه — وحتى لو كان غير مميز. مثال: كسرت مرآة سيارة مركونة ومشيت، يلزمك تعويض صاحبها عن الضرر. والتعويض يقوم على ثلاثة أركان: خطأ، وضرر، وعلاقة سببية بينهما.",
          art227CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
          art227CivilRef2: "القانون المدني",
          art227CivilRef3: "نص المادة 227",
          seatbeltTitle: "حزام الأمان — عدم ربطه: أمر صلح 30 دينارًا، وبعد الإحالة للمحكمة حبس حتى شهر وغرامة من 50 إلى 100 دينار",
          seatbeltText: "عدم ربط حزام الأمان: أمر الصلح 30 دينارًا. وبعد الإحالة للمحكمة: الحبس مدة لا تزيد على شهر وغرامة لا تقل عن 50 دينارًا ولا تزيد على 100 دينار، أو إحدى هاتين العقوبتين.",
          seatbeltSimple: "<strong>ببساطة:</strong> حزام الأمان مو خيار حتى لو المشوار قصير — عدم ربطه مخالفة مرورية: أمر الصلح فيها 30 دينارًا، وإذا أُحيلت المخالفة للمحكمة فالعقوبة حبس حتى شهر وغرامة من 50 إلى 100 دينار أو إحدى العقوبتين. وأمر الصلح شيء، وما بعد الإحالة للمحكمة شيء آخر.",
          seatbeltRef1: "المرسوم بقانون رقم 5 لسنة 2025",
          seatbeltRef2: "جدول مخالفات المرور — وزارة الداخلية",
          seatbeltRef3: "عدم ربط حزام الأمان",
          art240ProcTitle: "المادة 240 من قانون الإجراءات والمحاكمات الجزائية — التصالح: للمجني عليه أن يعفو أو يتصالح مع المتهم",
          art240ProcText: "في الجرائم التي يشترط لرفع الدعوى فيها صدور شكوى من المجني عليه، وكذلك في جرائم الإيذاء والتعدي التي لا تزيد عقوبتها على الحبس لمدة خمس سنوات وجرائم انتهاك حرمة الملك والتخريب والإتلاف الواقع على أملاك الأفراد، والتهديد وابتزاز الأموال بالتهديد، يجوز للمجني عليه أن يعفو عن المتهم أو يتصالح معه على مال قبل صدور الحكم أو بعده. وتسري على هذا الصلح شروط الشكوى من حيث الشكل ومن حيث أهلية التصالح.",
          art240ProcSimple: "<strong>ببساطة:</strong> في جرائم معينة — اللي يشترط القانون لرفع الدعوى فيها شكوى من المجني عليه، وجرائم الإيذاء والتعدي اللي عقوبتها ما تزيد على 5 سنوات حبس، وانتهاك حرمة الملك والتخريب والإتلاف على أملاك الأفراد، والتهديد وابتزاز الأموال بالتهديد — يجوز للمجني عليه يعفو عن المتهم أو يتصالح معه على مال، قبل صدور الحكم أو بعده. ويترتب على الصلح أو العفو الفردي ما يترتب على الحكم بالبراءة من آثار (المادة 241).",
          art240ProcRef1: "القانون رقم 17 لسنة 1960",
          art240ProcRef2: "قانون الإجراءات والمحاكمات الجزائية",
          art240ProcRef3: "نص المادة 240",
          art60LabourTitle: "المادة 60 من قانون العمل — ما يجوز لصاحب العمل يجبرك تشتري من محلاته أو من إنتاجه",
          art60LabourText: "لا يجوز إلزام العامل بشراء أغذية أو سلع من محال معينة أو مما ينتجه صاحب العمل.",
          art60LabourSimple: "<strong>ببساطة:</strong> الاختيار لك أنت — صاحب العمل ما يقدر يجبرك تشتري أكل أو سلع من محل معين، ولا من اللي ينتجه هو. اشترِ من المكان اللي يناسبك، وأي إلزام من صاحب العمل مخالفة لنص المادة 60.",
          art60LabourRef1: "القانون رقم 6 لسنة 2010",
          art60LabourRef2: "قانون العمل في القطاع الأهلي",
          art60LabourRef3: "نص المادة 60",
          art32LabourTitle: "المادة 32 من قانون العمل — فترة التجربة: حدّها 100 يوم عمل وما تتكرر عند نفس صاحب العمل",
          art32LabourText: "تحدد فترة تجربة العامل في عقد العمل بشرط ألا تزيد على مائة يوم عمل ويكون لأي من طرفي العقد إنهاؤه خلال فترة التجربة دون إخطار. فإذا كان الإنهاء من جانب صاحب العمل التزم بدفع مكافأة نهاية الخدمة للعامل عن فترة عمله طبقا لأحكام هذا القانون. ولا يجوز استخدام العامل تحت التجربة لدى صاحب العمل أكثر من مرة، ويصدر الوزير قرارا ينظم شروط وضوابط العمل أثناء الفترة التجريبية.",
          art32LabourSimple: "<strong>ببساطة:</strong> فترة التجربة تُحدد في عقد العمل وما تزيد على 100 يوم عمل. وأي طرف — أنت أو صاحب العمل — يقدر ينهي العقد خلالها بدون إخطار. وإذا أنهاه صاحب العمل، لازم يدفع لك مكافأة نهاية الخدمة عن فترة عملك. وما يجوز يشغّلك تحت التجربة أكثر من مرة عند نفس صاحب العمل. وانتبه: فترة التجربة لازم تكون مكتوبة في العقد.",
          art32LabourRef1: "القانون رقم 6 لسنة 2010",
          art32LabourRef2: "قانون العمل في القطاع الأهلي",
          art32LabourRef3: "نص المادة 32",
          speedingTrafficTitle: "تجاوز السرعة المحددة — أمر الصلح من 70 إلى 150 دينارًا، والمحكمة: حبس حتى 3 سنوات وغرامة حتى 1,000 دينار",
          speedingTrafficText: "تجاوز السرعة المحددة: أمر الصلح من 70 إلى 150 دينارًا. وإذا أُحيلت المخالفة للمحكمة: الحبس من سنة إلى ثلاث سنوات والغرامة من 600 إلى 1,000 دينار أو بإحدى هاتين العقوبتين.",
          speedingTrafficSimple: "<strong>ببساطة:</strong> تجاوز السرعة مو بس غرامة — أمر الصلح من 70 إلى 150 دينار، وإذا أُحيلت المخالفة للمحكمة العقوبة حبس من سنة إلى 3 سنوات وغرامة من 600 إلى 1,000 دينار أو إحدى العقوبتين. التزم بالسرعة المحددة؛ أمر الصلح شيء، وما بعد الإحالة للمحكمة شيء آخر.",
          speedingTrafficRef1: "المرسوم بقانون رقم 5 لسنة 2025",
          speedingTrafficRef2: "جدول وزارة الداخلية لتعديلات المخالفات المرورية",
          speedingTrafficRef3: "تجاوز السرعة المحددة",
          art6ResidenceTitle: "المادة 6 من قانون إقامة الأجانب — رُزقت بمولود في الكويت؟ عندك 4 أشهر بس للإبلاغ",
          art6ResidenceText: "يجب على كل أجنبي يرزق بمولود في دولة الكويت أن يتقدم خلال أربعة أشهر من تاريخ الميلاد إلى الجهة المختصة في وزارة الداخلية بجواز سفر المولود أو وثيقة سفره لحصوله على ترخيص بالإقامة أو مهلة لمغادرة دولة الكويت.",
          art6ResidencePenalty: "المخالفة (المادة 27): «يعاقب بالغرامة التي لا تقل عن ستمائة دينار ولا تزيد على ألفي دينار كل من يخالف أحكام أي من المواد: 6، 14 فقرة 2، 15 فقرة 4، (16) من هذا القانون.» ويجوز الصلح (المادة 31): ديناران عن كل يوم تأخير في الشهر الأول، ثم أربعة دنانير عن كل يوم تأخير بعد ذلك.",
          art6ResidenceSimple: "<strong>ببساطة:</strong> إذا رُزقت بمولود في الكويت، عندك 4 أشهر بس من تاريخ الميلاد تتقدم للداخلية بجواز المولود أو وثيقة سفره، عشان تحصل على ترخيص إقامة أو مهلة للمغادرة. والتأخير غرامته من 600 إلى 2,000 دينار، ويجوز الصلح: ديناران عن كل يوم تأخير في الشهر الأول ثم 4 دنانير عن كل يوم بعدها.",
          art6ResidenceRef1: "المرسوم بقانون رقم 114 لسنة 2024",
          art6ResidenceRef2: "قانون إقامة الأجانب",
          art6ResidenceRef3: "نص المواد 6 و27 و31",
          art649CivilTitle: "المادتان 649 و658 من القانون المدني — الإعارة: أعرته شيئًا وما رجّعه، متى يلزمك الرد؟",
          art649CivilText: "الإعارة عقد يلتزم به المعير أن يسلم المستعير شيئا غير قابل للاستهلاك، ليستعمله بنفسه من غير عوض لمدة معينة أو في غرض معين، على أن يرده بعد الاستعمال.",
          art649CivilText2: "تنتهي الإعارة بانقضاء الأجل المتفق عليه، فإذا لم يعين لها أجل انتهت باستعمال العارية فيما أعيرت من أجله. فإن لم يكن هناك سبيل لتعيين مدة الإعارة جاز للمعير أن يطلب إنهاءها في أي وقت. وفي كل حال يجوز للمستعير أن يرد العارية قبل انتهاء الإعارة غير أنه إذا كان هذا الرد يضر المعير فلا يرغم على قبوله.",
          art649CivilSimple: "<strong>ببساطة:</strong> الإعارة يعني تسلّف أحد شيئًا يستعمله بلا مقابل ويرجّعه بعد الاستعمال — مثل سلّم أعرته لجارك أسبوع. وتنتهي الإعارة بانتهاء الأجل المتفق عليه، وإذا ما كان لها أجل تنتهي باستعمال الشيء في الغرض اللي أُعير من أجله، وإذا ما كان في سبيل لتعيين مدتها يقدر المعير يطلب إنهاءها في أي وقت — يعني إذا طلب المعير الشيء وجب ردّه. وعند انتهاء الإعارة يجب على المستعير رد الشيء بالحالة اللي كان عليها، دون إخلال بمسؤوليته عن الهلاك أو التلف وفقًا للقانون (المادة 657). وملاحظة: المادة 651 تتعلق بالمصروفات الاضطرارية التي أنفقها المستعير لحفظ العارية ويلتزم المعير بردّها، وليست حكم الرد — حكم الرد في المادة 658.",
          art649CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
          art649CivilRef2: "القانون المدني",
          art649CivilRef3: "نص المادتين 649 و658",
          art38MunicipalityTitle: "المادة 38 من قانون بلدية الكويت — بنيت بدون ترخيص أو زدت دور؟ الغرامة لكل متر مخالف",
          art38MunicipalityText: "استثناء من العقوبات المنصوص عليها في الفقرات السابقة، ومع عدم الإخلال بأي عقوبة أشد منصوص عليها في قانون آخر، يعاقب كل من أقام بناء بدون ترخيص أو جاوز عدد الأدوار المرخصة أو تجاوز مساحة البناء المرخصة له أو استعمل المبنى بغير الغرض المخصص له بغرامة لا تقل عن ألف دينار كويتي ولا تجاوز خمسة آلاف دينار مع إزالة المخالفة ورد الشيء إلى أصله لكل متر مربع بناء أو استعمال مخالف للوائح المرعية في المباني الاستثمارية والتجارية والصناعية والحرفية والخدمية. ولا تقل الغرامة عن خمسين دينارا كويتيا ولا تجاوز خمسمائة دينار كويتي مع إزالة المخالفة ورد الشيء إلى أصله عن كل متر مربع بناء أو استعمال مخالف للوائح المرعية في مباني السكن الخاص والنموذجي وما في حكمها. وفي كل الأحوال يلزم صاحب العلاقة بإزالة المخالفة على نفقته إن لم يقم بتصحيح وضعه المخالف وفق النظم المعمول بها وخلال المدة التي تحددها البلدية، ويجوز أن تتضمن لوائح البناء بالإضافة إلى عقوبتي الغرامة والإزالة ورد الشيء إلى أصله، عقوبة الغلق المؤقت أو النهائي وسحب الترخيص نهائيا أو وقفه لمدة معينة.",
          art38MunicipalitySimple: "<strong>ببساطة:</strong> زدت دور أو بنيت بدون ترخيص أو تجاوزت المساحة المرخصة أو استعملت المبنى بغير غرضه، الغرامة لكل متر مخالف: 1,000 إلى 5,000 دينار للمباني الاستثمارية والتجارية والصناعية والحرفية والخدمية، و50 إلى 500 دينار للسكن الخاص والنموذجي وما في حكمه، مع إزالة المخالفة ورد الشيء لأصله. وإن لم تصحح وضعك في مهلة البلدية أُزيلت المخالفة على نفقتك. وانتبه: المادة تحدد كمان غرامة عامة من 100 إلى 5,000 دينار لمن يخالف أحكام المراسيم واللوائح البلدية.",
          art38MunicipalityRef1: "القانون رقم 33 لسنة 2016",
          art38MunicipalityRef2: "قانون بلدية الكويت",
          art38MunicipalityRef3: "نص المادة 38",
          art21DVTitle: "المادة 21 من قانون الحماية من العنف الأسري — خالفت أمر الحماية؟ الحبس من شهر إلى 3 أشهر وغرامة حتى 1,000 دينار",
          art21DVText: "مع عدم الإخلال بأي عقوبة أشد ينص عليها في قانون آخر، يعاقب كل من يخالف أمر الحماية بالحبس مدة لا تقل عن شهر ولا تزيد على ثلاثة أشهر، وبغرامة لا تقل عن خمسمائة دينار ولا تزيد على ألف دينار أو بإحدى هاتين العقوبتين. وإذا اقترنت مخالفة أمر الحماية أو تدابيرها بارتكاب أي فعل من أفعال العنف الأسري في مواجهة أي من المشمولين به، تكون العقوبة الحبس مدة لا تقل عن ثلاثة أشهر ولا تزيد عن ستة أشهر، وبغرامة لا تقل عن ألف دينار ولا تزيد على ألفي دينار أو بإحدى هاتين العقوبتين.",
          art21DVSimple: "<strong>ببساطة:</strong> أمر الحماية يصدر من جهة التحقيق أو المحكمة لحماية المعتدى عليه، وقد يشمل منع الاتصال بالمعتدى عليه (المادة 13). واللي يخالفه — مثلًا يتصل بالمعتدى عليها رغم المنع — يعاقب بالحبس من شهر إلى 3 أشهر وغرامة من 500 إلى 1,000 دينار أو إحداهما. وإذا اقترنت المخالفة بفعل عنف أسري، العقوبة حبس من 3 إلى 6 أشهر وغرامة من 1,000 إلى 2,000 دينار أو إحداهما. والإدارة المعنية تتابع تنفيذ الأمر وتقدم تقريرًا كل 14 يومًا (المادة 15).",
          art21DVRef1: "المرسوم بقانون رقم 11 لسنة 2026",
          art21DVRef2: "قانون الحماية من العنف الأسري",
          art21DVRef3: "نص المادة 21",
          art58LabourTitle: "المادة 58 من قانون العمل — ما يجوز لصاحب العمل ينقلك من الأجر الشهري لفئة ثانية بدون موافقتك الكتابية",
          art58LabourText: "لا يجوز لصاحب العمل أن ينقل عاملًا بالأجر الشهري إلى فئة أخرى بغير موافقته الكتابية على ذلك دون الإخلال بالحقوق التي اكتسبها العامل خلال فترة عمله بالأجر الشهري.",
          art58LabourSimple: "<strong>ببساطة:</strong> إذا كنت تشتغل بأجر شهري، ما يجوز لصاحب العمل ينقلك لفئة ثانية — مثلًا من أجر شهري لأجر يومي — إلا بموافقتك الكتابية، والموافقة لازم تكون كتابية مو شفهية. وحتى لو وافقت، حقوقك اللي اكتسبتها وأنت بالأجر الشهري تبقى محفوظة، والموافقة على النقل مو تنازل عنها. وإذا نقلك بدون موافقة كتابية، لك الاعتراض والتمسك بفئة أجرك الأصلية.",
          art58LabourRef1: "القانون رقم 6 لسنة 2010",
          art58LabourRef2: "قانون العمل في القطاع الأهلي",
          art58LabourRef3: "نص المادة 58",
          art44LabourTitle: "المادة 44 من قانون العمل — عقدك غير محدد المدة؟ الإنهاء له مهلة: 3 أشهر للشهري وشهر لغيره",
          art44LabourText: "إذا كان عقد العمل غير محدد المدة جاز لكل من طرفيه إنهاؤه بعد إخطار الطرف الآخر على الوجه الآتي: (أ) قبل إنهاء العقد بثلاثة أشهر على الأقل بالنسبة للعمال المعينين بأجر شهري. (ب) قبل إنهاء العقد بشهر على الأقل بالنسبة للعمال الآخرين. فإذا لم يراع الطرف الذي أنهى العقد مدة الإخطار فإنه يلتزم بأن يدفع للطرف الآخر بدل مهلة الإخطار مساويًا لأجر العامل عن نفس المدة. (ج) إذا كان الإخطار من جانب صاحب العمل، يحق للعامل أن يتغيب يومًا كاملًا في الأسبوع أو ثماني ساعات أثناء الأسبوع وذلك للبحث عن عمل آخر مع استحقاقه لأجر عن يوم أو ساعات الغياب. ويكون للعامل تحديد يوم الغياب وساعاته بشرط أن يخطر صاحب العمل بذلك في اليوم السابق للغياب على الأقل. (د) لصاحب العمل أن يعفي العامل عن العمل أثناء مهلة الإخطار مع احتساب مدة خدمة العامل مستمرة إلى حين انتهاء تلك المهلة، مع ما يترتب على ذلك من آثار خصوصًا استحقاق العامل أجره عن مهلة الإخطار.",
          art44LabourSimple: "<strong>ببساطة:</strong> العقد غير محدد المدة ينتهي بالإخطار: 3 أشهر على الأقل لصاحب الأجر الشهري، وشهر على الأقل لباقي العمال. واللي ينهي العقد بدون ما يراعي المهلة يدفع للطرف الثاني بدل إخطار يساوي أجر نفس المدة. وإذا كان الإنهاء من صاحب العمل، لك يوم كامل بالأسبوع أو 8 ساعات للبحث عن شغل ثاني بأجر، وأنت اللي تحدد اليوم والساعات بشرط تخطر صاحب العمل قبلها بيوم على الأقل. ولصاحب العمل يعفيك من العمل أثناء المهلة مع استمرار خدمتك وأجرك. وهذه القاعدة للعقد غير محدد المدة؛ العقد محدد المدة له أحكام ثانية.",
          art44LabourRef1: "القانون رقم 6 لسنة 2010",
          art44LabourRef2: "قانون العمل في القطاع الأهلي",
          art44LabourRef3: "نص المادة 44",
          art28MedicalTitle: "المادة 28 من قانون مزاولة مهنة الطب — تبي تقريرك الطبي أو نتايج تحاليلك؟ هذا حقك",
          art28MedicalText: "يجب أن يكون لكل مريض ملف خاص به لدى المنشأة الصحية التي قدمت له العلاج أو الاستشارة أو الخدمة أو الرعاية الصحية، توثق فيه كافة المعلومات والبيانات المتعلقة بالمريض وحالته الصحية، ويجب أن يقيد بالملف الإجراءات والفحوصات والتحاليل التي أجريت للمريض والنتائج والتشخيصات التي أسفرت عنها والعلاجات والإرشادات التي تلقاها والمراجعات والمتابعات التي تمت وكذلك بيان الأجهزة والمعدات والأدوات الطبية الدائمة والمؤقتة التي تم تركيبها واستخدامها بجسم المريض. ويحق للمريض أو من يمثله قانونًا طلب الحصول على تقرير طبي مفصل أو مختصر وذلك وفقًا للغرض من التقرير، وفي حدود طلبه من الطبيب المعالج أو المشرف على حالته أو من تكلفه إدارة المنشأة بذلك، ويلتزم الطبيب في هذه الحالة بتزويده بالتقرير من واقع ملفه الطبي شريطة تقديم طلب مكتوب منه أو من ممثله القانوني لإدارة المنشأة، وتحفظ نسخة من ذلك التقرير المقدم للمريض بالملف الطبي. ويحق للمريض أيضًا طلب الحصول على نسخة من التقارير أو نتائج الفحوصات أو التحاليل أو العلاجات وكذلك الفواتير والرسوم الطبية الخاصة به، وتلتزم إدارة المنشأة الصحية بتزويده بما طلب، ويصدر الوزير قرارًا بتحديد الرسوم والإجراءات المنظمة لما سبق.",
          art28MedicalSimple: "<strong>ببساطة:</strong> لكل مريض ملف خاص في المنشأة الصحية يوثق حالته وفحوصاته وتحاليله وعلاجه. ولك — أو لمن يمثلك قانونًا — تطلب تقرير طبي مفصل أو مختصر بطلب مكتوب لإدارة المنشأة، والطبيب ملزم يزودك فيه من واقع ملفك. ولك أيضًا تطلب نسخ من التقارير ونتايج الفحوصات والتحاليل والعلاجات والفواتير والرسوم، والمنشأة ملزمة تزودك بها. والوزير يحدد رسوم وإجراءات هذه الطلبات بقرار.",
          art28MedicalRef1: "القانون رقم 70 لسنة 2020",
          art28MedicalRef2: "قانون مزاولة مهنة الطب وحقوق المرضى والمنشآت الصحية",
          art28MedicalRef3: "نص المادة 28",
          art19MontrealTitle: "المادة 19 من اتفاقية مونتريال — اتأخرت رحلتك الدولية؟ الناقل مسؤول عن الضرر",
          art19MontrealText: "يكون الناقل مسؤولًا عن الضرر الناشئ عن التأخير في النقل الجوي للركاب أو الأمتعة أو البضائع، إلا إذا أثبت أنه وتابعوه ووكلاؤه اتخذوا كل التدابير التي كان من المعقول اتخاذها لتفادي الضرر، أو استحال عليهم اتخاذها.",
          art19MontrealSimple: "<strong>ببساطة:</strong> إذا تأخرت رحلتك الدولية، شركة الطيران مسؤولة عن الضرر اللي سببه التأخير — مثل مصاريف الفندق أو التذكرة البديلة أو غيرها من الخسائر المثبتة — وما تُعفى إلا إذا أثبتت أنها اتخذت كل التدابير المعقولة لتفادي الضرر أو أن ذلك استحال عليها. والتعويض يُقدَّر بحسب الضرر، مو مبلغ ثابت. وللشكوى: قدّم أولًا لشركة الطيران، وإذا ما انحلت المشكلة صعّدها للطيران المدني عبر تطبيق «سهل» مع المستندات. والاتفاقية أقرتها الكويت بالقانون رقم 30 لسنة 2002.",
          art19MontrealRef1: "اتفاقية مونتريال 1999",
          art19MontrealRef2: "توحيد بعض قواعد النقل الجوي الدولي",
          art19MontrealRef3: "نص المادة 19",
          art1420RentTitle: "المادتان 14 و20 من قانون إيجار العقارات — تأجر شقتك من الباطن؟ لازم إذن المؤجر كتابة",
          art1420RentText: "المادة 14: لا يحق للمستأجر التأجير من الباطن ولا التنازل عن الإيجار وذلك عن كل ما استأجره أو بعضه إلا بإذن كتابي صريح من المؤجر. ومن أسباب الإخلاء (المادة 20 فقرة 2): التأجير من الباطن أو التنازل عن العقد أو إخلاء العين لغير مالكها أو إسكان من ليس طرفًا في العقد، بغير إذن كتابي صريح، ويعتبر شغل العين بغير المستأجر قرينة لمصلحة المؤجر، وللمستأجر إثبات العكس.",
          art1420RentSimple: "<strong>ببساطة:</strong> كمستأجر ما يجوز لك تأجر العين — كلها أو بعضها — من الباطن، ولا تتنازل عن عقدك لغيرك، إلا بإذن كتابي صريح من المؤجر. وبدون هذا الإذن يجوز للمؤجر يطلب إخلاء العين، بل يُعتبر شغل العين بغير المستأجر قرينة لمصلحة المؤجر على قيام سبب الإخلاء، ولك أنت تثبت العكس. والمادة 20 معدلة بالقانون رقم 8 لسنة 1994.",
          art1420RentRef1: "المرسوم بقانون رقم 35 لسنة 1978",
          art1420RentRef2: "قانون إيجار العقارات",
          art1420RentRef3: "نص المادتين 14 و20",
          art65EvidenceTitle: "المادة 65 من قانون الإثبات — حلف خصمك اليمين الحاسمة؟ انحسم النزاع... فلا تتسرع",
          art65EvidenceText: "لا يجوز للخصم أن يثبت كذب اليمين بعد أن يؤديها الخصم الذي وجهت إليه أو ردت عليه، على أنه إذا ثبت كذب اليمين بحكم جنائي فإن للخصم الذي أصابه ضرر منها أن يطالب بالتعويض دون إخلال بما قد يكون له من حق في الطعن على الحكم الذي صدر ضده.",
          art65EvidenceSimple: "<strong>ببساطة:</strong> توجيه اليمين الحاسمة لخصمك قرار مصيري مو مجرد إجراء — فإذا حلف الخصم انحسم النزاع فيما حلف عليه ويُحكم لصالحه، وما يجوز لك بعدها تثبت كذب اليمين. ولا يبقى لك إلا المطالبة بالتعويض إذا ثبت كذب اليمين بحكم جنائي، مع حقك في الطعن على الحكم الصادر ضدك. ولا توجّه اليمين إلا بعد ما تستنفد أدلتك الثانية وتستشير محاميك.",
          art65EvidenceRef1: "المرسوم بقانون رقم 39 لسنة 1980",
          art65EvidenceRef2: "قانون الإثبات في المواد المدنية والتجارية",
          art65EvidenceRef3: "نص المادة 65",
          art166ProcTitle: "المادة 166 من قانون المرافعات — لك دين مكتوب؟ أمر الأداء طريقك الأسرع",
          art166ProcText: "استثناءً من القواعد العامة في رفع الدعاوى يجوز اتباع الأحكام الواردة في المواد التالية عبر الطرق العادية أو الإلكترونية التي يصدر فيها قرار من وزير العدل متى ما كان حق الدائن ثابتًا بالكتابة وحال الأداء وكان ما يطالب به دينًا من النقود معين المقدار شاملًا فوائده القانونية أو من دونها. ويجب اتباع تلك الأحكام إذا كان صاحب الحق دائنًا بورقة تجارية واقتصر رجوعه على الساحب أو المحرر أو القابل أو الضامن الاحتياطي لأحدهم، أما إذا أراد الرجوع على غير هؤلاء وجب عليه اتباع القواعد العامة في رفع الدعوى.",
          art166ProcSimple: "<strong>ببساطة:</strong> إذا لك مبلغ عند شخص أو شركة وعندك ما يثبته كتابة (عقد، إقرار، شيك، كمبيالة)، تقدر تطالب فيه بطريق أمر الأداء — وهو طريق أسرع من الدعوى العادية — بشرط أن يكون الدين ثابتًا بالكتابة وحال الأداء (مستحق الآن مو مؤجل) ومعين المقدار. وقضت محكمة التمييز بأن الدين المؤجل الذي لم يحل أجله لا يُطالب به بأمر أداء بل بدعوى عادية (الطعن رقم 101 لسنة 2001 مدني، جلسة 26/11/2001). اجمع سندك المكتوب قبل ما تبدأ.",
          art166ProcRef1: "المرسوم بقانون رقم 38 لسنة 1980",
          art166ProcRef2: "قانون المرافعات المدنية والتجارية",
          art166ProcRef3: "نص المادة 166 (معدلة بالمرسوم بقانون 71 لسنة 2025)",
          art54LabourTitle: "المادة 54 من قانون العمل — خلصت خدمتك؟ اطلب شهادة نهاية الخدمة",
          art54LabourText: "يحق للعامل الذي انتهى عقد عمله أن يحصل من صاحب العمل على شهادة نهاية الخدمة تتضمن بيانًا بمدة خدمته وعمله وآخر أجر تقاضاه، ولا يجوز أن تتضمن هذه الشهادة أي عبارات قد تسيء إلى العامل أو تصدر في شكل يقلل من فرص العمل أمامه صراحة أو دلالة، ويلتزم صاحب العمل بأن يرد للعامل ما يكون قد أودعه لديه من مستندات أو شهادات أو أدوات.",
          art54LabourSimple: "<strong>ببساطة:</strong> لا تروح بدون شهادة نهاية الخدمة — حق لك بالقانون عند انتهاء عقدك، وتكتب مدة خدمتك وعملك وآخر أجر تقاضيتَه، وممنوع يكتبون فيها عبارات تسيء لك أو تقلل فرص عملك صراحة أو دلالة. ويلتزم صاحب العمل برد ما أودعته لديه من مستندات وشهادات وأدوات. الشهادة حق لك، وليست منة من صاحب العمل؛ واحتفظ بنسخة من عقدك وكشوف راتبك لإثبات مدة خدمتك وآخر أجر.",
          art54LabourRef1: "القانون رقم 6 لسنة 2010",
          art54LabourRef2: "قانون العمل في القطاع الأهلي",
          art54LabourRef3: "نص المادة 54",
          art1921LabourTitle: "المواد 19 و20 و21 من قانون العمل — تشغيل الأحداث له حد واضح للسن وشروط",
          art1921LabourText: "المادة 19: يحظر تشغيل من يقل سنهم عن خمس عشرة سنة ميلادية. المادة 20: يجوز بإذن من الوزارة تشغيل الأحداث ممن بلغوا الخامسة عشرة ولم يبلغوا الثامنة عشرة بالشروط التالية: (أ) أن يكون تشغيلهم في غير الصناعات والمهن الخطرة أو المضرة بالصحة التي يصدر بها قرار من الوزير. (ب) توقيع الكشف الطبي عليهم قبل إلحاقهم بالعمل، وبعد ذلك في فترات دورية لا تجاوز ستة أشهر. المادة 21: الحد الأقصى لساعات العمل للأحداث ست ساعات يوميًا بشرط عدم تشغيلهم أكثر من أربع ساعات متوالية تتلوها فترة راحة لا تقل عن ساعة، ويحظر تشغيلهم ساعات عمل إضافية أو في أيام الراحة الأسبوعية وأيام العطل الرسمية أو من الساعة السابعة مساءً حتى الساعة السادسة صباحًا.",
          art1921LabourSimple: "<strong>ببساطة:</strong> ممنوع تشغيل من يقل عمره عن 15 سنة ميلادية، حتى لو وافق ولي الأمر. ومن بلغ 15 ولم يبلغ 18 يجوز تشغيله بإذن من الوزارة فقط، وبشرط ألا يكون العمل في صناعات أو مهن خطرة أو مضرة بالصحة، مع كشف طبي قبل العمل وكشف دوري كل ستة أشهر. وساعات عمل الحدث 6 ساعات يوميًا كحد أقصى، ولا يشتغل أكثر من 4 ساعات متوالية إلا بعد راحة لا تقل عن ساعة، وممنوع تشغيله ساعات إضافية أو في أيام الراحة الأسبوعية والعطل الرسمية، وممنوع تشغيله من 7 مساءً إلى 6 صباحًا.",
          art1921LabourRef1: "القانون رقم 6 لسنة 2010",
          art1921LabourRef2: "قانون العمل في القطاع الأهلي",
          art1921LabourRef3: "نص المواد 19 و20 و21",
          art145bisPenalTitle: "المادة 145 مكررًا من قانون الجزاء — البلاغ المزيف عن كارثة جريمة",
          art145bisPenalText: "كل من أزعج إحدى السلطات العامة أو الجهات الإدارية أو الأشخاص المكلفين بخدمة عمومية بأن أخبر بأي طريقة كانت عن وقوع كوارث أو حوادث أو أخطار لا وجود لها، يعاقب بالحبس مدة لا تتجاوز ثلاث سنوات وبغرامة لا تزيد على ألف دينار أو بإحدى هاتين العقوبتين، وتقضي المحكمة فوق ذلك بالمصاريف التي تسببت عن هذا الإزعاج.",
          art145bisPenalSimple: "<strong>ببساطة:</strong> تتصل بالطوارئ وتبلغ عن حادث ما صار؟ البلاغ المزيف جريمة. الإخبار بأي طريقة عن كارثة أو حادث أو خطر لا وجود له، بما يزعج السلطات العامة أو الجهات الإدارية أو المكلفين بخدمة عمومية، عقوبته الحبس حتى 3 سنوات وغرامة حتى 1,000 دينار أو إحداهما، وتقضي المحكمة فوق ذلك بالمصاريف التي تسبب عنها هذا الإزعاج. اتصال المزحة الذي يبلغ عن حريق وهمي يدخل تحت هذا النص.",
          art145bisPenalRef1: "القانون رقم 16 لسنة 1960",
          art145bisPenalRef2: "قانون الجزاء",
          art145bisPenalRef3: "نص المادة 145 مكررًا (مضافة بالقانون 62 لسنة 1976)",
          dogsLaw9Title: "قانون حيازة الكلاب رقم 9 لسنة 1969 — كلبك مرخّص؟",
          dogsLaw9Text: "يلزم القانون بالحصول على ترخيص من الجهة البيطرية المختصة قبل حيازة أي كلب، مع فحصه وتحصينه ضد مرض الكلب (السعار) وتسجيله وطوق يحمل لوحة معدنية برقمه. وفي الأماكن العامة يكون الكلب مكمّمًا أو مقودًا، وإلا ضُبط وحُجز. والمخالفة يعاقب عليها بالحبس مدة لا تزيد على شهر وغرامة لا تزيد على 30 دينارًا أو بإحداهما.",
          dogsLaw9Simple: "<strong>ببساطة:</strong> كلبك مرخّص؟ قانون حيازة الكلاب رقم 9 لسنة 1969 يلزمك بترخيص من الجهة البيطرية المختصة قبل حيازة أي كلب، مع تحصينه وطوق بلوحة معدنية برقمه. وفي الأماكن العامة يكون مكمّمًا أو مقودًا وإلا ضُبط وحُجز. والمخالفة: حبس حتى شهر وغرامة حتى 30 دينارًا أو إحداهما. راجع الجهة البيطرية المختصة لمعرفة إجراءات الترخيص الحالية.",
          dogsLaw9Ref1: "القانون رقم 9 لسنة 1969",
          dogsLaw9Ref2: "حيازة الكلاب والإجراءات الوقائية من مرض الكلب",
          dogsLaw9Ref3: "المواد 1 و5 و6 و16",
          art11ResidenceTitle: "المادتان 11 و27 من قانون إقامة الأجانب — زيارتك لها حد أقصى ثلاثة أشهر",
          art11ResidenceText: "المادة 11: يجوز للأجنبي الذي دخل دولة الكويت بقصد الزيارة البقاء بها لمدة لا تجاوز ثلاثة أشهر، ويجب عليه المغادرة عند انتهائها ما لم يحصل على إذن بالإقامة من وزارة الداخلية. والعقوبة على مخالفة المادة 11 (المادة 27): الحبس مدة لا تزيد على سنة والغرامة التي لا تقل عن ألف دينار ولا تزيد على ألفي دينار أو بإحدى هاتين العقوبتين.",
          art11ResidenceSimple: "<strong>ببساطة:</strong> جاي الكويت زيارة وطوّلت بالبقاء؟ يجوز للزائر البقاء ثلاثة أشهر كحد أقصى، ويجب عليه المغادرة عند انتهاء هذه المدة، والاستثناء الوحيد أن يحصل على إذن بالإقامة من وزارة الداخلية. ومخالفة ذلك عقوبتها الحبس مدة لا تزيد على سنة، وغرامة لا تقل عن 1,000 دينار ولا تزيد على 2,000 دينار، أو إحدى هاتين العقوبتين.",
          art11ResidenceRef1: "المرسوم بقانون رقم 114 لسنة 2024",
          art11ResidenceRef2: "قانون إقامة الأجانب",
          art11ResidenceRef3: "نص المادتين 11 و27",
          art1bisPhotoTitle: "المادة 1 مكررًا من قانون إساءة استعمال أجهزة الاتصالات — يصوّرك بدون علمك بقصد الإساءة؟",
          art1bisPhotoText: "يعاقب بالحبس مدة لا تجاوز سنتين وبغرامة لا تجاوز ألفي دينار أو بإحدى هاتين العقوبتين كل من تعمد الإساءة أو التشهير بغيره عن طريق استعمال جهاز أو وسيلة من وسائل الاتصال الهاتفية أو غيرها في التقاط صورة أو أكثر أو مقاطع فيديو له دون علمه أو رضائه، أو استغل إمكانات هذه الأجهزة واستخرج صورًا منها دون إذن أو علم أصحابها، أو قام باصطناع صور مخلة بالآداب العامة لأشخاص آخرين.",
          art1bisPhotoSimple: "<strong>ببساطة:</strong> تصوير شخص دون علمه أو رضاه بقصد الإساءة أو التشهير به جريمة عقوبتها الحبس حتى سنتين وغرامة حتى 2,000 دينار أو إحداهما — ولاحظ أن النص يشترط تعمّد الإساءة أو التشهير. وتشتد العقوبة عند إرسال الصور أو نشرها أو تداولها: الحبس حتى 3 سنوات وغرامة حتى 3,000 دينار أو إحداهما، وتصل إلى الحبس حتى 5 سنوات وغرامة حتى 5,000 دينار إذا اقترن الفعل بالتهديد أو الابتزاز أو استغلال الصور في الإخلال بالحياء أو المساس بالأعراض أو التحريض على الفسق والفجور.",
          art1bisPhotoRef1: "القانون رقم 9 لسنة 2001",
          art1bisPhotoRef2: "إساءة استعمال أجهزة الاتصالات الهاتفية وأجهزة التنصت",
          art1bisPhotoRef3: "نص المادة 1 مكررًا (مضافة بالقانون 40 لسنة 2007)",
          tobaccoDec27Title: "قرار وزارة التجارة رقم 27 لسنة 2026 — سجايرك توصلك بالتطبيق؟ ممنوع",
          tobaccoDec27Text: "حظر القرار الوزاري رقم 27 لسنة 2026 الصادر عن وزارة التجارة والصناعة بيع التبغ والسجائر والسجائر الإلكترونية والأدوات والملحقات المستخدمة في استهلاكها عبر منصات التوصيل أو أي وسيلة رقمية مماثلة، ويعمل به اعتبارًا من 15 مارس 2026. وللوزارة عند المخالفة فرض جزاءات تشمل الإنذار والإغلاق الإداري المؤقت، وإلغاء الترخيص عند تكرار المخالفة.",
          tobaccoDec27Simple: "<strong>ببساطة:</strong> بيع التبغ والسجائر — بما فيها السجائر الإلكترونية وأدوات وملحقات استهلاكها — عبر منصات التوصيل أو أي وسيلة رقمية مماثلة ممنوع رسميًا بموجب قرار وزارة التجارة والصناعة رقم 27 لسنة 2026، المعمول به من 15 مارس 2026. والمخالفة تعرّض المنشأة للإنذار أو الإغلاق الإداري المؤقت، وإلغاء الترخيص عند التكرار. الحظر على قناة البيع الرقمية، فاشترِ من منفذ مرخّص مباشرة.",
          tobaccoDec27Ref1: "القرار الوزاري رقم 27 لسنة 2026",
          tobaccoDec27Ref2: "وزارة التجارة والصناعة",
          tobaccoDec27Ref3: "حظر بيع التبغ والسجائر عبر منصات التوصيل",
          dvReportTitle: "المواد 11 و19 و20 من قانون الحماية من العنف الأسري — تشوف عنف أسري قدامك؟ واجب التبليغ",
          dvReportText: "المادة 11: أوجبت الإبلاغ على كل من شهد أو علم بوجود حالة عنف أسري، وقررت حماية قانونية لمقدم البلاغ مع الحفاظ على سرية هويته ما لم تقتضِ الإجراءات القضائية غير ذلك. المادة 19: عقوبة التخلف عن الإبلاغ عن وقائع العنف الأسري التي تقع على الأطفال أو فاقدي الأهلية أو ناقصيها تصل إلى الحبس مدة سنة وغرامة لا تجاوز 200 دينار أو إحدى العقوبتين. المادة 20: عقوبة من يتقدم ببلاغ كاذب عن حصول حالة عنف أسري الحبس مدة لا تجاوز سنتين وبغرامة لا تجاوز 500 دينار أو بإحدى هاتين العقوبتين.",
          dvReportSimple: "<strong>ببساطة:</strong> إذا شهدت أو علمت بحالة عنف أسري، الإبلاغ واجب عليك، والقانون يحميك ويحفظ سرية هويتك ما لم تقتضِ الإجراءات القضائية غير ذلك. والتخلف عن الإبلاغ عن عنف يقع على الأطفال أو فاقدي الأهلية أو ناقصيها عقوبته الحبس حتى سنة وغرامة حتى 200 دينار أو إحداهما. وبالمقابل، البلاغ الكاذب عن حالة عنف أسري عقوبته الحبس حتى سنتين وغرامة حتى 500 دينار أو إحداهما — بلّغ بصدق، ولا تتردد.",
          dvReportRef1: "المرسوم بقانون رقم 11 لسنة 2026",
          dvReportRef2: "الحماية من العنف الأسري",
          dvReportRef3: "المواد 11 و19 و20",
          spittingDL9Title: "المرسوم بقانون رقم 9 لسنة 1987 — البصق بالشارع يغرّمك",
          spittingDL9Text: "المادة 1: يحظر إلقاء القمامة والأوراق والمحارم وعلب وأعقاب السجائر أو المخلفات أيًا كانت على الأرصفة وفي الشوارع والطرق والميادين والساحات والمواقف والحدائق والأراضي العامة، كما يحظر البصق في الأماكن المشار إليها أو التبول أو التغوط في غير الأماكن المعدة لذلك. المادة 3: مع عدم الإخلال بأي عقوبة أشد، يعاقب كل من يخالف أحكام هذا القانون بالغرامة التي لا تقل عن خمسة دنانير ولا تزيد على مائتي دينار.",
          spittingDL9Simple: "<strong>ببساطة:</strong> البصق في الشارع أو على الرصيف أو في الميادين والساحات والمواقف والحدائق والأراضي العامة محظور، ومثله إلقاء القمامة والأوراق والمحارم وعلب وأعقاب السجائر أو أي مخلفات، والتبول أو التغوط في غير الأماكن المعدة لذلك. والمخالفة غرامتها من 5 إلى 200 دينار، مع عدم الإخلال بأي عقوبة أشد. ويجوز الصلح بدفع الحد الأدنى للغرامة خلال أسبوع من عرض الصلح، فتنقضي الدعوى الجزائية وآثارها.",
          spittingDL9Ref1: "المرسوم بقانون رقم 9 لسنة 1987",
          spittingDL9Ref2: "حظر بعض الأفعال المضرة بالنظافة العامة والمزروعات",
          spittingDL9Ref3: "نص المادتين 1 و3",
          art126FamilyTitle: "المادة 126 من قانون الأحوال الشخصية — ضرر يمنع العشرة؟ القانون يجيز طلب التفريق",
          art126FamilyText: "لكل من الزوجين قبل الدخول أو بعده، أن يطلب التفريق، بسبب إضرار الآخر به قولاً أو فعلاً، بما لا يستطاع معه دوام العشرة بين أمثالهما.",
          art126FamilySimple: "<strong>ببساطة:</strong> إذا أضرّ أحد الزوجين بالآخر قولاً أو فعلاً ضررًا لا تُستطاع معه دوام العشرة بين أمثالهما، يجوز للمتضرر أن يطلب التفريق، سواء قبل الدخول أو بعده. والمحكمة تبذل وسعها للإصلاح أولاً، فإذا تعذر وثبت الضرر حكمت بالتفريق بطلقة بائنة، وإن لم يثبت الضرر عيّنت حكمين للتوفيق أو التفريق (المادة 127). وتقدير الضرر وأدلته من سلطة محكمة الموضوع.",
          art126FamilyRef1: "القانون رقم 51 لسنة 1984",
          art126FamilyRef2: "قانون الأحوال الشخصية",
          art126FamilyRef3: "نص المادة 126",
          art75LabourTitle: "المادة 75 من قانون العمل — إجازة دراسية بأجر، وبعدها التزام بالعمل",
          art75LabourText: "يجوز لصاحب العمل منح العامل إجازة دراسية بأجر للحصول على مؤهل أعلى في مجال عمله على أن يلتزم بأن يعمل لديه مدة مماثلة لفترة الإجازة الدراسية بحد أقصى قدره خمس سنوات، وفي حالة إخلال العامل بهذا الشرط يلتزم برد الأجور التي تقاضاها خلال فترة الإجازة بنسبة ما تبقى من المدة الواجب قضاؤها في العمل.",
          art75LabourSimple: "<strong>ببساطة:</strong> الإجازة الدراسية مو حق تلقائي: صاحب العمل يجوز له يمنحك إياها بأجر عشان تحصل على مؤهل أعلى في مجال عملك، وبالمقابل تلتزم تشتغل عنده بعدها مدة مماثلة لمدة الإجازة، بحد أقصى 5 سنوات. تركت قبل ما تكمّل؟ ترد من أجور الإجازة بنسبة المدة الباقية من التزامك، مو بالضرورة كل الأجور — مثال افتراضي: إجازة سنة والتزامك بعدها سنة، تركت بعد 6 أشهر ترد تقريبًا نصف أجور الإجازة.",
          art75LabourRef1: "القانون رقم 6 لسنة 2010",
          art75LabourRef2: "قانون العمل في القطاع الأهلي",
          art75LabourRef3: "نص المادة 75",
          art48LabourTitle: "المادة 48 من قانون العمل — صاحب العمل خالف العقد أو القانون؟ تقدر تنهي عقدك دون إخطار",
          art48LabourText: "للعامل أن ينهي عقد العمل دون إخطار مع استحقاقه لمكافأة نهاية الخدمة في أي من الأحوال التالية: أ- إذا لم يلتزم صاحب العمل بنصوص العقد أو أحكام القانون. ب- إذا وقع عليه اعتداء من صاحب العمل أو من ينوب عنه أو بتحريض من أي منهما. ج- إذا كان استمراره في العمل يهدد سلامته أو صحته بمقتضى قرار من لجنة التحكيم الطبي بوزارة الصحة. د- إذا أدخل صاحب العمل أو من ينوب عنه غشًا أو تدليسًا وقت التعاقد في ما يتعلق بشرط العمل. هـ- إذا اتهمه صاحب العمل بارتكاب فعل معاقب عليه جزائيًا وحكم نهائيًا ببراءته. و- إذا ارتكب صاحب العمل أو من ينوب عنه أمرًا مخلاً بالآداب نحو العامل.",
          art48LabourSimple: "<strong>ببساطة:</strong> في هالحالات تقدر تنهي عقدك دون إخطار وتحتفظ باستحقاقك لمكافأة نهاية الخدمة — ومنها إذا صاحب العمل ما التزم بنصوص العقد أو أحكام القانون، أو وقع عليك اعتداء منه أو ممن ينوب عنه، أو ارتكب أمرًا مخلاً بالآداب نحوك. وثّق المخالفة واحتفظ بعقدك والمستندات قبل ما تتحرك.",
          art48LabourRef1: "القانون رقم 6 لسنة 2010",
          art48LabourRef2: "قانون العمل في القطاع الأهلي",
          art48LabourRef3: "نص المادة 48",
          art33TrafficFleeTitle: "المادة 33 بند 11 من قانون المرور — حكيت سيارة وتلفت ومشيت؟ الهروب جريمة مرور",
          art33TrafficFleeText: "مع عدم الإخلال بالتدابير المقررة في هذا القانون أو بأية عقوبة أشد في أي قانون آخر، يعاقب بالحبس مدة لا تزيد على ثلاثة أشهر، وبغرامة لا تزيد على ثلاثمائة دينار ولا تقل عن مائة وخمسين دينارًا أو بإحدى هاتين العقوبتين كل من ارتكب فعلاً من الأفعال الآتية: ومنها: كل من هرب أو حاول الهروب بعد ارتكاب حادث مروري نتج عنه تلفيات للممتلكات العامة أو للغير.",
          art33TrafficFleeSimple: "<strong>ببساطة:</strong> الهروب أو محاولة الهروب بعد حادث نتجت عنه تلفيات للممتلكات العامة أو للغير — مثل حك سيارة واقفة وتلفها — من الأفعال المعاقب عليها في المادة 33؛ أمر الصلح فيها 75 دينارًا وفق المادة 41، وإذا أُحيلت للمحكمة فالعقوبة حبس حتى 3 أشهر و/أو غرامة من 150 إلى 300 دينار. وقف وبلّغ، ولا تمشِ.",
          art33TrafficFleeRef1: "المرسوم بقانون رقم 67 لسنة 1976",
          art33TrafficFleeRef2: "قانون المرور بعد تعديله بالمرسوم بقانون رقم 5 لسنة 2025",
          art33TrafficFleeRef3: "نص المادة 33 بند 11",
          art33bisWrongWayTitle: "المادتان 33 مكررًا و41 من قانون المرور — عكس السير بالطرق السريعة والدائرية",
          art33bisWrongWayText: "مع عدم الإخلال بالتدابير المقررة في هذا القانون أو بأي عقوبة أشد في أي قانون آخر، يعاقب بالحبس مدة تزيد عن سنة ولا تجاوز ثلاث سنوات وبغرامة لا تزيد على ألف دينار ولا تقل عن ستمائة دينار أو بإحدى هاتين العقوبتين كل من ارتكب فعلاً من الأفعال الآتية: ومنها: قيادة مركبة عكس اتجاه السير بالطرق السريعة والدائرية.",
          art33bisWrongWaySimple: "<strong>ببساطة:</strong> قيادة مركبة عكس اتجاه السير بالطرق السريعة والدائرية جريمة عقوبتها الحبس أكثر من سنة حتى 3 سنوات وغرامة من 600 إلى 1,000 دينار أو إحداهما، مع عدم الإخلال بأي عقوبة أشد. ويجوز قبول الصلح بمبلغ 150 دينارًا وفق المادة 41.",
          art33bisWrongWayRef1: "المرسوم بقانون رقم 67 لسنة 1976",
          art33bisWrongWayRef2: "قانون المرور بعد تعديله بالمرسوم بقانون رقم 5 لسنة 2025",
          art33bisWrongWayRef3: "نص المادتين 33 مكررًا و41",
          art30MedicalTitle: "المادة 30 من قانون حقوق المرضى — غيّرت رأيك عن إجراء طبي؟ تقدر ترفض أو تعدل عن موافقتك",
          art30MedicalText: "للمريض الحق في رفض الموافقة المستنيرة أو التوجيهات المسبقة أو العدول عنها في أي وقت دون حاجة لبيان السبب، ويجب على الفريق الطبي وإدارة المنشأة الصحية احترام إرادته وإثبات ذلك في ملفه بعد إعلامه بالعواقب، ويتم ذلك بذات الإجراءات المقررة لأعمالها وفق هذا القانون. وفي حالة رفض المريض أو عدوله عن أي إجراء طبي يظل الطبيب ملتزمًا بالقيام بواجباته تجاه المريض من خلال عرض بدائل طبية لرعاية صحته.",
          art30MedicalSimple: "<strong>ببساطة:</strong> وافقت على إجراء طبي وبعدين غيّرت رأيك؟ لك ترفض الموافقة المستنيرة أو التوجيهات المسبقة أو تعدل عنها بأي وقت، دون ما تذكر السبب. الفريق الطبي وإدارة المنشأة يحترمون قرارك ويوثقونه بملفك بعد توضيح العواقب، والطبيب يظل ملزمًا بعرض بدائل طبية لرعايتك.",
          art30MedicalRef1: "القانون رقم 70 لسنة 2020",
          art30MedicalRef2: "مزاولة مهنة الطب وحقوق المرضى والمنشآت الصحية",
          art30MedicalRef3: "نص المادة 30",
          art2128ConsumerTitle: "المادتان 21 و28 من قانون حماية المستهلك — يبيعون مواد خطرة لعيالك؟",
          art2128ConsumerText: "المادة 21: يحظر بيع أو تأجير المواد أو المنتجات الخطرة لمن تقل سنه عن ثمانية عشر عامًا عند التعاقد، وتحدد اللائحة التنفيذية المواد والمنتجات الخطرة. المادة 28: مع عدم الإخلال بأي عقوبة أشد ينص عليها قانون آخر، يعاقب بالحبس مدة لا تجاوز ستة أشهر وبغرامة لا تجاوز خمسة آلاف دينار، أو بإحدى هاتين العقوبتين كل مزود يخالف أحكام المادتين (20)، (21) من هذا القانون. وتكون عقوبة الحبس وجوبية في حال العود، ويعتبر المتهم عائدًا إذا ارتكب جريمة مماثلة خلال ثلاث سنوات من تاريخ انتهاء تنفيذ العقوبة المحكوم عليه بها.",
          art2128ConsumerSimple: "<strong>ببساطة:</strong> ممنوع بيع أو تأجير المواد أو المنتجات الخطرة لمن عمره أقل من 18 سنة عند التعاقد، واللائحة التنفيذية هي اللي تحدد هالمواد والمنتجات. والمزود المخالف عقوبته الحبس حتى 6 أشهر وغرامة حتى 5,000 دينار أو إحداهما، والحبس وجوبي عند العود لجريمة مماثلة خلال 3 سنوات من انتهاء تنفيذ العقوبة.",
          art2128ConsumerRef1: "القانون رقم 39 لسنة 2014",
          art2128ConsumerRef2: "قانون حماية المستهلك",
          art2128ConsumerRef3: "نص المادتين 21 و28",
          art7AdminTitle: "المادة 7 من قانون إنشاء الدائرة الإدارية — قرار إداري ضدك؟ أمامك 60 يومًا للطعن عليه",
          art7AdminText: "ميعاد رفع دعوى الإلغاء ستون يومًا من تاريخ نشر القرار الإداري المطعون فيه في الجريدة الرسمية أو في النشرات التي تصدرها المصالح الحكومية أو إعلان صاحب الشأن به، أو ثبوت علمه به علمًا يقينيًا. وينقطع سريان هذا الميعاد بالتظلم إلى الجهة الإدارية التي أصدرت القرار أو إلى الجهات الرئاسية لها، ويجب أن يبت في التظلم خلال ستين يومًا من تاريخ تقديمه، وإذا صدر القرار بالرفض وجب أن يكون مسببًا. ويعتبر فوات ستين يومًا على تقديم التظلم دون أن تجيب عنه السلطات المختصة بمثابة رفضه، ويحسب ميعاد رفع الدعوى من تاريخ الرفض الصريح أو الضمني حسب الأحوال.",
          art7AdminSimple: "<strong>ببساطة:</strong> دعوى إلغاء القرار الإداري ميعادها 60 يومًا من النشر أو الإعلان أو العلم اليقيني بالقرار. والتظلم للجهة مصدرة القرار أو رئاستها يقطع سريان الميعاد، وللجهة 60 يومًا للبت فيه؛ فإذا رفضته صراحة أو سكتت 60 يومًا اعتُبر ذلك رفضًا، ويُحسب ميعاد رفع الدعوى من تاريخ الرفض الصريح أو الضمني.",
          art7AdminRef1: "المرسوم بقانون رقم 20 لسنة 1981",
          art7AdminRef2: "إنشاء دائرة بالمحكمة الكلية لنظر المنازعات الإدارية",
          art7AdminRef3: "نص المادة 7",
          art76TrafficInsTitle: "المادة 76 من اللائحة التنفيذية لقانون المرور — سقت بلا رخصة؟ شركة التأمين ترجع عليك",
          art76TrafficInsText: "يجوز للمؤمن أن يرجع على المؤمن له بقيمة ما يكون قد أداه من تعويض في الحالات الآتية: ... إذا كان قائد المركبة — سواء المؤمن له أو شخصًا آخر يقودها بموافقته — غير حائز على رخصة سوق لنوع المركبة.",
          art76TrafficInsSimple: "<strong>ببساطة:</strong> شركة التأمين تعوّض المتضرر، لكن إذا كان قائد المركبة غير حائز على رخصة سوق لنوعها — سواء كان المؤمن له نفسه أو شخصًا آخر يقود بموافقته — جاز للمؤمن الرجوع على المؤمن له بقيمة ما أداه من تعويض. تأكد من رخصتك قبل أن تسوق، فالتأمين لا يحميك من الرجوع عليك.",
          art76TrafficInsRef1: "قرار وزير الداخلية رقم 81 لسنة 1976",
          art76TrafficInsRef2: "اللائحة التنفيذية لقانون المرور",
          art76TrafficInsRef3: "نص المادة 76 (الحالة المتعلقة برخصة السوق)",
          art55LabourTitle: "المادة 55 من قانون العمل — يُحسب دعم العمالة في مكافأة نهاية الخدمة؟",
          art55LabourText: "يقصد بالأجر ما يتقاضاه العامل من أجر أساسي أو ينبغي له أن يتقاضاه لقاء عمله وبسببه مضافًا إليه كافة العناصر المنصوص عليها في العقد أو لوائح صاحب العمل. ودون الإخلال بالعلاوة الاجتماعية وعلاوة الأولاد المقررتين وفقًا للقانون رقم 19 لسنة 2000 المشار إليه يدخل في حساب الأجر ما يتقاضاه العامل بصفة دورية من علاوات أو مكافآت أو بدلات أو منح أو هبات أو مزايا نقدية.",
          art55LabourSimple: "<strong>ببساطة:</strong> الأجر الذي تُحسب عليه المستحقات هو الأجر الأساسي وعناصر العقد ولوائح صاحب العمل وما يتقاضاه العامل بصفة دورية من علاوات ومكافآت وبدلات ومزايا نقدية. أما العلاوة الاجتماعية وعلاوة الأولاد (دعم العمالة) فهي مقررة من الدولة بالقانون رقم 19 لسنة 2000، لا من صاحب العمل، فلا تدخل في أجر مكافأة نهاية الخدمة؛ احسب مكافأتك على راتبك من صاحب العمل، وراجع شهادة الراتب قبل التوقيع على أي مخالصة.",
          art55LabourRef1: "القانون رقم 6 لسنة 2010",
          art55LabourRef2: "قانون العمل في القطاع الأهلي",
          art55LabourRef3: "نص المادة 55",
          art80LabourTitle: "المادة 80 من قانون العمل — شنو لازم يكون بملف عملك؟",
          art80LabourText: "يجب على كل صاحب عمل أن يحتفظ لكل عامل بملف عمل يحتوي على نسخة من إذن العمل ونسخة من عقد العمل وصورة عن البطاقة المدنية والمستندات الدالة على الإجازات السنوية والمرضية وساعات العمل الإضافية وإصابات العمل وأمراض المهنة والجزاءات التي وقعت عليه وتاريخ انتهاء الخدمة وأسباب انتهائها ونسخة من إيصالات استلامه لما يكون قد أودعه لدى صاحب العمل من أوراق وأدوات وشهادات الخبرة التي سلمت إليه بعد انتهاء عمله.",
          art80LabourSimple: "<strong>ببساطة:</strong> على كل صاحب عمل في القطاع الأهلي الاحتفاظ بملف عمل لكل عامل يشمل: نسخة إذن العمل والعقد وصورة البطاقة المدنية، ومستندات الإجازات السنوية والمرضية وساعات العمل الإضافية، ومستندات إصابات العمل وأمراض المهنة والجزاءات، وتاريخ انتهاء الخدمة وأسبابها، ونسخ إيصالات الأوراق والأدوات المودعة، وشهادات الخبرة المسلمة.",
          art80LabourRef1: "القانون رقم 6 لسنة 2010",
          art80LabourRef2: "قانون العمل في القطاع الأهلي",
          art80LabourRef3: "نص المادة 80",
          art29LabourTitle: "المادة 29 من قانون العمل — عقد شغلك مو بالعربي؟",
          art29LabourText: "تحرر جميع العقود باللغة العربية ويجوز إضافة ترجمة لها بإحدى اللغات الأخرى مع الاعتداد بالنص العربي عند وقوع أي خلاف، ويسري حكم هذه المادة على كافة المراسلات والنشرات واللوائح والتعاميم التي يصدرها صاحب العمل لعماله.",
          art29LabourSimple: "<strong>ببساطة:</strong> جميع عقود العمل تُحرر بالعربية، ويجوز إضافة ترجمة بلغة أخرى، لكن عند أي خلاف يُعتد بالنص العربي. ويسري ذلك أيضًا على مراسلات صاحب العمل ونشراته ولوائحه وتعاميمه لعماله. لا توقع عقدًا بغير العربية قبل أن تطلب نسخته العربية وتقرأها.",
          art29LabourRef1: "القانون رقم 6 لسنة 2010",
          art29LabourRef2: "قانون العمل في القطاع الأهلي",
          art29LabourRef3: "نص المادة 29",
          art39LabourTitle: "المادة 39 من قانون العمل — أوقفوك عن العمل للتحقيق؟",
          art39LabourText: "يجوز وقف العامل لمصلحة التحقيق الذي يجريه صاحب العمل أو من ينوب عنه لمدة لا تجاوز عشرة أيام فإذا انتهى التحقيق معه إلى عدم مسؤوليته صرف له أجره عن مدة الوقف.",
          art39LabourSimple: "<strong>ببساطة:</strong> يجوز وقف العامل لمصلحة التحقيق الذي يجريه صاحب العمل أو من ينوب عنه لمدة لا تجاوز عشرة أيام فقط، فإذا انتهى التحقيق إلى عدم مسؤوليته صُرف له أجره عن مدة الوقف. والنص لا يقرر صرف نصف الأجر أثناء الوقف.",
          art39LabourRef1: "القانون رقم 6 لسنة 2010",
          art39LabourRef2: "قانون العمل في القطاع الأهلي",
          art39LabourRef3: "نص المادة 39",
          art1927ResidenceTitle: "المادتان 19 و27 من قانون إقامة الأجانب — عامل مو على كفالتك؟ تشغيله عندك مخالفة",
          art1927ResidenceText: "المادة 19: يحظر على صاحب العمل أو مستقدم الأجنبي تشغيله في غير غرض استقدامه، أو تمكينه أو تسهيل عمله لدى الغير بدون ترخيص من وزارة الداخلية أو الامتناع دون وجه حق عن سداد مستحقاته. يحظر على الأجنبي العمل لدى الغير بدون إذن من جهة عمله الحكومية أو من الجهات المختصة. وفي جميع الأحوال، يحظر على الغير إيواء أو استخدام الأجنبي سواء كانت إقامته سارية أو منتهية، كما يحظر عليه إسكانه إذا لم تكن له إقامة صالحة في البلاد. المادة 27: يعاقب بالحبس مدة لا تزيد على سنتين والغرامة التي لا تقل عن خمسة آلاف دينار ولا تزيد على عشرة آلاف دينار أو بإحدى هاتين العقوبتين كل من يخالف حكم الفقرة الأخيرة من المادة 18 أو حكم المادة 19 من هذا القانون.",
          art1927ResidenceSimple: "<strong>ببساطة:</strong> ممنوع تشغيل الأجنبي في غير غرض استقدامه أو تمكينه من العمل لدى الغير بدون ترخيص من وزارة الداخلية، وممنوع على الغير إيواؤه أو استخدامه سواء كانت إقامته سارية أو منتهية. والعقوبة وفق المادة 27: الحبس حتى سنتين وغرامة من 5,000 إلى 10,000 دينار أو إحداهما، ويجوز الصلح في مخالفة المادة 19 بمبلغ 3,000 دينار عن كل أجنبي وفق المادة 31.",
          art1927ResidenceRef1: "المرسوم بقانون رقم 114 لسنة 2024",
          art1927ResidenceRef2: "قانون إقامة الأجانب",
          art1927ResidenceRef3: "نص المادتين 19 و27",
          domestic212948Title: "المواد 21 و29 و48 من قانون العمالة المنزلية — تستقدم عاملة منزلية؟ انتبه للسن والترخيص",
          domestic212948Text: "المادة 21: يحظر استقدام أو تشغيل العمالة المنزلية من الجنسين ممن تقل أعمارهم عن (21) سنة أو تزيد على (60) سنة ميلادية ويجوز للوزير المختص الاستثناء من شرط السن. المادة 29: كل من استقدم عاملًا منزليًا يقل عمره عن 21 سنة للعمل لديه يعاقب بالحبس مدة لا تزيد على ستة أشهر وبغرامة لا تزيد على خمسمائة دينار أو بإحدى هاتين العقوبتين. المادة 48: مع عدم الإخلال بأي عقوبة أشد ينص عليها قانون الجزاء أو أي قانون آخر يعاقب بالحبس لمدة لا تزيد على ثلاث سنوات وبغرامة لا تجاوز عشرة آلاف دينار كل من يمارس نشاط استقدام العمالة المنزلية دون ترخيص صادر عن وزارة الداخلية وتضاعف العقوبة في حالة العود خلال سنتين من تاريخ الحكم النهائي في الجريمة الأولى.",
          domestic212948Simple: "<strong>ببساطة:</strong> ممنوع استقدام أو تشغيل عاملة منزلية تقل عن 21 سنة أو تزيد على 60 سنة ميلادية، إلا باستثناء من الوزير المختص. ومن استقدم عاملًا منزليًا دون 21 سنة للعمل لديه عقوبته الحبس حتى 6 أشهر وغرامة حتى 500 دينار أو إحداهما. ومزاولة نشاط الاستقدام دون ترخيص من وزارة الداخلية عقوبتها الحبس حتى 3 سنوات وغرامة حتى 10,000 دينار، وتضاعف عند العود خلال سنتين من الحكم النهائي.",
          domestic212948Ref1: "القانون رقم 68 لسنة 2015",
          domestic212948Ref2: "قانون العمالة المنزلية",
          domestic212948Ref3: "نص المواد 21 و29 و48",
          tint34TrafficTitle: "المادة 34 بند 9 من قانون المرور — تظليل زجاج السيارة؟ متى يكون مخالفة؟",
          tint34TrafficText: "المادة 34: مع عدم الإخلال بالتدابير المقررة في هذا القانون أو بأي عقوبة أشد في أي قانون آخر يعاقب بالحبس مدة لا تزيد على شهرين، وبغرامة لا تزيد على 200 دينار ولا تقل عن 100 دينار أو بإحدى هاتين العقوبتين كل من ارتكب فعلًا من الأفعال الآتية: ... 9 ـ مخالفة ضوابط لون زجاج المركبة أو شفافيته أو تظليل زجاج المركبة خلافًا للوائح الصادرة بذلك.",
          tint34TrafficSimple: "<strong>ببساطة:</strong> مخالفة ضوابط لون زجاج المركبة أو شفافيته أو تظليله خلافًا للوائح مخالفة وفق المادة 34 بند 9، عقوبتها الحبس حتى شهرين وغرامة من 100 إلى 200 دينار أو إحداهما، وأمر الصلح فيها 50 دينارًا وفق جدول وزارة الداخلية. وقد يصل حجز المركبة إلى 60 يومًا كحد أقصى وفق نظام الحجز في المادة 43 وضوابطه، لا تلقائيًا في كل حالة.",
          tint34TrafficRef1: "المرسوم بقانون رقم 67 لسنة 1976",
          tint34TrafficRef2: "قانون المرور، معدلًا بالمرسوم بقانون رقم 5 لسنة 2025",
          tint34TrafficRef3: "نص المادة 34 بند 9",
          adhesion8082Title: "المادتان 80 و82 من القانون المدني — بند غامض في عقد إذعان؟",
          adhesion8082Text: "المادة 80: لا يمنع من قيام العقد أن يجيء القبول من أحد طرفيه إذعانًا لإرادة الطرف الآخر، بأن يرتضي التسليم بمشروع عقد وضعه الطرف الآخر مسبقًا ولا يقبل مناقشة في شروطه. المادة 82: في عقود الإذعان، يفسر الشك دائمًا في مصلحة الطرف المذعن.",
          adhesion8082Simple: "<strong>ببساطة:</strong> عقد الإذعان هو أن يقبل أحد الطرفين مشروع عقد وضعه الطرف الآخر مسبقًا ولا يقبل مناقشة شروطه. فإذا بقي شك في معنى بند فيه، فُسّر الشك دائمًا لمصلحة الطرف المذعن، أي الطرف الذي قبل الشروط الجاهزة.",
          adhesion8082Ref1: "المرسوم بقانون رقم 67 لسنة 1980",
          adhesion8082Ref2: "القانون المدني",
          adhesion8082Ref3: "نص المادتين 80 و82",
          art264CivilTitle: "المادة 264 من القانون المدني — دفعت نفس الفاتورة مرتين بالغلط؟",
          art264CivilText: "كل من تسلم ما ليس مستحقًا له، التزم برده.",
          art264CivilSimple: "<strong>ببساطة:</strong> إذا سددت مبلغ الفاتورة كاملًا في الدفعة الأولى، ولم يكن للمستلم حق في الدفعة الثانية، فالأصل أنه ملزم برد الدفعة الزائدة، لأن من تسلم ما ليس مستحقًا له يلتزم برده. احتفظ بإيصال الدفعتين لتبيّن أنهما لنفس الفاتورة.",
          art264CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
          art264CivilRef2: "القانون المدني",
          art264CivilRef3: "نص المادة 264",
          consumer1327Title: "المادتان 13 و27 من قانون حماية المستهلك — بضاعة معروضة بدون سعر؟",
          consumer1327Text: "المادة 13: على المزود عند عرض السلع وضع السعر على كل سلعة بشكل واضح ومباشر، ويقع هذا الالتزام على مقدم الخدمة ببيان مقابل الخدمة التي يقدمها للمستهلك. ولا يجوز بأي حال من الأحوال إجراء أية تخفيضات مؤقتة أو عروض خاصة على أسعار السلع المعروضة للجمهور إلا بترخيص من وزارة التجارة والصناعة. المادة 27: مع عدم الإخلال بأية عقوبة أشد ينص عليها أي قانون آخر ودون الإخلال بحق المستهلك في التعويض، يعاقب على مخالفة مواد الفصل الخامس من هذا القانون أرقام 12، 13، 14، 15، 16، 17، 18، 19 المتعلقة بالتزامات المورد أو المزود بغرامة لا تجاوز عشرين ألف دينار وبالحبس مدة لا تجاوز سنتين، أو بإحدى هاتين العقوبتين، وفي حال العود تضاعف العقوبة بحديها وفي هذه الحالة يعتبر المتهم عائدًا إذا ارتكب جريمة مماثلة خلال فترة خمس سنوات.",
          consumer1327Simple: "<strong>ببساطة:</strong> على البائع عند عرض السلع وضع السعر على كل سلعة بشكل واضح ومباشر، ونفس الالتزام على مقدم الخدمة ببيان مقابل خدمته، ولا تخفيضات مؤقتة أو عروض خاصة إلا بترخيص من وزارة التجارة والصناعة. والعقوبة وفق المادة 27: غرامة حتى 20,000 دينار وحبس حتى سنتين أو إحداهما، وتضاعف بحديها عند العود لجريمة مماثلة خلال خمس سنوات.",
          consumer1327Ref1: "القانون رقم 39 لسنة 2014",
          consumer1327Ref2: "قانون حماية المستهلك",
          consumer1327Ref3: "نص المادتين 13 و27",
          art210CivilTitle: "المادة 210 من القانون المدني — شرط «يفسخ العقد من تلقاء نفسه» ما يشتغل دائمًا",
          art210CivilText: "المادة 210: 1- لا يعمل بشرط اعتبار العقد مفسوخًا من تلقاء نفسه دون حكم المحكمة، أو بالشرط القاضي بتقييد سلطة المحكمة إزاء فسخ العقد، ما لم يتضح أن إرادة المتعاقدين كليهما قد انصرفت إليه صراحة، وعلى بينة من حقيقة أثره. 2- والشرط القاضي بفسخ العقد من تلقاء نفسه عند عدم الوفاء بالالتزام لا يعفي في غير المواد التجارية من الإعذار، ولو اتفق على الإعفاء منه.",
          art210CivilSimple: "<strong>ببساطة:</strong> مجرد كتابة شرط الفسخ التلقائي في العقد ما تكفي؛ لازم يثبت إن الطرفين قصداه صراحة وهم فاهمين أثره الحقيقي. وحتى لو اتفقتوا على الإعفاء من الإعذار، ففي غير المواد التجارية يبقى الإعذار لازمًا ولا يعمل الشرط بدونه.",
          art210CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
          art210CivilRef2: "القانون المدني",
          art210CivilRef3: "نص المادة 210",
          art191FamilyTitle: "المادة 191 من قانون الأحوال الشخصية — تزوجت الحاضنة بغير محرم؟ متى تسقط حضانتها؟",
          art191FamilyText: "المادة 191: أ- إذا تزوجت الحاضنة بغير محرم للمحضون، ودخل بها الزوج، تسقط حضانتها. ب- سكوت من له الحق في الحضانة مدة سنة – بلا عذر – بعد علمه بالدخول، يسقط حقه في الحضانة وادعاء الجهل بهذا الحكم لا يعد عذرًا.",
          art191FamilySimple: "<strong>ببساطة:</strong> سقوط الحضانة هنا بشرطين معًا: زواج الحاضنة بغير محرم للمحضون، ودخول الزوج بها؛ فمجرد عقد الزواج وحده لا يكفي. وانتبه للمهلة: من له حق الحضانة إذا علم بالدخول وسكت سنة بلا عذر سقط حقه، والجهل بهذا الحكم ليس عذرًا.",
          art191FamilyRef1: "القانون رقم 51 لسنة 1984",
          art191FamilyRef2: "قانون الأحوال الشخصية",
          art191FamilyRef3: "نص المادة 191",
          shoulder33TrafficTitle: "المادتان 33 بند 7 و41 من قانون المرور — لا تختصر الزحمة من كتف الطريق",
          shoulder33TrafficText: "المادة 33: مع عدم الإخلال بالتدابير المقررة في هذا القانون أو بأية عقوبة أشد في أي قانون آخر، يعاقب بالحبس مدة لا تزيد على ثلاثة أشهر، وبغرامة لا تزيد على ثلاثمائة دينار ولا تقل عن مائة وخمسين دينارًا أو بإحدى هاتين العقوبتين كل من ارتكب فعلًا من الأفعال الآتية: ... 7- السير على كتف الطريق. المادة 41 بند 1: يجوز قبول الصلح من المتهم الذي يرتكب فعلًا من الأفعال المنصوص عليها في المادة 33 بأن يدفع مبلغ خمسة وسبعين دينارًا، ويكون السداد في الجهة التي تحددها الإدارة العامة للمرور خلال شهرين من تاريخ ارتكاب الفعل أو إعلان المتهم إذا كان تحرير المحضر قد تم بغيبته.",
          shoulder33TrafficSimple: "<strong>ببساطة:</strong> السير على كتف الطريق — ومنه تجاوز السيارات الواقفة من الكتف — فعل معاقب عليه وفق المادة 33 بند 7 بالحبس حتى ثلاثة أشهر وغرامة من 150 إلى 300 دينار أو بإحداهما، ويجوز الصلح فيه وفق المادة 41 بند 1 بدفع 75 دينارًا خلال شهرين من الفعل أو من إعلانك بالمحضر إذا حُرّر بغيبتك.",
          shoulder33TrafficRef1: "المرسوم بقانون رقم 67 لسنة 1976، معدلًا بالمرسوم بقانون رقم 5 لسنة 2025",
          shoulder33TrafficRef2: "قانون المرور",
          shoulder33TrafficRef3: "نص المادتين 33 بند 7 و41 بند 1",
          art31LabourTitle: "المادة 31 من قانون العمل — عقدك محدد المدة وانتهى واستمريت بالشغل؟",
          art31LabourText: "المادة 31: إذا كان عقد العمل محدد المدة واستمر الطرفان في تنفيذه بعد انقضاء مدته دون تجديد اعتبر مجددًا لمدد مماثلة وبالشروط الواردة فيه ما لم يتفق الطرفان على تجديده بشروط أخرى وفي كل الأحوال يجب ألا يمس التجديد مستحقات العامل المكتسبة التي نشأت عن العقد السابق.",
          art31LabourSimple: "<strong>ببساطة:</strong> إذا انتهت مدة عقدك محدد المدة واستمريت أنت وصاحب العمل في تنفيذه من غير تجديد، اعتُبر العقد مجددًا لمدد مماثلة وبنفس شروطه، ما لم تتفقوا على شروط أخرى، ولا يجوز أن يمس التجديد مستحقاتك المكتسبة من العقد السابق. تنبيه: هذا الحكم في المادة 31، أما المادة 36 فتتعلق باعتماد لائحة الجزاءات من الوزارة.",
          art31LabourRef1: "القانون رقم 6 لسنة 2010",
          art31LabourRef2: "قانون العمل في القطاع الأهلي",
          art31LabourRef3: "نص المادة 31",
          art83LabourTitle: "المادة 83 من قانون العمل — معدات الوقاية على صاحب العمل، ولا تُخصم من أجرك",
          art83LabourText: "المادة 83: يجب على صاحب العمل اتخاذ كافة احتياطات السلامة اللازمة لحماية العمال والآلات والمواد المتداولة في المنشأة والمترددين عليها من مخاطر العمل مع توفير وسائل السلامة والصحة المهنية اللازمة لذلك والتي يصدر بشأنها قرار من الوزير المختص بعد أخذ رأي الجهات المعنية. ولا يجوز تحميل العامل أي نفقات أو اقتطاع مبالغ من أجره مقابل توفير وسائل الحماية له.",
          art83LabourSimple: "<strong>ببساطة:</strong> صاحب العمل ملزم باحتياطات السلامة وبوسائل السلامة والصحة المهنية لحماية العمال والآلات والمواد والمترددين على المنشأة، ولا يجوز أن يكلّفك أي نفقة أو يقتطع من أجرك مقابل وسائل الحماية — فهي على حسابه هو.",
          art83LabourRef1: "القانون رقم 6 لسنة 2010",
          art83LabourRef2: "قانون العمل في القطاع الأهلي",
          art83LabourRef3: "نص المادة 83",
          art734CivilTitle: "المادة 734 من القانون المدني — ضاعت شنطتك بالفندق؟ بلّغ فورًا، ودعواك تسقط بعد 6 أشهر",
          art734CivilText: "المادة 734: 1- على النزيل أن يخطر صاحب الفندق بسرقة الشيء أو فقده أو تلفه بمجرد كشفه لذلك، فإن أبطأ في الإخطار دون سبب معقول فلا يكون صاحب الفندق مسئولًا إذا أثبت أنه لو أُخطر في وقت مناسب لأمكنه تفادي الضرر. 2- وتسقط دعوى النزيل قبل صاحب الفندق بانقضاء ستة أشهر من الوقت الذي يغادر فيه الفندق.",
          art734CivilSimple: "<strong>ببساطة:</strong> أخطر صاحب الفندق بسرقة الشيء أو فقده أو تلفه بمجرد اكتشافك؛ فالتأخير بلا سبب معقول قد يضيّع مسؤوليته إذا أثبت أن الإخطار بوقته كان يمكّنه من تفادي الضرر، ودعواك تسقط بعد ستة أشهر من مغادرتك الفندق. وانتبه: أي شرط يعفي صاحب الفندق من المسؤولية أو يخففها باطل وفق المادة 735، وتعويض النقود والأوراق المالية والأشياء الثمينة لا يجاوز ألف دينار إلا في الحالات التي بينتها المادة 733.",
          art734CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
          art734CivilRef2: "القانون المدني",
          art734CivilRef3: "نص المادة 734",
          art813CivilTitle: "المادة 813 من القانون المدني — حدود أرضك وأرض جارك مو واضحة؟",
          art813CivilText: "المادة 813: لكل مالك أن يجبر جاره على وضع حدود لأملاكهما المتلاصقة، وتكون نفقات التحديد مناصفة بينهما.",
          art813CivilSimple: "<strong>ببساطة:</strong> إذا كانت الأملاك متلاصقة والحدود بينها غير واضحة، فلكل مالك أن يجبر جاره على وضع الحدود، ومصاريف التحديد مناصفة بينهما حتى لو واحد منهما هو اللي طلب التحديد.",
          art813CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
          art813CivilRef2: "القانون المدني",
          art813CivilRef3: "نص المادة 813",
          passport120Title: "المادتان 1 و20 من قانون جوازات السفر — جوازك منتهي وأنت بالمطار؟",
          passport120Text: "المادة 1: لا يجوز للكويتي مغادرة الكويت والعودة إليها إلا إذا كان يحمل جواز سفر وفقًا لأحكام القانون. المادة 20 (معدلة بالمرسوم بقانون رقم 15 لسنة 1977): يعاقب بالحبس مدة لا تجاوز ثلاثة أشهر وبغرامة لا تزيد على مائتي دينار أو بإحدى هاتين العقوبتين كل من خالف أحكام المادة الأولى أو أحكام المادة الثالثة.",
          passport120Simple: "<strong>ببساطة:</strong> مغادرة الكويتي الكويت وعودته إليها لا تكون إلا بجواز سفر وفق أحكام القانون، ومخالفة ذلك عقوبتها الحبس حتى ثلاثة أشهر وغرامة حتى مائتي دينار أو إحداهما — فجدّد جوازك قبل السفر بوقت كافٍ.",
          passport120Ref1: "القانون رقم 11 لسنة 1962",
          passport120Ref2: "قانون جوازات السفر",
          passport120Ref3: "نص المادتين 1 و20",
          art6CyberTitle: "المادة 6 من قانون مكافحة جرائم تقنية المعلومات — تغريدة مسيئة؟ هي نشر علني يحاسب عليه القانون",
          art6CyberText: "المادة 6: يعاقب بحسب الأحوال بالعقوبة المنصوص عليها في البنود 1 و2 و3 من المادة 27 من قانون المطبوعات والنشر، كل من ارتكب عن طريق الشبكة المعلوماتية أو باستخدام وسيلة من وسائل تقنية المعلومات المنصوص عليها في هذا القانون أحد الأفعال بحسب الأحوال المبينة بالمواد 19 و20 و21 من قانون المطبوعات والنشر.",
          art6CyberSimple: "<strong>ببساطة:</strong> ما تكتبه على حسابك في مواقع التواصل ليس مجرد رأي خاص؛ فالأفعال المحظورة في المواد 19 و20 و21 من قانون المطبوعات والنشر إذا ارتُكبت عبر الشبكة المعلوماتية أو وسائل تقنية المعلومات عوقب عليها بالعقوبات المقررة في المادة 27 بنود 1 و2 و3 من ذلك القانون. فتجنّب الإساءة والتشهير قبل أن تغرّد أو تعيد النشر.",
          art6CyberRef1: "القانون رقم 63 لسنة 2015",
          art6CyberRef2: "قانون مكافحة جرائم تقنية المعلومات",
          art6CyberRef3: "نص المادة 6",
          pension108Title: "المادة 108 من قانون التأمينات الاجتماعية — معاشك محسوب خطأ؟ أمامك سنتان فقط للدعوى",
          pension108Text: "المادة 108: لا يجوز رفع الدعوى بطلب تعديل الحقوق المقررة بهذا القانون بعد انقضاء سنتين من تاريخ الإخطار بربط المعاش بصفة نهائية أو من تاريخ الصرف بالنسبة إلى باقي الحقوق، وذلك فيما عدا حالات طلب إعادة تسوية هذه الحقوق بالزيادة نتيجة تسوية تمت بناء على قانون أو حكم قضائي نهائي، وكذلك الأخطاء المادية التي تقع في الحساب عند التسوية.",
          pension108Simple: "<strong>ببساطة:</strong> دعوى تعديل حقوقك التأمينية — ومنها فرق المعاش التقاعدي أو المكافأة — لا تُرفع بعد سنتين من الإخطار النهائي بربط المعاش، أو من الصرف لباقي الحقوق، إلا في حالتي إعادة التسوية بالزيادة بناء على قانون أو حكم قضائي نهائي، والأخطاء المادية في الحساب عند التسوية. وانتبه أيضًا للمادة 107: مطالبة المؤسسة كتابة خلال خمس سنوات من استحقاق الحق، والتظلم من قرارها خلال ثلاثين يومًا من الإخطار به قبل الدعوى.",
          pension108Ref1: "الأمر الأميري بالقانون رقم 61 لسنة 1976",
          pension108Ref2: "قانون التأمينات الاجتماعية",
          pension108Ref3: "نص المادة 108",
          art34LabourTitle: "المادة 34 من قانون العمل — متى لك سكن على صاحب العمل؟",
          art34LabourText: "المادة 34: يلتزم صاحب العمل المتعاقد لتنفيذ مشروع حكومي أو الذي يقوم باستخدام عماله في المناطق البعيدة عن العمران بتوفير السكن المناسب للعمال، وكذلك وسائل الانتقال للمناطق البعيدة عن العمران دون مقابل، وفي حالة عدم توفير السكن يمنح لهم بدل سكن مناسب، وتحدد بقرار من الوزير المناطق البعيدة عن العمران وشروط السكن المناسب وبدل السكن. وفي جميع الأحوال الأخرى التي يلتزم فيها صاحب العمل بتوفير سكن لعماله تسري عليه أحكام القرار المنصوص عليه في الفقرة السابقة في شأن شروط السكن المناسب وتحديد بدل السكن.",
          art34LabourSimple: "<strong>ببساطة:</strong> إذا كان صاحب العمل متعاقدًا لتنفيذ مشروع حكومي، أو يشغّل عماله بمنطقة بعيدة عن العمران، فعليه توفير سكن مناسب لهم ووسيلة نقل للمناطق البعيدة دون مقابل؛ وإذا لم يوفّر السكن مُنحوا بدل سكن مناسبًا، وفق الشروط والبدل المحددين بقرار الوزير.",
          art34LabourRef1: "القانون رقم 6 لسنة 2010",
          art34LabourRef2: "قانون العمل في القطاع الأهلي",
          art34LabourRef3: "نص المادة 34",
          sidewalkOccTitle: "المواد 1 و8 و9 و12 من لائحة إشغالات الطرق والأرصفة — حطّيت بضاعة محلك على الرصيف؟",
          sidewalkOccText: "المادة الأولى: لا يجوز إشغال الطرق العامة أو الميادين أو الأرصفة أو المساحات العامة بغير ترخيص من البلدية. المادة الثامنة: يعاقب بغرامة لا تقل عن مائة دينار كويتي ولا تزيد على خمسمائة دينار كويتي كل من يخالف نص المادة الأولى من اللائحة، إذا لم تتجاوز المساحة المستغلة أربعة أمتار مربعة، وفي حالة ثبوت الإدانة يجب الحكم أيضًا بناء على طلب البلدية بالرسوم المستحقة لها. المادة التاسعة: يعاقب بغرامة لا تقل عن خمسمائة دينار كويتي ولا تتجاوز خمسة آلاف دينار كل من يخالف نص المادة الأولى. المادة الثانية عشرة: يجوز للمحكمة في حالة ثبوت الإدانة الحكم فضلًا عن الغرامة بعقوبة سحب الترخيص نهائيًا أو لمدة معينة والغلق والإزالة الفورية.",
          sidewalkOccSimple: "<strong>ببساطة:</strong> لإشغال الرصيف العام تحتاج ترخيصًا من البلدية؛ فإذا ثبت الإشغال دون ترخيص وكانت المساحة المستغلة لا تتجاوز 4 أمتار مربعة فالغرامة من 100 إلى 500 دينار مع الرسوم المستحقة للبلدية إذا طلبتها، وإذا تجاوزتها فالغرامة من 500 إلى 5,000 دينار. ويجوز للمحكمة عند الإدانة أن تحكم أيضًا بسحب الترخيص نهائيًا أو لمدة معينة والغلق والإزالة الفورية.",
          sidewalkOccRef1: "القرار الوزاري رقم 30 لسنة 2021",
          sidewalkOccRef2: "لائحة تراخيص إشغالات الطرق العامة والميادين والأرصفة والساحات العامة",
          sidewalkOccRef3: "نص المواد 1 و8 و9 و12",
          art50LabourTitle: "المادة 50 من قانون العمل — انباعت المنشأة؟ عقدك يستمر",
          art50LabourText: "المادة 50: ينتهي عقد العمل في الأحوال التالية: أ- صدور حكم نهائي بإشهار إفلاس صاحب العمل. ب- إغلاق المنشأة نهائيًا. أما في حالة بيع المنشأة أو إدماجها في غيرها أو انتقالها بالميراث أو الهبة أو غير ذلك من التصرفات القانونية، فإن عقد العمل يسري في مواجهة الخلف بالشروط ذاتها الواردة فيه، وتنتقل التزامات وحقوق صاحب العمل السابق تجاه العمال إلى صاحب العمل الذي حل محله.",
          art50LabourSimple: "<strong>ببساطة:</strong> بيع المنشأة أو إدماجها أو انتقالها بالميراث أو الهبة لا ينهي عقدك؛ بل يسري العقد في مواجهة صاحب العمل الجديد بنفس شروطه، وتنتقل إليه حقوق والتزامات صاحب العمل السابق تجاه العمال. أما انتهاء العقد فيكون بصدور حكم نهائي بإشهار إفلاس صاحب العمل أو إغلاق المنشأة نهائيًا.",
          art50LabourRef1: "القانون رقم 6 لسنة 2010",
          art50LabourRef2: "قانون العمل في القطاع الأهلي",
          art50LabourRef3: "نص المادة 50",
          art22ConsumerTitle: "المادة 22 من قانون حماية المستهلك — إعلان يقول ضد الماي؟ إذا المواصفات تقول غير جذي",
          art22ConsumerText: "المادة 22: يحظر الإعلان عن بيع أو عرض أو تقديم أو الترويج عن السلع أو الخدمات بأي وسيلة تتضمن معلومات أو بيانات كاذبة، كما يحظر عليه الإعلان عن أي سلع فاسدة، وتعتبر السلع مغشوشة أو فاسدة إذا كانت غير مطابقة للمواصفات القياسية المقررة أو كانت غير صالحة للاستعمال أو انتهت فترة صلاحيتها.",
          art22ConsumerSimple: "<strong>ببساطة:</strong> الإعلان عن بيع أو عرض أو تقديم أو ترويج السلع أو الخدمات بأي وسيلة فيها معلومات أو بيانات كاذبة محظور، وكذلك الإعلان عن سلع فاسدة. فإذا قال الإعلان إن السلعة تتحمل أكثر مما تقوله المواصفات، قارن الإعلان بالمواصفات واحتفظ بصورة منه قبل الشراء.",
          art22ConsumerRef1: "القانون رقم 39 لسنة 2014",
          art22ConsumerRef2: "قانون حماية المستهلك",
          art22ConsumerRef3: "نص المادة 22",
          lostPassportResTitle: "المواد 7 و27 و31 من قانون إقامة الأجانب — ضاع جوازك وإنت مقيم؟ بلّغ خلال أسبوعين",
          lostPassportResText: "المادة 7 فقرة 2: يجب على الأجانب في حالة فقد أو تلف جواز السفر أو الوثيقة التي تقوم مقامه أن يبلغوا الجهات المختصة في وزارة الداخلية عن ذلك خلال أسبوعين من تاريخ الفقد أو التلف. المادة 27: يعاقب بالحبس مدة لا تزيد على ثلاثة أشهر والغرامة التي لا تقل عن 200 دينار ولا تزيد على 400 دينار أو بإحدى هاتين العقوبتين كل من يخالف أحكام المادة 7 فقرة 2. المادة 31: يجوز قبول الصلح ممن يخالف أحكام المادة 7 فقرة 2 بدفع مبلغ دينارين عن كل يوم تأخير في الشهر الأول، ثم مبلغ أربعة دنانير بعد ذلك عن كل يوم تأخير، ولا يزيد مبلغ الصلح على الحد الأقصى لعقوبة الغرامة المقررة، ويترتب على دفع مبلغ الصلح انقضاء الدعوى الجزائية وكافة آثارها، ويجوز لوزير الداخلية رفض الصلح إذا رأى ما يبرر ذلك.",
          lostPassportResSimple: "<strong>ببساطة:</strong> إذا فقدت جواز سفرك أو تلف، أو فقدت أو تلفت الوثيقة التي تقوم مقامه، بلّغ الجهة المختصة بوزارة الداخلية خلال أسبوعين من الفقد أو التلف؛ فمخالفة واجب الإبلاغ عقوبتها الحبس حتى ثلاثة أشهر وغرامة من 200 إلى 400 دينار أو إحداهما. ويجوز الصلح بدينارين عن كل يوم تأخير في الشهر الأول ثم أربعة دنانير عن كل يوم بعد ذلك، بحد أقصى حد الغرامة، مع جواز رفض وزير الداخلية الصلح إذا رأى ما يبرره.",
          lostPassportResRef1: "المرسوم بقانون رقم 114 لسنة 2024",
          lostPassportResRef2: "قانون إقامة الأجانب",
          lostPassportResRef3: "نص المواد 7 فقرة 2 و27 و31",
          art692CivilTitle: "المادتان 692 و696 من القانون المدني — عيب يهدد متانة البناء؟ ضمان 10 سنوات بشروطه",
          art692CivilText: "المادة 692: 1- يضمن المقاول والمهندس ما يحدث من تهدم أو خلل كلي أو جزئي فيما شيداه من مبان أو أقاماه من منشآت ثابتة، وذلك خلال عشر سنوات من وقت إتمام البناء أو الإنشاء، مع مراعاة ما تقضي به المواد التالية. 2- ومع ذلك إذا ثبت أن قصد المتعاقدين من المباني أو المنشآت أن تبقى لمدة أقل من عشر سنوات فإن الضمان يكون للمدة التي قصد أن تبقى خلالها. 3- والضمان يشمل التهدم ولو كان ناشئًا عن عيب في الأرض ذاتها أو كان رب العمل قد أجاز إقامة المباني أو المنشآت المعيبة، كما يشمل ما يظهر في المباني والمنشآت من عيوب يترتب عليها تهديد متانتها وسلامتها. المادة 696: تسقط دعوى الضمان ضد المهندس أو المقاول بانقضاء ثلاث سنوات على حصول التهدم أو انكشاف العيب.",
          art692CivilSimple: "<strong>ببساطة:</strong> المقاول والمهندس يضمنان التهدم أو الخلل الكلي أو الجزئي والعيب الذي يهدد متانة البناء أو سلامته خلال 10 سنوات من إتمام البناء؛ فإذا ثبت أن قصد الطرفين بقاءه مدة أقل كان الضمان لتلك المدة. ويشمل الضمان التهدم ولو سببه عيب في الأرض أو أجاز رب العمل البناء المعيب، وتسقط دعوى الضمان بعد 3 سنوات من التهدم أو انكشاف العيب.",
          art692CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
          art692CivilRef2: "القانون المدني",
          art692CivilRef3: "نص المادتين 692 و696",
          art13MedicalTitle: "المادة 13 بند 2 من قانون مزاولة مهنة الطب — سرّك الطبي والزوج؟ الإفشاء بموافقتك الكتابية",
          art13MedicalText: "المادة 13: يحظر على مزاول المهنة أن يفشي سرًا خاصًا بالمريض، سواء أكان هذا السر قد نمى إلى علمه أم اكتشفه من خلال مزاولة مهنته، أم كان المريض قد ائتمنه عليه، أم سمع به من غيره، ويسري هذا الحظر على كل من اتصل علمهم بالسر من العاملين بالمنشآت الصحية المعنية أو بغيرها من الجهات، ومع ذلك يجوز إفشاء السر في الحالات الآتية: ... 2- إفشاء المسائل والأمور الطبية الزوجية المتعلقة بأحد الزوجين للزوج الآخر، ويكون الإفشاء لأحدهما شخصيًا بعد أخذ الموافقة على ذلك كتابة من الزوج المعني، ولا تشترط هذه الموافقة إذا كان الإفشاء درءًا لخطر صحي محدق عن الآخر.",
          art13MedicalSimple: "<strong>ببساطة:</strong> الأصل حظر إفشاء سر المريض؛ واستثناءً في الأمور الطبية الزوجية يكون الإفشاء للزوج الآخر شخصيًا وبعد موافقة كتابية من الزوج المعني، ولا تُشترط الموافقة إذا كان الإفشاء لدرء خطر صحي محدق عن الزوج الآخر. وللقانون حالات أخرى لجواز الإفشاء.",
          art13MedicalRef1: "القانون رقم 70 لسنة 2020",
          art13MedicalRef2: "قانون مزاولة مهنة الطب والمهن المساعدة لها وحقوق المرضى والمنشآت الصحية",
          art13MedicalRef3: "نص المادة 13 بند 2",
          ped36TrafficTitle: "المادة 36 بند 3 من قانون المرور — بتقطع الشارع مشي؟ اعبر من المكان المخصص",
          ped36TrafficText: "المادة 36: مع عدم الإخلال بالتدابير المقررة في هذا القانون أو بأية عقوبة أشد في أي قانون آخر، يعاقب بغرامة لا تزيد على خمسة وسبعين دينارًا ولا تقل عن خمسة وأربعين دينارًا كل من ارتكب فعلًا من الأفعال الآتية: ... 3- مخالفة المشاة وراكبي الدراجات العادية (الكهربائية أو الهوائية) لقواعد المرور.",
          ped36TrafficSimple: "<strong>ببساطة:</strong> مخالفة المشاة وراكبي الدراجات العادية لقواعد المرور — ومنها العبور من غير المكان المخصص — غرامتها عند الإحالة للمحكمة من 45 إلى 75 دينارًا، دون إخلال بالتدابير المقررة أو بعقوبة أشد في قانون آخر؛ ووفق إرشاد وزارة الداخلية أمر الصلح فيها 20 دينارًا.",
          ped36TrafficRef1: "المرسوم بقانون رقم 67 لسنة 1976، معدلًا بالمرسوم بقانون رقم 5 لسنة 2025",
          ped36TrafficRef2: "قانون المرور",
          ped36TrafficRef3: "نص المادة 36 بند 3",
          art458CivilTitle: "المادة 458 من القانون المدني — تجرّب السلعة قبل الشراء؟ السكوت بعد المدة قبول بشروطه",
          art458CivilText: "المادة 458: يجوز اشتراط التجربة أو المذاق، في مدة معلومة، لقبول البيع أو رفضه. فإن سكت المتبايعان عن تحديد المدة في العقد، حملت على المدة المعتادة. فإذا انقضت المدة ولم يعلن المشتري رفضه، مع تمكنه من تجربة المبيع أو مذاقه، اعتبر سكوته قبولًا.",
          art458CivilSimple: "<strong>ببساطة:</strong> إذا كان البيع بشرط التجربة أو المذاق فلك أن تقبل أو ترفض خلال المدة المتفق عليها، وإذا لم تحدداها فالمدة المعتادة؛ وإذا انتهت المدة ولم تعلن رفضك مع أنك كنت قادرًا على تجربة المبيع أو مذاقه اعتُبر سكوتك قبولًا.",
          art458CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
          art458CivilRef2: "القانون المدني",
          art458CivilRef3: "نص المادة 458",
          collectiveLabourTitle: "المواد 115 و116 و121 من قانون العمل — مو عضو بالنقابة؟ عقد العمل الجماعي قد يشملك",
          collectiveLabourText: "المادة 121: يسري عقد العمل الجماعي الذي تبرمه نقابة المنشأة على جميع عمال المنشأة ولو لم يكونوا أعضاء في النقابة، وذلك مع عدم الإخلال بحكم المادة 115 من هذا القانون فيما يتعلق بالشروط الأكثر فائدة للعامل، أما العقد الذي يبرمه اتحاد أو نقابة مع صاحب عمل معين فإنه لا يسري إلا على عمال صاحب العمل المعني بذلك. والمادة 116: لا يكون عقد العمل الجماعي نافذًا إلا بعد تسجيله لدى الوزارة المختصة ونشر ملخصه في الجريدة الرسمية، ويجوز للوزارة المختصة أن تعترض على الشروط التي تراها مخالفة للقانون، وعلى الطرفين تعديل العقد خلال خمسة عشر يومًا من تاريخ استلام الاعتراض وإلا اعتُبر طلب التسجيل كأن لم يكن.",
          collectiveLabourSimple: "<strong>ببساطة:</strong> إذا أبرمت نقابة المنشأة عقد عمل جماعيًا سرى على كل عمال المنشأة حتى غير الأعضاء، مع مراعاة الشروط الأكثر فائدة للعامل (المادة 115)؛ أما العقد مع صاحب عمل معيّن فلا يسري إلا على عماله. ولا ينفذ العقد إلا بعد تسجيله بالوزارة المختصة ونشر ملخصه بالجريدة الرسمية. توعية عامة وليست استشارة قانونية.",
          collectiveLabourRef1: "القانون رقم 6 لسنة 2010",
          collectiveLabourRef2: "قانون العمل في القطاع الأهلي",
          collectiveLabourRef3: "نص المواد 115 و116 و121",
          penaltyRegsLabourTitle: "المادة 36 من قانون العمل — لائحة الجزاءات لا تُطبَّق قبل اعتماد الوزارة",
          penaltyRegsLabourText: "المادة 36: يجب على صاحب العمل أن يعتمد لائحة الجزاءات قبل تطبيقها من الوزارة. وللوزارة أن تعدّل فيها طبقًا لطبيعة نشاط المنشأة أو ظروف العمل بما يتفق وأحكام هذا القانون. وعلى الوزارة عرض هذه اللوائح على المنظمة المختصة إن وجدت، وإن لم توجد المنظمة المختصة يتم اللجوء للاتحاد العام ليبدي ملاحظاته واقتراحاته على هذه اللوائح.",
          penaltyRegsLabourSimple: "<strong>ببساطة:</strong> صاحب العمل لازم ياخذ اعتماد الوزارة على لائحة الجزاءات قبل ما يطبّقها، والوزارة تقدر تعدّل فيها بما يتفق مع القانون، وتعرضها على المنظمة المختصة أو الاتحاد العام لإبداء الملاحظات. تنبيه: هذا الحكم في المادة 36، أما المادة 32 فتتعلق بفترة التجربة. توعية عامة وليست استشارة قانونية.",
          penaltyRegsLabourRef1: "القانون رقم 6 لسنة 2010",
          penaltyRegsLabourRef2: "قانون العمل في القطاع الأهلي",
          penaltyRegsLabourRef3: "نص المادة 36",
          cyberFraud35Title: "المادة 3 بند 5 من قانون جرائم تقنية المعلومات — حساب منتحل أخذ فلوس رفيجك؟",
          cyberFraud35Text: "المادة 3: يعاقب بالحبس مدة لا تجاوز ثلاث سنوات وبغرامة لا تقل عن ثلاثة آلاف دينار ولا تجاوز عشرة آلاف دينار أو بإحدى هاتين العقوبتين كل من: 5- توصّل عن طريق الشبكة المعلوماتية أو باستخدام وسيلة من وسائل تقنية المعلومات إلى الاستيلاء لنفسه أو لغيره على مال أو منفعة أو مستند أو توقيع على مستند، وذلك باستعمال طريقة احتيالية أو باتخاذ اسم كاذب أو انتحال صفة غير صحيحة متى كان ذلك من شأنه خداع المجني عليه.",
          cyberFraud35Simple: "<strong>ببساطة:</strong> الاستيلاء بوسيلة تقنية على مال أو منفعة أو مستند أو توقيع، بطريقة احتيالية أو باسم كاذب أو انتحال صفة غير صحيحة تخدع المجني عليه — مثل حساب منتحل يطلب تحويلًا — عقوبته حبس حتى 3 سنوات وغرامة من 3,000 إلى 10,000 د.ك أو إحدى العقوبتين. توعية عامة وليست استشارة قانونية.",
          cyberFraud35Ref1: "القانون رقم 63 لسنة 2015",
          cyberFraud35Ref2: "قانون مكافحة جرائم تقنية المعلومات",
          cyberFraud35Ref3: "نص المادة 3 بند 5",
          buggy33bisTitle: "المادتان 33 مكررًا (5) و41 (2) من قانون المرور — الباجي والدراجة خارج المكان المخصص",
          buggy33bisText: "المادة 33 مكررًا: مع عدم الإخلال بالتدابير المقررة في هذا القانون أو بأي عقوبة أشد في أي قانون آخر، يعاقب بالحبس مدة تزيد عن سنة ولا تجاوز ثلاث سنوات وبغرامة لا تزيد على ألف دينار ولا تقل عن ستمائة دينار أو بإحدى هاتين العقوبتين كل من ارتكب فعلًا من الأفعال الآتية: 5- قيادة مركبات (الباجيات) والدراجات في غير الأماكن المخصصة لها. والمادة 41 بند 2: يجوز قبول الصلح ممن يرتكب فعلًا من أفعال المادة 33 مكررًا بأن يدفع مبلغ مائة وخمسين دينارًا، والسداد في الجهة التي تحددها الإدارة العامة للمرور خلال شهرين من تاريخ ارتكاب الفعل أو إعلان المتهم إذا كان تحرير المحضر قد تم بغيبته.",
          buggy33bisSimple: "<strong>ببساطة:</strong> قيادة الباجي أو الدراجة برا المكان المخصص لها: إذا انقبل الصلح فالمبلغ 150 د.ك، وإذا أُحيلت للمحكمة فالعقوبة حبس أكثر من سنة وحتى 3 سنوات وغرامة 600 إلى 1,000 د.ك أو إحدى العقوبتين، دون إخلال بالتدابير أو بعقوبة أشد. توعية عامة وليست استشارة قانونية.",
          buggy33bisRef1: "المرسوم بقانون رقم 67 لسنة 1976، معدلًا بالمرسوم بقانون رقم 5 لسنة 2025",
          buggy33bisRef2: "قانون المرور",
          buggy33bisRef3: "نص المادتين 33 مكررًا (5) و41 (2)",
          easement964Title: "المادة 964 من القانون المدني — جارك يبي يغيّر ممر لك عليه حق ارتفاق؟",
          easement964Text: "المادة 964: 1- لا يجوز لمالك العقار المرتفق به أن يعمل شيئًا يؤدي إلى الانتقاص من استعمال حق الارتفاق أو جعله أكثر مشقة. 2- ومع ذلك إذا كان الموضع الذي عُيّن أصلًا قد أصبح من شأنه أن يزيد في عبء الارتفاق، أو أصبح الارتفاق مانعًا من إحداث تحسينات في العقار المرتفق به، فلمالك هذا العقار أن يطلب نقل الارتفاق إلى موضع آخر من العقار أو إلى عقار آخر يملكه هو أو يملكه غيره إذا قبل ذلك، كل هذا متى كان استعمال الارتفاق ميسورًا في وضعه الجديد بالقدر الذي كان عليه في وضعه السابق.",
          easement964Simple: "<strong>ببساطة:</strong> ما يجوز لمالك العقار المرتفق به ينقص من استعمال حق الارتفاق أو يصعّبه؛ لكن إذا الموضع الأصلي صار يزيد عبء الارتفاق أو يمنع تحسين عقاره، يقدر يطلب نقله لموضع آخر بعقاره أو لعقار آخر يملكه أو يملكه غيره بموافقته، بشرط بقاء الاستعمال بنفس السهولة. توعية عامة وليست استشارة قانونية.",
          easement964Ref1: "المرسوم بقانون رقم 67 لسنة 1980",
          easement964Ref2: "القانون المدني",
          easement964Ref3: "نص المادة 964",
          writeAgreementTitle: "وثّق اتفاقك كتابةً قبل أي التزام",
          writeAgreementText: "قبل ما تلتزم بأي اتفاق... وثّقه كتابةً. الاتفاق الشفهي ممكن يُنسى أو يُفسَّر بأكثر من طريقة، أما المكتوب فيحفظ حق الطرفين ويوضّح الالتزامات من البداية. اكتب: أطراف الاتفاق، والمقابل، والمدة، وشروط الإنهاء.",
          writeAgreementSimple: "<strong>ببساطة:</strong> تذكير بسيط اليوم قد يوفّر عليك نزاعًا طويلًا غدًا؛ فقبل أي التزام اكتب أطراف الاتفاق والمقابل والمدة وشروط الإنهاء، واحتفظ بنسخة عندك. توعية عامة وليست استشارة قانونية.",
          writeAgreementRef1: "توعية عامة",
          writeAgreementRef2: "القانون بالكويتي",
          writeAgreementRef3: "توثيق الاتفاق كتابةً",
          chequeVsBillTitle: "المادتان 453 و532 من قانون التجارة — الفرق بين الشيك والكمبيالة: متى تستحق كل ورقة؟",
          chequeVsBillText: "المادة 453: ميعاد استحقاق الكمبيالة يكون على أحد الوجوه الآتية: أ- لدى الاطلاع. ب- بعد مضي مدة معينة من الاطلاع. ج- بعد مضي مدة معينة من تاريخ الكمبيالة. د- في يوم معين. والكمبيالات المشتملة على مواعيد استحقاق أخرى أو على مواعيد استحقاق متعاقبة تكون باطلة. المادة 532: يكون الشيك مستحق الوفاء بمجرد الاطلاع عليه وكل بيان مخالف لذلك يعتبر كأن لم يكن، وإذا قُدّم الشيك للوفاء قبل اليوم المبين فيه كتاريخ لإصداره وجب وفاؤه في يوم تقديمه.",
          chequeVsBillSimple: "<strong>ببساطة:</strong> الشيك أداة وفاء مستحقة بمجرد الاطلاع، حتى لو قُدّم قبل التاريخ المكتوب عليه. أما الكمبيالة فاستحقاقها بحسب ما هو مكتوب فيها: لدى الاطلاع، أو بعد مدة من الاطلاع أو من تاريخها، أو في يوم معين؛ فاقرأ ميعاد الاستحقاق قبل ما تقبلها. توعية عامة وليست استشارة قانونية.",
          chequeVsBillRef1: "المرسوم بقانون رقم 68 لسنة 1980",
          chequeVsBillRef2: "قانون التجارة",
          chequeVsBillRef3: "نص المادتين 453 و532",
          art8RentTitle: "المادة 8 من قانون إيجار العقارات — المؤجر تأخر في إصلاح تسريب أو عطل ضروري؟",
          art8RentText: "المادة 8: يلتزم المؤجر بصيانة العين المؤجرة ويقوم أثناء الإجارة بالترميمات الضرورية، وعلى الأخص القيام بالأعمال اللازمة لصيانة الأسطح والدرج والمصاعد وأنابيب المياه ونزح المجاري الصحية، فإذا تأخر بعد إعذاره في القيام بذلك جاز للمستأجر أن يحصل على ترخيص من القضاء في إجرائها واستيفاء تكاليفها من الأجرة. على أنه إذا كانت تكاليف الصيانة الضرورية قد بلغت حدًا من الجسامة يرهق المؤجر فلا يلتزم المؤجر إلا بالحد المناسب الذي يقدره القاضي — وتراعى في ذلك أجرة العين ومدة بقاء المستأجر فيها — ويكون للمستأجر إما فسخ العقد أو أن يتحمل ما يزيد على هذا الحد. ولا يجوز للمستأجر أن يمنع المؤجر من إجراء الترميمات المستعجلة التي تكون ضرورية لحفظ العين المؤجرة، فإذا ترتب على هذه الترميمات إخلال بالانتفاع بالعين جاز للمستأجر أن يطلب الحكم بفسخ الإيجار أو إنقاص الأجرة.",
          art8RentSimple: "<strong>ببساطة:</strong> الصيانة الضرورية على المؤجر، وعلى الأخص الأسطح والدرج والمصاعد وأنابيب المياه والمجاري. فإذا تأخر بعد إعذاره، تقدر تطلب ترخيصًا من القضاء بإجراء الإصلاح واستيفاء تكاليفه من الأجرة؛ ولا تخصم من الأجرة ولا توقف دفعها من نفسك، فالخصم يكون بالترخيص القضائي. توعية عامة وليست استشارة قانونية.",
          art8RentRef1: "المرسوم بقانون رقم 35 لسنة 1978",
          art8RentRef2: "قانون إيجار العقارات",
          art8RentRef3: "نص المادة 8",
          agency701Title: "المادتان 701 و702 من القانون المدني — وكّلت أحد يتصرف عنك؟ مو كل وكالة تخليه يبيع",
          agency701Text: "المادة 701: 1- الوكالة الواردة في ألفاظ عامة لا تخصيص فيها حتى لنوع التصرف القانوني محل الوكالة، لا تخول الوكيل صفة إلا في أعمال الإدارة. 2- ويعد من أعمال الإدارة الإيجار إذا لم تزد مدته على ثلاث سنوات وأعمال الحفظ والصيانة واستيفاء الحقوق ووفاء الديون، ويدخل فيها أيضًا كل عمل من أعمال التصرف تقتضيه الإدارة. المادة 702: 1- لابد من وكالة خاصة في كل تصرف ليس من أعمال الإدارة، وبوجه خاص في التبرعات والبيع والصلح والرهن والإقرار والتحكيم وكذلك في توجيه اليمين والمرافعة أمام القضاء. 2- وتصح الوكالة الخاصة في نوع معين من أنواع التصرفات القانونية ولو لم يعين محل هذا التصرف على وجه التخصيص، إلا إذا كان التصرف من التبرعات.",
          agency701Simple: "<strong>ببساطة:</strong> الوكالة العامة بألفاظ عامة تشمل أعمال الإدارة بس — مثل الإيجار حتى ثلاث سنوات والحفظ والصيانة واستيفاء الحقوق ووفاء الديون — أما البيع والرهن والهبة والصلح فتحتاج وكالة خاصة تذكرها. فحدّد الصلاحيات كتابةً، واذكر كل تصرف تبيه صراحةً، وحدّد مدة للوكالة. توعية عامة وليست استشارة قانونية.",
          agency701Ref1: "المرسوم بقانون رقم 67 لسنة 1980",
          agency701Ref2: "القانون المدني",
          agency701Ref3: "نص المادتين 701 و702",
          installment136Title: "المواد 136–139 من قانون التجارة — اشتريت بالتقسيط وتعثرت؟",
          installment136Text: "المادة 136: البيع بالتقسيط إذا لم يدفع المشتري أحد أقساط الثمن المتفق عليه فلا يجوز الحكم بفسخ البيع إذا تبين أنه قام بتنفيذ الجزء الأكبر من التزاماته. المادة 137: إذا احتفظ البائع بملكية المنقول المبيع حتى أداء أقساط الثمن بأجمعها اكتسب المشتري هذه الملكية بأداء القسط الأخير، ويتحمل المشتري تبعة هلاك المبيع من وقت تسليمه إليه. المادة 138: لا يجوز للمشتري التصرف في المبيع قبل أداء الأقساط بأكملها إلا إذا وافق البائع على ذلك كتابة، وكل تصرف يجريه المشتري للغير بالمخالفة لهذا الحكم لا يكون نافذًا في حق البائع إذا ثبت علم الغير وقت التصرف بعدم أداء الثمن بأكمله. المادة 139: للبائع عند تصرف المشتري في المبيع قبل أداء أقساط الثمن بأكملها وبغير موافقة منه أن يطالب المشتري بأداء الأقساط الباقية فورًا.",
          installment136Simple: "<strong>ببساطة:</strong> إذا نفذت الجزء الأكبر من التزاماتك، ما يجوز الحكم بفسخ البيع بسبب تأخرك عن قسط واحد. وإذا احتفظ البائع بالملكية حتى نهاية الأقساط، فالملكية تصير لك مع آخر قسط، وما تقدر تتصرف في السلعة قبلها إلا بموافقته كتابةً؛ وتصرفك دون موافقته يخليه يطالبك بباقي الأقساط فورًا. اقرأ العقد واحتفظ بإيصالات كل قسط. توعية عامة وليست استشارة قانونية.",
          installment136Ref1: "المرسوم بقانون رقم 68 لسنة 1980",
          installment136Ref2: "قانون التجارة",
          installment136Ref3: "نص المواد 136–139",
          transferProofTitle: "المادتان 1 و21 من قانون الإثبات والمادة 3 من قانون المعاملات الإلكترونية — حوّلت مبلغ لأحد؟ احتفظ بالإثبات",
          transferProofText: "المادة 1 من قانون الإثبات: على الدائن إثبات الالتزام وعلى المدين إثبات التخلص منه. المادة 21 من قانون الإثبات: تأشير الدائن على سند الدين بخطه ودون توقيع منه بما يفيد براءة ذمة المدين يعتبر حجة عليه إلى أن يثبت العكس، ويكون تأشير الدائن بمثل ذلك حجة عليه أيضًا ولو لم يكن بخطه ولا موقعًا منه ما دام السند لم يخرج قط من حيازته؛ وكذلك يكون الحكم إذا أثبت الدائن بخطه ودون توقيع منه ما يفيد براءة ذمة المدين في نسخة أصلية أخرى للسند أو مخالصة وكانت النسخة أو المخالصة في يد المدين. المادة 3 من قانون المعاملات الإلكترونية (مستبدلة بالمرسوم بقانون رقم 148 لسنة 2025): يكون كل من السجل، والمستند، والرسالة، والمعاملة، والتوقيع الإلكتروني في مجال المعاملات المدنية والتجارية والإدارية منتجًا لذات الآثار القانونية المترتبة على الوثائق والمستندات الورقية والتوقيعات الكتابية، وتعد مستوفاة جميع الأركان المتطلبة لانعقاد التصرف أو ترتيب أي أثر قانوني آخر، بما في ذلك التسجيل أو الإشهار إذا أنشأت الجهة المناط بها ذلك سجلًا إلكترونيًا تقيد فيه البيانات أو المعاملات وفقًا للأحكام والضوابط المقررة في هذا القانون، وذلك دون الإخلال بما هو منصوص عليه في أي قانون آخر.",
          transferProofSimple: "<strong>ببساطة:</strong> كشف الحساب يثبت انتقال المبلغ، بس ما يثبت ليش حوّلته: قرض ولا هدية ولا سداد دين؟ فحوّل عن طريق البنك واكتب سبب التحويل في خانة البيان، واحتفظ بإشعار التحويل ورسالة تأكيد المبلغ وموعد السداد. وإذا سدّدت دينك اطلب مخالصة مكتوبة أو تأشيرًا بخط الدائن على سند الدين يفيد براءة ذمتك. توعية عامة وليست استشارة قانونية.",
          transferProofRef1: "المرسوم بقانون رقم 39 لسنة 1980 والقانون رقم 20 لسنة 2014",
          transferProofRef2: "قانون الإثبات وقانون المعاملات الإلكترونية",
          transferProofRef3: "نص المواد 1 و21 و3",
          art19ConsumerTitle: "المادة 19 من قانون حماية المستهلك — بتطلب من متجر أونلاين؟ تأكد إنك تعرف منو البائع",
          art19ConsumerText: "المادة 19: على المزود أن يضع على جميع المراسلات والمستندات والمحررات التي تصدر عنه في تعامله أو تعاقده مع المستهلك، بما في ذلك المحررات والمستندات الإلكترونية، البيانات التي من شأنها تحديد شخصيته، وخاصة بيانات قيده في السجل الخاص بنشاطه وعلامته التجارية إن وجدت.",
          art19ConsumerSimple: "<strong>ببساطة:</strong> اسم الحساب بروحه مو دايم يبيّن لك منو تتعامل معاه؛ فالقانون يلزم المزود يحط في مراسلاته ومستنداته، حتى الإلكترونية، بيانات تعرّفك عليه، وبالأخص بيانات قيده في سجل نشاطه وعلامته التجارية إن وجدت. قبل لا تدفع، اطلب مستندًا يوضح بيانات المزود واحتفظ بنسخة منه. توعية عامة وليست استشارة قانونية.",
          art19ConsumerRef1: "القانون رقم 39 لسنة 2014",
          art19ConsumerRef2: "قانون حماية المستهلك",
          art19ConsumerRef3: "نص المادة 19",
          domestic4Title: "المادة 4 من قانون العمالة المنزلية والمادة 17 من لائحته التنفيذية — طلبوا من العامل المنزلي فلوس عشان يشغّلونه؟",
          domestic4Text: "المادة 4 من القانون: يحظر على المرخص له أو العاملين لديه أو المتعاونين معه داخل وخارج الكويت تقاضي أي مبالغ من العامل المنزلي ومن في حكمه مقابل تشغيله لدى صاحب العمل أو استبقائه لديه بطريق مباشر أو غير مباشر، وفي حال ثبوت القيام بذلك وفي أي مرحلة من مراحل الاستخدام، يعاقب المرخص له وفقًا لما هو منصوص عليه في قانون الجزاء عن جريمتي الابتزاز والكسب غير المشروع، ولا يجوز له استخدام مكتب الاستقدام كمسكن للعمالة. المادة 17 من اللائحة التنفيذية: يحظر على المرخص له أو العاملين لديه أو المتعاونين معه — سواء داخل دولة الكويت أو خارجها — تقاضي أي مبالغ من العامل المنزلي بطريق مباشر أو غير مباشر مقابل استقدامه أو استبقائه لدى صاحب العمل.",
          domestic4Simple: "<strong>ببساطة:</strong> مكتب الاستقدام المرخّص والعاملون فيه والمتعاونون معاه داخل الكويت وخارجها ممنوعون من أخذ أي مبلغ من العامل المنزلي مقابل تشغيله أو إبقائه عند صاحب العمل، مباشرة أو عن طريق وسيط. إذا طلبوا مبلغًا لهالسبب، احتفظ بالرسائل وأي إيصال عندك. توعية عامة وليست استشارة قانونية.",
          domestic4Ref1: "القانون رقم 68 لسنة 2015 والقرار رقم 22 لسنة 2022",
          domestic4Ref2: "قانون العمالة المنزلية ولائحته التنفيذية",
          domestic4Ref3: "نص المادتين 4 و17",
          disability20Title: "المادتان 1 (بند 6) و20 من قانون حقوق الأشخاص ذوي الإعاقة — سهولة الوصول للمباني تبدأ من التصميم",
          disability20Text: "المادة 1 بند 6: التصميم العام: تصمم المباني والمنشآت والمرافق العامة والمنشآت الخاصة الاستخدام وكذلك المنتجات والبرامج والخدمات بما يتلاءم واستخدام الأشخاص ذوي الإعاقة. المادة 20: تلتزم الجهات الحكومية والأهلية في إنشاء المرافق والمباني عامة الاستخدام التقيد بالتصميم العام المشار إليه في المادة 1 من هذا القانون.",
          disability20Simple: "<strong>ببساطة:</strong> لما جهة حكومية أو أهلية تنشئ مبنى أو مرفقًا للاستخدام العام، القانون يلزمها تراعي «التصميم العام»، يعني تصمّم المكان من البداية بشكل يناسب استخدام الأشخاص ذوي الإعاقة. توعية عامة وليست استشارة قانونية.",
          disability20Ref1: "القانون رقم 8 لسنة 2010",
          disability20Ref2: "قانون حقوق الأشخاص ذوي الإعاقة",
          disability20Ref3: "نص المادتين 1 بند 6 و20",
          art243CivilTitle: "المادة 243 من القانون المدني — إذا الحيوان فلت وسبّب ضرر، منو يتحمّل المسؤولية؟",
          art243CivilText: "المادة 243: 1- كل من يتولى حراسة شيء مما يتطلب عناية خاصة لمنع وقوع الضرر منه يلتزم بتعويض الضرر الذي يحدثه هذا الشيء، ما لم يثبت أن هذا الضرر قد وقع بسبب أجنبي من قوة قاهرة أو حادث فجائي أو فعل المضرور أو فعل الغير. 2- وتعتبر الأشياء التي تتطلب عناية خاصة لمنع وقوع الضرر منها السيارات والطائرات وغيرها من المركبات الأخرى والآلات الميكانيكية والسفن والأسلحة والأسلاك والمعدات الكهربائية والحيوانات والمباني، وكل شيء آخر يكون بحسب طبيعته أو بحسب وضعه مما يعرّض للخطر. 3- وتبقى الحراسة على الحيوان ثابتة للحارس، حتى لو ضل الحيوان أو تسرب، وذلك إلى أن يسيطر عليه غيره لحساب نفسه.",
          art243CivilSimple: "<strong>ببساطة:</strong> مجرد إن الحيوان فلت ما ينهي حراسة المسؤول عنه؛ الحراسة تبقى عليه إلى أن يسيطر عليه شخص ثاني لحسابه، وإذا سبّب الحيوان ضررًا يلتزم الحارس بالتعويض إلا إذا أثبت سببًا أجنبيًا كقوة قاهرة أو فعل المتضرر أو فعل الغير. العبرة بمن كان يتولّى الحراسة، مو باسم المالك بروحه. توعية عامة وليست استشارة قانونية.",
          art243CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
          art243CivilRef2: "القانون المدني",
          art243CivilRef3: "نص المادة 243",
          art33LabourTitle: "المادة 33 من قانون العمل — تشتغل عند مقاول من الباطن؟ متى تتساوى حقوقك مع عمال صاحب العمل الأصلي؟",
          art33LabourText: "المادة 33: إذا عهد صاحب العمل إلى آخر بتأدية عمل من أعماله أو جزء منها من الباطن وكان ذلك في ظروف عمل واحدة وجب على من عهد إليه بالعمل أن يسوي بين عماله وعمال صاحب العمل الأصلي في جميع الحقوق ويكون كل منهما متضامنًا مع الآخر في ذلك.",
          art33LabourSimple: "<strong>ببساطة:</strong> إذا عهد صاحب العمل بمهمة من أعماله أو بجزء منها إلى مقاول من الباطن وكانت ظروف العمل واحدة، لازم المقاول يساوي بين عماله وعمال صاحب العمل الأصلي في جميع الحقوق، والاثنين مسؤولين بالتضامن. ووجود مقاول من الباطن بروحه مو كافي؛ القانون يشترط وحدة ظروف العمل. توعية عامة وليست استشارة قانونية.",
          art33LabourRef1: "القانون رقم 6 لسنة 2010",
          art33LabourRef2: "قانون العمل في القطاع الأهلي",
          art33LabourRef3: "نص المادة 33",
          consumerReg53Title: "المادة 53 بندا 6 و10 من اللائحة التنفيذية لقانون حماية المستهلك — الوكيل بدّل قطعة أثناء الصيانة؟ تقدر تشوفها قبل دفع الرسوم",
          consumerReg53Text: "المادة 53: يلتزم الوكيل عند تقديم خدمات الصيانة الدورية للمنتج محل الضمان بما يلي: ... 6- تقديم كشف بالكلفة التقديرية للصيانة في أي وقت بناء على طلب المستهلك. ... 10- الاحتفاظ بقطع الغيار المستبدلة وتقديمها للمستهلك قبل دفع الرسوم المستوجبة، وللمستهلك التنازل عنها للوكيل بقصد إتلافها بالطرق المناسبة.",
          consumerReg53Simple: "<strong>ببساطة:</strong> إذا الوكيل يسوي الصيانة الدورية لمنتج مشمول بالضمان، عليه يحتفظ بقطع الغيار اللي استبدلها ويقدمها لك قبل ما تدفع الرسوم المستحقة، وإذا ما تبيها تقدر تتنازل عنها للوكيل عشان يتلفها بالطريقة المناسبة. وتقدر تطلب منه كشفًا بالكلفة التقديرية للصيانة. توعية عامة وليست استشارة قانونية.",
          consumerReg53Ref1: "القرار رقم 27 لسنة 2015",
          consumerReg53Ref2: "اللائحة التنفيذية لقانون حماية المستهلك رقم 39 لسنة 2014",
          consumerReg53Ref3: "نص المادة 53 بندي 6 و10",
          art858CivilTitle: "المادة 858 من القانون المدني — المصعد المشترك يحتاج صيانة؟ شلون تتوزع الكلفة؟",
          art858CivilText: "المادة 858: 1- نفقات حفظ الأجزاء المشتركة وصيانتها وإدارتها وتجديدها يتحملها جميع الملاك كل بنسبة حصته في تلك الأجزاء. 2- ومع ذلك فنفقات الخدمات المشتركة التي تخص بعض الملاك أو يتفاوت الانتفاع بها تفاوتًا واضحًا توزع بنسبة ما يعود منها على كل طابق أو شقة من منفعة. 3- كل ذلك ما لم يتفق على خلافه.",
          art858CivilSimple: "<strong>ببساطة:</strong> إذا المصعد من الأجزاء المشتركة بين الملاك، فنفقات حفظ الأجزاء المشتركة وصيانتها وإدارتها وتجديدها تتوزع بنسبة حصة كل مالك فيها، مو شرط يدفع الكل نفس المبلغ. أما الخدمة المشتركة اللي تخص بعض الملاك أو تتفاوت استفادتهم منها بشكل واضح، فنفقاتها بحسب المنفعة لكل طابق أو شقة، ما لم يتفق الملاك على خلاف ذلك. توعية عامة وليست استشارة قانونية.",
          art858CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
          art858CivilRef2: "القانون المدني",
          art858CivilRef3: "نص المادة 858",
          art477CivilTitle: "المادة 477 من القانون المدني — منو يتحمّل مصاريف تسليم السلعة، البائع ولا المشتري؟",
          art477CivilText: "المادة 477: نفقات التسليم تكون على البائع ما لم يقض الاتفاق أو العرف بغير ذلك.",
          art477CivilSimple: "<strong>ببساطة:</strong> الأصل إن مصاريف تسليم السلعة على البائع، لكن إذا اتفق البائع والمشتري على غير ذلك أو كان فيه عرف يقضي بغير هالقاعدة يُعمل بالاتفاق أو العرف بحسب الحالة؛ فرسوم التوصيل مو ممنوعة بحد ذاتها إذا اتفقتوا إن المشتري يتحمّلها. توعية عامة وليست استشارة قانونية.",
          art477CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
          art477CivilRef2: "القانون المدني",
          art477CivilRef3: "نص المادة 477",
          art22EvidenceTitle: "المادة 22 من قانون الإثبات — الورقة اللي تحتاجها للدعوى موجودة عند خصمك؟",
          art22EvidenceText: "المادة 22: يجوز للخصم في الحالات الآتية أن يطلب إلزام خصمه بتقديم أية ورقة منتجة في الدعوى تكون تحت يده: أ- إذا كان القانون يجيز مطالبته بتقديمها أو تسليمها. ب- إذا كانت مشتركة بينه وبين خصمه، وتعتبر الورقة مشتركة على الأخص إذا كانت لمصلحة الخصمين أو كانت مثبتة لالتزاماتهما وحقوقهما المتبادلة. ج- إذا استند إليها خصمه في أية مرحلة من مراحل الدعوى. ويجب أن يبين في هذا الطلب أوصاف الورقة وفحواها تفصيلًا والواقعة التي يستدل بها عليها والدلائل والظروف المؤيدة لوجودها تحت يد الخصم ووجه إلزام الخصم بتقديمها.",
          art22EvidenceSimple: "<strong>ببساطة:</strong> تقدر تطلب من المحكمة إلزام خصمك بتقديم ورقة عنده تفيد في الدعوى إذا القانون يجيز لك مطالبته فيها، أو كانت الورقة مشتركة بينكم، أو استند إليها خصمك في أي مرحلة. وبالطلب حدّد أوصاف الورقة ومضمونها والواقعة اللي تبي تثبتها وشنو يدل إنها عنده وليش يكون ملزمًا بتقديمها؛ فوجودها عنده بروحه مو كافي. توعية عامة وليست استشارة قانونية.",
          art22EvidenceRef1: "المرسوم بقانون رقم 39 لسنة 1980",
          art22EvidenceRef2: "قانون الإثبات في المواد المدنية والتجارية",
          art22EvidenceRef3: "نص المادة 22",
          art12ProcTitle: "المادة 12 من قانون المرافعات — الإعلان القضائي الإلكتروني: العبرة بالإرسال ولا بثبوت الاستلام؟",
          art12ProcText: "المادة 12 (معدلة بالقانون رقم 9 لسنة 2020): يعتبر الإعلان الإلكتروني منتجًا لآثاره من وقت ثبوت استلام المعلن إليه الإعلان من الجهة المختصة المكلفة بتنفيذه والذي يمكن استخراجه منها لاحقًا، وتعتبر البيانات الصادرة من الأنظمة الإلكترونية بمثابة الأصل في الأحوال التي يتطلب فيها القانون مباشرة الإجراء على أصل المستند، ولا يترتب البطلان على خلوها من توقيع المستلم. ويعتبر الإعلان الورقي منتجًا لآثاره من وقت تسليم الصورة إلى المعلن إليه، أو من وقت امتناعه عن تسلمها أو عن التوقيع على الأصل باستلامها ما دامت الإجراءات المنصوص عليها في الفقرة الرابعة من المادة التاسعة قد اتبعت.",
          art12ProcSimple: "<strong>ببساطة:</strong> في المرافعات المدنية والتجارية، الإعلان الإلكتروني ينتج أثره من وقت ثبوت إن الشخص المعلن إليه استلم الإعلان، والجهة المختصة بتنفيذ الإعلان هي اللي يُستخرج منها ما يثبت الاستلام؛ فمجرد إرسال الإعلان مو هو نفسه ثبوت استلامه. توعية عامة وليست استشارة قانونية.",
          art12ProcRef1: "المرسوم بقانون رقم 38 لسنة 1980، معدلًا بالقانون رقم 9 لسنة 2020",
          art12ProcRef2: "قانون المرافعات المدنية والتجارية",
          art12ProcRef3: "نص المادة 12",
          info8Title: "المادة 8 من قانون حق الاطلاع على المعلومات — قدّمت طلب اطلاع على معلومات؟ متى يردّون عليك؟",
          info8Text: "المادة 8: يجب على الموظف المختص — بعد العرض على رئيس الجهة أو من يفوضه — الرد على الطالب خلال عشرة أيام عمل من تاريخ تسلمه، ويجوز تمديد هذه المدة لمدة مماثلة أو أكثر إذا كان الطلب يتضمن عددًا كثيرًا من المعلومات، أو كان الوصول إلى المعلومة يستوجب استشارة جهة أخرى مع إخطار الطالب بذلك، على ألا يزيد مجموع هذه المدد في جميع الأحوال على ثلاثة أشهر.",
          info8Simple: "<strong>ببساطة:</strong> الأصل إن الموظف المختص يرد عليك خلال 10 أيام عمل من تاريخ تسلّمه الطلب، ويجوز تمديد المهلة إذا طلبت معلومات كثيرة أو كان الوصول للمعلومة يحتاج استشارة جهة ثانية، مع إخطارك بالتمديد، ومجموع المدد ما يتجاوز 3 أشهر. ومو كل رد يعني الموافقة على الطلب. توعية عامة وليست استشارة قانونية.",
          info8Ref1: "القانون رقم 12 لسنة 2020",
          info8Ref2: "قانون حق الاطلاع على المعلومات",
          info8Ref3: "نص المادة 8",
          competition5Title: "المادة 5 بند (أ) من قانون حماية المنافسة — محلّين ينافسون بعض اتفقوا يثبّتون السعر؟",
          competition5Text: "المادة 5: يحظر على الأشخاص القيام بأية اتفاقات أو أعمال مرتبطة بعلاقات أفقية على النحو التالي: أ- تحديد أسعار المنتجات محل التعامل بشكل مباشر أو غير مباشر بالرفع أو الخفض أو التثبيت، أو فرض أي شروط تجارية مقيدة فيما يتعلق ببيع أو توزيع سلعة أو توريد خدمة، أو بأية صورة أخرى بما يتعارض مع آلية السوق.",
          competition5Simple: "<strong>ببساطة:</strong> قانون حماية المنافسة يحظر اتفاق المنافسين على تحديد أسعار المنتجات اللي يتعاملون فيها، سواء برفعها أو خفضها أو تثبيتها، بشكل مباشر أو غير مباشر. ومجرد تشابه الأسعار مو هو نفسه وجود اتفاق بين المنافسين؛ القاعدة تتعلق باتفاقهم أو ممارستهم المشتركة لتحديد السعر. توعية عامة وليست استشارة قانونية.",
          competition5Ref1: "القانون رقم 72 لسنة 2020",
          competition5Ref2: "قانون حماية المنافسة",
          competition5Ref3: "نص المادة 5 بند (أ)",
          copyright31Title: "المادة 31 ثانيًا من قانون حقوق المؤلف والحقوق المجاورة — تبي تقتبس فقرة من كتاب؟ ذكر المصدر بروحه مو كافي",
          copyright31Text: "المادة 31: مع عدم الإخلال بحقوق المؤلف الأدبية والمالية طبقًا لأحكام هذا القانون، يجوز استعمال الغير للمصنف في بعض الحالات الخاصة وبدون إذن صاحب حق المؤلف ودون أداء تعويض له، شريطة ألا يتعارض هذا الاستعمال مع الاستغلال العادي للمصنف ولا يلحق ضررًا غير مبرر بالمصالح المشروعة لصاحب الحق، مع ذكر المصدر واسم المؤلف كلما كان ذلك ممكنًا. ويدخل في عداد الاستعمال المشروع على وجه الخصوص ما يلي: ... ثانيًا: الاستشهاد بفقرات من ذلك المصنف في مصنف آخر، بشرط أن يكون الاستشهاد متمشيًا مع العرف الجاري وغير جوهري، وبالقدر الذي يسوغه الهدف المنشود، وأن يذكر المصدر واسم المؤلف، وينطبق ذلك على الخلاصات الصحفية المنقولة من الصحف والدوريات.",
          copyright31Simple: "<strong>ببساطة:</strong> القانون يجيز الاستشهاد بفقرات من مصنّف في عمل ثاني إذا كان الاقتباس متماشيًا مع العرف، وما كان جوهريًا، واقتصر على القدر اللي يبرّره الهدف، مع ذكر المصدر واسم المؤلف، وألا يتعارض الاستعمال مع الاستغلال العادي للمصنّف ولا يضر بمصالح صاحب الحق المشروعة من غير مبرّر؛ فذكر المصدر مو تصريح مفتوح تنقل الكتاب أو جزءًا جوهريًا منه. توعية عامة وليست استشارة قانونية.",
          copyright31Ref1: "القانون رقم 75 لسنة 2019",
          copyright31Ref2: "قانون حقوق المؤلف والحقوق المجاورة",
          copyright31Ref3: "نص المادة 31 ثانيًا",
          art218PenalTitle: "المادة 218 من قانون الجزاء — لقيت محفظة ضايعة؟ مو معناته إنها صارت لك",
          art218PenalText: "المادة 218: يعد سارقًا من يلتقط شيئًا مفقودًا بنية امتلاكه، سواء توافرت لديه هذه النية وقت الالتقاط أو بعد ذلك.",
          art218PenalSimple: "<strong>ببساطة:</strong> القانون يفرّق بين إنك تلتقط شيئًا مفقودًا وبين إنك تلتقطه بنية تملّكه؛ فاللي يلتقط شيئًا مفقودًا بنية إنه يصير له يُعدّ سارقًا، سواء كانت النية عند الالتقاط أو تكوّنت بعده. لو شلت المحفظة عشان ترجعها فمجرد التقاطها مو سرقة، لكن إذا قررت بعدين تحتفظ فيها لنفسك فتأخر النية ما يغيّر القاعدة. توعية عامة وليست استشارة قانونية.",
          art218PenalRef1: "القانون رقم 16 لسنة 1960",
          art218PenalRef2: "قانون الجزاء",
          art218PenalRef3: "نص المادة 218",
          art51LabourTitle: "المادة 51 من قانون العمل — تشتغل بالقطاع الأهلي وأجرك شهري؟ مكافأة نهاية خدمتك شلون تنحسب؟",
          art51LabourText: "المادة 51: يستحق العامل مكافأة نهاية الخدمة على الوجه الآتي: ... ب- أجر خمسة عشر يومًا عن كل سنة من السنوات الخمس الأولى وأجر شهر عن كل سنة من السنوات التالية بحيث لا تزيد المكافأة في مجموعها عن أجر سنة ونصف وذلك للعمال الذين يتقاضون أجورهم بالشهر. ويستحق العامل مكافأة عن كسور السنة بنسبة ما قضاه منها في العمل وتستقطع من مكافأة نهاية الخدمة المستحقة للعامل قيمة ما قد يكون عليه من ديون أو قروض.",
          art51LabourSimple: "<strong>ببساطة:</strong> إذا أجرك شهري، مكافأتك أجر 15 يومًا عن كل سنة من أول خمس سنوات، وأجر شهر كامل عن كل سنة بعدها، وبحد أقصى أجر سنة ونص. وكسور السنة تنحسب بنسبة مدة شغلك فيها، يعني ما تضيع عليك الأشهر الزايدة. توعية عامة وليست استشارة قانونية.",
          art51LabourRef1: "القانون رقم 6 لسنة 2010",
          art51LabourRef2: "قانون العمل في القطاع الأهلي",
          art51LabourRef3: "نص المادة 51 بند (ب)",
          rentExpiry1926Title: "المواد 19 و20 و26 مكررًا (ب) من قانون إيجار العقارات — انتهت مدة إيجار سكنك؟ انتهاء المدة وحده ما يكفي للإخلاء",
          rentExpiry1926Text: "المادة 19: ينتهي الإيجار بانتهاء المدة المعينة في العقد. المادة 20: استثناءً من أحكام المادة 19 لا يجوز للمؤجر أن يطلب — ولو عند انتهاء مدة الإيجار — إخلاء العين المؤجرة، فيما عدا الأراضي الفضاء، إلا لأحد الأسباب المنصوص عليها في هذه المادة. المادة 26 مكررًا (ب): يجوز للمؤجر في العقارات المؤجرة لغرض السكن إنهاء عقد الإيجار بعد مضي خمس سنوات من تاريخ العقد ما لم يتفق الطرفان على مدة أطول من ذلك، ويمتد العقد بالنسبة للمؤجر لمدة أو لمدد مماثلة، ولكن بالشروط التي يتفق عليها الطرفان، ما لم ينبّه المؤجر المستأجر برغبته في إخلاء العين قبل انقضاء ثلاثة أشهر على الأقل من السنة الأخيرة، ويكون التنبيه بالإخلاء بواسطة مندوب الإعلان، كل ذلك مع عدم الإخلال بحق المؤجر في طلب إخلاء العين المؤجرة للأسباب المنصوص عليها في المادة 20 من هذا القانون، فإذا لم يتفق الطرفان على شروط جديدة وبقي المستأجر منتفعًا بالعين المؤجرة بعلم المؤجر دون اعتراض منه امتد العقد بالنسبة للمؤجر لمدة خمس سنوات أخرى بذات شروطه، ولا يحول ذلك دون إعمال ما تنص عليه المادة 11 من هذا القانون.",
          rentExpiry1926Simple: "<strong>ببساطة:</strong> انتهاء مدة إيجار السكن وحده ما يكفي للإخلاء، وأسباب الإخلاء في المادة 20 تظل قائمة. لكن في السكن يجوز للمؤجر إنهاء العقد بعد مرور خمس سنوات من تاريخه، ما لم تتفقا على مدة أطول، بتنبيه بواسطة مندوب الإعلان قبل انقضاء ثلاثة أشهر على الأقل من السنة الأخيرة. وإذا ما نبّهك وما اتفقتوا على شروط جديدة وبقيت منتفعًا بالسكن بعلمه دون اعتراضه، يمتد العقد خمس سنوات أخرى بذات شروطه؛ ومو معنى هذا إن الإخلاء ممنوع لأي سبب قبل الخمس سنوات، فأسباب المادة 20 قائمة. توعية عامة وليست استشارة قانونية.",
          rentExpiry1926Ref1: "المرسوم بقانون رقم 35 لسنة 1978",
          rentExpiry1926Ref2: "قانون إيجار العقارات",
          rentExpiry1926Ref3: "نص المواد 19 و20 و26 مكررًا (ب)",
          art10ConsumerTitle: "المادة 10 من قانون حماية المستهلك — اشتريت شي وغيّرت رايك؟ عندك 14 يوم ترجّعه",
          art10ConsumerText: "المادة 10: مع عدم الإخلال بأية ضمانات أو شروط قانونية أو اتفاقية أفضل للمستهلك، وفيما لم تحدده اللجنة من مدد أقل بالنظر إلى طبيعة السلعة، للمستهلك خلال أربعة عشر يومًا من تسلم أية سلعة الحق في استبدالها أو إعادتها مع استرداد قيمتها دون أي تكلفة إضافية بشرط أن تكون السلعة بنفس حالتها عند الشراء. وفي جميع الأحوال تكون مسئولية المزودين والموردين في هذا الخصوص مسئولية تضامنية على أن تضع اللائحة التنفيذية ضوابط الاسترجاع. ولا تطبق أحكام هذا النص على السلع الاستهلاكية القابلة للتلف السريع، ما لم يثبت فسادها أو انتهاء صلاحيتها للاستهلاك الآدمي في تاريخ الشراء. ويسري حكم الفقرة الأولى في حالة تلقي المستهلك خدمة معيبة أو منقوصة وفقًا لطبيعة الخدمة وشروط التعاقد عليها والعرف التجاري السائد بشأنها، وفي هذه الحالة يلتزم مزود أو مقدم الخدمة بإعادة مقابلها أو مقابل ما يجبر النقص فيها أو إعادة تقديمها إلى المستهلك. وفي حالة وجود أي خلاف حول وجود عيب بالسلعة أو مطابقتها للمواصفات أو الغرض الذي تم التعاقد عليها من أجله، وكذلك حول وجود عيب أو نقص في الخدمة، يحال الخلاف إلى اللجنة لتصدر قرارًا ملزمًا بشأنها، وتبين اللائحة التنفيذية لهذا القانون إجراءات تطبيق هذه المادة.",
          art10ConsumerSimple: "<strong>ببساطة:</strong> من حقك خلال 14 يومًا من تسلم السلعة تستبدلها أو ترجعها وتسترد قيمتها بدون أي تكلفة إضافية، بشرط تكون بنفس حالتها وقت الشراء. الاستثناء: السلع سريعة التلف، ما تنطبق عليها القاعدة إلا إذا ثبت فسادها أو انتهاء صلاحيتها عند الشراء. واحتفظ بالفاتورة وتاريخ التسلم. توعية عامة وليست استشارة قانونية.",
          art10ConsumerRef1: "القانون رقم 39 لسنة 2014",
          art10ConsumerRef2: "قانون حماية المستهلك",
          art10ConsumerRef3: "نص المادة 10",
          art24LabourTitle: "المادة 24 من قانون العمل — إجازة الوضع.. كم مدتها؟",
          art24LabourText: "المادة 24: تستحق المرأة العاملة الحامل إجازة مدفوعة الأجر لا تحسب من إجازاتها الأخرى لمدة سبعين يومًا للوضع بشرط أن يتم الوضع خلالها. ويجوز لصاحب العمل عقب انتهاء إجازة الوضع منح المرأة العاملة بناءً على طلبها إجازة من دون أجر لا تزيد مدتها على أربعة أشهر لرعاية الطفولة. ولا يجوز لصاحب العمل إنهاء خدمة العاملة أثناء تمتعها بتلك الإجازة أو انقطاعها عن العمل بسبب مرض يثبت بشهادة طبية أنه نتيجة للحمل أو الوضع.",
          art24LabourSimple: "<strong>ببساطة:</strong> تستحق المرأة العاملة الحامل إجازة وضع مدفوعة الأجر مدتها 70 يومًا، ما تنحسب من إجازاتها الأخرى، بشرط يتم الوضع خلالها. وبعدها يجوز لصاحب العمل، بطلب منها، يمنحها إجازة بدون أجر لا تزيد على أربعة أشهر لرعاية الطفولة. وما يجوز إنهاء خدمتها أثناء إجازة الوضع أو انقطاعها بسبب مرض يثبت بشهادة طبية أنه نتيجة للحمل أو الوضع. توعية عامة وليست استشارة قانونية.",
          art24LabourRef1: "القانون رقم 6 لسنة 2010",
          art24LabourRef2: "قانون العمل في القطاع الأهلي",
          art24LabourRef3: "نص المادة 24",
          custody189194Title: "المواد 189 و190 و194 من قانون الأحوال الشخصية — بعد الانفصال.. منو الأحق بحضانة الصغير؟",
          custody189194Text: "المادة 189: أ- حق الحضانة للأم، ثم لأمها وإن علت، ثم للخالة، ثم خالة الأم، ثم عمة الأم، ثم الجدة لأب، ثم الأب، ثم الأخت، ثم العمة، ثم عمة الأب، ثم خالة الأب، ثم بنت الأخ، ثم بنت الأخت، بتقديم الشقيق، ثم لأم، ثم لأب في الجميع. ب- إذا لم يوجد مستحق للحضانة من هؤلاء، انتقل الحق في الحضانة إلى الوصي المختار، ثم الأخ، ثم الجد العاصب، ثم الجد الرحمي، ثم ابن الأخ، ثم العم، ثم ابنه، بتقديم الشقيق، ثم لأم، ثم لأب، متى أمكن ذلك. ج- إذا تساوى المستحقون للحضانة اختار القاضي الأصلح منهم للمحضون. المادة 190: أ- يشترط في مستحق الحضانة: البلوغ، والعقل، والأمانة، والقدرة على تربية المحضون وصيانته صحيًا وخلقيًا. ب- ويشترط في الحاضن أن يكون محرمًا للأنثى، وعنده من يصلح للحضانة من النساء. المادة 194: تنتهي حضانة النساء للغلام بالبلوغ، وللأنثى بزواجها ودخول الزوج بها.",
          custody189194Simple: "<strong>ببساطة:</strong> القانون يرتب مستحقي الحضانة وتبدأ بالأم، ثم أم الأم وإن علت، ثم الخالة، ويجي الأب بعد الجدة لأب بالترتيب، بشرط توفر شروط الحضانة مثل الأمانة والقدرة على تربية المحضون وصيانته صحيًا وخلقيًا. وإذا تساوى المستحقون اختار القاضي الأصلح للمحضون. وحضانة النساء للولد تنتهي ببلوغه، وللبنت بزواجها ودخول الزوج بها. توعية عامة وليست استشارة قانونية.",
          custody189194Ref1: "القانون رقم 51 لسنة 1984",
          custody189194Ref2: "قانون الأحوال الشخصية",
          custody189194Ref3: "نص المواد 189 و190 و194",
          art4AdminTitle: "المادة 4 من المرسوم بقانون رقم 20 لسنة 1981 — سكوت الإدارة أو امتناعها.. يُطعن عليه كقرار إداري؟",
          art4AdminText: "المادة 4: يشترط لقبول الطلبات المبينة بالبنود ثانيًا وثالثًا ورابعًا وخامسًا من المادة الأولى أن يكون الطعن مبنيًا على أحد الأسباب الآتية: أ- عدم الاختصاص. ب- وجود عيب في الشكل. ج- مخالفة القوانين واللوائح أو الخطأ في تأويلها أو تطبيقها. د- إساءة استعمال السلطة. ويعتبر في حكم القرارات الإدارية رفض السلطات الإدارية أو امتناعها عن اتخاذ قرار كان من الواجب اتخاذه وفقًا للقوانين واللوائح.",
          art4AdminSimple: "<strong>ببساطة:</strong> رفض الجهة الإدارية أو امتناعها عن اتخاذ قرار كان من الواجب عليها اتخاذه وفقًا للقوانين واللوائح يُعتبر في حكم القرار الإداري، فيجوز الطعن عليه بالإلغاء أمام الدائرة الإدارية إذا قام سبب من أسباب الطعن: عدم الاختصاص، أو عيب في الشكل، أو مخالفة القوانين واللوائح أو الخطأ في تأويلها أو تطبيقها، أو إساءة استعمال السلطة. وانتبه لميعاد دعوى الإلغاء والتظلم في المادة 7. توعية عامة وليست استشارة قانونية.",
          art4AdminRef1: "المرسوم بقانون رقم 20 لسنة 1981",
          art4AdminRef2: "إنشاء دائرة بالمحكمة الكلية لنظر المنازعات الإدارية",
          art4AdminRef3: "نص المادة 4",
          tadlis151Title: "المواد 151 و152 و153 من القانون المدني — انخدعت بحيل ودخلت العقد؟ متى تطلب إبطاله للتدليس؟",
          tadlis151Text: "المادة 151: يجوز طلب إبطال العقد للتدليس لمن جاء رضاؤه نتيجة حيل وُجهت إليه بقصد تغريره ودفعه بذلك إلى التعاقد، إذا أثبت أنه ما كان يرتضي العقد، على نحو ما ارتضاه عليه، لولا خديعته بتلك الحيل، وذلك مع مراعاة ما تقضي به المادتان 153 و154. المادة 152: يعتبر بمثابة الحيل المكوّنة للتدليس الكذب في الإدلاء بالمعلومات بوقائع التعاقد وملابساته، أو السكوت عن ذكرها، إذا كان ذلك إخلالًا بواجب في الصدق أو المصارحة يفرضه القانون أو الاتفاق أو طبيعة المعاملة أو الثقة الخاصة التي يكون من شأن ظروف الحال أن تجعل للمدلَّس عليه الحق في أن يضعها فيمن غرر به. المادة 153: 1- يلزم، لإبطال العقد على أساس التدليس، أن تكون الحيل قد صدرت من المتعاقد الآخر، أو من نائبه، أو من أحد أتباعه، أو ممن وسطه في إبرام العقد، أو ممن يبرم العقد لمصلحته. 2- فإن صدرت الحيل من الغير، فليس لمن انخدع بها أن يتمسك بالإبطال، إلا إذا كان المتعاقد الآخر، عند إبرام العقد، يعلم بتلك الحيل، أو كان في استطاعته أن يعلم بها.",
          tadlis151Simple: "<strong>ببساطة:</strong> التدليس مو مجرد كلام تسويقي؛ لازم حيل قصدت تغريرك ودفعك للتعاقد، وتثبت إنك ما كنت ترتضي العقد على نحو ما ارتضيته لولا الخديعة. والكذب في معلومات التعاقد أو السكوت عنها قد يكون تدليسًا إذا أخلّ بواجب صدق أو مصارحة يفرضه القانون أو الاتفاق أو طبيعة المعاملة أو ثقة خاصة. ولازم تصدر الحيل من المتعاقد الآخر أو نائبه أو أتباعه أو وسيطه أو من يبرم العقد لمصلحته، أو يعلم بها المتعاقد الآخر أو يستطيع العلم إذا صدرت من الغير. توعية عامة وليست استشارة قانونية.",
          tadlis151Ref1: "المرسوم بقانون رقم 67 لسنة 1980",
          tadlis151Ref2: "القانون المدني",
          tadlis151Ref3: "نص المواد 151 و152 و153",
          art88LabourTitle: "المادة 88 من قانون العمل — منو يأمّن عليك بالشغل؟",
          art88LabourText: "المادة 88: مع مراعاة أحكام قانون التأمينات الاجتماعية يلتزم صاحب العمل بالتأمين على عماله لدى شركات التأمين ضد إصابات العمل وأمراض المهنة.",
          art88LabourSimple: "<strong>ببساطة:</strong> إذا تشتغل بالقطاع الأهلي، صاحب العمل ملزَم بالتأمين على عماله لدى شركات التأمين ضد إصابات العمل وأمراض المهنة، مع مراعاة أحكام قانون التأمينات الاجتماعية. توعية عامة وليست استشارة قانونية.",
          art88LabourRef1: "القانون رقم 6 لسنة 2010",
          art88LabourRef2: "قانون العمل في القطاع الأهلي",
          art88LabourRef3: "نص المادة 88",
          art135LabourTitle: "المادة 135 من قانون العمل — آلة تهدّد سلامة العمال؟ منو يقدر يوقف استعمالها؟",
          art135LabourText: "المادة 135: يكون للموظفين المختصين بالتفتيش، في حالة مخالفة صاحب العمل أحكام المواد 83 و84 و86 من هذا القانون والقرارات الصادرة تنفيذًا له على نحو يهدد بتلوث البيئة والصحة العامة أو بصحة العمال أو سلامتهم، أن يحرروا محضرًا بالمخالفة ورفعه إلى الوزير المختص الذي له بالتنسيق مع الجهات المختصة أن يصدر قرارًا بغلق المحل كليًا أو جزئيًا أو وقف استعمال آلة أو آلات معينة لحين تلافي المخالفة.",
          art135LabourSimple: "<strong>ببساطة:</strong> إذا خالف صاحب العمل المواد 83 أو 84 أو 86 والقرارات المنفّذة لها على نحو يهدد البيئة أو الصحة العامة أو صحة العمال أو سلامتهم، يحرر مفتشو العمل محضرًا بالمخالفة ويرفعونه للوزير المختص، وله بالتنسيق مع الجهات المختصة غلق المحل كليًا أو جزئيًا أو وقف استعمال آلة أو آلات معينة لحين تلافي المخالفة؛ فالوقف مرتبط بتلافي المخالفة، مو عقوبة نهائية بذاته. توعية عامة وليست استشارة قانونية.",
          art135LabourRef1: "القانون رقم 6 لسنة 2010",
          art135LabourRef2: "قانون العمل في القطاع الأهلي",
          art135LabourRef3: "نص المادة 135",
          passenger33bis8Title: "المادتان 33 مكررًا (8) و41 (2) من قانون المرور — توصّل ركاب بأجرة وبدون تصريح؟ هذي مخالفة جسيمة",
          passenger33bis8Text: "المادة 33 مكررًا: مع عدم الإخلال بالتدابير المقررة في هذا القانون أو بأية عقوبة أشد في أي قانون آخر، يعاقب بالحبس مدة تزيد عن سنة ولا تجاوز ثلاث سنوات وبغرامة لا تزيد على ألف دينار ولا تقل عن ستمائة دينار أو بإحدى هاتين العقوبتين كل من ارتكب فعلًا من الأفعال الآتية: ... 8- استعمال المركبة الآلية في نقل الركاب بالأجرة دون تصريح. ... وللمحكمة أن تقضي من تلقاء نفسها أو بناء على طلب من وزارة الداخلية بمصادرة المركبة الآلية لصالح وزارة الداخلية إذا أدانت متهمًا ارتكب أي فعل من الأفعال الواردة في هذه المادة، وذلك دون الإخلال بالأحكام الواردة في قانون الجزاء أو الغير حسن النية. المادة 41 بند 2: يجوز قبول الصلح ممن يرتكب فعلًا من الأفعال المنصوص عليها في المادة 33 مكررًا بأن يدفع مبلغ مائة وخمسين دينارًا، ويكون السداد في الجهة التي تحددها الإدارة العامة للمرور خلال شهرين من تاريخ ارتكاب الفعل أو إعلان المتهم إذا كان تحرير المحضر قد تم بغيبته، ويجوز رفض الصلح إذا ارتكب المخالف أكثر من مخالفة جسيمة من المخالفات الواردة في المادتين 33 (عدا البند 3) و33 مكررًا (عدا البند 10) والمادة 43 أو تعددت مخالفاته.",
          passenger33bis8Simple: "<strong>ببساطة:</strong> استعمال مركبة آلية لنقل الركاب بالأجرة دون تصريح مخالفة جسيمة: إذا قُبل الصلح فمبلغه 150 دينارًا، والصلح مو تلقائي ويجوز رفضه في حالات منها تعدد المخالفات الجسيمة. وإذا أُحيلت للمحكمة: حبس أكثر من سنة وحتى 3 سنوات وغرامة من 600 إلى 1,000 دينار أو إحدى العقوبتين، دون إخلال بتدابير قانون المرور أو بعقوبة أشد في قانون آخر، وللمحكمة مصادرة المركبة عند الإدانة. توعية عامة وليست استشارة قانونية.",
          passenger33bis8Ref1: "المرسوم بقانون رقم 67 لسنة 1976، معدلًا بالمرسوم بقانون رقم 5 لسنة 2025",
          passenger33bis8Ref2: "قانون المرور",
          passenger33bis8Ref3: "نص المادتين 33 مكررًا (8) و41 (2)",
          fraud3_11Title: "المادتان 3 و11 من قانون مكافحة الغش التجاري — شلتها من الرف وخلّيتها بالمخزن؟ السحب يشمل المخازن",
          fraud3_11Text: "المادة 3: يلتزم المزود بسحب البضائع المغشوشة أو الفاسدة من الأسواق والمخازن، وإبلاغ السلطة المختصة بذلك والإعلان عن ذلك بالطرق المناسبة، ويجوز للسلطة المختصة سحب البضائع المغشوشة والفاسدة والتصرف فيها أو إتلافها على نفقة المزود دون الإخلال بالعقوبة المقررة بحقه، وتحدد اللائحة التنفيذية الإجراءات والضوابط والمدد اللازمة لذلك. المادة 11 (مستبدلة بالمرسوم بقانون رقم 93 لسنة 2026): يعاقب بالحبس مدة لا تزيد على سنتين وبغرامة لا تقل عن 5,000 خمسة آلاف ريال سعودي أو ما يعادلها من عملات دول المجلس ولا تزيد على 1,000,000 مليون ريال سعودي أو ما يعادلها من عملات دول المجلس أو بإحدى هاتين العقوبتين، كل من خالف أحكام المواد 2 و3 و5، والبندين (أ) و(ب) من المادة 8 من هذا القانون (النظام). ويتم معادلة الدينار الكويتي بالريال السعودي وفق سعر الصرف المعلن من البنك المركزي في يوم الحكم.",
          fraud3_11Simple: "<strong>ببساطة:</strong> سحب البضائع المغشوشة أو الفاسدة ما يقتصر على الرف؛ المادة 3 تلزم المزود بسحبها من الأسواق والمخازن وإبلاغ السلطة المختصة والإعلان بالطرق المناسبة، وللسلطة أن تسحب البضاعة وتتصرف فيها أو تتلفها على نفقة المزود دون إخلال بالعقوبة. ومخالفة المادة 3 تخضع للمادة 11 بعد تعديلها بالمرسوم بقانون 93 لسنة 2026: حبس حتى سنتين وغرامة من 5,000 إلى 1,000,000 ريال سعودي أو ما يعادلها، أو إحدى العقوبتين، ويُحتسب المعادل بالدينار وفق سعر الصرف المعلن من البنك المركزي يوم الحكم. توعية عامة وليست استشارة قانونية.",
          fraud3_11Ref1: "القانون رقم 20 لسنة 2019، معدلًا بالمرسوم بقانون رقم 93 لسنة 2026",
          fraud3_11Ref2: "القانون (النظام) الموحد لمكافحة الغش التجاري لدول مجلس التعاون",
          fraud3_11Ref3: "نص المادتين 3 و11",
          art14MedicineTitle: "المادة 14 من قانون مزاولة مهنة الطب — حالة طارئة والطبيب مو من نفس التخصص؟",
          art14MedicineText: "المادة 14: لا يجوز للطبيب أن يمتنع عن علاج، أو مساعدة، أي مريض أو مصاب، وتقديم ما قد يحتاجه من عناية إلا إذا كانت حالته خارجة تمامًا عن اختصاصه أو كانت لديه أسباب ومبررات جدية ومعقولة لهذا الامتناع، وذلك فيما عدا الحالات الطارئة التي يتوجب فيها على الطبيب تقديم المساعدة الطبية اللازمة وإجراء الإسعافات الأولية للمريض أو المصاب ما لم يتأكد له وجود ومتابعة أطباء مختصين وقادرين على تقديم الخدمة الطبية والرعاية الصحية التي يحتاج لها المريض أو المصاب.",
          art14MedicineSimple: "<strong>ببساطة:</strong> في الحالات الطارئة لازم الطبيب يقدّم المساعدة الطبية اللازمة والإسعافات الأولية للمريض أو المصاب، إلا إذا تأكد إن أطباء مختصين وقادرين على تقديم الرعاية المطلوبة موجودين ويتابعون الحالة؛ وخارج الطوارئ لا يجوز له الامتناع عن العلاج أو المساعدة إلا إذا كانت الحالة خارجة تمامًا عن اختصاصه أو لديه أسباب ومبررات جدية ومعقولة. توعية عامة وليست استشارة قانونية.",
          art14MedicineRef1: "القانون رقم 70 لسنة 2020",
          art14MedicineRef2: "قانون مزاولة مهنة الطب والمهن المساعدة لها وحقوق المرضى والمنشآت الصحية",
          art14MedicineRef3: "نص المادة 14",
          art509CivilTitle: "المادة 509 من القانون المدني — واحد باعك شي ما يملكه؟",
          art509CivilText: "المادة 509: إذا باع شخص مالًا للغير فإن الملكية لا تنتقل إلى المشتري إلا إذا آلت إلى البائع أو أقر المالك البيع.",
          art509CivilSimple: "<strong>ببساطة:</strong> إذا شخص باع مال غيره، البيع بحد ذاته ما ينقل الملكية للمشتري؛ تستثني المادة 509 حالتين: إذا آلت الملكية للبائع بعد البيع، أو إذا المالك أقرّ البيع. فقبل ما تدفع تأكد من ملكية البائع ومن إقرار المالك إن لم يكن هو البائع. توعية عامة وليست استشارة قانونية.",
          art509CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
          art509CivilRef2: "القانون المدني",
          art509CivilRef3: "نص المادة 509",
          alimony78Title: "المادة 78 من قانون الأحوال الشخصية — نفقتك متأخرة منذ سنوات؟ لا تُسمع المطالبة بأكثر من سنتين",
          alimony78Text: "المادة 78: أ- تعتبر نفقة الزوجة من تاريخ الامتناع عن الإنفاق مع وجوبه دينًا على الزوج لا يتوقف على القضاء أو التراضي، ولا يسقط إلا بالأداء أو الإبراء مع مراعاة الفقرة التالية. ب- ولا تسمع الدعوى بها عن مدة سابقة تزيد على سنتين نهايتهما تاريخ رفع الدعوى، إلا إذا كانت مفروضة بالتراضي. ج- وإذا كان الزوج غير مقر بهذا التراضي، فلا يثبت إلا بالكتابة.",
          alimony78Simple: "<strong>ببساطة:</strong> نفقة الزوجة من تاريخ امتناع الزوج عن الإنفاق مع وجوبه دين عليه لا يسقط إلا بالأداء أو الإبراء، لكن الدعوى بها لا تُسمع عن مدة سابقة تزيد على سنتين نهايتهما تاريخ رفع الدعوى، إلا إذا كانت مفروضة بالتراضي، والتراضي الذي ينكره الزوج لا يثبت إلا بالكتابة. فإذا اتفقتما على مبلغ النفقة فاكتباه، وإن امتنع عن الدفع فلا تؤجلي رفع الدعوى. توعية عامة وليست استشارة قانونية.",
          alimony78Ref1: "القانون رقم 51 لسنة 1984",
          alimony78Ref2: "قانون الأحوال الشخصية",
          alimony78Ref3: "نص المادة 78",
          defence3236Title: "المواد 32 و33 و36 من قانون الجزاء — دافعت عن نفسك؟ الدفاع الشرعي حق بشروط",
          defence3236Text: "المادة 32: لا جريمة إذا ارتكب الفعل دفاعًا عن نفس مرتكبه أو ماله، أو دفاعًا عن نفس الغير أو ماله. المادة 33: لا تقوم حالة الدفاع الشرعي إلا إذا كان الخطر الذي يهدد النفس أو المال خطرًا حالًا، لا يمكن دفعه بالالتجاء في الوقت المناسب إلى حماية السلطات العامة. المادة 36: إذا جاوز الشخص بحسن نية حدود الدفاع الشرعي، بأن استعمل لدفع الاعتداء قوة تزيد على القدر الذي كان يستعمله الشخص المعتاد إذا وجد في ظروفه دون أن يكون قاصدًا إحداث أذى أشد مما يستلزمه الدفاع، جاز للقاضي، إذا كان الفعل جناية، أن يعده معذورًا وأن يحكم عليه بعقوبة الجنحة بدلًا من العقوبة المقررة في القانون.",
          defence3236Simple: "<strong>ببساطة:</strong> الدفاع عن نفسك أو مالك أو نفس الغير أو ماله ليس جريمة، لكن حالة الدفاع الشرعي لا تقوم إلا إذا كان الخطر حالًا لا يمكن دفعه باللجوء في الوقت المناسب إلى حماية السلطات العامة. ومن جاوز حدود الدفاع بحسن نية جاز للقاضي، إذا كان الفعل جناية، أن يعده معذورًا ويحكم عليه بعقوبة الجنحة. إذا استطعت الابتعاد أو الاتصال بالشرطة فافعل، ووثّق ما تعرضت له. توعية عامة وليست استشارة قانونية.",
          defence3236Ref1: "القانون رقم 16 لسنة 1960",
          defence3236Ref2: "قانون الجزاء",
          defence3236Ref3: "نص المواد 32 و33 و36",
          domestic1427Title: "المادتان 14 و27 من قانون إقامة الأجانب — ترك العامل المنزلي عمله؟ لا تطوّف موعد البلاغ",
          domestic1427Text: "المادة 14 فقرة 2: يجب على صاحب العمل إخطار الجهة المختصة بوزارة الداخلية بترك العامل المنزلي أو من في حكمه لعمله خلال أسبوعين من تركه. المادة 27 فقرة 1: يعاقب بالغرامة التي لا تقل عن ستمائة دينار ولا تزيد على ألفي دينار كل من يخالف أحكام أي من المواد (6)، (14 فقرة 2)، (15 فقرة 4)، (16) من هذا المرسوم بقانون.",
          domestic1427Simple: "<strong>ببساطة:</strong> إذا ترك العامل المنزلي أو من في حكمه العمل، صاحب العمل ملزم يخطر الجهة المختصة بوزارة الداخلية خلال أسبوعين من تاريخ الترك، والتأخير أو عدم الإخطار عقوبته غرامة من 600 إلى 2,000 دينار وفق المادة 27. توعية عامة وليست استشارة قانونية.",
          domestic1427Ref1: "المرسوم بقانون رقم 114 لسنة 2024",
          domestic1427Ref2: "قانون إقامة الأجانب",
          domestic1427Ref3: "نص المادتين 14 و27",
          art25LabourTitle: "المادة 25 من قانون العمل — ساعتان رضاعة وحضانة بمقر العمل",
          art25LabourText: "المادة 25: يجب منح المرأة العاملة ساعتين للرضاعة أثناء العمل وفقًا للشروط والأوضاع التي يحددها قرار الوزارة، ويجب على صاحب العمل إنشاء دور حضانة للأطفال أقل من 4 سنوات في مراكز العمل التي يزيد عدد العاملات بها على 50 عاملة أو يتجاوز عدد العاملين بها 200 عامل.",
          art25LabourSimple: "<strong>ببساطة:</strong> بالقطاع الأهلي، العاملة تُمنح ساعتين للرضاعة أثناء العمل وفق الشروط والأوضاع التي يحددها قرار الوزارة. وصاحب العمل ملزم بإنشاء دور حضانة للأطفال أقل من 4 سنوات في مراكز العمل التي يزيد عدد العاملات بها على 50 عاملة أو يتجاوز عدد العاملين بها 200 عامل. توعية عامة وليست استشارة قانونية.",
          art25LabourRef1: "القانون رقم 6 لسنة 2010",
          art25LabourRef2: "قانون العمل في القطاع الأهلي",
          art25LabourRef3: "نص المادة 25",
          art82LabourTitle: "المادة 82 من قانون العمل — أوقات العمل والراحة لازم تكون معلّقة بمكان ظاهر",
          art82LabourText: "المادة 82: يجب على صاحب العمل أن يعلق في مكان ظاهر بمقر العمل لائحة معتمدة من إدارة العمل المختصة تتضمن على وجه الخصوص أوقات العمل اليومية وفترة الراحة خلالها والراحة الأسبوعية والإجازات الرسمية.",
          art82LabourSimple: "<strong>ببساطة:</strong> بالقطاع الأهلي، صاحب العمل ملزم يعلّق بمكان ظاهر في مقر العمل لائحة معتمدة من إدارة العمل المختصة تتضمن على وجه الخصوص أوقات العمل اليومية وفترة الراحة خلالها والراحة الأسبوعية والإجازات الرسمية، فتعرف دوامك وبريكك من اللائحة المعلّقة. توعية عامة وليست استشارة قانونية.",
          art82LabourRef1: "القانون رقم 6 لسنة 2010",
          art82LabourRef2: "قانون العمل في القطاع الأهلي",
          art82LabourRef3: "نص المادة 82",
          nightPark35Title: "المادة 35 بند 7 من قانون المرور — وقفت بالليل وأنوار السيارة طافية؟",
          nightPark35Text: "المادة 35: مع عدم الإخلال بالتدابير المقررة في هذا القانون أو بأية عقوبة أشد في أي قانون آخر يعاقب بالحبس مدة لا تزيد على شهر وبغرامة لا تزيد على مائة دينار ولا تقل عن خمسين دينارًا أو بإحدى هاتين العقوبتين كل من ارتكب فعلًا من الأفعال الآتية: 7- الوقوف بالمركبة ليلًا في الطرق السريعة أو الطرق غير المضاءة بدون إضاءة الأنوار الصغيرة بها أو عاكس الأنوار المقرر.",
          nightPark35Simple: "<strong>ببساطة:</strong> الوقوف بالمركبة ليلًا على طريق سريع أو طريق غير مضاء، من دون إضاءة الأنوار الصغيرة أو عاكس الأنوار المقرر، مخالفة: أمر الصلح فيها 30 دينارًا وفق جدول مخالفات المرور، والصلح مو تلقائي. وإذا أُحيلت للمحكمة: حبس لا يزيد على شهر وغرامة من 50 إلى 100 دينار أو إحدى العقوبتين، دون إخلال بتدابير قانون المرور أو بعقوبة أشد في قانون آخر. توعية عامة وليست استشارة قانونية.",
          nightPark35Ref1: "المرسوم بقانون رقم 67 لسنة 1976",
          nightPark35Ref2: "قانون المرور بعد المرسوم بقانون 5 لسنة 2025",
          nightPark35Ref3: "نص المادة 35 بند 7",
          bbqBeachesTitle: "قرار تنظيم أماكن الشواء — الشواء على الشواطئ له أماكن ومواعيد، وأنجفة والفنطاس من المحظورة",
          bbqBeachesText: "قرار مدير عام بلدية الكويت بتنظيم أماكن الشواء داخل الأماكن العامة والساحات والمرافق والواجهات البحرية والأراضي العامة (2024): المادة الأولى: السماح بالشواء في الفترة من 1 نوفمبر إلى 31 مارس من كل سنة، على أن يكون من الساعة الثانية عشرة ظهرًا حتى الرابعة عصرًا. المادة الثانية: يسمح بالشواء في الشواطئ الخاضعة لشركة المشروعات السياحية وهي: خلف مطعم ميجانا، وخلف مطعم بيرجر كنغ وبيتزا هت بمركز خدمة، وخلف مطعم فيلا فيروز بمركز خدمة، كما يسمح بالشواء في شاطئ العقيلة ومنتزه الخيران (لأعضاء المنتزه فقط) على أن تحدد شركة المشروعات السياحية مواعيد الشواء بها. المادة الخامسة: يحظر الشواء على جميع الجزر الكويتية. المادة السادسة: يحظر الشواء في الشواطئ الخاضعة لبلدية الكويت وهي: شاطئ الشويخ ويمتد من قصر السيف إلى المجمع النفطي، شاطئ أنجفة - بلاج رقم 17 مقابل منطقة سلوى ق 12، شاطئ الفنطاس - بلاج رقم 8 - بجانب منتزه العقيلة، شاطئ المهبولة - بلاج رقم 10، شاطئ أبو الحصانية - بلاج رقم 5 - منطقة أبو الحصانية ق 11.",
          bbqBeachesSimple: "<strong>ببساطة:</strong> انتبه: أنجفة والفنطاس ليستا من أماكن الشواء المسموحة، بل من الشواطئ الخاضعة للبلدية المحظور الشواء عليها، ومثلهما الشويخ والمهبولة وأبو الحصانية وجميع الجزر. الشواء المسموح في الشواطئ الخاضعة لشركة المشروعات السياحية المحددة بالقرار، من 1 نوفمبر إلى 31 مارس، من 12 ظهرًا حتى 4 عصرًا، وبالضوابط المقررة. توعية عامة وليست استشارة قانونية.",
          bbqBeachesRef1: "قرار مدير عام بلدية الكويت 2024",
          bbqBeachesRef2: "تنظيم أماكن الشواء",
          bbqBeachesRef3: "نص المواد 1 و2 و5 و6",
          witness43Title: "المادة 43 من قانون الإثبات — الشاهد قريب خصمك؟ القرابة بروحها ما تردّه",
          witness43Text: "المادة 43 فقرة أولى: لا يجوز رد الشاهد ولو كان قريبًا أو صهرًا لأحد الخصوم إلا أن يكون غير قادر على التمييز بسبب هرم أو حداثة سن أو مرض أو لأي سبب آخر. وتسمع أقوال من لم يبلغ سنه أربع عشرة سنة بغير يمين وعلى سبيل الاستئناس.",
          witness43Simple: "<strong>ببساطة:</strong> بالدعاوى المدنية والتجارية، قرابة الشاهد أو مصاهرته لأحد الخصوم بروحها ما تردّ شهادته؛ المانع هو عدم القدرة على التمييز بسبب كبر السن أو صغره أو المرض أو غيره. ويجوز سماع أقوال من لم يبلغ 14 سنة بغير يمين وعلى سبيل الاستئناس. توعية عامة وليست استشارة قانونية.",
          witness43Ref1: "المرسوم بقانون رقم 39 لسنة 1980",
          witness43Ref2: "قانون الإثبات في المواد المدنية والتجارية",
          witness43Ref3: "نص المادة 43 فقرة أولى",
          art62CivilTitle: "المادة 62 من القانون المدني — وكّلت شخص يبيع شي تملكه، يقدر يبيعه لنفسه؟",
          art62CivilText: "المادة 62: لا يجوز للنائب، بدون إذن خاص، أن يتعاقد مع نفسه باسم من ينوب عنه، ولو أجرى هذا التعاقد لحساب شخص آخر غيره، فإذا حصل منه ذلك، كان تصرفه غير نافذ في مواجهة الأصيل، ما لم يحصل إقراره، وذلك كله ما لم يقض القانون أو عرف التجارة بما يخالفه.",
          art62CivilSimple: "<strong>ببساطة:</strong> النائب ما يقدر يتعاقد مع نفسه باسم الأصيل بدون إذن خاص، حتى لو أجرى التعاقد لحساب شخص ثاني. وإذا تعاقد بدون الإذن، تصرفه ما ينفذ بحق الأصيل إلا إذا أقرّه، ما لم يقض القانون أو عرف التجارة بخلاف ذلك. توعية عامة وليست استشارة قانونية.",
          art62CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
          art62CivilRef2: "القانون المدني",
          art62CivilRef3: "نص المادة 62",
          art11ConsumerTitle: "المادة 11 من قانون حماية المستهلك — شرط يسقط حقك كمستهلك؟ الشرط باطل",
          art11ConsumerText: "المادة 11: يقع باطلًا كل شرط يرد في عقد أو وثيقة أو مستند أو غير ذلك مما يتعلق بالتعاقد مع المستهلك، إذا كان من شأن هذا الشرط إعفاء مورد السلعة أو مقدم الخدمة من أي من التزاماته أو الانتقاص من حقوق المستهلك الواردة بهذا القانون.",
          art11ConsumerSimple: "<strong>ببساطة:</strong> إذا في العقد أو الفاتورة أو أي مستند مرتبط بالتعاقد شرط يعفي مورد السلعة أو مقدم الخدمة من التزاماته، أو ينقص من حقوقك كمستهلك المقررة في قانون حماية المستهلك، فالشرط باطل. توعية عامة وليست استشارة قانونية.",
          art11ConsumerRef1: "القانون رقم 39 لسنة 2014",
          art11ConsumerRef2: "قانون حماية المستهلك",
          art11ConsumerRef3: "نص المادة 11",
          electronic23Title: "المادتان 2 و3 من قانون المعاملات الإلكترونية — وقّعت عقدًا إلكترونيًا؟ مو أقل من الورقي",
          electronic23Text: "المادة 2 (مستبدلة بالمرسوم بقانون رقم 148 لسنة 2025): ما لم يتفق الأطراف على غير ذلك، تسري أحكام هذا القانون على السجلات، والرسائل، والمعاملات، والمستندات، والتوقيعات الإلكترونية ذات العلاقة بالمعاملات والتصرفات المدنية والتجارية والإدارية، وعلى كل نزاع ينشأ عن استخدامها، وذلك بمراعاة الأحكام الخاصة لأي منها المنصوص عليها في القوانين الأخرى. ولا يعتد، لأي سبب، بإنكار الآثار القانونية للسجلات، والرسائل، والمعاملات، والمستندات، والتوقيعات الإلكترونية المشار إليها في الفقرة السابقة. المادة 3 (مستبدلة بالمرسوم بقانون رقم 148 لسنة 2025): يكون كل من السجل، والمستند، والرسالة، والمعاملة، والتوقيع الإلكتروني في مجال المعاملات المدنية والتجارية والإدارية منتجًا لذات الآثار القانونية المترتبة على الوثائق والمستندات الورقية والتوقيعات الكتابية، وتعد مستوفاة جميع الأركان المتطلبة لانعقاد التصرف أو ترتيب أي أثر قانوني آخر، بما في ذلك التسجيل أو الإشهار إذا أنشأت الجهة المناط بها ذلك سجلًا إلكترونيًا تقيد فيه البيانات أو المعاملات وفقًا للأحكام والضوابط المقررة في هذا القانون، وذلك دون الإخلال بما هو منصوص عليه في أي قانون آخر.",
          electronic23Simple: "<strong>ببساطة:</strong> بعد استبدال المادتين 2 و3 بالمرسوم بقانون 148 لسنة 2025، السجل والمستند والرسالة والمعاملة والتوقيع الإلكتروني في المعاملات المدنية والتجارية والإدارية ينتجون ذات الآثار القانونية للوثائق الورقية والتوقيعات الكتابية، وتُعد مستوفاة أركان انعقاد التصرف متى روعيت أحكام القانون وضوابطه، ولا يُعتد بإنكار آثارها القانونية لأي سبب. وانتبه: للأطراف الاتفاق على غير ذلك، والأحكام الخاصة في القوانين الأخرى تبقى مرعية. توعية عامة وليست استشارة قانونية.",
          electronic23Ref1: "القانون رقم 20 لسنة 2014",
          electronic23Ref2: "قانون المعاملات الإلكترونية بعد المرسوم بقانون 148 لسنة 2025",
          electronic23Ref3: "نص المادتين 2 و3",
          art24ConsumerTitle: "المادة 24 من قانون حماية المستهلك — المحل يقول «خلصت» والسعر طاير؟",
          art24ConsumerText: "المادة 24: مع مراعاة أحكام القانون رقم 10 لسنة 1979 بشأن الإشراف على الاتجار في السلع والخدمات والأعمال الحرفية وتحديد أسعار بعضها وأحكام القانون رقم 10 لسنة 2007 بشأن حماية المنافسة، لا يجوز للمزود أن يخفي أو يعمل بأي وسيلة على إخفاء أي سلعة أو الامتناع عن بيعها بقصد التحكم في سعر السوق أو أن يفرض شراء كميات معينة أو شراء سلعة أخرى معها أو أن يتقاضى ثمنًا أعلى من ثمنها.",
          art24ConsumerSimple: "<strong>ببساطة:</strong> يحظر القانون على المزود إخفاء أي سلعة أو الامتناع عن بيعها بقصد التحكم في سعر السوق، ويحظر عليه أيضًا فرض شراء كميات معينة، أو اشتراط شراء سلعة ثانية معها، أو تقاضى ثمن أعلى من ثمنها. ونفاد البضاعة فعلًا مو مخالفة؛ القاعدة تتعلق بالإخفاء أو الامتناع بقصد التحكم في السعر. توعية عامة وليست استشارة قانونية.",
          art24ConsumerRef1: "القانون رقم 39 لسنة 2014",
          art24ConsumerRef2: "قانون حماية المستهلك",
          art24ConsumerRef3: "نص المادة 24",
          dowry56Title: "المادة 56 من قانون الأحوال الشخصية — متى يحل مؤخر الصداق؟",
          dowry56Text: "المادة 56: أ- يجوز تأجيل بعض المهر، وعند عدم النص يتبع العرف. ب- يسقط الأجل المعين في العقد لاستحقاق المهر بالبينونة، أو الوفاة.",
          dowry56Simple: "<strong>ببساطة:</strong> يجوز تأجيل بعض المهر، وعند عدم النص يتبع العرف. والأجل المعين في العقد لاستحقاق المهر يسقط بالبينونة أو الوفاة، فيصبح المؤخر حالًا واجب الأداء. عند كتابة عقد الزواج حدّدوا مقدار المؤخر وعملته بوضوح واحتفظي بنسخة من العقد. توعية عامة وليست استشارة قانونية.",
          dowry56Ref1: "القانون رقم 51 لسنة 1984",
          dowry56Ref2: "قانون الأحوال الشخصية",
          dowry56Ref3: "نص المادة 56",
          art47LabourTitle: "المادة 47 من قانون العمل — أنهي عقدك محدد المدة قبل موعده بغير حق؟ لك تعويض",
          art47LabourText: "المادة 47: إذا كان عقد العمل محدد المدة وقام أحد طرفيه بإنهائه بغير حق التزم بتعويض الطرف الآخر عما أصابه من ضرر على ألا يجاوز مبلغ التعويض ما يساوي أجر العامل عن المدة المتبقية من العقد ويراعى في تحديد الضرر بالنسبة إلى طرفيه العرف الجاري وطبيعة العمل ومدة العقد وبوجه عام كافة الاعتبارات التي تؤثر في الضرر من حيث وجوده ومداه، ويخصم من قيمة التعويض ما قد يكون مستحقًا للطرف الآخر من ديون.",
          art47LabourSimple: "<strong>ببساطة:</strong> إذا كان عقد العمل محدد المدة وأنهاه أحد الطرفين بغير حق، التزم بتعويض الطرف الآخر عما أصابه من ضرر، بما لا يجاوز أجر العامل عن المدة المتبقية من العقد، مع مراعاة العرف وطبيعة العمل ومدة العقد، ويخصم من التعويض ما قد يكون مستحقًا للطرف الآخر من ديون. احتفظ بنسخة عقدك وبأي خطاب إنهاء يصلك. توعية عامة وليست استشارة قانونية.",
          art47LabourRef1: "القانون رقم 6 لسنة 2010",
          art47LabourRef2: "قانون العمل في القطاع الأهلي",
          art47LabourRef3: "نص المادة 47",
          engine415Title: "قرار 415 لسنة 2019 — ركّبت مكينة لسيارتك؟ كم مدة ضمانها؟",
          engine415Text: "المادة 3: لا تقل مدة ضمان الماكينة المعاد إصلاحها (المجفتة) عن 90 يومًا والماكينة المستعملة عن 30 يومًا تبدأ من تاريخ تركيبها المبين بفاتورة ورشة الإصلاح. المادة 16: يفقد الضمان إذا تبين أن الخلل أو العطل كان بسبب سوء استعمال المستهلك أو إهماله أو بسبب الحوادث أو التخريب، متى ثبت ذلك بالتقرير الفني، وإلا ظل الضمان ساريًا.",
          engine415Simple: "<strong>ببساطة:</strong> ضمان المكينة المعاد إصلاحها 90 يومًا على الأقل، والمستعملة 30 يومًا على الأقل، تبدأ من تاريخ تركيبها المبين بفاتورة ورشة الإصلاح، وهي مدد دنيا تُراعى معها مدد الضمان الخاصة أو الاتفاق على مدة أطول. ويفقد الضمان إذا ثبت بالتقرير الفني أن العطل سببه سوء استعمال المستهلك أو إهماله أو حادث أو عمل تخريبي. توعية عامة وليست استشارة قانونية.",
          engine415Ref1: "قرار وزارة التجارة والصناعة رقم 415 لسنة 2019",
          engine415Ref2: "ضمان تركيب قطع غيار السيارات",
          engine415Ref3: "نص المادتين 3 و16",
          art84LabourTitle: "المادة 84 من قانون العمل — باشرت الشغل وما شرحوا لك مخاطره؟",
          art84LabourText: "المادة 84: يجب على صاحب العمل أن يبين للعامل قبل مزاولة العمل المخاطر التي قد يتعرض لها ووسائل الوقاية التي يجب عليه اتخاذها ويصدر الوزير القرارات الخاصة بالتعليمات والعلامات التحذيرية التي توضع في أماكن ظاهرة بمكان العمل وأدوات السلامة الشخصية التي يلتزم صاحب العمل بتوفيرها في الأنشطة المختلفة.",
          art84LabourSimple: "<strong>ببساطة:</strong> قبل مباشرة العمل، صاحب العمل ملزم يبيّن لك المخاطر التي قد تتعرض لها ووسائل الوقاية التي تتخذها. ويصدر الوزير قرارات بتعليمات وعلامات التحذير في أماكن ظاهرة بمقر العمل، وبأدوات السلامة الشخصية التي يلتزم صاحب العمل بتوفيرها حسب النشاط. توعية عامة وليست استشارة قانونية.",
          art84LabourRef1: "القانون رقم 6 لسنة 2010",
          art84LabourRef2: "قانون العمل في القطاع الأهلي",
          art84LabourRef3: "نص المادة 84",
          cheque545Title: "المادة 545 من قانون التجارة — مكتوب على الشيك «للقيد في الحساب»؟ ما ينصرف نقدًا",
          cheque545Text: "المادة 545: 1- يجوز لساحب الشيك أو لحامله أن يشترط عدم وفائه نقدًا بأن يضع على صدره البيان الآتي: «للقيد في الحساب» أو أية عبارة أخرى في هذا المعنى. وفي هذه الحالة لا يكون للمسحوب عليه إلا تسوية قيمة الشيك بطريق قيود كتابية كالقيد في الحساب أو النقل المصرفي أو المقاصة وتقوم هذه القيود الكتابية مقام الوفاء. 2- ولا يعتد بشطب بيان «القيد في الحساب». 3- وإذا لم يراع المسحوب عليه الأحكام المتقدمة كان مسؤولًا عن تعويض الضرر بما لا يجاوز قيمة الشيك.",
          cheque545Simple: "<strong>ببساطة:</strong> الساحب أو الحامل يقدر يشترط بعبارة «للقيد في الحساب» أو ما يفيد معناها إن الشيك ما ينصرف نقدًا؛ البنك المسحوب عليه يسوّيه بقيد كتابي كالقيد بحساب أو النقل المصرفي أو المقاصة، والقيد يقوم مقام الوفاء. وشطب العبارة ما يُعتد فيه، وإذا خالف البنك يعوّض الضرر بحد أقصى قيمة الشيك. توعية عامة وليست استشارة قانونية.",
          cheque545Ref1: "المرسوم بقانون رقم 68 لسنة 1980",
          cheque545Ref2: "قانون التجارة",
          cheque545Ref3: "نص المادة 545",
          viewing196Title: "المادة 196 من قانون الأحوال الشخصية — الجد والجدة يطلبون رؤية أحفادهم؟",
          viewing196Text: "المادة 196: أ- حق الرؤية للأبوين وللأجداد فقط. ب- وليس للحاضن أن يمنع أحد هؤلاء من رؤية المحضون. ج- وفي حالة المنع، وعدم الرغبة في الذهاب لرؤية الولد عند الآخر، يعين القاضي موعدًا دوريًا، ومكانًا مناسبًا لرؤية الولد يتمكن فيه بقية أهله من رؤيته.",
          viewing196Simple: "<strong>ببساطة:</strong> حق رؤية المحضون للأبوين وللأجداد فقط، وليس للحاضن أن يمنع أحدًا منهم من رؤيته. وفي حالة المنع يعين القاضي موعدًا دوريًا ومكانًا مناسبًا لرؤية الولد يتمكن فيه بقية أهله من رؤيته. توعية عامة وليست استشارة قانونية.",
          viewing196Ref1: "القانون رقم 51 لسنة 1984",
          viewing196Ref2: "قانون الأحوال الشخصية",
          viewing196Ref3: "نص المادة 196",
          common856Title: "المادة 856 من القانون المدني — تعديل الجزء المشترك في الشقة؟ بموافقة الملاك",
          common856Text: "المادة 856: 1- يجوز لكل مالك أن يحدث على نفقته تعديلًا في الأجزاء المشتركة إذا كان من شأنه تحسين الانتفاع بتلك الأجزاء دون أن يغير من تخصيصها أو يلحق الضرر بالملاك الآخرين. 2- ويجب، قبل إحداث التعديل، الحصول على موافقة الجمعية العمومية للاتحاد وفقًا لنص المادة 867، وفي حالة عدم وجود اتحاد الحصول على موافقة أغلبية ثلاثة أرباع الأنصبة، فإذا لم يحصل على الموافقة كان له أن يطلب من المحكمة التصريح له بإجرائه.",
          common856Simple: "<strong>ببساطة:</strong> يجوز لكل مالك أن يحدث على نفقته تعديلًا في الأجزاء المشتركة إذا حسّن الانتفاع بها دون تغيير تخصيصها أو إضرار بالملاك الآخرين، لكن قبل التعديل لازم موافقة الجمعية العمومية للاتحاد، وعند عدم وجود اتحاد موافقة أغلبية ثلاثة أرباع الأنصبة، وإلا طلب تصريح المحكمة. توعية عامة وليست استشارة قانونية.",
          common856Ref1: "المرسوم بقانون رقم 67 لسنة 1980",
          common856Ref2: "القانون المدني",
          common856Ref3: "نص المادة 856",
          noLicence33Title: "المادة 33 بند 1 من قانون المرور — رخصتك مسحوبة أو موقوفة؟ قيادتك تعد بلا رخصة",
          noLicence33Text: "المادة 33: مع عدم الإخلال بالتدابير المقررة في هذا القانون أو بأية عقوبة أشد في أي قانون آخر، يعاقب بالحبس مدة لا تزيد على ثلاثة أشهر، وبغرامة لا تزيد على ثلاثمائة دينار ولا تقل عن مائة وخمسين دينارًا أو بإحدى هاتين العقوبتين كل من ارتكب فعلًا من الأفعال الآتية: 1- قيادة مركبة آلية بدون رخصة سوق أو برخصة لا تجيز له قيادة مثل هذه المركبة أو تقرر سحبها أو وقف سريانها. والمادة 41 بند 1: يجوز قبول الصلح ممن يرتكب فعلًا من أفعال المادة 33 بأن يدفع مبلغ خمسة وسبعين دينارًا خلال شهرين من تاريخ ارتكاب الفعل أو إعلان المتهم إذا كان تحرير المحضر قد تم بغيبته.",
          noLicence33Simple: "<strong>ببساطة:</strong> قيادة مركبة آلية بدون رخصة سوق، أو برخصة لا تجيز قيادة هذه الفئة، أو برخصة تقرر سحبها أو وقف سريانها، كلها بنفس العقوبة: حبس لا يزيد على ثلاثة أشهر وغرامة من 150 إلى 300 دينار أو إحداهما، دون إخلال بتدابير قانون المرور أو بعقوبة أشد. ويجوز الصلح وفق المادة 41 بند 1 بدفع 75 دينارًا خلال شهرين. توعية عامة وليست استشارة قانونية.",
          noLicence33Ref1: "المرسوم بقانون رقم 67 لسنة 1976",
          noLicence33Ref2: "قانون المرور بعد المرسوم بقانون 5 لسنة 2025",
          noLicence33Ref3: "نص المادة 33 بند 1",
          llc92Title: "المادة 92 من قانون الشركات — شريك في شركة ذ.م.م؟ مسؤوليتك عن ديونها لها حد",
          llc92Text: "المادة 92: الشركة ذات المسؤولية المحدودة هي التي لا يزيد عدد الشركاء فيها على خمسين شريكًا، ولا يكون كل منهم مسؤولًا عن التزامات الشركة إلا بقدر حصته في رأس المال، وللشركة أن تتخذ اسمًا خاصًا يستمد من غرضها أو من اسم شريك أو أكثر، على أن يتبع اسم الشركة عبارة «ذات مسؤولية محدودة» أو مصطلح «ذ.م.م».",
          llc92Simple: "<strong>ببساطة:</strong> الشركة ذات المسؤولية المحدودة لا يزيد عدد شركائها على خمسين شريكًا، والشريك فيها لا يسأل عن التزامات الشركة إلا بقدر حصته في رأس المال. ولازم يتبع اسم الشركة عبارة «ذات مسؤولية محدودة» أو مصطلح «ذ.م.م». توعية عامة وليست استشارة قانونية.",
          llc92Ref1: "القانون رقم 1 لسنة 2016",
          llc92Ref2: "قانون الشركات",
          llc92Ref3: "نص المادة 92",
          wife74Title: "المادة 74 من قانون الأحوال الشخصية — زوجتك معها راتب؟ نفقتها تبقى عليك",
          wife74Text: "المادة 74: تجب النفقة للزوجة على زوجها بالعقد الصحيح، ولو كانت موسرة أو مختلفة معه في الدين، إذا سلمت نفسها إليه ولو حكمًا.",
          wife74Simple: "<strong>ببساطة:</strong> نفقة الزوجة تجب على زوجها بالعقد الصحيح، ولو كانت موسرة أو مختلفة معه في الدين، إذا سلمت نفسها إليه ولو حكمًا؛ فدخل الزوجة أو ثروتها لا يسقط نفقتها عن زوجها. توعية عامة وليست استشارة قانونية.",
          wife74Ref1: "القانون رقم 51 لسنة 1984",
          wife74Ref2: "قانون الأحوال الشخصية",
          wife74Ref3: "نص المادة 74",
          prescription438Title: "المواد 438 و445 و452 من القانون المدني — دين قديم عليك؟ مرور السنين بروحه ما يغلق الملف",
          prescription438Text: "المادة 438: لا تسمع عند الإنكار الدعوى بحق من الحقوق الشخصية بمضي خمس عشرة سنة وذلك فيما عدا الأحوال التي يعين فيها القانون مدة أخرى والأحوال المنصوص عليها في المواد التالية. المادة 445: 1- لا يبدأ سريان المدة المقررة لعدم سماع الدعوى إلا من اليوم الذي يصبح فيه الدين مستحق الأداء ما لم ينص القانون على خلاف ذلك. 2- وإذا كان تحديد ميعاد الوفاء متوقفًا على إرادة الدائن بدأ سريان المدة من وقت نشوء الالتزام. المادة 452: 1- لا يجوز للمحكمة أن تقضي بعدم سماع الدعوى بمرور الزمان من تلقاء نفسها، وإنما يجب أن يكون ذلك بناء على طلب المدين أو دائنه أو أي شخص له مصلحة فيه ولو لم يتمسك به المدين. 2- ويجوز التمسك بهذا الدفع في أية حالة تكون عليها الدعوى ولو لأول مرة أمام المحكمة الاستئنافية.",
          prescription438Simple: "<strong>ببساطة:</strong> القاعدة العامة: لا تُسمع عند الإنكار الدعوى بحق من الحقوق الشخصية بمضي خمس عشرة سنة، إلا إذا عيّن القانون مدة أخرى، فمو كل التزام له 15 سنة. والمدة تبدأ من اليوم الذي يصبح فيه الدين مستحق الأداء، والمحكمة ما تقضي بعدم سماع الدعوى من تلقاء نفسها؛ لازم المدين أو من له مصلحة يتمسك بالدفع، ولو لأول مرة أمام المحكمة الاستئنافية. توعية عامة وليست استشارة قانونية.",
          prescription438Ref1: "المرسوم بقانون رقم 67 لسنة 1980",
          prescription438Ref2: "القانون المدني",
          prescription438Ref3: "نص المواد 438 و445 و452",
          art6LabourTitle: "المادة 6 من قانون العمل — عقدك فيه أقل من القانون؟ القانون حدك الأدنى",
          art6LabourText: "المادة 6: مع عدم الإخلال بأي مزايا أو حقوق أفضل تتقرر للعمال في عقود العمل الفردية أو الجماعية أو النظم الخاصة أو اللوائح المعمول بها لدى صاحب العمل أو حسب عرف المهنة أو العرف العام، تمثل أحكام هذا القانون الحد الأدنى لحقوق العمال.",
          art6LabourSimple: "<strong>ببساطة:</strong> أحكام قانون العمل في القطاع الأهلي تمثل الحد الأدنى لحقوق العمال، فما يجوز لعقدك ينزل بك عن حق قرّره القانون. وأي مزايا أو حقوق أفضل لك في عقد العمل الفردي أو الجماعي أو النظام الخاص بالمنشأة أو اللوائح المعمول بها لدى صاحب العمل أو عرف المهنة أو العرف العام تبقى محفوظة. توعية عامة وليست استشارة قانونية.",
          art6LabourRef1: "القانون رقم 6 لسنة 2010",
          art6LabourRef2: "قانون العمل في القطاع الأهلي",
          art6LabourRef3: "نص المادة 6",
                     struck59ProcTitle: "المادة 59 من قانون المرافعات — شُطبت دعواك؟ جدّدها وأعلن خصمك خلال 90 يومًا",
           struck59ProcText: "المادة 59: إذا لم يحضر المدعي ولا المدعى عليه في أول جلسة أو في أية جلسة أخرى، حكمت المحكمة في الدعوى إذا كانت صالحة للحكم فيها وإلا قررت شطبها، وذلك بعد التحقق من صحة الإعلان، وتقرر المحكمة شطب الدعوى إذا حضر الطرفان واتفقا على الشطب. وفي حالة تخلف المدعي أو المستأنف للمرة الثانية يجوز للمحكمة بدلًا من شطبها اعتبار الدعوى كأن لم تكن. وإذا حضر الخصم الغائب قبل انتهاء الجلسة وجب اعتبار الشطب كأن لم يكن. وتعتبر الدعوى كأن لم تكن إذا لم يحضر الطرفان بعد السير فيها أو إذا لم يعلن أحد الخصوم الخصم الآخر بالسير في الدعوى خلال تسعين يومًا من شطبها، وتدخل في حساب هذا الميعاد مدة الشطب إذا تكرر ولو لم يكن متصلًا. ولا يعتبر الميعاد مرعيًا إلا بوصول الإعلان إلى الخصم قبل انقضائه.",
           struck59ProcSimple: "<strong>ببساطة:</strong> إذا شُطبت دعواك، لازم تعلن خصمك بالسير فيها خلال 90 يومًا من الشطب، ويصل الإعلان إليه قبل انتهاء الميعاد، وإلا اعتُبرت الدعوى كأن لم تكن. توعية عامة وليست استشارة قانونية.",
           struck59ProcRef1: "المرسوم بقانون رقم 38 لسنة 1980",
           struck59ProcRef2: "قانون المرافعات المدنية والتجارية",
           struck59ProcRef3: "نص المادة 59",
           diya251CivilTitle: "المادة 251 من القانون المدني — كم الدية الكاملة في الكويت؟ 20 ألف دينار",
           diya251CivilText: "المادة 251: 1- تقدر الدية الكاملة بعشرين ألف دينار. 2- ويصدر بمرسوم جدول للديات، وفق أحكام الشريعة الإسلامية، تتحدد بمقتضاه حالات استحقاق الدية كليًا أو جزئيًا. (استُبدلت الفقرة الأولى بموجب المرسوم بقانون رقم 8 لسنة 2025.)",
           diya251CivilSimple: "<strong>ببساطة:</strong> الدية الكاملة مقدّرة بعشرين ألف دينار، وحالات استحقاقها كليًا أو جزئيًا يحددها جدول الديات الصادر بمرسوم وفق أحكام الشريعة الإسلامية. توعية عامة وليست استشارة قانونية.",
           diya251CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
           diya251CivilRef2: "القانون المدني",
           diya251CivilRef3: "نص المادة 251",
           injury8990LabourTitle: "المادتان 89 و90 من قانون العمل — أُصبت بالعمل؟ البلاغ يروح لثلاث جهات",
           injury8990LabourText: "المادة 89: عند تطبيق أحكام تأمين إصابات العمل وفقًا لقانون التأمينات الاجتماعية تحل هذه الأحكام بالنسبة للمؤمن عليهم الخاضعين لهذا التأمين محل الأحكام الواردة في المواد التالية بالنسبة لإصابات العمل وأمراض المهنة. المادة 90: إذا أصيب العامل في حادث بسبب العمل أو في أثنائه أو في الطريق إلى العمل والعودة منه كان على صاحب العمل إبلاغ الحادث فور وقوعه أو فور علمه به، بحسب الأحوال، إلى كل من: أ- مخفر الشرطة الواقع في دائرة اختصاصه محل العمل. ب- إدارة العمل الواقع في دائرة اختصاصها محل العمل. ج- مؤسسة التأمينات الاجتماعية أو شركة التأمين المؤمَّن على العمال لديها ضد إصابات العمل. ويجوز أن يقوم العامل بهذا الإبلاغ إذا سمحت حالته بذلك كما يجوز لمن يمثله القيام به.",
           injury8990LabourSimple: "<strong>ببساطة:</strong> بالقطاع الأهلي، صاحب العمل ملزم يبلّغ فورًا عن حادث العمل لمخفر الشرطة وإدارة العمل والمؤسسة العامة للتأمينات الاجتماعية أو شركة التأمين، ويقدر العامل أو وكيله يبلّغ. توعية عامة وليست استشارة قانونية.",
           injury8990LabourRef1: "القانون رقم 6 لسنة 2010",
           injury8990LabourRef2: "قانون العمل في القطاع الأهلي",
           injury8990LabourRef3: "نص المادتين 89 و90",
           dvBelongings1617Title: "المادتان 16 و17 من قانون الحماية من العنف الأسري — أغراضك ظلّت بالبيت؟",
           dvBelongings1617Text: "المادتان 16 و17 من المرسوم بقانون رقم 11 لسنة 2026 بشأن الحماية من العنف الأسري: يجوز للمعتدى عليه طلب أمر يتيح له، أو لمن ينوب عنه، تسلّم أغراضه الشخصية أو دخول المسكن لاستردادها بمرافقة قوة الشرطة وأحد الضباط القضائيين، ويُقدَّم الطلب إلى قاضي الأمور المستعجلة بالمحكمة المختصة ويُنفَّذ الأمر الصادر به بطريق التنفيذ الجبري. وإذا ثار نزاع حول ملكية الأغراض، تُعرض على مصدر الأمر وله تسليمها لمن يرى أن له حق الحيازة.",
           dvBelongings1617Simple: "<strong>ببساطة:</strong> إذا ظلّت أغراضك الشخصية بالبيت بعد عنف أسري، تقدر تطلب من قاضي الأمور المستعجلة أمرًا بتسلّمها أو دخول المسكن لاستردادها بمرافقة الشرطة وأحد الضباط القضائيين. توعية عامة وليست استشارة قانونية.",
           dvBelongings1617Ref1: "المرسوم بقانون رقم 11 لسنة 2026",
           dvBelongings1617Ref2: "الحماية من العنف الأسري",
           dvBelongings1617Ref3: "نص المادتين 16 و17",
           collective123LabourTitle: "المادتان 123 و132 من قانون العمل — النزاع الجماعي: متى يجوز وقف العمل؟",
           collective123LabourText: "المادة 123: منازعات العمل الجماعية هي المنازعات التي تنشأ بين واحد أو أكثر من أصحاب العمل وجميع عماله أو فريق منهم بسبب العمل أو بسبب شروط العمل. المادة 132: يحظر على طرفي المنازعة وقف العمل كليًا أو جزئيًا أثناء إجراءات المفاوضة المباشرة أو أمام لجنة التوفيق أو أمام هيئة التحكيم أو بسبب تدخل الوزارة المختصة في المنازعات عملًا بأحكام هذا القانون.",
           collective123LabourSimple: "<strong>ببساطة:</strong> إذا النزاع جماعي بسبب العمل أو شروطه، ما يجوز لأي طرف يوقف العمل كليًا أو جزئيًا أثناء المفاوضة المباشرة أو أمام لجنة التوفيق أو هيئة التحكيم. توعية عامة وليست استشارة قانونية.",
           collective123LabourRef1: "القانون رقم 6 لسنة 2010",
           collective123LabourRef2: "قانون العمل في القطاع الأهلي",
           collective123LabourRef3: "نص المادتين 123 و132",
           complaint109CrimTitle: "المادة 109 من قانون الإجراءات الجزائية — أحد سبّك أو قذفك؟ الدعوى بشكوى",
           complaint109CrimText: "المادة 109: لا يجوز رفع الدعوى الجزائية إلا بناءً على شكوى المجني عليه في الجرائم الآتية: أولًا- جرائم السب والقذف وإفشاء الأسرار. ثانيًا- جريمة الزنا. ثالثًا- جرائم خطف الإناث. رابعًا- جرائم السرقة والابتزاز والنصب وخيانة الأمانة، إذا كان المجني عليه من أصول الجاني أو فروعه أو كان زوجه. وإذا كان المجني عليه قاصرًا، كان لوليه الشرعي أن يقدم الشكوى نيابة عنه، فإذا تعذر ذلك حل النائب العام محل الولي في هذا الصدد.",
           complaint109CrimSimple: "<strong>ببساطة:</strong> بعض الجرائم، ومنها السب والقذف وإفشاء الأسرار، ما تتحرك الدعوى الجزائية فيها إلا بشكوى من المجني عليه. توعية عامة وليست استشارة قانونية.",
           complaint109CrimRef1: "القانون رقم 17 لسنة 1960",
           complaint109CrimRef2: "قانون الإجراءات والمحاكمات الجزائية",
           complaint109CrimRef3: "نص المادة 109",
           debrisMunicipalityTitle: "نقل الأنقاض والمخلفات — لا يجوز إلا بترخيص وبسيارات مخصصة ومغطاة",
           debrisMunicipalityText: "لا يجوز نقل الأنقاض والمخلفات إلا بترخيص، وبواسطة سيارات مخصصة ومغطاة، إلى المواقع المخصصة من البلدية، ويُحظر إلقاؤها في غير الأماكن المخصصة.",
           debrisMunicipalitySimple: "<strong>ببساطة:</strong> بتشيل أنقاض من موقع بناء أو ترميم؟ النقل لازم يكون بترخيص وبسيارات مخصصة ومغطاة إلى المواقع اللي تخصصها البلدية، وإلقاؤها بغير الأماكن المخصصة محظور. توعية عامة وليست استشارة قانونية.",
           debrisMunicipalityRef1: "بلدية الكويت",
           debrisMunicipalityRef2: "لائحة إدارة النفايات البلدية والنظافة العامة",
           debrisMunicipalityRef3: "نقل الأنقاض والمخلفات",
           evidence20BooksTitle: "المادة 20 من قانون الإثبات — كتب بدفتره إنه قبض الدين، ينحسب دليل عليه؟",
           evidence20BooksText: "المادة 20: لا تكون الدفاتر والأوراق المنزلية حجة على من صدرت منه إلا في الحالتين الآتيتين: أولًا: إذا ذكر فيها صراحة أنه استوفى دينه. ثانيًا: إذا ذكر فيها صراحة أنه قصد بما دونه أن يقوم مقام السند لمن أثبت حقًا لمصلحته. وفي الحالتين إذا كان ما ثبت من ذلك غير موقع ممن صدر منه جاز له إثبات عكسه بكافة طرق الإثبات.",
           evidence20BooksSimple: "<strong>ببساطة:</strong> دفاتر وأوراق البيت ما تكون حجة على صاحبها إلا إذا كتب صراحةً إنه استوفى دينه، أو قصد بالمكتوب يقوم مقام السند لصاحب الحق؛ وإذا ما وقّع، يقدر يثبت العكس بكل طرق الإثبات. توعية عامة وليست استشارة قانونية.",
           evidence20BooksRef1: "المرسوم بقانون رقم 39 لسنة 1980",
           evidence20BooksRef2: "قانون الإثبات في المواد المدنية والتجارية",
           evidence20BooksRef3: "نص المادة 20",
           portabilityCitRATitle: "نقل رقمك لشركة اتصالات ثانية — رصيدك القديم ما ينتقل مع الرقم",
           portabilityCitRAText: "المادتان 7(أ) و9(أ) من لائحة نقل أرقام الهواتف المتنقلة الصادرة بقرار هيئة الاتصالات وتقنية المعلومات رقم 404 لسنة 2025: بعد إتمام النقل، لا ينتقل رصيد الاشتراك القديم مع الرقم ويفقد المشترك أي رصيد متبقٍّ، ويجوز للشركة الجديدة فرض رسوم لا تتجاوز 5 دنانير لكل عملية نقل ناجحة، ولها إعفاء المشترك منها حسب سياستها.",
           portabilityCitRASimple: "<strong>ببساطة:</strong> بتنقل رقمك لشركة ثانية؟ استعمل رصيدك القديم قبل النقل لأنه ما ينتقل مع الرقم، ورسوم النقل عند الشركة الجديدة ما تتجاوز 5 د.ك لكل عملية ناجحة. توعية عامة وليست استشارة قانونية.",
           portabilityCitRARef1: "قرار هيئة الاتصالات رقم 404 لسنة 2025",
           portabilityCitRARef2: "لائحة نقل أرقام الهواتف المتنقلة",
           portabilityCitRARef3: "نص المادتين 7(أ) و9(أ)",
           usufruct952CivilTitle: "المادة 952 من القانون المدني — انتهى حق الانتفاع والأرض فيها زرع ما نضج؟",
           usufruct952CivilText: "المادة 952: 1- ينتهي حق الانتفاع بانقضاء الأجل المعين، فإن لم يعين له أجل عد مقررًا لحياة المنتفع، وهو ينتهي على أي حال بموت المنتفع. 2- وإذا كانت الأرض المنتفع بها مشغولة عند انقضاء الأجل أو موت المنتفع بزرع قائم، تركت الأرض للمنتفع أو لورثته إلى حين إدراك الزرع، على أن يدفعوا أجرة الأرض عن هذه الفترة من الزمن.",
           usufruct952CivilSimple: "<strong>ببساطة:</strong> حق الانتفاع ينتهي بانقضاء مدته أو بوفاة المنتفع، وإذا بالأرض زرع قائم ما نضج، تبقى الأرض للمنتفع أو ورثته لين ينضج الزرع مقابل أجرة الأرض عن هالفترة. توعية عامة وليست استشارة قانونية.",
           usufruct952CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
           usufruct952CivilRef2: "القانون المدني",
           usufruct952CivilRef3: "نص المادة 952",
           profCo80CompaniesTitle: "المادة 80 من قانون الشركات — عندك مهنة حرة وتبي تأسس شركة بروحك؟",
           profCo80CompaniesText: "المادة 80: يجوز تأسيس شركة مهنية من شخص واحد أو أكثر من أصحاب مهنة حرة واحدة متى توافرت في كل منهم شروط وضوابط مزاولتها، ويكون غرضها ممارسة أعمال المهنة من خلالها، وتعمل تحت عنوان يستمد من أغراضها واسم مالكها المنفرد أو أسماء الشركاء أو اسم أحدهم مع إضافة كلمة (وشركاه أو شريكه) – بحسب الأحوال. وتتخذ الشركة شكل شركة الشخص الواحد إذا كان مؤسسها صاحب مهنة منفردًا، أو شكل الشركة ذات المسؤولية المحدودة، أو شركة التضامن، أو شركة التوصية البسيطة، إذا كانت من شريكين أو أكثر، وتخضع للقواعد المقررة لشكل الشركة الذي تتخذه فيما لا يتعارض مع أحكام هذا الباب. ولا يكتسب مالك الشركة أو الشريك فيها صفة التاجر. وتبين اللائحة التنفيذية المهن التي يجوز لها تأسيس هذا النوع من الشركات، وضوابط حماية المتعاملين معها، والأحكام العامة المتعلقة بالتأمين ضد مخاطر هذه المهن، وذلك دون إخلال بالاشتراطات التأمينية الخاصة التي تقررها القوانين المنظمة للمهنة، سواء تعلقت بالشركة المهنية أم بمزاولي المهنة فيها. (استُبدلت هذه المادة بموجب المرسوم بقانون رقم 136 لسنة 2026.)",
           profCo80CompaniesSimple: "<strong>ببساطة:</strong> صاحب المهنة الحرة يقدر يؤسس شركة مهنية بمفرده إذا استوفى شروط وضوابط مزاولة المهنة، وتاخذ شكل «شركة الشخص الواحد»، واللائحة التنفيذية تحدد المهن اللي يجوز لها تأسيس هالنوع من الشركات. توعية عامة وليست استشارة قانونية.",
           profCo80CompaniesRef1: "القانون رقم 1 لسنة 2016",
           profCo80CompaniesRef2: "قانون الشركات",
           profCo80CompaniesRef3: "نص المادة 80",
           prize221CivilTitle: "المادة 221 من القانون المدني — أعلنت جائزة للناس؟ الشروط المعلنة هي اللي تحكم",
           prize221CivilText: "المادة 221: من وجه للجمهور وعدًا بجائزة يعطيها عن عمل معين، التزم بإعطاء الجائزة لمن قام بهذا العمل، وفقًا للشروط المعلنة ولو كان قد أداه قبل الوعد، أو دون نظر إليه، أو دون العلم به.",
           prize221CivilSimple: "<strong>ببساطة:</strong> إذا وجّهت للجمهور وعد بجائزة على عمل معيّن، تلتزم تعطي الجائزة للي قام بالعمل وفق الشروط المعلنة، حتى لو قام به قبل الوعد أو دون علم به. توعية عامة وليست استشارة قانونية.",
           prize221CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
           prize221CivilRef2: "القانون المدني",
           prize221CivilRef3: "نص المادة 221",
           conf78LabourTitle: "المادة 78 من قانون العمل — عندك مؤتمر عمالي؟ هل إجازته مدفوعة؟",
           conf78LabourText: "المادة 78: يجوز لصاحب العمل منح العامل إجازة مدفوعة الأجر لحضور المؤتمرات واللقاءات الدورية والاجتماعية العمالية، ويصدر الوزير قرارًا بشروط وقواعد منح هذه الإجازة.",
           conf78LabourSimple: "<strong>ببساطة:</strong> بالقطاع الأهلي، يجوز لصاحب العمل يمنح العامل إجازة مدفوعة الأجر لحضور المؤتمرات واللقاءات العمالية؛ كلمة «يجوز» تعني إنها مو حق تلقائي، وشروطها يحددها قرار من الوزير. توعية عامة وليست استشارة قانونية.",
           conf78LabourRef1: "القانون رقم 6 لسنة 2010",
           conf78LabourRef2: "قانون العمل في القطاع الأهلي",
           conf78LabourRef3: "نص المادة 78",
           retention319320CivilTitle: "المادتان 319 و320 من القانون المدني — لك حق تحبس الشي؟ مو معناته لك أولوية عليه",
           retention319320CivilText: "المادة 319: 1- على الحابس أن يحافظ على الشيء، وأن يقدم حسابًا عن غلته. 2- وإذا كان الشيء المحبوس يخشى عليه الهلاك أو التلف، فللحابس أن يحصل على إذن من المحكمة في بيعه وفقًا لإجراءات تحددها، وله أن يبيعه دون إذن المحكمة في حالة الاستعجال، وينتقل الحق في الحبس من الشيء إلى ثمنه. المادة 320: مجرد الحق في حبس الشيء لا يعطي الحابس حق امتياز عليه.",
           retention319320CivilSimple: "<strong>ببساطة:</strong> مجرد حبس الشيء تحت يدك ما يعطيك حق امتياز عليه ولا أولوية على غيرك من الدائنين، وطول ما الشي محبوس عندك عليك تحافظ عليه وتقدّم حساب عن غلّته. توعية عامة وليست استشارة قانونية.",
           retention319320CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
           retention319320CivilRef2: "القانون المدني",
           retention319320CivilRef3: "نص المادتين 319 و320",
           childMaint205Title: "المادة 205 من قانون الأحوال الشخصية — نفقة الأولاد تُستحق من يوم رفع الدعوى",
           childMaint205Text: "المادة 205: تستحق النفقة من تاريخ رفع الدعوى، أو التراضي عليها، وتعتبر دينًا في ذمة من وجبت عليه، لا يسقط إلا بالأداء أو الإبراء.",
           childMaint205Simple: "<strong>ببساطة:</strong> نفقة الأولاد تُستحق من تاريخ رفع الدعوى أو التراضي عليها، مو من تاريخ الامتناع عن الإنفاق؛ فتأخير رفع الدعوى قد يضيّع نفقة فترة كاملة. توعية عامة وليست استشارة قانونية.",
           childMaint205Ref1: "القانون رقم 51 لسنة 1984",
           childMaint205Ref2: "قانون الأحوال الشخصية",
           childMaint205Ref3: "نص المادة 205",
           childMaint202Title: "المادة 202 من قانون الأحوال الشخصية — نفقة الولد بقدر حاجته ويسار أبيه",
           childMaint202Text: "المادة 202: يجب على الأب الموسر وإن علا نفقة ولده الفقير، العاجز عن الكسب وإن نزل، حتى يستغني.",
           childMaint202Simple: "<strong>ببساطة:</strong> نفقة الأولاد مو مبلغ ثابت للجميع؛ تُقدَّر بحسب حاجة الولد وقدرة أبيه، فجهّزي ما يثبت احتياجاتهم الفعلية وما يدل على دخل الأب ويساره. توعية عامة وليست استشارة قانونية.",
           childMaint202Ref1: "القانون رقم 51 لسنة 1984",
           childMaint202Ref2: "قانون الأحوال الشخصية",
           childMaint202Ref3: "نص المادة 202",
           evidence39WitnessTitle: "المادة 39 من قانون الإثبات — قرضت صديقك أكثر من خمسة آلاف دينار بدون ورقة؟",
           evidence39WitnessText: "المادة 39: في غير المواد التجارية إذا كان التصرف تزيد قيمته على خمسة آلاف دينار أو كان غير محدد القيمة، فلا تجوز شهادة الشهود في إثبات وجوده أو انقضائه ما لم يوجد اتفاق أو نص يقضي بغير ذلك.",
           evidence39WitnessSimple: "<strong>ببساطة:</strong> في غير المواد التجارية، التصرف اللي تزيد قيمته على خمسة آلاف دينار أو غير محدد القيمة ما تثبته شهادة الشهود وحدها؛ وثّق اتفاقك كتابة. توعية عامة وليست استشارة قانونية.",
           evidence39WitnessRef1: "المرسوم بالقانون رقم 39 لسنة 1980",
           evidence39WitnessRef2: "قانون الإثبات في المواد المدنية والتجارية",
           evidence39WitnessRef3: "نص المادة 39",
           sick69LabourTitle: "المادة 69 من قانون العمل — إجازتك المرضية 75 يومًا في السنة بأجور متناقصة",
           sick69LabourText: "المادة 69: للعامل الحق في الإجازات المرضية الآتية خلال السنة: خمسة عشر يومًا بأجر كامل، عشرة أيام بثلاثة أرباع الأجر، عشرة أيام بنصف الأجر، عشرة أيام بربع الأجر، ثلاثون يومًا من دون أجر. ويُثبت المرض بشهادة من الطبيب الذي يعيّنه صاحب العمل أو الطبيب المسؤول في الوحدة الصحية الحكومية.",
           sick69LabourSimple: "<strong>ببساطة:</strong> مجموع الإجازة المرضية 75 يومًا في السنة: 15 يومًا بأجر كامل، ثم 10 أيام بثلاثة أرباع، و10 بنصف، و10 بربع، و30 دون أجر، وبشهادة طبية. توعية عامة وليست استشارة قانونية.",
           sick69LabourRef1: "القانون رقم 6 لسنة 2010",
           sick69LabourRef2: "قانون العمل في القطاع الأهلي",
           sick69LabourRef3: "نص المادة 69",
           end49LabourTitle: "المادة 49 من قانون العمل — متى ينتهي عقد العمل بالوفاة أو العجز أو المرض؟",
           end49LabourText: "المادة 49: ينتهي عقد العمل بوفاة العامل أو ثبوت عجزه عن تأدية عمله أو بسبب مرض استنفد إجازته المرضية، وذلك بشهادة معتمدة من الجهات الطبية المختصة الرسمية.",
           end49LabourSimple: "<strong>ببساطة:</strong> بالقطاع الأهلي ينتهي عقد العمل بوفاة العامل أو ثبوت عجزه عن تأدية عمله أو بمرض استنفد إجازته المرضية، وبشهادة معتمدة من الجهات الطبية الرسمية المختصة. توعية عامة وليست استشارة قانونية.",
           end49LabourRef1: "القانون رقم 6 لسنة 2010",
           end49LabourRef2: "قانون العمل في القطاع الأهلي",
           end49LabourRef3: "نص المادة 49",
           fund40LabourTitle: "المادة 40 من قانون العمل — حصيلة الخصم من أجور العمال وين تروح؟",
           fund40LabourText: "المادة 40: على صاحب العمل أن يضع حصيلة الخصم من أجور عماله في صندوق يخصص للصرف منه على النواحي الاجتماعية والاقتصادية والثقافية التي تعود على العمال بالفائدة، وتقيَّد الجزاءات بالخصم التي توقَّع على العامل في سجل خاص يبيّن فيه اسم العامل ومقدار الخصم وسبب توقيعه، وفي حالة تصفية المنشأة توزَّع حصيلة الخصم الموجودة في الصندوق على العمال الموجودين فيها وقت التصفية بنسبة مدة خدمة كل منهم.",
           fund40LabourSimple: "<strong>ببساطة:</strong> حصيلة الخصم من أجور العمال تروح لصندوق يصرف على النواحي الاجتماعية والاقتصادية والثقافية اللي تعود على العمال بالفائدة، وكل جزاء بالخصم يُقيَّد في سجل خاص باسم العامل ومقداره وسببه. توعية عامة وليست استشارة قانونية.",
           fund40LabourRef1: "القانون رقم 6 لسنة 2010",
           fund40LabourRef2: "قانون العمل في القطاع الأهلي",
           fund40LabourRef3: "نص المادة 40",
           load3310TrafficTitle: "المادتان 33 بند 10 و41 من قانون المرور — طاح شي من سيارتك بالطريج؟",
           load3310TrafficText: "المادة 33 بند 10: قيادة مركبة آلية يتصاعد منها دخان كثيف أو تتطاير منها مواد قابلة للاشتعال أو مضرة بالصحة أو يتساقط منها ما يشكل خطرًا على مستعملي الطريق. والعقوبة في صدر المادة 33: الحبس مدة لا تزيد على ثلاثة أشهر وبغرامة لا تزيد على ثلاثمائة دينار ولا تقل عن مائة وخمسين دينارًا أو بإحدى هاتين العقوبتين، ويجوز الصلح وفق المادة 41 بند 1 بدفع خمسة وسبعين دينارًا.",
           load3310TrafficSimple: "<strong>ببساطة:</strong> قيادة مركبة يتساقط منها ما يشكل خطرًا على مستعملي الطريق مخالفة؛ ثبّت الحمولة زين قبل لا تتحرك. توعية عامة وليست استشارة قانونية.",
           load3310TrafficRef1: "المرسوم بالقانون رقم 67 لسنة 1976",
           load3310TrafficRef2: "قانون المرور بعد تعديله بالمرسوم بقانون رقم 5 لسنة 2025",
           load3310TrafficRef3: "نص المادتين 33 بند 10 و41 بند 1",
           abuse30CivilTitle: "المادة 30 من القانون المدني — «هذا بيتي وأسوي فيه اللي أبيه»؟",
           abuse30CivilText: "المادة 30: يكون استعمال الحق غير مشروع إذا انحرف به صاحبه عن الغرض منه أو عن وظيفته الاجتماعية، وبوجه خاص: د- إذا كان من شأنه أن يلحق بالغير ضررًا فاحشًا غير مألوف.",
           abuse30CivilSimple: "<strong>ببساطة:</strong> استعمال الحق يكون غير مشروع إذا كان من شأنه يلحق بالغير ضررًا فاحشًا وغير مألوف؛ ومو كل إزعاج بسيط من الجار يوصل لهالحد. توعية عامة وليست استشارة قانونية.",
           abuse30CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
           abuse30CivilRef2: "القانون المدني",
           abuse30CivilRef3: "نص المادة 30",
           interpret193CivilTitle: "المادة 193 من القانون المدني — بند بالعقد واضح، أو يحتمل أكثر من معنى؟",
           interpret193CivilText: "المادة 193: 1- إذا كانت عبارة العقد واضحة فلا يجوز الانحراف عنها عن طريق تفسيرها للتعرف على إرادة المتعاقدين. 2- فإذا كان هناك محل لتفسير العقد، فإنه يجب تقصي النية المشتركة للمتعاقدين من مجموع وقائعه وظروف إبرامه، دون الوقوف عند مجرد معاني ألفاظه أو عباراته، ومع الاستهداء بطبيعة التعامل والعادات الجارية وما ينبغي أن يتوافر بين المتعاقدين من حسن النية وشرف التعامل.",
           interpret193CivilSimple: "<strong>ببساطة:</strong> عبارة العقد الواضحة ما يجوز الانحراف عنها بالتفسير، وإذا كان للتفسير محل نبحث عن النية المشتركة من مجموع وقائع العقد وظروف إبرامه مو من ألفاظه بروحها. توعية عامة وليست استشارة قانونية.",
           interpret193CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
           interpret193CivilRef2: "القانون المدني",
           interpret193CivilRef3: "نص المادة 193",
           sublease15RentTitle: "المادة 15 من قانون إيجار العقارات — استأجرت العين كلها من الباطن؟ متى تصير علاقتك مباشرة مع المؤجر؟",
           sublease15RentText: "المادة 15: إذا قام المستأجر بتأجير العين كلها من الباطن بموجب إذن كتابي ثم تخلى عنها بعد تأجيرها منهيًا بذلك عقد إيجاره تقوم العلاقة مباشرة بين المؤجر والمستأجر من الباطن بشرط أن يكون المستأجر الأصلي قد أوفى الأجرة المستحقة عليه، وتحدد القيمة الإيجارية للعين في هذه الحالة بذات الأجرة المتفق عليها في العقد الأصلي أو بالأجرة المتفق عليها في عقد الإيجار من الباطن إن كانت أعلى.",
           sublease15RentSimple: "<strong>ببساطة:</strong> إذا أجّرك المستأجر الأصلي العين كلها من الباطن بإذن كتابي ثم تخلى عنها وأنهى عقد إيجاره بعد سداد الأجرة المستحقة عليه، تصير العلاقة مباشرة بينك وبين المؤجر. توعية عامة وليست استشارة قانونية.",
           sublease15RentRef1: "المرسوم بالقانون رقم 35 لسنة 1978",
           sublease15RentRef2: "قانون إيجار العقارات",
           sublease15RentRef3: "نص المادة 15",
           repair333TrafficTitle: "المادتان 33 بند 3 و41 من قانون المرور — بتصلّح ضرر حادث؟ خذ الإذن الكتابي أول",
           repair333TrafficText: "المادة 33 بند 3: إجراء أي إصلاحات بأي مركبة تكون ناجمة عن حادث بدون إذن كتابي صادر من الجهة المختصة بوزارة الداخلية. والعقوبة في صدر المادة 33: الحبس مدة لا تزيد على ثلاثة أشهر وبغرامة لا تزيد على ثلاثمائة دينار ولا تقل عن مائة وخمسين دينارًا أو بإحدى هاتين العقوبتين، ويجوز الصلح وفق المادة 41 بند 1 بدفع خمسة وسبعين دينارًا.",
           repair333TrafficSimple: "<strong>ببساطة:</strong> إصلاح ضرر ناتج عن حادث بدون إذن كتابي من الجهة المختصة بوزارة الداخلية مخالفة؛ القيد على إصلاح ضرر الحادث مو الصيانة العادية. توعية عامة وليست استشارة قانونية.",
           repair333TrafficRef1: "المرسوم بالقانون رقم 67 لسنة 1976",
           repair333TrafficRef2: "قانون المرور بعد تعديله بالمرسوم بقانون رقم 5 لسنة 2025",
           repair333TrafficRef3: "نص المادتين 33 بند 3 و41 بند 1",
           occ97LabourTitle: "المادة 97 من قانون العمل — مرض مهني بعد أكثر من وظيفة؟ من يتحمّل المسؤولية؟",
           occ97LabourText: "المادة 97: 1- يحدد التقرير الطبي الصادر من الطبيب المعالج أو ما قررته لجنة التحكيم الطبي عن حالة العامل المصاب مسؤولية أصحاب الأعمال السابقين ويلزم هؤلاء - كل بنسبة المدة التي قضاها العامل في خدمته - إذا كانت الصناعات والأعمال التي يمارسونها مما ينشأ عنه المرض المصاب به العامل. 2- يتقاضى العامل أو المستحقون من بعده التعويض المنصوص عليه في المادة 94 من المؤسسة العامة للتأمينات الاجتماعية أو شركة التأمين المؤمَّن لديها - بحسب الأحوال - ولكل منهما الرجوع إلى أصحاب الأعمال السابقين في التزاماتهم المنصوص عليها في الفقرة 1 من هذه المادة.",
           occ97LabourSimple: "<strong>ببساطة:</strong> التقرير الطبي أو قرار لجنة التحكيم الطبي يحدد مسؤولية أصحاب العمل السابقين، وكل واحد يلتزم بنسبة المدة اللي قضيتها في خدمته إذا كانت أعماله مما ينشأ عنه المرض. توعية عامة وليست استشارة قانونية.",
           occ97LabourRef1: "القانون رقم 6 لسنة 2010",
           occ97LabourRef2: "قانون العمل في القطاع الأهلي",
           occ97LabourRef3: "نص المادة 97",
           iqala217CivilTitle: "المادة 217 من القانون المدني — اتفقتوا ترجعون عن العقد؟ شنو شرط الإقالة؟",
           iqala217CivilText: "المادة 217: 1- للمتعاقدين أن يتقايلا العقد برضائهما بعد انعقاده، ما بقي المعقود عليه قائمًا وموجودًا في يد أحدهما. 2- فإذا هلك أو تلف أو حصل التصرف للغير في بعض المعقود عليه، جازت الإقالة في الباقي منه بقدر حصته من العوض.",
           iqala217CivilSimple: "<strong>ببساطة:</strong> بعد انعقاد العقد يجوز للطرفين يتراجعون عنه برضاهم إذا كان المعقود عليه باقيًا وموجودًا بيد أحدهما، وإذا هلك جزء منه جازت الإقالة في الباقي بقدر حصته من المقابل. توعية عامة وليست استشارة قانونية.",
           iqala217CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
           iqala217CivilRef2: "القانون المدني",
           iqala217CivilRef3: "نص المادة 217",
           civilClaim111CrimTitle: "المادة 111 من قانون الإجراءات الجزائية — تضرّرت من جريمة؟ اطلب تعويضك في القضية نفسها",
           civilClaim111CrimText: "المادة 111: يجوز لكل من أصابه ضرر بسبب الجريمة أن يرفع دعوى بحقه المدني أمام المحكمة التي تنظر الدعوى الجزائية، في أية حالة كانت عليها الدعوى إلى أن تتم المرافعة، ويكون له في هذه الحالة صفة المدعي المنضم في الدعوى الجزائية إذا كان غيره هو الذي رفعها. ويجوز للمدعي المدني أن يطالب بحقه أثناء التحقيق الابتدائي بطلب يقدمه للمحقق، ويعامل كطرف مدع أثناء التحقيق.",
           civilClaim111CrimSimple: "<strong>ببساطة:</strong> إذا لحقك ضرر من جريمة، تقدر ترفع دعواك المدنية بالتعويض أمام المحكمة الجزائية نفسها ما دامت المرافعة ما تمّت، وتقدر تطالب بحقك حتى أثناء التحقيق الابتدائي بطلب للمحقق. احتفظ بما يثبت ضررك من تقارير وفواتير. توعية عامة وليست استشارة قانونية.",
           civilClaim111CrimRef1: "قانون الإجراءات والمحاكمات الجزائية رقم 17 لسنة 1960",
           civilClaim111CrimRef2: "الدعوى المدنية التابعة",
           civilClaim111CrimRef3: "نص المادة 111",
           reg7RealEstateTitle: "المادة 7 من قانون التسجيل العقاري — عقدك غير مسجّل؟ الملكية لا تنتقل إلا بالتسجيل",
           reg7RealEstateText: "المادة 7: جميع التصرفات التي من شأنها إنشاء حق من الحقوق العينية العقارية الأصلية أو نقله أو تغييره أو زواله، وكذلك الأحكام النهائية المثبتة لشيء من ذلك، يجب تسجيلها بطريق التسجيل بما في ذلك الوقف والوصية. ويترتب على عدم التسجيل أن الحقوق المذكورة لا تنشأ ولا تنتقل ولا تتغير ولا تزول، لا بين ذوي الشأن ولا بالنسبة إلى غيرهم، ولا يكون للتصرفات غير المسجلة من الآثار سوى الالتزامات الشخصية بين ذوي الشأن.",
           reg7RealEstateSimple: "<strong>ببساطة:</strong> شراء العقار بعقد غير مسجّل ما ينقل لك الملكية؛ الحقوق العينية العقارية لا تنشأ ولا تنتقل إلا بالتسجيل، والعقد غير المسجّل آثاره التزامات شخصية بين طرفيه فقط. لا تدفع كامل الثمن قبل إتمام التسجيل والتأكد من خلو العقار من الرهون والحجوزات. توعية عامة وليست استشارة قانونية.",
           reg7RealEstateRef1: "المرسوم رقم 5 لسنة 1959",
           reg7RealEstateRef2: "قانون التسجيل العقاري",
           reg7RealEstateRef3: "نص المادة 7",
           state19PropertyTitle: "المادة 19 من نظام أملاك الدولة — تستغل أرضًا للدولة من سنوات؟ وضع اليد لا يرتب حقًا",
           state19PropertyText: "المادة 19: لا يجوز أن ينشأ أي حق لشخص طبيعي أو معنوي على أملاك الدولة بالمخالفة لأحكام هذا القانون، ولا يترتب أي أثر قانوني على وضع اليد على تلك الأملاك سواء بقصد تملكها أو غير ذلك، ولا يعتد بأي تصرف فيها من جانب الأفراد أو الهيئات الخاصة كما لا يجوز الحجز عليها لصالحهم. وللدولة أن تزيل أي تعرض أو تعد يقع على أملاكها بالطرق الإدارية دون أن يكون للمعترض أو المتعدي حق في التعويض.",
           state19PropertySimple: "<strong>ببساطة:</strong> طول مدة استغلالك أرضًا للدولة ما يمنحك حقًا عليها؛ وضع اليد على أملاك الدولة لا يرتب أثرًا قانونيًا، وللدولة إزالة التعدي بالطرق الإدارية دون تعويض للمتعدي. لا تشغل أرضًا للدولة ولا تقم عليها بناءً قبل الحصول على ترخيص أو عقد مكتوب من الجهة المختصة. توعية عامة وليست استشارة قانونية.",
           state19PropertyRef1: "المرسوم بقانون رقم 105 لسنة 1980",
           state19PropertyRef2: "نظام أملاك الدولة",
           state19PropertyRef3: "نص المادة 19",
           laundry9MunicipalTitle: "المادة 9(ب) من لائحة النظافة العامة — بتنشر الغسيل على شرفة تطلّ عالشارع؟",
           laundry9MunicipalText: "المادة 9(ب): يحظر وضع أو نشر الملابس أو أية أشياء أخرى في المطلات والفتحات الواقعة على الطرق والميادين أو الساحات العامة بقصد تجفيفها أو تهويتها أو لأي غرض آخر.",
           laundry9MunicipalSimple: "<strong>ببساطة:</strong> نشر الغسيل على النوافذ والشرفات والمطلات الواقعة على الطرق والميادين والساحات العامة محظور بلائحة إدارة النفايات البلدية والنظافة العامة، سواء كان بقصد التجفيف أو التهوية أو أي غرض آخر. الكلام هنا عن المطلات الواقعة على الطرق والساحات العامة تحديدًا، والعقوبة وفق المادة 27(1) غرامة لا تقل عن 100 دينار وتقل عن 500 دينار، من غير إخلال بأي عقوبة أشد ينص عليها قانون آخر. توعية عامة وليست استشارة قانونية.",
           laundry9MunicipalRef1: "قرار البلدية رقم 354 لسنة 2023",
           laundry9MunicipalRef2: "لائحة إدارة النفايات البلدية والنظافة العامة",
           laundry9MunicipalRef3: "نص المادتين 9(ب) و27(1)",
           absence14ResidenceTitle: "المادة 14 من قانون إقامة الأجانب — العامل المنزلي بيطوّل برّه الكويت؟ إذن الغياب قبل أربعة أشهر",
           absence14ResidenceText: "المادة 14 (فقرتها الأخيرة): ولا يجوز للعامل المنزلي البقاء خارج دولة الكويت لمدة تزيد على أربعة أشهر، ما لم يحصل قبل انتهاء هذه المهلة على إذن بذلك من وزارة الداخلية، وإلا سقط حقه في الإقامة المرخص له بها.",
           absence14ResidenceSimple: "<strong>ببساطة:</strong> إذا العامل المنزلي بيقعد برّه الكويت أكثر من أربعة أشهر، لازم يحصل على إذن بالغياب من وزارة الداخلية قبل انتهاء الأربعة أشهر، وإلا سقط حقه في الإقامة المرخّص له فيها؛ وتاريخ صلاحية الإقامة المكتوب ما يغني عن إذن الغياب. الكلام هنا عن إقامة العامل المنزلي تحديدًا. توعية عامة وليست استشارة قانونية.",
           absence14ResidenceRef1: "المرسوم بقانون رقم 114 لسنة 2024",
           absence14ResidenceRef2: "قانون إقامة الأجانب",
           absence14ResidenceRef3: "نص المادة 14",
           impossible437CivilTitle: "المادة 437 من القانون المدني — صار تنفيذ التزامك مستحيل؟ متى ينقضي؟",
           impossible437CivilText: "المادة 437: ينقضي الالتزام إذا أثبت المدين أن الوفاء به أصبح مستحيلاً عليه لسبب أجنبي لا يد له فيه.",
           impossible437CivilSimple: "<strong>ببساطة:</strong> الالتزام ينقضي إذا أثبت المدين إن الوفاء به صار مستحيلًا عليه بسبب أجنبي ما له يد فيه؛ ومجرد إن التنفيذ صار أصعب أو أغلى مو استحالة بحد ذاته. توعية عامة وليست استشارة قانونية.",
           impossible437CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
           impossible437CivilRef2: "القانون المدني",
           impossible437CivilRef3: "نص المادة 437",
           plates8TrafficTitle: "المادة 8 من قانون المرور — وين تنحط لوحات المركبة وهي ماشية؟",
           plates8TrafficText: "المادة 8: يجب أن تحمل كل مركبة آلية أثناء سيرها لوحتين يصرفهما القسم المختص بالإدارة العامة للمرور حال إتمام إجراءات الترخيص، وتوضع إحداهما في مقدمتها والثانية في مؤخرتها، أما المركبة المقطورة وشبه المقطورة فيكتفى بوضع لوحة واحدة في مؤخرتها. ويجب أن تكون اللوحات ظاهرة دائمًا وبياناتها واضحة بحيث يمكن قراءتها من بعد مناسب، ولا يجوز تغيير مكان وضعها، كما لا يجوز استعمال اللوحات إلا للمركبة المنصرفة لها، ويحظر إبدال اللوحات أو تغيير بياناتها أو شكلها.",
           plates8TrafficSimple: "<strong>ببساطة:</strong> المركبة الآلية وهي على الطريق لازم تحمل لوحتين صادرتين من المرور: وحدة بالمقدمة ووحدة بالمؤخرة، والمقطورة وشبه المقطورة تكفيهما لوحة وحدة بالمؤخرة. واللوحات لازم تظل ظاهرة وبياناتها واضحة، وما يجوز تبديل مكانها أو استخدامها على مركبة غير اللي صُرفت لها أو تغيير شكلها أو بياناتها. توعية عامة وليست استشارة قانونية.",
           plates8TrafficRef1: "المرسوم بقانون رقم 67 لسنة 1976",
           plates8TrafficRef2: "قانون المرور",
           plates8TrafficRef3: "نص المادة 8",
           spare17ConsumerTitle: "المادة 17 من قانون حماية المستهلك — احتجت قطعة غيار؟ شنو التزام المزوّد؟",
           spare17ConsumerText: "المادة 17: يلتزم المزود بتقديم خدمات ما بعد البيع من إصلاح وصيانة للسلع كما يلتزم بتوفير قطع الغيار الأصلية وفقًا لنوعها ومنشئها، وذلك للمدة أو المدد والكيفية التي تحددها اللائحة التنفيذية لهذا القانون.",
           spare17ConsumerSimple: "<strong>ببساطة:</strong> قانون حماية المستهلك يلزم المزوّد بخدمات ما بعد البيع، ومنها إصلاح السلع وصيانتها وتوفير قطع الغيار الأصلية بحسب نوعها ومنشئها؛ والمدة وطريقة تنفيذ الالتزام تحددها اللائحة التنفيذية، فلا تفترض إن لكل السلع نفس المدة أو إن الإصلاح دائمًا مجاني. توعية عامة وليست استشارة قانونية.",
           spare17ConsumerRef1: "القانون رقم 39 لسنة 2014",
           spare17ConsumerRef2: "قانون حماية المستهلك",
           spare17ConsumerRef3: "نص المادة 17",
           sale16RentTitle: "المادة 16 من قانون إيجار العقارات — باعوا العقار اللي تأجره؟ شنو يصير بعقدك؟",
           sale16RentText: "المادة 16: إذا انتقلت ملكية العين المؤجرة اختيارًا أو جبرًا إلى شخص آخر فإن الإيجار ينفذ في حق المالك الجديد ولو لم يكن له تاريخ ثابت سابق على التصرف الذي نقل الملكية، وتستمر أحكام العقد من حيث آثاره والمدة اللازمة لتعديل الأجرة بالنسبة إلى المالك الجديد. ويشترط لذلك أن يكون المستأجر شاغلًا العين المؤجرة في تاريخ انتقال الملكية. على أن الإيجار لا ينفذ في حق المالك الجديد إذا أثبت صوريته أو أثبت غشًا يبطله.",
           sale16RentSimple: "<strong>ببساطة:</strong> إذا انتقلت ملكية العقار وكنت شاغل المكان المؤجَّر في تاريخ انتقالها، فعقد الإيجار ينفذ في حق المالك الجديد حتى لو ما كان له تاريخ ثابت قبل التصرف اللي نقل الملكية، وتستمر آثار العقد والمدة اللازمة لتعديل الأجرة؛ لكن إذا أثبت المالك الجديد إن العقد صوري أو أثبت غشًا يبطله، فالعقد ما ينفذ في حقه. توعية عامة وليست استشارة قانونية.",
           sale16RentRef1: "المرسوم بقانون رقم 35 لسنة 1978",
           sale16RentRef2: "قانون إيجار العقارات",
           sale16RentRef3: "نص المادة 16",
           gift528CivilTitle: "المادة 528 من القانون المدني — تبي تهب حصتك الشائعة؟ القسمة مو شرط",
           gift528CivilText: "المادة 528: هبة المشاع جائزة ولو كان الموهوب قابلا للقسمة.",
           gift528CivilSimple: "<strong>ببساطة:</strong> إذا عندك حصة شائعة، مثل ربع عقار مشترك من غير ما يكون لك جزء معيّن منه، يجوز تهب حصتك الشائعة، وحكم المادة يشمل حتى الشيء اللي يقبل القسمة، فما يلزم تفرزون حصتك قبل الهبة لمجرد إنها شائعة. الكلام عن حصتك أنت، مو عن حصة غيرك، وعن جواز هبة الحصة الشائعة، مو عن إجراءات توثيقها أو نقل الملكية. توعية عامة وليست استشارة قانونية.",
           gift528CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
           gift528CivilRef2: "القانون المدني",
           gift528CivilRef3: "نص المادة 528",
           mukhalasa115LabourTitle: "وقّعت مخالصة؟ المادة 115 تبطل التنازل عن حقوقك",
           mukhalasa115LabourText: "المادة 115 فقرة 2: يقع باطلًا كل شرط أو اتفاق أبرم قبل العمل بهذا القانون أو بعده يتنازل بموجبه العامل عن أي حق من الحقوق التي يمنحها القانون، كما يقع باطلًا كل تصالح أو مخالصة تتضمن إنقاصًا أو إبراء من حقوق العامل الناشئة له بموجب عقد العمل خلال فترة سريانه أو ثلاثة أشهر من تاريخ انتهائه متى كانت مخالفة لأحكام هذا القانون.",
           mukhalasa115LabourSimple: "<strong>ببساطة:</strong> مجرد توقيع العامل على مخالصة لا يضيّع حقه في مكافأة نهاية الخدمة وباقي مستحقاته، ولا يعفي صاحب العمل من الدفع ما لم يثبت السداد الفعلي بسند صرف أو تحويل بنكي. احتفظ بصورة أي ورقة توقّعها وبعقد العمل وكشوف أو تحويلات الراتب. توعية عامة وليست استشارة قانونية.",
           mukhalasa115LabourRef1: "القانون رقم 6 لسنة 2010",
           mukhalasa115LabourRef2: "قانون العمل في القطاع الأهلي",
           mukhalasa115LabourRef3: "نص المادة 115 فقرة 2",
           rent25ServiceTitle: "المادة 25 من قانون إيجار العقارات — الشقة مغلقة؟ الإعلان باللصق على الباب ينتج أثره",
           rent25ServiceText: "المادة 25: ترفع الدعوى إلى دائرة الإيجارات بصحيفة من أصل وصور بقدر عدد المدعى عليهم يقدمها المدعي أو من ينوب عنه إلى قلم كتاب المحكمة مشتملة على البيانات اللازمة لصحف الدعاوى ويؤدي المدعي الرسم كاملا وقت تقديم صحيفة دعواه ولا يشترط توقيع محام عليها. ويحدد قلم الكتاب جلسة تقع خلال أسبوع ويؤشر المدعي على أصل الصحيفة بعلمه وبتاريخ الجلسة المحددة ويكفي التأشير بذلك ممن قدم الصحيفة نيابة عنه ويعطي قلم الكتاب لمقدم الصحيفة شهادة تتضمن تاريخ تقديمها وبيانا بعدد ما أرفق بها من الصور. وترسل إدارة الكتاب في ذات اليوم أو في اليوم التالي على الأكثر أصل الصحيفة وصورها، إلى قسم الإعلانات، ليقوم بإعلانها للمدعى عليه قبل الجلسة بيومين على الأقل، طبقا للقواعد المنصوص عليها في قانون المرافعات المدنية والتجارية، واستثناء من تلك القواعد، يجوز اتباع الإجراءات الآتية لإعلان المستأجر عدا ما تعلق منها بالدولة أو بأحد الأشخاص العامة: 1- تسلم صورة الإعلان إلى المستأجر في العين المؤجرة، وفي حالة عدم وجوده، تسلم الصورة إلى من يقرر أنه وكيله أو يعمل معه أو في خدمته أو من الساكنين معه. 2- يتم الإعلان بطريق اللصق على باب العين المؤجرة أو على حائط في مكان ظاهر عند مدخلها وذلك في الأحوال الآتية: أ- إذا لم يجد القائم بالإعلان من يصح تسليمه صورة الإعلان وفقا لحكم البند السابق. ب- إذا امتنع من وجد من هؤلاء المذكورين في العين من غير المستأجر نفسه عن التوقيع على أصل الإعلان بالتسليم. ج- إذا كانت العين المؤجرة مغلقة. وفي جميع الأحوال يجب على القائم بالإعلان تحرير محضر بذلك، وعليه أن يبين في أصل الإعلان وصورته، جميع الإجراءات التي اتخذها لإتمام الإعلان، ويصدر وزير العدل قرارا بشكل الملصق والبيانات الواجب إثباتها فيه. ويعتبر الإعلان منتجا لآثاره من وقت تسليم الصورة إلى من سلمت إليه قانونا أو من وقت امتناع المستأجر نفسه عن تسلمها أو من وقت إجراء اللصق. ويكون الإعلان في منازعات الإيجار لمرة واحدة. ويعاد أصل الصحيفة إلى قلم كتاب المحكمة لإيداعه ملف الدعوى قبل الجلسة المحددة لنظرها.",
           rent25ServiceSimple: "<strong>ببساطة:</strong> في دعاوى الإيجارات، إذا كانت العين المؤجرة مغلقة أو لم يوجد من يصح تسليمه صورة الإعلان، يجوز الإعلان باللصق على باب العين أو على حائط ظاهر عند مدخلها، ويُعتبر الإعلان منتجًا لآثاره من وقت إجراء اللصق، والإعلان في منازعات الإيجار لمرة واحدة. فتأكد من عنوانك في العقد، وكلّف من يمرّ على العين أثناء غيابك. توعية عامة وليست استشارة قانونية.",
           rent25ServiceRef1: "المرسوم بقانون رقم 35 لسنة 1978",
           rent25ServiceRef2: "قانون إيجار العقارات",
           rent25ServiceRef3: "نص المادة 25",
           press21UnnamedTitle: "المادة 21(7) من قانون المطبوعات والنشر — لم تذكر اسمه؟ يكفي أن يُعرف المقصود",
           press21UnnamedText: "المادة 21: يحظر نشر كل ما من شأنه: 7- المساس بكرامة الأشخاص أو حياتهم أو معتقداتهم الدينية والحض على كراهية أو ازدراء أي فئة من فئات المجتمع أو نشر معلومات عن أوضاعهم المالية، أو إفشاء سر من شأنه أن يضر بسمعتهم أو بثروتهم أو باسمهم التجاري.",
           press21UnnamedSimple: "<strong>ببساطة:</strong> عدم ذكر اسم الشخص صراحة ما يحميك إذا كان المقصود معروفًا من العبارات المنشورة وظروف الواقعة وملابساتها؛ فلمحكمة الموضوع أن تتعرف على شخص من وُجّهت إليه العبارات من واقعها. فكّر قبل ما تنشر أو تعيد النشر. توعية عامة وليست استشارة قانونية.",
           press21UnnamedRef1: "القانون رقم 3 لسنة 2006",
           press21UnnamedRef2: "قانون المطبوعات والنشر",
           press21UnnamedRef3: "نص المادة 21 بند 7",
           union122LabourTitle: "المادة 122 من قانون العمل — تقدر النقابة ترفع دعوى عن عضو فيها؟",
           union122LabourText: "المادة 122: لمنظمات العمال وأصحاب الأعمال التي تكون طرفا في عقد العمل الجماعي أن ترفع جميع الدعاوى الناشئة عن الإخلال بأحكام العقد لمصلحة أي عضو من أعضائها دون الحاجة إلى توكيل منه بذلك.",
           union122LabourSimple: "<strong>ببساطة:</strong> إذا كانت منظمة العمال أو أصحاب الأعمال طرفًا في عقد العمل الجماعي، تقدر ترفع الدعاوى الناشئة عن الإخلال بأحكام العقد لمصلحة أي عضو من أعضائها، دون حاجة إلى توكيل منه بذلك. توعية عامة وليست استشارة قانونية.",
           union122LabourRef1: "القانون رقم 6 لسنة 2010",
           union122LabourRef2: "قانون العمل في القطاع الأهلي",
           union122LabourRef3: "نص المادة 122",
           safety87LabourTitle: "المادتان 87 و95 من قانون العمل — ما استخدمت معدات الوقاية؟ تعويضك قد يسقط",
           safety87LabourText: "المادة 87: يجب على العامل أن يستعمل وسائل الوقاية ويتعهد باستعمال ما بحوزته منها بعناية وأن ينفذ التعليمات الموضوعة لسلامته وصحته ووقايته من الإصابات وأمراض المهنة. المادة 95: يسقط حق العامل في التعويض عن الإصابة إذا ثبت من التحقيق: أ- أن العامل قد تعمد إصابة نفسه. ب- أن الإصابة قد حدثت بسبب سوء سلوك فاحش ومقصود من العامل، ويعتبر في حكم ذلك كل فعل يأتيه المصاب تحت تأثير الخمر أو المخدرات، وكل مخالفة للتعليمات الخاصة بالوقاية من أخطار العمل وأضرار المهنة المعلقة في مكان ظاهر من أماكن العمل، هذا ما لم تنشأ عن الإصابة وفاة العامل أو تخلف عجزا مستديما تزيد نسبته على 25 في المئة من العجز الكلي.",
           safety87LabourSimple: "<strong>ببساطة:</strong> القانون يلزمك تستخدم وسائل الوقاية وتحافظ على اللي بعهدتك وتنفذ تعليمات السلامة والصحة المهنية. ومخالفة تعليمات الوقاية المعلقة في مكان ظاهر قد تُسقط حقك في التعويض عن الإصابة وفق المادة 95، إلا إذا نشأت عن الإصابة وفاة أو عجز مستديم تزيد نسبته على 25% من العجز الكلي. توعية عامة وليست استشارة قانونية.",
           safety87LabourRef1: "القانون رقم 6 لسنة 2010",
           safety87LabourRef2: "قانون العمل في القطاع الأهلي",
           safety87LabourRef3: "نص المادتين 87 و95",
           dv18CoerceTitle: "المادة 18 من قانون الحماية من العنف الأسري — أجبروك تتراجع عن الشكوى؟",
           dv18CoerceText: "المادة 18 من المرسوم بقانون رقم 11 لسنة 2026 في شأن الحماية من العنف الأسري: عقوبة إكراه المعتدى عليه في جريمة من جرائم العنف الأسري بقصد حمله على الرجوع عن شكواه الحبس مدة لا تقل عن أسبوع ولا تزيد على ستة أشهر، وغرامة لا تقل عن مائة دينار ولا تزيد على ألف دينار، أو بإحدى هاتين العقوبتين، ما لم ينص أي قانون آخر على عقوبة أشد.",
           dv18CoerceSimple: "<strong>ببساطة:</strong> إكراه المعتدى عليه أو تهديده أو الضغط عليه عشان يتراجع عن شكوى العنف الأسري جريمة بحد ذاتها، عقوبتها الحبس من أسبوع إلى ستة أشهر وغرامة من 100 إلى 1,000 دينار أو إحدى العقوبتين، ما لم ينص قانون آخر على عقوبة أشد. توعية عامة وليست استشارة قانونية.",
           dv18CoerceRef1: "المرسوم بقانون رقم 11 لسنة 2026",
           dv18CoerceRef2: "الحماية من العنف الأسري",
           dv18CoerceRef3: "نص المادة 18",
           dv9NoWithdrawTitle: "المادة 9 من قانون الحماية من العنف الأسري — متى ما يجوز التراجع عن الشكوى؟",
           dv9NoWithdrawText: "المادة 9 من المرسوم بقانون رقم 11 لسنة 2026 في شأن الحماية من العنف الأسري: لا يجوز للمعتدى عليه أو ممثله القانوني العدول عن الشكوى أو التصالح مع المعتدي أو العفو عنه في: 1- جرائم وأفعال الإيذاء الجنسي. 2- جرائم العنف الأسري ضد طفل أو فاقد أو ناقص الأهلية. 3- جرائم العنف الأسري من أحد الأبناء ضد أحد الوالدين.",
           dv9NoWithdrawSimple: "<strong>ببساطة:</strong> في حالات الإيذاء الجنسي، والعنف ضد طفل أو فاقد أو ناقص الأهلية، وعنف الأبناء ضد أحد الوالدين، ما يجوز العدول عن الشكوى أو التصالح أو العفو. توعية عامة وليست استشارة قانونية.",
           dv9NoWithdrawRef1: "المرسوم بقانون رقم 11 لسنة 2026",
           dv9NoWithdrawRef2: "الحماية من العنف الأسري",
           dv9NoWithdrawRef3: "نص المادة 9",
           refuse401CivilTitle: "المادة 401 من القانون المدني — الدائن رفض يقبل الوفاء؟",
           refuse401CivilText: "المادة 401: 1- إذا رفض الدائن بغير مبرر مقبول الوفاء المعروض عليه عرضا صحيحا، أو رفض القيام بالأعمال التي لا يتم الوفاء بدونها، أو أعلن أنه يرفض الوفاء، كان للمدين أن ينذره مسجلا عليه هذا الرفض. 2- فإذا تم الإنذار تحمل الدائن تبعة هلاك الشيء أو تلفه وأصبح للمدين الحق في إيداع الشيء على نفقة الدائن والمطالبة بالتعويض إن كان له مقتض.",
           refuse401CivilSimple: "<strong>ببساطة:</strong> إذا رفض الدائن عرضًا صحيحًا للوفاء بلا مبرر مقبول، تقدر تنذره وتثبت رفضه، وبعد الإنذار يتحمل هو تبعة هلاك الشيء أو تلفه، ولك إيداعه على نفقته وطلب التعويض إذا كان له مقتضٍ. توعية عامة وليست استشارة قانونية.",
           refuse401CivilRef1: "المرسوم بقانون رقم 67 لسنة 1980",
           refuse401CivilRef2: "القانون المدني",
           refuse401CivilRef3: "نص المادة 401",
           insurance6TrafficTitle: "المادة 6 من قانون المرور — بتجدّد ترخيص سيارتك؟ تأكد من مدة التأمين",
           insurance6TrafficText: "المادة 6: يشترط لترخيص أية مركبة آلية أو لتجديده التأمين من المسؤولية المدنية الناشئة عن حوادث المركبة تأمينا ساري المفعول مدة الترخيص، ويصدر وزير الداخلية قرارا بقواعد وشروط وتعرفة هذا التأمين والحالات التي تلتزم فيها شركات التأمين بدفع مبلغ التعويض الناتج عن حوادث المركبة عند الصلح. (معدلة وفق المرسوم بقانون رقم 5 لسنة 2025)",
           insurance6TrafficSimple: "<strong>ببساطة:</strong> عشان ترخّص مركبة آلية أو تجدّد ترخيصها، لازم يكون عليها تأمين من المسؤولية المدنية الناشئة عن حوادثها، ويكون ساري طوال مدة الترخيص؛ الشرط يتعلق بنوع التغطية وبمدة سريانها، مو بمجرد وجود وثيقة يوم التجديد. توعية عامة وليست استشارة قانونية.",
           insurance6TrafficRef1: "المرسوم بقانون رقم 67 لسنة 1976",
           insurance6TrafficRef2: "قانون المرور",
           insurance6TrafficRef3: "نص المادة 6",
art70LeaveTitle: "المادتان 70 و73 من قانون العمل — بدل رصيد الإجازات عند انتهاء الخدمة",
          art70LeaveText: "للعامل الحق في إجازة سنوية لا تقل عن ثلاثين يوم عمل مدفوعة الأجر، على أن يستحق العامل إجازة عن السنة الأولى بعد قضائه ستة أشهر على الأقل في خدمة صاحب العمل. ولا تحسب ضمن الإجازة السنوية أيام العطل الأسبوعية والعطل الرسمية وأيام الإجازات المرضية الواقعة خلالها ويستحق العامل إجازة عن كسور السنة بنسبة ما قضاه منها في العمل ولو كانت السنة الأولى من الخدمة.",
          art70LeaveSimple: "<strong>ببساطة:</strong> ليك 30 يوم عمل إجازة سنوية عن كل سنة خدمة — فسنة ونص ليك 45 يوم، اخصم اللي أخدته والباقي رصيدك. وعند انتهاء الخدمة الشركة ملزمة تدفع لك بدل نقدي عن كل يوم من الرصيد على أساس آخر أجر (المادة 73): أجر اليوم = آخر راتب شهري ÷ 30. وده غير مكافأة نهاية الخدمة (المادة 53) وبدل الإخطار 3 شهور لو الإنهاء منها من غير إخطار (المادة 44). اطلب كشف مكتوب بالمستحقات قبل ما توقّع على أي مخالصة، والدعوى العمالية ما تُسمع عند الإنكار بمضي سنة من انتهاء العقد (المادة 144).",
          art70LeaveRef1: "القانون رقم 6 لسنة 2010",
          art70LeaveRef2: "قانون العمل في القطاع الأهلي",
          art70LeaveRef3: "نص المادتين 70 و73",
          art11RentTitle: "المادة 11 من قانون تأجير العقارات — الأجرة المتفق عليها ملزمة ولا زيادة من طرف واحد",
          art11RentText: "الأجرة المتفق عليها في عقد الإيجار تكون ملزمة للمتعاقدين فلا يجوز تعديلها إلا باتفاقهما أو للأسباب التي يقررها القانون. ومع ذلك يحق لكل من المؤجر والمستأجر التمسك بأجرة المثل إذا لم يتفقا رضائيا على الأجرة مرة كل خمس سنوات على الأقل ما لم يكن الإيجار معقودا لمدة أطول فتسري الأجرة المتفق عليها إلى نهاية مدة العقد ويراعى في تقدير أجرة المثل ما نص عليه في المادة 4 من هذا القانون. وفي جميع الأحوال لا يجوز أن يتجاوز الفرق بين الأجرة السارية بين الطرفين وأجرة المثل نسبة مائة في المائة من الأجرة السارية، ويجوز تعديل هذه النسبة بمرسوم. وتسري أحكام هذه المادة على العقود القائمة وقت العمل بهذا القانون.",
          art11RentSimple: "<strong>ببساطة:</strong> الأجرة المكتوبة في العقد ملزمة للطرفين، فالمالك ما يقدر يرفعها منفردًا ولا أنت تقدر تطلب تخفيضها منفردًا؛ التعديل بس باتفاق الطرفين أو لأسباب يقررها القانون. وإذا ما اتفقتوا رضائيًا على الأجرة مرة كل 5 سنوات على الأقل، يحق لأي طرف التمسك بأجرة المثل عن طريق محكمة منازعات الإيجار، والفرق بين الأجرة السارية وأجرة المثل ما يتجاوز 100% من الأجرة السارية. وإذا كان العقد لمدة أطول من 5 سنوات، تسري الأجرة المتفق عليها إلى نهاية مدة العقد. والتصرف الصحيح: ادفع أجرتك القديمة واحتفظ بالإثبات، وإذا رفض المالك استلامها اعرضها عليه عرضًا قانونيًا ثم أودعها خزانة إدارة التنفيذ.",
          art11RentRef1: "المرسوم بقانون رقم 35 لسنة 1978",
          art11RentRef2: "قانون تأجير العقارات",
          art11RentRef3: "نص المادة 11",
          art23ClearTitle: "المادة 23 من قانون تأجير العقارات — ردّ العين وبراءة الذمة قبل تسليم المفتاح",
          art23ClearText: "عند انتهاء الإيجار لأي سبب يجب على المستأجر أن يرد العين المؤجرة فإذا أبقاها تحت يده دون حق كان ملزما أن يدفع عن المدة الزائدة تعويضا يعادل ضعف الأجرة مع عدم الإخلال بحق المؤجر في إخلائه. ويرد المستأجر العين بالحالة التي تسلمها عليها إلا ما يكون قد أصاب العين من هلاك أو تلف لسبب لا يد له فيه. وإذا كان تسليم العين للمستأجر قد تم دون كتابة محضر أو دون بيان بأوصاف هذه العين افترض حتى يقوم الدليل على العكس أن المستأجر قد تسلم العين في حالة حسنة. وإذا كان المستأجر قد أوجد في العين المؤجرة بناء أو غراسا أو غير ذلك من التحسينات فله عند انقضاء الإيجار أن يتركها أو أن يزيلها على نفقته دون إضرار بالعقار ما لم يكن هناك اتفاق يقضي بغير ذلك.",
          art23ClearSimple: "<strong>ببساطة:</strong> عند انتهاء الإيجار لأي سبب لازم تردّ الشقة بالحالة اللي استلمتها عليها، إلا التلف اللي ما لك يد فيه. وإذا بقيت فيها بعد انتهاء العقد بدون حق، تدفع عن المدة الزائدة تعويضًا يعادل ضعف الأجرة. وإذا استلمت الشقة بدون محضر أو بيان أوصاف، القانون يفترض إنك استلمتها بحالة حسنة لحد ما يثبت العكس — عشان جذي قبل ما تسلّم المفتاح اطلب من المالك ورقة براءة ذمة مكتوبة: استلام المفتاح + الشقة سليمة بلا عيوب + التاريخ والتوقيع، وصوّر الشقة بصور مؤرخة يوم التسليم واحتفظ بنسخة من الورقة.",
          art23ClearRef1: "المرسوم بقانون رقم 35 لسنة 1978",
          art23ClearRef2: "قانون تأجير العقارات",
          art23ClearRef3: "نص المادة 23",
          art7477ArbounTitle: "المواد 74–77 من القانون المدني — العربون ثمن خيار العدول",
          art7477ArbounText: "دفع العربون، وقت إبرام العقد، يفيد أن لكل من طرفيه خيار العدول عنه، ما لم يظهر أنهما قصدا غير ذلك، أو كان العرف يقضي بخلافه. وإذا عدل من دفع العربون فقده. وإذا عدل من قبضه، التزم برده ودفع مثله. وذلك كله دون اعتبار لما يترتب على العدول من ضرر.",
          art7477ArbounSimple: "<strong>ببساطة:</strong> العربون في الأصل ثمن خيار العدول: إذا أنت اللي رجعت عن العقد يضيع عليك العربون، وإذا اللي قبضه هو اللي رجع يردّه لك ومثله معاه، حتى لو ما صار ضرر — إلا إذا اتفقتوا أو جرى العرف على غير هالشي. وإذا ما حددتوا ميعاد لمباشرة خيار العدول، يبقى الخيار لحد ما يصدر من أحد الطرفين ما يدل على رغبته في تأكيد قيام العقد (المادة 76). وإذا استحال التنفيذ بسبب يرجع لأحد الطرفين فمسؤوليته بقيمة العربون، أما إذا كانت الاستحالة لسبب أجنبي لا يد لأحد فيه فيُرد العربون كاملًا لدافعه (المادة 77). مثال: دفعت 500 دينار عربون ورجعت، الـ500 راحت؛ وإذا البايع هو اللي رجع يردّ لك 1,000 دينار.",
          art7477ArbounRef1: "القانون المدني رقم 67 لسنة 1980",
          art7477ArbounRef2: "القانون المدني",
          art7477ArbounRef3: "نص المواد 74–77",
          contract3Title: "3 بنود تراجعها قبل توقيع عقد العمل (المواد 28 و30 و32 و44)",
          contract3Text: "يجب أن يكون عقد العمل ثابتا بالكتابة ويبين فيه على وجه الخصوص تاريخ إبرام العقد، وتاريخ نفاذه، وقيمة الأجر، ومدة العقد إذا كان محدد المدة، وطبيعة العمل، ويحرر من ثلاث نسخ تعطي واحدة لكل من طرفيه وتودع النسخة الثالثة بالجهة المختصة بالوزارة فإن لم يكن عقد العمل ثابتا في محرر اعتبر العقد قائما ويجوز للعامل في هذه الحالة إثبات حقه بكافة طرق الإثبات.",
          contract3Simple: "<strong>ببساطة:</strong> قبل ما توقّع عقد شغلك راجع هالـ3 بنود: أولًا، العقد لازم يكون مكتوب ويبين تاريخه وتاريخ نفاذه وقيمة الأجر ومدة العقد وطبيعة العمل، ومن 3 نسخ — نسخة لك ونسخة لصاحب العمل والثالثة تودع بالوزارة — ولو ما كان مكتوب العقد قائم وتقدر تثبت حقك بكل طرق الإثبات (المادة 28). ثانيًا، فترة التجربة حدها الأقصى 100 يوم عمل، وأي طرف يقدر ينهي العقد خلالها بدون إخطار، وما تتجدد لنفس صاحب العمل (المادة 32). ثالثًا، العقد محدد المدة من سنة إلى 5 سنوات ويتجدد بموافقة الطرفين (المادة 30)، وإذا كان عقدك غير محدد المدة فمدة الإخطار قبل الإنهاء 3 شهور إذا كنت تتقاضى أجرك شهريًا (المادة 44).",
          contract3Ref1: "القانون رقم 6 لسنة 2010",
          contract3Ref2: "قانون العمل في القطاع الأهلي",
          contract3Ref3: "نص المواد 28 و30 و32 و44",
          art582DefectTitle: "المادتان 582 و583 من القانون المدني — العيب الخفي في الشقة المستأجرة",
          art582DefectText: "يضمن المؤجر للمستأجر براءة المأجور من العيوب التي تحول دون الانتفاع به، أو تنقص من هذا الانتفاع إنقاصا كبيرا. ومع ذلك لا يضمن المؤجر عيبا جرى العرف على التسامح فيه، كما أنه لا يضمن عيبا كان المستأجر يعلم به وقت التعاقد أو كان يستطيع أن يتبينه لو أنه فحص المأجور بما ينبغي من العناية إلا إذا أثبت المستأجر أن المؤجر قد أكد له خلو المأجور من هذا العيب، أو أنه قد تعمد إخفاءه غشا منه.",
          art582DefectSimple: "<strong>ببساطة:</strong> المؤجر يضمن لك إن الشقة خالية من العيوب اللي تمنع الانتفاع بها أو تنقّص منه نقص كبير — مثل تسريب مواسير أو رطوبة مخفية أو تكييف خربان ما يبين بالمعاينة. وإذا ظهر العيب تقدر تطلب إصلاحه، أو تصلحه على حساب المؤجر إذا كان الإصلاح ما يرهق المؤجر، ولك بعدها حق تطلب فسخ الإيجار أو إنقاص الأجرة مع التعويض إذا كان لك مقتض (المادة 583). وأي شرط يعفي المؤجر من الضمان يقع باطل إذا كان متعمد يخفي سبب الضمان (المادة 584). وبس انتبه: ما يضمن المؤجر العيب اللي جرى العرف على التسامح فيه، ولا العيب اللي كنت تعرفه أو كان سهل تكتشفه بفحص عادي — إلا إذا أكد لك المؤجر إن الشقة خالية منه أو تعمّد يخفيه. وبلّغ المؤجر فور اكتشاف العيب (المادة 593)، والإصلاحات البسيطة من الاستعمال العادي على عاتقك أنت (المادة 594).",
          art582DefectRef1: "القانون المدني رقم 67 لسنة 1980",
          art582DefectRef2: "القانون المدني",
          art582DefectRef3: "نص المواد 582 و583 و584 و593 و594",
          moneyTransferredTitle: "المادتان 543 و548 من القانون المدني — حوّلت فلوس لشخص وما رجّعها",
          moneyTransferredText: "القرض عقد يلتزم فيه المقرض أن يؤدي إلى المقترض مبلغ من النقود على أن يرد إليه مثله نوعًا وصفة وقدرًا.",
          moneyTransferredSimple: "<strong>ببساطة:</strong> إذا حوّلت فلوس لشخص على سبيل القرض، لازم يرد لك مثلها نوعًا وصفة وقدرًا (المادة 543)؛ ولو ما اتفقتوا على أجل، أو اتفقتوا إن الرد يكون عند المقدرة أو الميسرة، القاضي يعيّن ميعاد مناسب للرد وفقًا للظروف (المادة 548). والقرض يكون بغير فائدة، وأي شرط بفائدة يقع باطل دون مساس بعقد القرض نفسه (المادة 547) — يعني أصل فلوسك يرجع لك كامل مهما كان. والدليل اللي يحوّل الوعد الشفهي إلى حق: إيصال التحويل أو كشف الحساب، ورسايل الواتساب اللي يعترف فيها بالدين أو يوعدك بالسداد، وإقرار مكتوب منه إن استلم المبلغ. وإذا أخذ الفلوس من البداية بخدعة — مشروع وهمي أو وعد كاذب — فهذا نصب بحسب المادة 231 من قانون الجزاء، وعقوبته الحبس حتى 3 سنوات وغرامة حتى 3,000 دينار (المادة 232). وحتى لو ما قدرت تثبت إنه قرض، لك دعوى الإثراء بلا سبب: كل من يثري دون سبب مشروع على حساب غيره يلتزم بتعويضه (المادة 262).",
          moneyTransferredRef1: "القانون المدني رقم 67 لسنة 1980",
          moneyTransferredRef2: "القانون المدني",
          moneyTransferredRef3: "نص المواد 543 و547 و548 و262",
          usedCarDefectTitle: "المادة 489 من القانون المدني — اشتريت سيارة مستعملة وطلع فيها عيب",
          usedCarDefectText: "يكون البائع ملزماً بالضمان وفقاً لأحكام المادة 485، إذا كان بالمبيع وقت البيع عيب ينقص من قيمته أو من نفعه بحسب الغاية المقصودة منه مستفادة مما هو مبين في العقد أو مما هو ظاهر من طبيعة المبيع أو الغرض الذي أعد له.",
          usedCarDefectSimple: "<strong>ببساطة:</strong> البايع يضمن لك العيب الخفي — العيب اللي كان موجود وقت البيع وينقّص من قيمة السيارة أو من نفعها، مثل قير خربان أو مكينة فيها مشكلة ما تبين بالفحص العادي. بس انتبه: ما يضمن البايع العيب اللي كنت تعرفه وقت البيع، ولا العيب اللي كان سهل تكتشفه بفحص عادي (المادة 491) — إلا إذا أكد لك إن السيارة سليمة منه أو تعمّد يخفيه غشًا. ولا يضمن العيب اللي جرى العرف على التسامح فيه، مثل الاستهلاك العادي (المادة 490). وإذا اكتشفت العيب، لازم تخطر البايع فورًا كتابة (المادة 492)، وإلا سقط حقك. ولك تطلب فسخ البيع وترد السيارة وتسترد فلوسك مع التعويض، أو تبقي السيارة وتطلب إنقاص الثمن مع التعويض. وانتبه للمهلة: دعوى الضمان تسقط بعد سنة من تسليم السيارة، حتى لو ما اكتشفت العيب إلا بعدها (المادة 496) — إلا إذا البايع تعمّد يخفيه غشًا، فما يقدر يتمسك بالسنة. وحتى شرط «بعتها على حالتها» ما يحميه إذا كان متعمد يخفي العيب (المادة 495).",
          usedCarDefectRef1: "القانون المدني رقم 67 لسنة 1980",
          usedCarDefectRef2: "القانون المدني",
          usedCarDefectRef3: "نص المواد 489 و490 و491 و492 و495 و496",
          promissoryNoteTitle: "المادتان 506 و509 من قانون التجارة — سند لأمر مقابل الشيك والتوقيع على بياض",
          promissoryNoteText: "يشتمل السند لأمر على البيانات الآتية: 1- شرط الأمر أو عبارة «سند لأمر» مكتوبة في متن السند، وباللغة التي كتب بها. 2- تاريخ إنشاء السند ومكان إنشائه. 3- اسم من يجب الوفاء له أو لأمره. 4- تعهد غير معلق على شرط بوفاء مبلغ معين من النقود. 5- ميعاد الاستحقاق. 6- مكان الوفاء. 7- توقيع من أنشأ السند.",
          promissoryNoteSimple: "<strong>ببساطة:</strong> سند لأمر وشيك — الاثنين أوراق تجارية، بس الفرق بينهم كبير. سند لأمر هو تعهد من المحرر — يعني من اللي وقّع عليه — إنه يدفع مبلغ معين لشخص معين في تاريخ معين، والمحرر ملتزم فيه مثل قابل الكمبيالة (المادتان 506 و509) — يعني دين مؤجل بتاريخ. أما الشيك فبحسب المادة 532: مستحق الوفاء بمجرد الاطلاع عليه — يعني فلوسك الحين، مو بعدين — ولا يُسحب إلا على بنك (المادة 513)، ولازم يكون للساحب رصيد وقت إصداره (المادة 514). والفرق الأهم: الشيك بدون رصيد جريمة — المادة 237 من قانون الجزاء: حبس حتى 3 سنوات وغرامة حتى 500 دينار للي يصدر شيك بدون مقابل وفاء بسوء نية، أو يسحب رصيده بعد إصداره، أو يأمر البنك بعدم صرفه. وانتبه للمهلة: الشكوى للنيابة لازم تكون خلال 4 شهور من التاريخ المكتوب على الشيك (المادة 237 مكررًا أ)، والشيك المسحوب في الكويت لازم يُقدَّم للوفاء خلال شهر (المادة 533). أما سند لأمر فما عليه حماية جزائية مثل الشيك — تحصيله مدني بأمر أداء. وأخطر شي: التوقيع على بياض — المادة 262 من قانون الجزاء: اللي يُؤتمن على ورقة ممضاة على بياض ويكتب فوق توقيعك سند دين مخالف للمتفق عليه يعاقب بالحبس حتى 3 سنوات وغرامة حتى 225 دينار.",
          promissoryNoteRef1: "قانون التجارة رقم 68 لسنة 1980",
          promissoryNoteRef2: "قانون التجارة",
          promissoryNoteRef3: "نص المواد 506 و509 و532 و533",
          homeLicenceTitle: "المادة 1 من قانون تراخيص المحلات التجارية — رخصة منزلية مقابل رخصة تجارية",
          homeLicenceText: "لا يجوز فتح أو تملك أي منشأة أو مكتب بقصد الاشتغال بالتجارة أو مزاولة مهنة أو حرفة، إلا بعد الحصول على ترخيص في هذا الشأن من وزارة التجارة والصناعة، وذلك ما لم تكن مزاولة المهنة أو الحرفة خاضعة لقوانين أو مراسيم أو قرارات خاصة.",
          homeLicenceSimple: "<strong>ببساطة:</strong> أي نشاط تجاري بدون رخصة مخالف من الأساس. الرخصة التجارية: محل أو مكتب، مدتها أربع سنوات، وشرطها تكون كويتي أو خليجي وعمرك 21 سنة فأكثر (المادة 3 من القانون رقم 111 لسنة 2013). أما الرخصة المنزلية — رخصة الأعمال الحرة — فجديدة بالقرار الوزاري 216 لسنة 2026: تشتغل من بيتك بدون محل، بس بشروط: شركة شخص واحد وأنت المؤسس والمدير، كويتي الجنسية، عمرك 21 فأكثر، كامل الأهلية، وما عليك حكم نهائي في جناية أو جريمة مخلة بالشرف والأمانة إلا إذا رُد إليك اعتبارك (المادة 3)، والترخيص أربع سنوات قابلة للتجديد (المادة 4). ولازم تحدد عنوان للشركة — موطن مختار أو صندوق بريد أو بريد إلكتروني مسجل لدى المعلومات المدنية — وموافقة مالك العقار إذا كان بيتك هو العنوان (المادة 3). والأهم: ممنوع تستقبل زباين في البيت (المادة 10) — البيع أونلاين أو في المعارض والأسواق المؤقتة (المادة 12). ولازم حساب بنكي باسم الشركة ودفع إلكتروني معتمد من البنك المركزي فقط (المادة 8)، وتظهر اسم الشركة ورقم السجل التجاري على موقعك وحساباتك (المادة 9). والأنشطة محددة بجدول معتمد بالقرار 217 لسنة 2026. والخطر: إذا اشتغلت برخصة غيرك أو أجّرت رخصتك لغيرك، هذا تستر تجاري — والمرسوم بقانون 78 لسنة 2026 لمكافحة التستر التجاري يدخل حيز التنفيذ في فبراير 2027، وعقوبته حبس لا يقل عن سنة ولا يزيد على ثلاث سنوات، وغرامة لا تقل عن عشرة آلاف دينار ولا تزيد على مئة ألف دينار أو ما يعادل الأرباح أيهما أكبر (المادتان 2 و3).",
          homeLicenceRef1: "القانون رقم 111 لسنة 2013",
          homeLicenceRef2: "قانون تراخيص المحلات التجارية",
          homeLicenceRef3: "نص المادة 1 + القرار الوزاري 216 لسنة 2026",
          divorceSettlementTitle: "المادة 111 من قانون الأحوال الشخصية — تسوية الطلاق بالتراضي: وش تتضمن",
          divorceSettlementText: "الخلع هو طلاق الزوج زوجته نظير عوض تراضيا عليه، بلفظ الخلع، أو الطلاق أو المبارأة، أو ما في معناها. ولا يملك الخلع غير الزوجين، أو من يوكلانه.",
          divorceSettlementSimple: "<strong>ببساطة:</strong> الطلاق بالتراضي — اللي هو الخلع — طلاق الزوج زوجته نظير عوض تراضيا عليه (المادة 111)، والطلاق على بدل بائن يزيل الزوجية في الحال (المادتان 98 و110). فقبل ما توقعون، اتفقوا على خمس نقاط: أول شي الحضانة: حق الحضانة للأم (المادة 189)، ولو اشترط الأب يمسك الولد عنده مدة الحضانة، صح الخلع وبطل الشرط، والحاضنة تاخذ الولد (المادة 118). ثاني شي النفقة: الأب الموسر ينفق على ولده الفقير العاجز عن الكسب لين يستغني (المادة 202)، والمتعة — اللي هي بما لا يجاوز نفقة سنة — ما تستحقينها إذا الطلاق برضاك (المادة 165)، إلا إذا اتفقتوا على مبلغ بديل وكتبتوه. ثالث شي السكن: أجرة مسكن الحضانة على اللي تلزمه نفقة المحضون (المادة 198)، والحاضنة تقبض نفقة المحضون ومنها أجرة سكناه (المادة 197). رابع شي الرؤية: حق الرؤية للأبوين والأجداد بس، والحاضن ما يقدر يمنع أحد منهم، وإذا صار منع القاضي يعيّن موعد دوري ومكان مناسب (المادة 196). خامس شي المؤخر: المهر المؤجل يستحق بالبينونة — يعني بالطلاق (المادة 56) — فلازم يُكتب بالاتفاق: يندفع كامل، أو يُتنازل عنه صراحة كجزء من البدل. والقاعدة الذهبية (المادة 115): العوض المتفق عليه هو الواجب، وما جُعل عوضًا ما يسقط — يعني أي حق ما ذكرتوه بالاتفاق يبقى لك. فاكتبوا كل شي قبل ما توقعون.",
          divorceSettlementRef1: "القانون رقم 51 لسنة 1984",
          divorceSettlementRef2: "قانون الأحوال الشخصية",
          divorceSettlementRef3: "نص المواد 111 و115 و118 و196",
          travelChildrenTitle: "المادة 195 من قانون الأحوال الشخصية — السفر بالأطفال بدون موافقة الطرف الثاني",
          travelChildrenText: "ليس للحاضنة أن تسافر بالمحضون إلى دولة أخرى للإقامة إلا بإذن وليه، أو وصيه. وليس للولي أبا كان أو غيره أن يسافر بالمحضون سفر إقامة في مدة حضانته إلا بإذن حاضنته.",
          travelChildrenSimple: "<strong>ببساطة:</strong> الحاضنة — وغالبًا هي الأم لأن المادة 189 تعطيها الحضانة أولًا — ما تقدر تسافر بالمحضون لدولة ثانية عشان تقيم فيها إلا بإذن وليه أو وصيه، والولي غالبًا هو الأب. والعكس صحيح: الأب ما يقدر يسافر بالمحضون سفر إقامة خلال مدة الحضانة إلا بإذن الحاضنة — يعني الإذن متبادل، مو من طرف واحد. وهالقيد يمشي طول مدة الحضانة — وحضانة الأم للولد تنتهي ببلوغه، وللبنت بزواجها ودخول الزوج بها (المادة 194). والمادة 195 تتكلم عن سفر الإقامة، مو عن رحلة قصيرة — لكن إذا في خلاف بينكم أو منع سفر صادر، لا تسافر إلا بإذن. وإذا الطرف الثاني رفض يعطيك الإذن، الحل مو إنك تسافر بدون إذن — الحل إنك تطلب من قاضي الأمور الوقتية في محكمة الأسرة أمر على عريضة بالإذن بالسفر، ونفس القاضي يقدر يأمر بمنع سفر المحضون أو باستخراج جواز سفره وتجديده وتسليمه (المادة 11 من قانون محكمة الأسرة رقم 12 لسنة 2015). والسفر بدون إذن يخالف المادة 195، والطرف الثاني يقدر يلجأ للمحكمة ويطلب منع السفر — غير إن السفر يقطع حقه في الرؤية، والمادة 196 تعطي حق الرؤية للأبوين والأجداد وما يجوز للحاضن يمنعهم. ملاحظة: الأحكام أعلاه من قانون الأحوال الشخصية رقم 51 لسنة 1984 (القانون العام)؛ وأحكام الأسرة الجعفرية لها تنظيم خاص بموجب القانون رقم 124 لسنة 2019.",
          travelChildrenRef1: "القانون رقم 51 لسنة 1984",
          travelChildrenRef2: "قانون الأحوال الشخصية",
          travelChildrenRef3: "نص المواد 189 و194 و195 و196",
          medicalErrorTitle: "المادة 34 من قانون مزاولة مهنة الطب — الخطأ الطبي: وين ومتى تشتكي",
          medicalErrorText: "لا يسأل الطبيب عن النتيجة التي يصل إليها المريض ما دام قد بذل العناية اللازمة ولجأ إلى جميع الوسائل المتاحة له، والتي يستطلعها ويفترض أن يتبعها من كان في مثل ظروفه وتخصصه، ووفقا لدرجته، ومستواه العلمي، والعملي، والمهني عند تشخيص المرض أو علاجه.",
          medicalErrorSimple: "<strong>ببساطة:</strong> الطبيب ما يُسأل عن النتيجة إذا بذل العناية اللازمة واستخدم كل الوسائل المتاحة له. بس تقوم مسؤوليته إذا خالف أصول الطب الثابتة أو جهلها، أو قصّر في رعايتك ومتابعتك، أو سوى عملية وهو مو متخصص فيها (المادة 34). وانتبه: المضاعفات المعروفة مو خطأ طبي — إذا صار الضرر من مضاعفات متعارف عليها، أو من إهمالك أنت أو رفضك للعلاج، ما تقوم مسؤوليته. وين تشتكي؟ مو وزارة الصحة — جهاز المسؤولية الطبية هو المختص دون غيره بالرأي الفني في الأخطاء الطبية، حكومي أو أهلي (المادة 37). قدّم شكواك إلكترونيًا على موقع الجهاز بهويتي، وارفق أوراقك، وتابعها على تطبيق سهل. واللجنة تصدر تقريرها خلال تسعين يوم (المادة 48)، ولك تعترض عليه خلال خمسطعش يوم من استلامه (المادة 49). وإذا ثبت الخطأ، العقوبات التأديبية توصل لغرامة ألف دينار ووقف الترخيص سنة أو إلغائه (المادة 75). أما التعويض فدعوى مدنية بالمحكمة — كل من أحدث بفعله الخاطئ ضررًا بغيره يلتزم بتعويضه (المادة 227 من القانون المدني). ولا تتأخر: الدعاوى تسقط بمضي ثلاث سنوات من تاريخ العمل الطبي (المادة 84).",
          medicalErrorRef1: "القانون رقم 70 لسنة 2020",
          medicalErrorRef2: "قانون مزاولة مهنة الطب",
          medicalErrorRef3: "نص المواد 34 و37 و48 و49 و75 و84",
          art146Title: "الدعوى العمالية — الشكوى أولًا قبل المحكمة (المادتان 144 و146)",
          art146Text: "يجب أن يسبق الدعوى طلب يتقدم به العامل أو المستحقون عنه إلى إدارة العمل المختصة وتقوم الإدارة باستدعاء طرفي النزاع أو من يمثلهما، وإذا لم توفق الإدارة إلى تسوية النزاع وديًا تعين عليها خلال شهر من تاريخ تقديم الطلب إحالته إلى المحكمة الكلية للفصل فيه. وتكون الإحالة بمذكرة تتضمن ملخصًا للنزاع ودفوع الطرفين وملاحظات الإدارة.",
          art146Simple: "<strong>ببساطة:</strong> ما تقدر ترفع دعوى عمالية على طول؛ لازم أول شي تقدم طلب (شكوى) لإدارة العمل المختصة، والإدارة تستدعي الطرفين وتحاول الصلح، وإذا ما توفقت تحيل النزاع للمحكمة الكلية خلال شهر من تاريخ تقديم الطلب. وانتبه: الدعوى العمالية ما تُسمع عند الإنكار بمضي سنة من تاريخ انتهاء عقد العمل (المادة 144).",
          art146Ref1: "القانون رقم 6 لسنة 2010",
          art146Ref2: "قانون العمل في القطاع الأهلي",
          art146Ref3: "نص المادتين 144 و146",
          art12cTitle: "المادة 12 من قانون حماية المستهلك — تاريخ الإنتاج والانتهاء بالعربي",
          art12cText: "على المزود المنتج أو المستورد -بحسب الأحوال- أن يضع باللغة العربية على السلع البيانات التي توجبها المواصفات القياسية المعتمدة بالكويت أو دول مجلس التعاون الخليجي أو أي بيانات يتطلبها أي قانون آخر أو اللائحة التنفيذية لهذا القانون، وبصفة خاصة مواصفات وتاريخ إنتاج السلعة، وتاريخ انتهاء صلاحيتها، ومكوناتها وخصائصها، وما قد تنطوي عليه من خطورة، وأية محاذير خاصة باستعمالها، والاحتياطات التي يجب مراعاتها لتجنب مخاطرها، مع تحليل كامل لمكوناتها وذلك بشكل واضح تسهل قراءته.",
          art12cSimple: "<strong>ببساطة:</strong> أي سلعة تشتريها لازم يكون مكتوب عليها بالعربي تاريخ إنتاجها وتاريخ انتهاء صلاحيتها ومكوناتها وأي خطورة أو تحذير يخص استعمالها — وبشكل واضح تسهل قراءته. إذا لقيت منتج ما عليه تاريخ انتهاء بالعربي، هذا مخالف للمادة 12 وتقدر تبلغ إدارة حماية المستهلك.",
          art12cRef1: "القانون رقم 39 لسنة 2014",
          art12cRef2: "قانون حماية المستهلك",
          art12cRef3: "نص المادة 12",
          art33phTitle: "استخدام الهاتف باليد أثناء القيادة — المادة 33 مكرر من قانون المرور",
          art33phText: "مع عدم الإخلال بالتدابير المقررة في هذا القانون أو بأية عقوبة أشد في أي قانون آخر، يعاقب بالحبس مدة لا تزيد على ثلاثة أشهر، وبغرامة لا تزيد على ثلاثمائة دينار ولا تقل عن مائة وخمسين دينارًا أو بإحدى هاتين العقوبتين كل من ارتكب فعلًا من الأفعال الآتية: ومن هذه الأفعال: استخدام الهاتف النقال باليد أثناء القيادة.",
          art33phSimple: "<strong>ببساطة:</strong> تمسك الجوال بيدك وأنت تسوق من الأفعال المعاقب عليها في المادة 33 مكرر؛ أمر الصلح فيها 75 دينارًا، وإذا أُحيلت المخالفة للمحكمة فالعقوبة حبس حتى 3 أشهر و/أو غرامة من 150 إلى 300 دينار.",
          art33phRef1: "المرسوم بقانون رقم 67 لسنة 1976",
          art33phRef2: "قانون المرور بعد تعديله بالمرسوم بقانون رقم 5 لسنة 2025",
          art33phRef3: "نص المادة 33 مكرر",
          art33noiseTitle: "التفحيط وصوت العادم — المادة 33 مكرر من قانون المرور",
          art33noiseText: "مع عدم الإخلال بالتدابير المقررة في هذا القانون أو بأية عقوبة أشد في أي قانون آخر، يعاقب بالحبس مدة لا تزيد على ثلاثة أشهر، وبغرامة لا تزيد على ثلاثمائة دينار ولا تقل عن مائة وخمسين دينارًا أو بإحدى هاتين العقوبتين كل من ارتكب فعلًا من الأفعال الآتية: ومن هذه الأفعال: التحرك بالمركبة بتسارع عالٍ بحيث تصدر الإطارات صوتًا مزعجًا، وقيادة مركبة آلية تصدر أصواتًا مزعجة.",
          art33noiseSimple: "<strong>ببساطة:</strong> التحرك بالمركبة بتسارع عالٍ بحيث تصدر الإطارات صوتًا مزعجًا (التفحيط)، وقيادة مركبة آلية تصدر أصواتًا مزعجة (صوت العادم)، من الأفعال المعاقب عليها في المادة 33 مكرر؛ أمر الصلح 75 دينارًا، وعند الإحالة للمحكمة حبس حتى 3 أشهر و/أو غرامة من 150 إلى 300 دينار.",
          art33noiseRef1: "المرسوم بقانون رقم 67 لسنة 1976",
          art33noiseRef2: "قانون المرور بعد تعديله بالمرسوم بقانون رقم 5 لسنة 2025",
          art33noiseRef3: "نص المادة 33 مكرر",
          art3cybTitle: "المادة 3 من قانون الجرائم الإلكترونية — تزوير مستند إلكتروني",
          art3cybText: "يعاقب بالحبس مدة لا تجاوز ثلاث سنوات وبغرامة لا تقل عن ثلاثة آلاف دينار ولا تجاوز عشرة آلاف دينار أو بإحدى هاتين العقوبتين كل من: ... زوّر أو أتلف مستندًا أو سجلًا أو توقيعًا إلكترونيًا أو نظام معالجة إلكترونية للبيانات أو نظامًا إلكترونيًا مؤتمتًا أو موقعًا أو نظام حاسب آلي أو نظامًا إلكترونيًا بطريق الاصطناع أو التغيير أو التحريف أو بأي طريقة أخرى، وذلك باستخدام وسيلة من وسائل تقنية المعلومات.",
          art3cybSimple: "<strong>ببساطة:</strong> تزوير مستند أو سجل أو توقيع إلكتروني — بأي طريقة — جريمة عقوبتها حبس حتى 3 سنوات وغرامة من 3,000 إلى 10,000 دينار.",
          art3cybRef1: "القانون رقم 63 لسنة 2015",
          art3cybRef2: "قانون مكافحة جرائم تقنية المعلومات",
          art3cybRef3: "نص المادة 3",
          art4cyb1Title: "المادة 4 من قانون الجرائم الإلكترونية — تعطيل الوصول إلى موقع خدمة إلكترونية",
          art4cyb1Text: "يعاقب بالحبس مدة لا تجاوز سنتين وبغرامة لا تقل عن ألفي دينار ولا تجاوز خمسة آلاف دينار أو بإحدى هاتين العقوبتين كل من: 1- أعاق أو عطّل عمدًا الوصول إلى موقع خدمة إلكترونية أو الدخول إلى الأجهزة أو البرامج أو مصادر البيانات أو المعلومات الإلكترونية بأي وسيلة كانت وذلك عن طريق الشبكة المعلوماتية أو باستخدام وسيلة من وسائل تقنية المعلومات.",
          art4cyb1Simple: "<strong>ببساطة:</strong> إذا عطّلت عمدًا الوصول لموقع خدمة إلكترونية أو للبيانات — بأي وسيلة — عقوبتها حبس حتى سنتين وغرامة من 2,000 إلى 5,000 دينار.",
          art4cyb1Ref1: "القانون رقم 63 لسنة 2015",
          art4cyb1Ref2: "قانون مكافحة جرائم تقنية المعلومات",
          art4cyb1Ref3: "نص المادة 4",
          art4cyb3Title: "المادة 4 من قانون الجرائم الإلكترونية — التنصت على رسائل الغير",
          art4cyb3Text: "يعاقب بالحبس مدة لا تجاوز سنتين وبغرامة لا تقل عن ألفي دينار ولا تجاوز خمسة آلاف دينار أو بإحدى هاتين العقوبتين كل من: ... 3- تنصّت أو التقط أو اعترض عمدًا، دون وجه حق، ما هو مرسل عن طريق الشبكة المعلوماتية أو وسيلة من وسائل تقنية المعلومات. فإذا أفشى ما توصل إليه يعاقب بالحبس مدة لا تجاوز ثلاث سنوات وبغرامة لا تقل عن ثلاثة آلاف دينار ولا تجاوز عشرة آلاف دينار أو بإحدى هاتين العقوبتين.",
          art4cyb3Simple: "<strong>ببساطة:</strong> التنصت على رسائل غيرك أو التقاطها أو اعتراضها بدون وجه حق جريمة عقوبتها حبس حتى سنتين وغرامة من 2,000 إلى 5,000 دينار، وإذا أفشيت ما توصلت إليه تشدد العقوبة لحبس حتى 3 سنوات وغرامة من 3,000 إلى 10,000 دينار.",
          art4cyb3Ref1: "القانون رقم 63 لسنة 2015",
          art4cyb3Ref2: "قانون مكافحة جرائم تقنية المعلومات",
          art4cyb3Ref3: "نص المادة 4",
          art13cybTitle: "المادة 13 من قانون الجرائم الإلكترونية — مصادرة الأجهزة المستخدمة في الجريمة",
          art13cybText: "يجوز الحكم بمصادرة الأجهزة أو البرامج أو الوسائل المستخدمة في ارتكاب أي من الجرائم المنصوص عليها في هذا القانون أو الأموال المتحصلة منها. ويجوز الحكم بإغلاق المحل أو الموقع الذي ارتكبت فيه أي من هذه الجرائم إذا كان ارتكابها قد تم بعلم مالكها لمدة لا تزيد على سنة بحسب الأحوال، مع عدم الإخلال بحقوق الغير حسن النية أو بحق المضرور في التعويض المناسب. ويكون الحكم بإغلاق المحل أو الموقع وجوبيًا إذا تكرر ارتكاب أي من هذه الجرائم بعلم مالكها.",
          art13cybSimple: "<strong>ببساطة:</strong> إذا استخدمت جوالك أو جهازك في جريمة إلكترونية، المحكمة تقدر تحكم بمصادرة الجهاز والأموال المتحصلة من الجريمة، وبإغلاق المحل أو الموقع اللي صارت فيه الجريمة إذا كان بعلم صاحبه — والإغلاق يصير وجوبي إذا تكررت الجريمة بعلم المالك.",
          art13cybRef1: "القانون رقم 63 لسنة 2015",
          art13cybRef2: "قانون مكافحة جرائم تقنية المعلومات",
          art13cybRef3: "نص المادة 13",
          faqTitle: "الأسئلة الشائعة",
          faqDesc: "أسئلة تتكرر علينا في الصفحة، بإجابات مبسطة باللهجة الكويتية.",
          faqEmpty: 'لا توجد أسئلة مطابقة لبحثك حاليًا. جرّب كلمة أخرى، أو اسألنا مباشرة عبر <a href="consult.html">نموذج الاستشارة</a>.',
          followTitle: "تابعنا على منصات التواصل",
          followDesc: "المحتوى اليومي — ريلز قصيرة وبطاقات سؤال وجواب — يُنشر أولًا على فيسبوك وتيك توك وإنستغرام وثريدز وتيليجرام.",
          appTitle: "تطبيق القانون بالكويتي للأندرويد",
          appChoose: "اختر النسخة المناسبة لك، وكلتاهما مجانية وتُحمَّل مباشرة من موقعنا:",
          appFullTitle: "التطبيق الكامل المستقل",
          appDesc: "تصميم احترافي بقائمة جانبية وحسابك ومزاياك، والمواضيع والمكتبة ومواد القوانين والأدوات مضمّنة داخله وتعمل دون اتصال.",
          appFullDownload: "تحميل التطبيق الكامل APK",
          appMeta: "الإصدار الرسمي 1.5 — الحجم 51 ميغابايت — أندرويد 7 فأحدث",
          appLiteTitle: "التطبيق الخفيف المتصل بالموقع",
          appLiteDesc: "حجم صغير جدًا ويعرض الموقع نفسه، فيصلك كل جديد فور نشره، ويحتاج اتصالًا بالإنترنت.",
          appLiteDownload: "تحميل التطبيق الخفيف APK",
          appLiteMeta: "الإصدار 1.0 — الحجم 194 كيلوبايت — أندرويد 7 فأحدث",
          appStep1: "اضغط زر التحميل وانتظر اكتمال تنزيل الملف.",
          appStep2: "افتح الملف، واسمح بالتثبيت من هذا المصدر إذا طلب هاتفك ذلك.",
          appStep3: "اضغط «تثبيت» ثم «فتح»، وسيظهر التطبيق على شاشتك الرئيسية.",
          appIos: "على آيفون: اضغط زر المشاركة في المتصفح ثم «إضافة إلى الشاشة الرئيسية».",
          fbTitle: "فيسبوك — القانون بالكويتي",
          fbDesc: "صفحة خدمات قانونية من مدينة الكويت، أُنشئت في 1 نوفمبر 2022، تنشر معلومة قانونية يومية بنص المادة ورقم حكم التمييز.",
          fbPoint1: "صفحة خدمات قانونية من مدينة الكويت",
          fbPoint2: "أُنشئت في 1 نوفمبر 2022",
          fbPoint3: "تنشر معلومة قانونية يومية بنص المادة ورقم حكم التمييز",
          followers: "متابع",
          visitPage: "زيارة الصفحة",
          ttTitle: "تيك توك —",
          ttDesc: "القانون الكويتي ببساطة: فيديوهات قصيرة تجيب عن أسئلة قانونية من حياتك اليومية، بأسلوب «هل تعلم» وسؤال وجواب.",
          ttPoint1: "القانون الكويتي ببساطة",
          ttPoint2: "فيديوهات قصيرة تجيب عن أسئلة قانونية من حياتك اليومية",
          ttPoint3: "بأسلوب «هل تعلم» وسؤال وجواب",
          videos: "فيديو",
          likes: "إعجاب",
          visitAccount: "زيارة الحساب",
          igTitle: "إنستغرام —",
          thTitle: "ثريدز —",
          igDesc: "حساب صانع محتوى باسم «القانون بالكويتي»: ريلز وبطاقات توعية قانونية مبسطة، بنص المادة ورقم حكم التمييز.",
          igPoint1: "حساب صانع محتوى باسم «القانون بالكويتي»",
          igPoint2: "ريلز وبطاقات توعية قانونية مبسطة",
          igPoint3: "بنص المادة ورقم حكم التمييز",
          thPoint1: "حساب باسم «القانون بالكويتي» على ثريدز",
          thPoint2: "منشورات قانونية قصيرة وبطاقات توعية مبسطة",
          thPoint3: "بنص المادة ورقم حكم التمييز",
          tgTitle: "تيليجرام —",
          tgPoint1: "قناة باسم «القانون بالكويتي» على تيليجرام",
          tgPoint2: "توعية قانونية مبسطة: عمل، أسرة، مرور، حقوق",
          tgPoint3: "بنص المادة ورقم حكم التمييز",
          dsTitle: "الهوية البصرية ونظام التصميم",
          dsDesc: "لوحة الألوان المعتمدة للموقع: كحلي يليق بوقار القانون، وذهبي يرمز للتميّز والثقة — مع خطوط عربية واضحة للعناوين والنصوص.",
          sw1Name: "الكحلي الأساسي", sw1Use: "العناوين والترويسات والخلفيات الرسمية",
          sw2Name: "الذهبي", sw2Use: "الأزرار والإبراز والشعارات",
          sw3Name: "الكحلي العميق", sw3Use: "خلفيات الأقسام الداكنة والتذييل",
          sw4Name: "خلفية فاتحة دافئة", sw4Use: "خلفية الصفحات في الوضع الفاتح",
          sw5Name: "الذهبي الفاتح", sw5Use: "النصوص الذهبية على الخلفيات الداكنة",
          sw6Name: "أخضر واتساب", sw6Use: "أزرار التواصل عبر واتساب فقط",
          typeTitle: "الخطوط والأزرار",
          typeHeadLabel: "خط العناوين — Cairo Bold",
          typeHeadSample: "القانون الكويتي ببساطة",
          typeBodyLabel: "خط النصوص — Tajawal",
          typeBodySample: "نشرح لك حقك وواجبك بلغة بسيطة، ونذكر لك نص المادة ورقم حكم التمييز.",
          typeBtnLabel: "أزرار الموقع",
          btnPrimary: "زر رئيسي — ذهبي",
          btnSecondary: "زر ثانوي — كحلي",
          dsNote: "الموقع يدعم الوضعين الفاتح والداكن تلقائيًا حسب إعدادات جهازك، واتجاهه بالكامل من اليمين لليسار (RTL).",
          consultTitle: "تواصل واطلب استشارتك",
          consultDesc: "عبّئ النموذج واختر طريقة الإرسال: واتساب أو البريد الإلكتروني، وسنقرأ تفاصيل موضوعك بعناية.",
          infoPhoneTitle: "الهاتف وواتساب",
          infoPhoneText: "اضغط زر الاتصال لإظهار الرقم، وهو متاح أيضًا للمراسلة عبر واتساب لطلب الاستشارة.",
          infoMailTitle: "البريد الإلكتروني",
          infoMailText: "اضغط زر البريد لإظهاره، وأرسل مستنداتك وتفاصيل موضوعك عليه.",
          infoStepsTitle: "خطوات طلب الاستشارة",
          step1T: "عبّئ النموذج", step1D: "اكتب اسمك ورقم هاتفك وموضوع الاستشارة باختصار.",
          step2T: "أرسل عبر واتساب أو الإيميل", step2D: "يُجهَّز طلبك كنص جاهز ويُفتح في التطبيق الذي تختاره.",
          step3T: "نراجع موضوعك ونتواصل معك", step3D: "بعد الاطلاع على التفاصيل يتم التواصل معك بشأن استشارتك.",
          anonTitle: "تواصل مجهول برمز متابعة",
          anonDesc: "اكتب استفسارك من غير اسم ولا رقم ولا إيميل، وسيظهر لك رمز سري تحفظه، وبه ترى ردنا وتكمل المحادثة داخل الموقع. الرد توعية قانونية عامة وليست استشارة.",
          anonMsgPh: "اكتب استفسارك باختصار: شنو صار؟ ومتى؟ وشنو تبي تعرف؟",
          anonSend: "إرسال الاستفسار",
          anonHaveCode: "عندك رمز متابعة من قبل؟",
          anonCodePh: "أدخل رمز المتابعة",
          anonOpen: "فتح المحادثة",
          anonReplyPh: "اكتب رسالة إضافية…",
          formTitle: "نموذج طلب استشارة",
          formDesc: 'الحقول المعلّمة بـ <span style="color:#B3261E">*</span> مطلوبة. لا تشارك بيانات حساسة لا لزوم لها في الرسالة الأولى.',
          fNameLabel: "الاسم الكامل", fNamePh: "اكتب اسمك الكامل",
          fPhoneLabel: "رقم الهاتف", fPhonePh: "اكتب رقم هاتفك",
          fDeptLabel: "قسم القانون", fDeptPlaceholder: "— اختر القسم —",
          fMsgLabel: "تفاصيل الموضوع", fMsgPh: "اشرح موضوعك باختصار: شنو صار؟ ومتى؟ وشنو تبي تعرف بالضبط؟",
          sendWa: "إرسال عبر واتساب",
          sendMailBtn: "إرسال عبر الإيميل",
          formNote: "بالضغط على الإرسال تُفتح رسالة جاهزة بنص طلبك في واتساب أو بريدك — راجعها ثم أرسلها بنفسك.",
          disclaimer: "<strong>تنبيه مهم:</strong> كل المحتوى المنشور في هذا الموقع وعلى صفحاتنا هو توعية قانونية عامة، ولا يُعد استشارة قانونية ولا يغني عن مراجعة محامٍ في حالتك الخاصة، لأن لكل واقعة ظروفها وتفاصيلها.",
          footBrandSub: "محامٍ ومستشار قانوني — مدينة الكويت",
          footDesc: "معلومة قانونية يومية بنص المادة ورقم حكم التمييز، بلغة كويتية بسيطة توصل لك حقك وواجبك بدون تعقيد.",
          footDeptsTitle: "أقسام القانون",
          footLinksTitle: "روابط سريعة",
          footAboutTitle: "عن الموقع",
          footFollowTitle: "تابعنا",
          footContactTitle: "تواصل معنا",
          flConsult: "طلب استشارة",
          flFb: "صفحتنا على فيسبوك",
          flTt: "حسابنا على تيك توك",
          flIg: "حسابنا على إنستغرام",
          flTh: "حسابنا على ثريدز",
          flTg: "قناتنا على تيليجرام",
          callLabel: "اتصال:",
          footRights: "جميع الحقوق محفوظة للقانون بالكويتي 2026",
          footDisclaimer: "المحتوى توعية عامة وليس استشارة قانونية.",
          visitorsLabel: "عدد زيارات الموقع:",
          waAria: "تواصل معنا عبر واتساب",
          waLabel: "كلّمنا واتساب"
        },
        en: {
          docTitle: "Alqanun Balkuwaiti — Kuwaiti Law Made Simple",
          metaDesc: "Alqanun Balkuwaiti — Kuwaiti law made simple: a daily legal insight with the text of the article and the Court of Cassation judgment number, across all branches of Kuwaiti law, with the option to request a consultation.",
          metaDescAbout: "About Alqanun Balkuwaiti: simplified legal awareness in Kuwaiti dialect — a daily legal insight with the text of the article and the Court of Cassation judgment number. Content is general awareness, not legal advice.",
          metaDescDepts: "Branches of Kuwaiti law: labour, personal status, criminal, civil, rentals, litigation, traffic, consumer protection, donations, cheques, contracts and debts — each with the article text and a Court of Cassation judgment.",
          metaDescLatest: "Our latest topics in Kuwaiti law: legal articles explained simply in Kuwaiti dialect, with the article text and Court of Cassation judgment number, updated daily.",
          metaDescFaq: "Frequently asked questions about Kuwaiti law: simple answers on labour law, rentals, personal status, traffic and more, with the article text and Court of Cassation judgments.",
          metaDescLibrary: "The Legal Library: Kuwaiti laws, legislation and amendments as PDF files — the Constitution, Labour Law, Civil Code, Penal Code and more — free to view and download.",
          metaDescPortal: "Al-Qanun Bil-Kuwaiti Portal — library of legal memos and forms: memos, petitions, bundles and judgments from real legal practice in Kuwait, formatted and verified, with free first-page previews and the full file for subscribers.",
          metaDescFollow: "Follow Alqanun Balkuwaiti on Facebook, TikTok and Instagram: a daily legal insight with the article text and the Court of Cassation judgment number.",
          metaDescConsult: "Request a legal consultation from Alqanun Balkuwaiti: reach us on WhatsApp, by phone or by email, and we will reply as soon as possible.",
          city: "Kuwait City",
          showPhone: "Show number",
          showEmail: "Show email address",
          brandName: "Alqanun Balkuwaiti",
          navAria: "Main navigation",
          brandSub: "Lawyer & Legal Consultant",
          brandAria: "Alqanun Balkuwaiti — Home",
          navHome: "Home",
          navGroupAbout: "About the Site",
          navGroupContent: "Legal Content",
          navGroupLibrary: "Library & Legislation",
          navGroupServices: "Tools & Services",
          navMenu: "Menu",
          navAbout: "About",
          navDepts: "Branches of Law",
          navLatest: "Our Latest Topics",
          navFaq: "FAQs",
          navFollow: "Follow Us",
          navDesign: "Brand Identity",
          navLibrary: "Legal Library",
          navTools: "Legal Tools",
          navGuide: "Legal Guide",
          navCourts: "Courts & Authorities Map",
          navDictionary: "Legal Terms Dictionary",
          navQawaed: "Collection of Legal Principles",
          navOfficialLinks: "Official Links",
          navUpdates: "New Legislation",
          navQuiz: "Test Your Legal Knowledge",
          navJudgments: "Cassation Judgments",
          navPortal: "Al-Qanun Portal",
          navLogin: "Log In",
          navRegister: "New Subscriber",
          libTitle: "Legal Library",
          libDesc: "Kuwaiti laws, legislation and their amendments in PDF format, plus judgments issued in our favour — the library is updated daily with everything new, and every file opens with a single click.",
          libFiltersAria: "Library categories",
          libAll: "All",
          libCatLaws: "Laws & Legislation",
          libCatAmend: "Amendments",
          libCatJudg: "Our Judgments",
          libSearchPh: "Search the library: a law's name or number…",
          libSearchAria: "Search the Legal Library",
          libEmpty: "No files match your search in this category.",
          libNote: "<strong>Free and paid:</strong> Files marked “Free” are available to view and download instantly with one click. Files marked “Paid” are requested via WhatsApp.",
          libNoteTitle: "Free and paid:",
          libNoteFree: "Files marked “Free” are available to view and download instantly with one click.",
          libNotePaid: "Files marked “Paid” are requested via WhatsApp.",
          navConsult: "Request a Consultation",
          heroTitle: 'Kuwaiti law… <span class="gold">made simple</span><br />in plain language',
          heroLede: "A simplified daily legal insight, backed by the text of the article and the Court of Cassation judgment number, across all branches of Kuwaiti law — from labour law and personal status to traffic, cheques and contracts.",
          heroSlogan: "A daily legal insight… with the text of the article… and the Cassation judgment number",
          heroCtaConsult: "Request your consultation",
          heroCtaBrowse: "Browse the branches of law",
          statFb: "Facebook followers",
          statTt: "TikTok followers",
          statVideos: "awareness videos published",
          statDepts: "branches of law",
          heroImgAlt: "Golden line illustration on a navy background: Kuwait Towers and the Kuwait City skyline, with a scale of justice over an open law book",
          aboutTitle: "About Al-Qanun Bil-Kuwaiti",
          aboutP1: "“Al-Qanun Bil-Kuwaiti” is a legal-awareness platform whose aim is to simplify Kuwaiti law and explain it in the Kuwaiti dialect, in language close to people, so that legal information reaches everyone in an easy, clear way.",
          aboutP2: "We publish a daily legal insight backed by the text of the article and the Court of Cassation judgment number, across the different branches of Kuwaiti law, on this website and on our social media pages.",
          aboutArea1: "Labour Law",
          aboutArea2: "Personal Status",
          aboutArea3: "Criminal Law",
          aboutArea4: "Civil Law",
          aboutArea5: "Rentals",
          aboutArea6: "Traffic",
          aboutArea7: "Consumer Protection",
          aboutArea8: "And more branches",
          aboutP3: "Everything published here is general legal awareness to increase knowledge, not legal advice; every case has its own circumstances, and anyone who needs a legal opinion on their own matter can request a consultation through the contact section of this site.",
          searchTitle: "Search questions & sections",
          searchResultsTitle: "Search Results",
          searchDesc: "Type a word from your topic and we will instantly show you the matching questions, sections and library files.",
          searchPh: "Search for a question or a branch of law…",
          searchAria: "Search the site",
          searchBtn: "Search",
          clearBtn: "Clear search",
          quickLabel: "Quick search:",
          chipLabor: "Labour Law",
          chipCheques: "Cheques",
          chipRent: "Rentals",
          chipTraffic: "Traffic",
          chipFamily: "Personal Status",
          chipDebts: "Debts",
          deptTitle: "All Branches of Kuwaiti Law",
          deptDesc: "Twelve branches that we cover with simplified awareness and accept consultation requests in. Click any branch to view its FAQs.",
          latestTitle: "Our Latest Topics",
          latestDesc: "The latest legal topics we published on our pages — simplified, with the text of the article and a plain explanation in the Kuwaiti dialect.",
          dailyTitle: "From our latest topics: parking in spaces for people with disabilities",
          dailyText: "In one of our latest posts we covered the ruling on parking in spaces reserved for people with disabilities, the prescribed penalty, and when reconciliation is allowed — in our usual simple Q&A style.",
          dailyRef1: "With the text of the article",
          dailyRef2: "And the Cassation judgment number",
          dailyRef3: "Traffic Law",
          art61Title: "Article 61 of the Private Sector Labour Law — Payment of Wages During Closure",
          art61Text: "The employer shall pay its workers' wages during the period of closure if it deliberately closes the establishment to force the workers to submit and comply with its demands. The employer shall also pay its workers' wages throughout the period during which the establishment is wholly or partially suspended for any other reason beyond the workers' control, as long as the employer wishes them to remain in its employment.",
          art61Simple: "<strong>In simple terms:</strong> If the closure is a deliberate act by the employer to pressure the workers, or if the establishment is wholly or partially suspended for a reason beyond the workers' control, and the employer wishes to retain them — the employer must pay their wages in full throughout the closure or suspension period. This article was newly introduced by Law No. 6 of 2010 and did not exist in the previous labour law.",
          art61Ref1: "Law No. 6 of 2010",
          art61Ref2: "Private Sector Labour Law",
          art61Ref3: "Text of Article 61",
          art77Title: "Article 77 of the Labour Law — Bereavement and Iddah Leave",
          art77Text: "An employee, upon the death of a first- or second-degree relative, is entitled to leave with full pay for three days. A Muslim female employee whose husband dies is entitled to iddah leave with full pay for four months and ten days from the date of death, provided she does not work for another employer during the leave; the conditions for granting this leave are regulated by a ministerial decision. A non-Muslim female employee whose husband dies is granted leave of twenty-one days with pay.",
          art77Simple: "<strong>In simple terms:</strong> If a first- or second-degree relative dies, you get 3 days' fully paid leave. A Muslim working widow gets 4 months and 10 days' paid iddah leave (and must not work elsewhere during it); a non-Muslim working widow gets 21 paid days.",
          art77Ref1: "Law No. 6 of 2010",
          art77Ref2: "Private Sector Labour Law",
          art77Ref3: "Text of Article 77",
          art76Title: "Article 76 of the Labour Law — Hajj Leave",
          art76Text: "An employee who has completed two consecutive years in the service of the employer is entitled to paid leave of twenty-one days to perform the Hajj pilgrimage, provided he has not performed the pilgrimage before.",
          art76Simple: "<strong>In simple terms:</strong> After two continuous years with the same employer, and if you have never performed Hajj, you get 21 days' paid leave for Hajj — once during your service.",
          art76Ref1: "Law No. 6 of 2010",
          art76Ref2: "Private Sector Labour Law",
          art76Ref3: "Text of Article 76",
          art68Title: "Article 68 of the Labour Law — Official Holidays and Working on Them",
          art68Text: "The official holidays prescribed for the employee with full pay are: one day for the Hijri New Year; one day for Isra and Mi'raj; three days for Eid Al-Fitr; one day for the Day of Arafat; three days for Eid Al-Adha; one day for the Prophet's Birthday; one day for National Day (25 February); one day for Liberation Day (26 February); and one day for the Gregorian New Year. If work circumstances require the employee to work on any of these days, he shall be granted double pay for it plus a replacement day off.",
          art68Simple: "<strong>In simple terms:</strong> Official holidays are fully paid: Hijri New Year, Isra and Mi'raj, Eid Al-Fitr (3 days), Day of Arafat, Eid Al-Adha (3 days), the Prophet's Birthday, National Day, Liberation Day, and Gregorian New Year. If you are made to work on one of them, you get double pay for that day plus a replacement day off.",
          art68Ref1: "Law No. 6 of 2010",
          art68Ref2: "Private Sector Labour Law",
          art68Ref3: "Text of Article 68",
          art827Title: "Articles 8 and 27 of the Foreigners' Residence Law — Reporting Furnished-Flat Guests Within 24 Hours",
          art827Text: "Text of Article 8: “Managers of hotels and furnished accommodations intended for rent must notify the competent authority at the Ministry of Interior of foreigners who check in to or leave their establishments within twenty-four hours of their arrival or departure, and must keep the books and records relating to their stay therein.”",
          art827Penalty: "Penalty (Article 27): “Whoever violates the provisions of any of Articles (5), (7 para. 2) or (8) of this Decree-Law shall be punished with imprisonment for no more than three months and a fine of no less than 200 dinars and no more than 400 dinars, or either penalty.”",
          art827Simple: "<strong>In simple terms:</strong> If you run furnished flats for rent, you must report any foreign guest's arrival or departure to the Ministry of Interior within 24 hours and keep the records. Violating this carries up to 3 months' imprisonment and a fine of 200 to 400 dinars.",
          art827Ref1: "Decree-Law No. 114 of 2024",
          art827Ref2: "Foreigners' Residence Law",
          art827Ref3: "Text of Articles 8 and 27",
          art2Title: "Article 2 of the Cybercrime Law — Unlawful Access",
          art2Text: "Whoever commits unlawful access to a computer, its system, an electronic data-processing system, an automated electronic system or an information network shall be punished with imprisonment for no more than six months and a fine of no less than five hundred dinars and no more than two thousand dinars, or either penalty. If such access results in the cancellation, deletion, damage, destruction, disclosure, alteration or republication of data or information, the punishment shall be imprisonment for no more than two years and a fine of no less than two thousand dinars and no more than five thousand dinars, or either penalty. If the data or information is personal, the punishment shall be imprisonment for no more than three years and a fine of no less than three thousand dinars and no more than ten thousand dinars, or either penalty. Whoever commits any of the above offences, or facilitates them for others, during or by reason of performing his job, shall be punished with imprisonment for no more than five years and a fine of no less than three thousand dinars and no more than twenty thousand dinars, or either penalty.",
          art2Def: "<strong>Definition of unlawful access (Article 1):</strong> Deliberate unlawful access to computer devices and systems, an information system, an information network or a website, by breaching the protection means and procedures thereof, in whole or in part, for any purpose, without authorization or in excess of the authorization granted.",
          art2Simple: "<strong>In simple terms:</strong> Opening someone's phone without permission is a crime called “unlawful access”: up to 6 months' imprisonment and a fine of 500 to 2,000 dinars — heavier if data was deleted or published, if the data was personal, or if the offender abused their job.",
          art2Ref1: "Law No. 63 of 2015",
          art2Ref2: "Combating Information Technology Crimes",
          art2Ref3: "Text of Article 2",
          art12Title: "Article 12 of the Municipal Waste Management Regulation — A Broken-Down Car in the Street",
          art12Text: "Owners of neglected and broken-down vehicles, boats, ready-made and mobile houses, chalets and the like are prohibited from leaving them in streets, on pavements, or in open public squares and plazas.",
          art12Simple: "<strong>In simple terms:</strong> You may not leave a broken-down car in the street; the municipality puts a notice on it and gives 48 hours before towing it away (the 48-hour period is as explained in the post).",
          art12Ref1: "Ministerial Decision No. 354 of 2023",
          art12Ref2: "Municipal Waste Management & Public Cleanliness Regulation",
          art12Ref3: "Text of Article 12",
          art21Title: "Article 21 of the Charitable Work Regulation Law — Licence First Before Collecting Donations",
          art21Text: "Persons are prohibited from running donation-collection campaigns except after obtaining a licence, with the exception of government legal persons, and with the approval of the Ministry of Foreign Affairs where such campaigns fund charitable and humanitarian activities outside the country.",
          art21Simple: "<strong>In simple terms:</strong> You may not collect donations — even with good intentions, even via social media — without first obtaining a licence from the National Center for Charitable and Humanitarian Work. Government entities are exempt, and campaigns abroad need Foreign Ministry approval.",
          art21Ref1: "Decree-Law No. 87 of 2026",
          art21Ref2: "Charitable & Humanitarian Work Regulation Law",
          art21Ref3: "Text of Article 21",
          art13Title: "Article 13 of the Consumer Protection Law — Discounts Need a Licence",
          art13Text: "The supplier, when displaying goods, must place the price on each item clearly and directly, and a service provider bears the same duty to state the price of the service he provides to the consumer. Under no circumstances may any temporary discounts or special offers be made on the prices of goods displayed to the public except with a licence from the Ministry of Commerce and Industry. It is prohibited to broadcast any commercial advertisements about such discounts or special offers without the licence referred to in the preceding paragraph, in a manner misleading to the consumer or contrary to the truth; the Executive Regulation sets out the procedures governing free-offer and discount periods.",
          art13Simple: "<strong>In simple terms:</strong> A trader must display the price clearly on every item and may not run discounts or special offers without a licence from the Ministry of Commerce and Industry, nor advertise them in a misleading way. If you suspect the pre-discount price is not real, you can report it to the Consumer Protection Department.",
          art13Ref1: "Law No. 39 of 2014",
          art13Ref2: "Consumer Protection Law",
          art13Ref3: "Text of Article 13",
          art19Title: "Article 19 of the Foreigners' Residence Law — No Employment Outside the Purpose of Recruitment, No Withholding of Entitlements",
          art19Text: "It is prohibited for the employer or the recruiter of a foreigner to employ him for a purpose other than that for which he was recruited, or to enable or facilitate his work for others without a licence from the Ministry of Interior, or to refrain without right from paying his entitlements. It is prohibited for the foreigner to work for others without permission from his government employer or from the competent authorities. In all cases, it is prohibited for others to shelter or employ a foreigner, whether his residence is valid or expired, and to house him if he has no valid residence in the country.",
          art19Simple: "<strong>In simple terms:</strong> Your employer may not make you work in a job other than the one you were recruited for, let you work for someone else without a licence, or withhold your entitlements without right. And as a worker, you may not work for anyone other than your sponsor without permission.",
          art19Ref1: "Decree-Law No. 114 of 2024",
          art19Ref2: "Foreigners' Residence Law",
          art19Ref3: "Text of Article 19",
          art41Title: "Article 41 of the Labour Law — Dismissal Without Notice or Compensation",
          art41Text: "Subject to Article 37 of this Law: (a) The employer may dismiss the worker without notice, compensation or end-of-service benefit if the worker commits any of the following acts: 1- commits a mistake that causes the employer serious loss; 2- is proven to have obtained the job through fraud or deceit; 3- discloses the establishment's secrets in a way that caused, or could have caused, it a realised loss. (b) The employer may dismiss the worker in any of the following cases: 1- if he is finally convicted of a crime affecting honour, trust or morals; 2- if he commits an act contrary to public morals at the workplace; 3- if he assaults a colleague, the employer or the employer's representative during or because of work; 4- if he breaches or falls short in any of the obligations imposed on him by the contract or this Law; 5- if his repeated violation of the employer's instructions is proven. In these cases, the dismissal does not deprive the worker of the end-of-service benefit. (c) A worker dismissed for any of the cases in this Article may challenge the dismissal decision before the competent labour circuit in accordance with the procedures in this Law; and if it is proven by a final judgment that the employer acted arbitrarily in dismissing him, the worker is entitled to the end-of-service benefit and compensation for the material and moral damage he suffered. In all cases, the employer must notify the Ministry of the dismissal decision and its reasons, and the Ministry shall notify the Manpower Restructuring Agency.",
          art41Simple: "<strong>In simple terms:</strong> Article 41 splits dismissal without notice into two groups: paragraph (a) — a mistake causing serious loss, getting the job by fraud or deceit, or disclosing the establishment's secrets — where the worker is dismissed without notice, compensation or end-of-service benefit; and paragraph (b) — a final conviction for a crime affecting honour, an act contrary to public morals at work, assault on a colleague or the employer, breach of obligations, or repeated violation of instructions — where the worker is dismissed without notice but keeps the end-of-service benefit. The procedures of Article 37 must be observed for the dismissal to be valid, and the dismissed worker may challenge it before the labour circuit; if the dismissal is proven arbitrary, he is entitled to the benefit and compensation for material and moral damage.",
          art41Ref1: "Law No. 6 of 2010",
          art41Ref2: "Private Sector Labour Law",
          art41Ref3: "Text of Article 41",
          art91Title: "Article 91 of the Labour Law — Work-Injury Treatment Costs Are on the Employer",
          art91Text: "Without prejudice to Law No. 1 of 1999 on health insurance for foreigners and the imposition of fees for health services, the employer shall bear the cost of treating a worker injured by a work injury or occupational disease at a government hospital or a private treatment facility designated by the employer, including the cost of medicines and transport expenses. The treating doctor shall state in his report the treatment period, the percentage of disability resulting from the injury, and the worker's ability to continue working. Either the worker or the employer may object to the medical report, by a request submitted to the competent department, within one month of learning of it, before the Medical Arbitration Committee at the Ministry of Health.",
          art91Simple: "<strong>In simple terms:</strong> If you are injured at work or develop an occupational disease, your employer bears the full cost of your treatment — medicines and transport — at a government hospital or a facility he designates, and this duty applies even if you are not insured. The treating doctor sets the treatment period and the disability percentage in his report, and either side may object to it within a month before the Medical Arbitration Committee at the Ministry of Health. Note also that Article 93 gives you your full wage throughout the treatment period; if it exceeds six months, you receive half pay until recovery, permanent disability or death.",
          art91Ref1: "Law No. 6 of 2010",
          art91Ref2: "Private Sector Labour Law",
          art91Ref3: "Text of Article 91",
          art56envTitle: "Smoking in Enclosed Public Places — Articles 56 and 138 of the Environmental Protection Law",
          art56envText: "Article 56: Smoking is prohibited in enclosed and semi-enclosed public places and in public means of transport, except in the places designated for that purpose under the Executive Regulation. All parties shall take all necessary measures to ban smoking in such places in a manner that prevents harm to others. The penalty (Article 138): a fine of no less than 50 dinars and no more than 100 dinars for violating the smoking ban; the manager of the establishment or the person responsible for its management shall be fined no less than 1,000 dinars and no more than 5,000 dinars if he permits smoking in it.",
          art56envSimple: "<strong>In simple terms:</strong> A cigarette in a mall or any enclosed public place? The smoker himself faces a fine of 50 to 100 dinars, and the manager of the establishment who allows smoking in it faces a fine of 1,000 to 5,000 dinars. Smoking is allowed only in the places designated for it under the Executive Regulation.",
          art56envRef1: "Law No. 42 of 2014",
          art56envRef2: "Environmental Protection Law",
          art56envRef3: "Text of Articles 56 and 138",
          art14cTitle: "Article 14 of the Consumer Protection Law — A Defective Product Is Returned, Replaced or Repaired Free of Charge",
          art14cText: "The supplier shall return the product, refunding its value, replacing it or repairing it free of charge, if a defect is discovered in it or if it does not conform to the prescribed standard specifications or to the purpose for which it was contracted, within the period specified under the warranty conditions announced by the trader or the period established by custom. This provision does not apply to fast-perishing consumer goods, goods manufactured to specifications set by the consumer, books, newspapers and magazines, computer software and the like, as regulated by the Executive Regulation of this Law.",
          art14cSimple: "<strong>In simple terms:</strong> Bought a product and found a defect, or it does not match the specifications or the purpose you bought it for? The supplier must take it back and refund its value, replace it, or repair it free of charge — within the warranty period announced by the trader or the customary period. This does not apply to fast-perishing goods, goods made to specifications you set, or books, newspapers, magazines and computer software. Note also that Article 10 gives you 14 days from receiving any product to return it.",
          art14cRef1: "Law No. 39 of 2014",
          art14cRef2: "Consumer Protection Law",
          art14cRef3: "Text of Article 14",
          art237Title: "Article 237 of the Penal Code — A Cheque Without Funds: Up to 3 Years' Imprisonment and a 500-Dinar Fine",
          art237Text: "Whoever, in bad faith, commits any of the following acts shall be punished with imprisonment for no more than three years and a fine of no more than five hundred dinars, or either penalty: issuing a cheque that has no existing and cashable payment consideration; withdrawing, after issuing the cheque, all or part of the consideration so that the remainder does not cover its value; instructing the drawee not to pay the cheque; deliberately drawing or signing the cheque in a manner that prevents its payment; endorsing to another, or delivering, a cheque payable to bearer while knowing that it has no consideration covering its full value or that it is not payable.",
          art237Simple: "<strong>In simple terms:</strong> A cheque without funds is a crime — but only if done in bad faith: issuing a cheque with no funds behind it, withdrawing the funds after issuing it, ordering the bank not to pay it, drawing it so it cannot be paid, or passing it on knowing the funds are insufficient. The penalty is up to 3 years' imprisonment and a fine of up to 500 dinars, or either penalty. Note: the criminal case is only brought on a complaint by the victim to the Public Prosecution within four months of the date written on the cheque if it was drawn in Kuwait (Article 237 bis (a)), and the court may exempt the offender from punishment if he pays the value of the cheque before the final judgment.",
          art237Ref1: "Law No. 16 of 1960",
          art237Ref2: "Penal Code",
          art237Ref3: "Text of Article 237",
          art15cTitle: "Article 15 of the Consumer Protection Law — An Arabic Invoice Is Your Right",
          art15cText: "The supplier must provide the consumer with an invoice written in Arabic at least, proving the dealing or contract with him for the product, including in particular the date of the dealing or contract, the price of the product, its specifications, origin, nature, type and quantity, and any other information specified by the Executive Regulation of this Law.",
          art15cSimple: "<strong>In simple terms:</strong> When you buy any product, you must be given an invoice written in Arabic at least, stating the date of purchase, the price, the specifications, origin, nature, type and quantity. The invoice is your proof if the product turns out defective or if you need to return it or complain — never leave the shop without it.",
          art15cRef1: "Law No. 39 of 2014",
          art15cRef2: "Consumer Protection Law",
          art15cRef3: "Text of Article 15",
          art43Title: "Article 43 of the Labour Law — A Worker's Imprisonment: When the Contract May Be Ended and When His Wage Must Be Paid",
          art43Text: "If a worker is imprisoned due to an accusation by his employer, whether in precautionary detention or in execution of a non-final court judgment, he shall be considered suspended from work, and the employer may not terminate his contract unless he is convicted by a final judgment. If a judgment of acquittal is issued for the charge or charges levelled against him by the employer, the employer shall pay him his wage for the period of his suspension, together with fair compensation assessed by the court.",
          art43Simple: "<strong>In simple terms:</strong> If a worker is held in precautionary detention, or under a non-final judgment, because of an accusation by his employer, he is considered suspended from work and his contract continues — the employer may not end it unless he is convicted by a final judgment. If he is acquitted, the employer must pay his wage for the suspension period plus fair compensation assessed by the court. Note: this article covers imprisonment arising from the employer's accusation, not any imprisonment.",
          art43Ref1: "Law No. 6 of 2010",
          art43Ref2: "Private Sector Labour Law",
          art43Ref3: "Text of Article 43",
          art16cTitle: "Article 16 of the Consumer Protection Law — A Dangerous Product: Report Within 7 Days and Recall Immediately",
          art16cText: "The supplier must, within a maximum of seven days from discovering or learning of a defect in a good or product, notify the Committee of that defect and its potential harm; if it may harm the consumer's health or safety, the supplier must notify the Committee of the defect immediately upon discovering or learning of it, announce that he has stopped producing it or dealing in it, and recall it by all possible means of announcement, warning consumers against using the defective good. In these cases the supplier shall, at the consumer's request, replace the product, repair the defect if the good or product is capable of that, or return it and refund its value to the consumer without any additional cost, and compensate him — if necessary — if he suffers harm from its use. If a dispute arises in applying the two preceding paragraphs, the matter shall be referred to the Committee to issue a binding decision in this regard in accordance with the procedures set out in the Executive Regulation of this Law.",
          art16cSimple: "<strong>In simple terms:</strong> If a supplier discovers a defect in a good or product, he must notify the National Consumer Protection Committee within 7 days at most; if the defect may harm the consumer's health or safety, the notification must be immediate, together with announcing that production and dealing in it have stopped, recalling it and warning consumers. As a consumer, you may demand that the product be replaced or repaired if that is possible, or returned with a full refund at no extra cost, plus compensation if you were harmed by using it.",
          art16cRef1: "Law No. 39 of 2014",
          art16cRef2: "Consumer Protection Law",
          art16cRef3: "Text of Article 16",
          art59Title: "Article 59 of the Labour Law — No More Than 10% of Your Wage May Be Deducted for a Debt Owed to the Employer",
          art59Text: "(a) No more than 10 per cent of the worker's wage may be deducted in settlement of debts or loans owed to the employer, and the employer may not charge any interest on them. (b) The wage due to the worker may not be seized, assigned or deducted from except within the limit of 25 per cent of the wage, for a maintenance debt, a food or clothing debt, or other debts, including the employer's debt; and where debts compete, the maintenance debt takes priority over the others.",
          art59Simple: "<strong>In simple terms:</strong> If you owe a debt or a loan to the employer himself, he may not deduct more than 10% of your wage to settle it, and he may not charge you any interest on it. The 10% cap applies only to the employer's own debts and loans. Paragraph (b) adds that your wage may not be seized, assigned or deducted from beyond 25%, and only for maintenance, food, clothing or other debts — including the employer's debt — with maintenance debts taking priority when debts compete.",
          art59Ref1: "Law No. 6 of 2010",
          art59Ref2: "Private Sector Labour Law",
          art59Ref3: "Text of Article 59",
          art18cTitle: "Article 18 of the Consumer Protection Law — Buy in Instalments Knowing Every Detail Before You Sign",
          art18cText: "In the case of a sale by instalments, or charging for a service in instalments, the supplier or service provider shall, before contracting, comply with the following: 1- the provisions of Law No. (2) of 2001 referred to; 2- providing the consumer with the following information: (a) the entity providing the product (the good) or service by instalments; (b) the cash sale price of the good (the product) or service; (c) the duration of the instalments; (d) the total cost of the sale; (e) the number of instalments and the value of each instalment; (f) the amount the consumer must pay in advance, if any.",
          art18cSimple: "<strong>In simple terms:</strong> Before you sign an instalment contract, the seller or service provider must give you: the entity providing the product or service by instalments, the cash price, the instalment duration, the total cost of the sale, the number of instalments and the value of each, and any advance payment required — in addition to the provisions of Law No. 2 of 2001 on consumer loans and credit facilities linked to instalment sales. Do not sign before you see all of this in writing.",
          art18cRef1: "Law No. 39 of 2014",
          art18cRef2: "Consumer Protection Law",
          art18cRef3: "Text of Article 18",
          art64HoursTitle: "Article 64 of the Labour Law — 8 Hours a Day or 48 a Week, 36 in Ramadan",
          art64HoursText: "Without prejudice to the provisions of Article 21 of this Law, a worker may not be employed for more than forty-eight hours a week or eight hours a day except in the cases provided for in this Law. Working hours in the blessed month of Ramadan shall be thirty-six hours a week. Working hours may be reduced in arduous or health-harming work or in harsh conditions, by a decision issued by the Minister.",
          art64HoursSimple: "<strong>In simple terms:</strong> The rule is 8 hours a day or 48 a week — your employer may not make you work more except in the cases the law provides. In Ramadan, working hours are 36 a week. Hours may be reduced for arduous or health-harming work, or in harsh conditions, by a ministerial decision. Note: overtime is capped at two hours a day by written order of the employer (Article 66), and you have a weekly rest of 24 consecutive paid hours (Article 67).",
          art64HoursRef1: "Law No. 6 of 2010",
          art64HoursRef2: "Private Sector Labour Law",
          art64HoursRef3: "Text of Article 64",
          art46DismissalTitle: "Article 46 of the Labour Law — Your Service May Not Be Ended Without Cause, or Because of Union Activity, Sex, Origin or Religion",
          art46DismissalText: "A worker's service may not be terminated without cause, or because of his trade union activity, or because he claimed or enjoyed his lawful rights under the provisions of the law; nor may a worker's service be terminated because of sex, origin or religion.",
          art46DismissalSimple: "<strong>In simple terms:</strong> Your employer may not end your service without cause, because of your union activity, because you claimed or enjoyed your lawful rights, or because of your sex, origin or religion. If the dismissal is proven arbitrary, you may challenge the dismissal decision before the competent Labour Circuit, and if a final judgment finds the employer acted arbitrarily, you are entitled to your end-of-service benefit and compensation for the material and moral harm you suffered (Article 41).",
          art46DismissalRef1: "Law No. 6 of 2010",
          art46DismissalRef2: "Private Sector Labour Law",
          art46DismissalRef3: "Text of Article 46",
          art70bTelecomTitle: "Article 70(b) of the Communications Law — Threatening or Insulting Messages and Spreading a Fabricated Story: Up to 2 Years and a 5,000-Dinar Fine",
          art70bTelecomText: "Whoever, by any means of communication, sends threatening or insulting messages, or messages contrary to morals, or conveys a fabricated story with the intent of causing panic shall be punished with imprisonment for a term not exceeding two years and a fine not exceeding five thousand dinars, or either of these two penalties.",
          art70bTelecomSimple: "<strong>In simple terms:</strong> If breaking news reaches you on WhatsApp, do not forward it before verifying it — spreading a fabricated story to cause panic is a crime, punishable by up to two years' imprisonment and a fine of up to 5,000 dinars, or either penalty. The same penalty applies to threatening or insulting messages, or messages contrary to morals, sent by any means of communication. The same article also punishes misuse of telephone communications (para. (a): up to one year and a fine of 200 to 2,000 dinars) and defamation by photos or video without consent (para. (c): up to two years and a fine of 500 to 5,000 dinars).",
          art70bTelecomRef1: "Law No. 37 of 2014",
          art70bTelecomRef2: "Law Establishing the Communications and Information Technology Regulatory Authority",
          art70bTelecomRef3: "Text of Article 70(b)",
          art72TelecomTitle: "Article 72 of the Communications Law — Disclosing an Unlisted Phone Number or Tampering with a Subscriber's Data: Up to 2 Years and a 5,000-Dinar Fine",
          art72TelecomText: "Whoever withholds a message he is required to convey by means of communications networks to another person, or refuses to convey messages he was asked to convey, whether by the licensee or the Authority, or copies or discloses a message, or tampers with the data of a subscriber, including unlisted telephone numbers and sent or received messages, shall be punished with imprisonment for a term not exceeding two years and a fine not exceeding five thousand dinars and not less than five hundred dinars, or either of these two penalties.",
          art72TelecomSimple: "<strong>In simple terms:</strong> Your unlisted phone number is protected personal data — whoever copies or discloses a message, or tampers with a subscriber's data, including unlisted phone numbers and sent or received messages, is punished with up to two years' imprisonment and a fine of 500 to 5,000 dinars, or either penalty. The same article also punishes whoever withholds a message he must convey, or refuses to convey messages he was asked to convey by the licensee or the Authority.",
          art72TelecomRef1: "Law No. 37 of 2014",
          art72TelecomRef2: "Law Establishing the Communications and Information Technology Regulatory Authority",
          art72TelecomRef3: "Text of Article 72",
          art100EnvTitle: "Articles 100 and 149 of the Environmental Protection Law — Found a Bird's Nest or a Shell While Camping? Leave It",
          art100EnvText: "It is prohibited to hunt, kill, catch, collect, harm, acquire or transport wild land and marine organisms, whether alive or dead, or to prejudice their juveniles, eggs, nests or their habitats; the Executive Regulation of this Law shall determine the types and numbers of organisms allowed to be hunted in certain seasons and specific areas. Hunting for scientific purposes shall be exempted after the approval of the competent concerned authorities in coordination with the Authority.",
          art100EnvSimple: "<strong>In simple terms:</strong> While camping, if you find a bird's nest, a shell or any wild organism, do not take it or touch it — the law prohibits hunting, killing, catching, collecting, harming, acquiring or transporting wild land and marine organisms, alive or dead, and prohibits prejudicing their juveniles, eggs, nests or habitats. The penalty (Article 149) is up to one year in prison and a fine of 500 to 5,000 dinars, or either penalty, together with confiscation of the seized organisms and the tools used. The only exception is hunting for scientific purposes with the approval of the competent authorities.",
          art100EnvRef1: "Law No. 42 of 2014",
          art100EnvRef2: "Environmental Protection Law",
          art100EnvRef3: "Text of Articles 100 and 149",
          art227CivilTitle: "Article 227 of the Civil Code — Broke a Parked Car's Mirror and Walked Away? You Owe Compensation",
          art227CivilText: "Whoever causes harm to another by his wrongful act shall compensate him, whether he caused the harm directly or indirectly. A person shall compensate for the harm arising from his wrongful act even if he lacks discernment.",
          art227CivilSimple: "<strong>In simple terms:</strong> This is the general rule of civil liability: whoever causes harm to another by a wrongful act must compensate him, whether directly or indirectly — even if he lacks discernment. Example: you break a parked car's mirror and walk away — you owe its owner compensation for the damage. Compensation rests on three elements: fault, damage, and a causal link between them.",
          art227CivilRef1: "Decree-Law No. 67 of 1980",
          art227CivilRef2: "Civil Code",
          art227CivilRef3: "Text of Article 227",
          seatbeltTitle: "Seat Belts — Not Wearing One: 30-Dinar Reconciliation, or Up to a Month and a 50–100 Dinar Fine in Court",
          seatbeltText: "Failure to wear a seat belt: reconciliation order of 30 dinars. After referral to court: imprisonment for no more than one month and a fine of no less than 50 dinars and no more than 100 dinars, or either penalty.",
          seatbeltSimple: "<strong>In simple terms:</strong> The seat belt is not optional, even for a short trip — failure to wear one is a traffic violation: a reconciliation order of 30 dinars, and if the violation is referred to court, the penalty is up to one month in prison and a fine of 50 to 100 dinars, or either penalty. A reconciliation order is one thing; what follows a court referral is another.",
          seatbeltRef1: "Decree-Law No. 5 of 2025",
          seatbeltRef2: "Traffic Violations Table — Ministry of Interior",
          seatbeltRef3: "Failure to wear a seat belt",
          art240ProcTitle: "Article 240 of the Criminal Procedures Law — Reconciliation: The Victim May Pardon the Accused or Settle With Him",
          art240ProcText: "In crimes for which the filing of a case requires a complaint by the victim, as well as in crimes of assault and battery whose penalty does not exceed five years' imprisonment, crimes of violating the sanctity of property, sabotage and damage to the property of individuals, threats, and extortion of money by threat, the victim may pardon the accused or reconcile with him for money, before or after the judgment is issued. The conditions of a complaint, as to form and capacity to reconcile, apply to such reconciliation.",
          art240ProcSimple: "<strong>In simple terms:</strong> In certain crimes — those that require a complaint by the victim to be filed, assault crimes carrying no more than five years' imprisonment, property-violation, sabotage and damage crimes, and threats and extortion — the victim may pardon the accused or reconcile with him for money, before or after judgment. Reconciliation or an individual pardon has the same effects as an acquittal (Article 241).",
          art240ProcRef1: "Law No. 17 of 1960",
          art240ProcRef2: "Criminal Procedures Law",
          art240ProcRef3: "Text of Article 240",
          art60LabourTitle: "Article 60 of the Labour Law — Your Employer May Not Force You to Buy from Its Shops or Its Own Products",
          art60LabourText: "A worker may not be compelled to buy foodstuffs or goods from particular shops, or from what the employer produces.",
          art60LabourSimple: "<strong>In simple terms:</strong> The choice is yours — your employer may not force you to buy food or goods from a particular shop, or from what it produces. Buy wherever suits you; any such compulsion breaches Article 60.",
          art60LabourRef1: "Law No. 6 of 2010",
          art60LabourRef2: "Private Sector Labour Law",
          art60LabourRef3: "Text of Article 60",
          art32LabourTitle: "Article 32 of the Labour Law — Probation: Capped at 100 Working Days and Not Repeatable with the Same Employer",
          art32LabourText: "The worker's probation period shall be specified in the employment contract, provided it does not exceed one hundred working days, and either party to the contract may terminate it during the probation period without notice. If the termination is by the employer, he shall pay the worker the end-of-service benefit for his period of work in accordance with the provisions of this Law. A worker may not be employed on probation by the same employer more than once, and the Minister shall issue a decision regulating the terms and conditions of work during the probation period.",
          art32LabourSimple: "<strong>In simple terms:</strong> The probation period is set in the employment contract and may not exceed 100 working days. Either party — you or the employer — may end the contract during it without notice. If the employer ends it, he must pay you the end-of-service benefit for the period you worked. And he may not put you on probation more than once with the same employer. Note: the probation period must be written in the contract.",
          art32LabourRef1: "Law No. 6 of 2010",
          art32LabourRef2: "Private Sector Labour Law",
          art32LabourRef3: "Text of Article 32",
          speedingTrafficTitle: "Exceeding the Speed Limit — Reconciliation 70 to 150 Dinars; in Court: Up to 3 Years' Imprisonment and a Fine of Up to 1,000 Dinars",
          speedingTrafficText: "Exceeding the set speed limit: a reconciliation order of 70 to 150 dinars. If the violation is referred to court: imprisonment of one to three years and a fine of 600 to 1,000 dinars, or either penalty.",
          speedingTrafficSimple: "<strong>In simple terms:</strong> Speeding is not just a fine — a reconciliation order of 70 to 150 dinars, but if the violation is referred to court the penalty is one to three years' imprisonment and a fine of 600 to 1,000 dinars, or either penalty. Keep to the set speed limit; a reconciliation order is one thing, and what follows a court referral is another.",
          speedingTrafficRef1: "Decree-Law No. 5 of 2025",
          speedingTrafficRef2: "Ministry of Interior Table of Amended Traffic Violations",
          speedingTrafficRef3: "Exceeding the Speed Limit",
          art6ResidenceTitle: "Article 6 of the Foreigners' Residence Law — Had a Baby in Kuwait? You Have Only 4 Months to Report It",
          art6ResidenceText: "Every foreigner who is blessed with a newborn in the State of Kuwait must, within four months from the date of birth, present himself to the competent authority at the Ministry of Interior with the newborn's passport or travel document, to obtain a residence permit or a grace period to leave the State of Kuwait.",
          art6ResidencePenalty: "The penalty (Article 27): “A fine of no less than six hundred dinars and no more than two thousand dinars shall be imposed on anyone who violates the provisions of any of Articles: 6, 14 paragraph 2, 15 paragraph 4, (16) of this Law.” Reconciliation is allowed (Article 31): two dinars for each day of delay in the first month, then four dinars for each day of delay thereafter.",
          art6ResidenceSimple: "<strong>In simple terms:</strong> If you had a baby in Kuwait, you have only 4 months from the date of birth to present the newborn's passport or travel document to the Ministry of Interior, to obtain a residence permit or a grace period to leave. Delay carries a fine of 600 to 2,000 dinars, and reconciliation is allowed: two dinars for each day of delay in the first month, then 4 dinars for each day after that.",
          art6ResidenceRef1: "Decree-Law No. 114 of 2024",
          art6ResidenceRef2: "Foreigners' Residence Law",
          art6ResidenceRef3: "Text of Articles 6, 27 and 31",
          art649CivilTitle: "Articles 649 and 658 of the Civil Code — Loan for Use: You Lent Something and It Was Not Returned — When Must It Be Returned?",
          art649CivilText: "A loan for use is a contract by which the lender undertakes to deliver to the borrower a non-consumable thing, for him to use himself without consideration for a fixed period or for a fixed purpose, on condition that he returns it after use.",
          art649CivilText2: "The loan for use ends when the agreed term expires; if no term was fixed for it, it ends when the thing has been used for the purpose for which it was lent. If there is no way to fix the duration of the loan, the lender may ask for it to end at any time. In all cases, the borrower may return the thing before the end of the loan, but if that return harms the lender he may not be forced to accept it.",
          art649CivilSimple: "<strong>In simple terms:</strong> A loan for use means lending someone a thing to use for free and get it back after use — like a ladder you lent your neighbour for a week. The loan ends when the agreed term expires; if it had no term, it ends when the thing has been used for the purpose it was lent for, and if its duration cannot be fixed, the lender may ask for it to end at any time — so if the lender asks for the thing back, it must be returned. When the loan ends, the borrower must return the thing in the condition it was in, without prejudice to his liability for loss or damage under the law (Article 657). Note: Article 651 concerns the necessary expenses the borrower spent to preserve the thing, which the lender must reimburse — it is not the return rule; the return rule is in Article 658.",
          art649CivilRef1: "Decree-Law No. 67 of 1980",
          art649CivilRef2: "Civil Code",
          art649CivilRef3: "Text of Articles 649 and 658",
          art38MunicipalityTitle: "Article 38 of the Kuwait Municipality Law — Built Without a Licence or Added a Floor? The Fine Is Per Square Metre in Breach",
          art38MunicipalityText: "As an exception to the penalties in the preceding paragraphs, and without prejudice to any more severe penalty in another law, anyone who erects a building without a licence, exceeds the licensed number of floors, exceeds the licensed building area, or uses the building for a purpose other than the one assigned to it, shall be fined no less than one thousand Kuwaiti dinars and no more than five thousand dinars, together with removal of the violation and restoration to the original state, for each square metre of building or use in breach of the applicable regulations in investment, commercial, industrial, craft and service buildings. The fine shall be no less than fifty Kuwaiti dinars and no more than five hundred Kuwaiti dinars, together with removal of the violation and restoration to the original state, for each square metre of building or use in breach of the applicable regulations in private and model housing and the like. In all cases, the person concerned must remove the violation at his own expense if he does not correct his position in accordance with the applicable rules and within the period set by the Municipality, and the building regulations may include, in addition to the penalties of fine, removal and restoration, the penalty of temporary or permanent closure and withdrawal of the licence permanently or its suspension for a fixed period.",
          art38MunicipalitySimple: "<strong>In simple terms:</strong> If you added a floor, built without a licence, exceeded the licensed area, or used the building for a purpose other than its assigned one, the fine is per square metre in breach: 1,000 to 5,000 dinars for investment, commercial, industrial, craft and service buildings, and 50 to 500 dinars for private and model housing and the like, together with removal of the violation and restoration to the original state. If you do not correct your position within the Municipality's deadline, the violation is removed at your expense. Note: the article also sets a general fine of 100 to 5,000 dinars for breaching the provisions of municipal decrees and regulations.",
          art38MunicipalityRef1: "Law No. 33 of 2016",
          art38MunicipalityRef2: "Kuwait Municipality Law",
          art38MunicipalityRef3: "Text of Article 38",
          art21DVTitle: "Article 21 of the Domestic Violence Protection Law — Violated a Protection Order? One to 3 Months' Imprisonment and a Fine of Up to 1,000 Dinars",
          art21DVText: "Without prejudice to any more severe penalty in another law, anyone who violates a protection order shall be punished with imprisonment of no less than one month and no more than three months, and a fine of no less than five hundred dinars and no more than one thousand dinars, or either of these two penalties. If the violation of the protection order or its measures is accompanied by any act of domestic violence against any of the persons covered by it, the penalty shall be imprisonment of no less than three months and no more than six months, and a fine of no less than one thousand dinars and no more than two thousand dinars, or either of these two penalties.",
          art21DVSimple: "<strong>In simple terms:</strong> A protection order is issued by the investigating authority or the court to protect the victim, and it may include banning contact with the victim (Article 13). Anyone who violates it — for example, by calling the victim despite the ban — is punished with one to three months' imprisonment and a fine of 500 to 1,000 dinars, or either penalty. If the violation is accompanied by an act of domestic violence, the penalty is three to six months' imprisonment and a fine of 1,000 to 2,000 dinars, or either penalty. The competent administration follows up the order's enforcement and reports every 14 days (Article 15).",
          art21DVRef1: "Decree-Law No. 11 of 2026",
          art21DVRef2: "Domestic Violence Protection Law",
          art21DVRef3: "Text of Article 21",
          art58LabourTitle: "Article 58 of the Labour Law — Your Employer May Not Move You from a Monthly Wage to Another Category Without Your Written Consent",
          art58LabourText: "An employer may not transfer a monthly-paid worker to another category without his written consent, without prejudice to the rights the worker acquired during his period of monthly-paid work.",
          art58LabourSimple: "<strong>In simple terms:</strong> If you work on a monthly wage, your employer may not move you to another category — for example, from a monthly to a daily wage — without your written consent, and the consent must be in writing, not verbal. Even if you consent, the rights you acquired while on a monthly wage remain protected; consenting to the transfer is not a waiver of them. If you are moved without written consent, you may object and insist on your original wage category.",
          art58LabourRef1: "Law No. 6 of 2010",
          art58LabourRef2: "Labour Law in the Private Sector",
          art58LabourRef3: "Text of Article 58",
          art44LabourTitle: "Article 44 of the Labour Law — Open-Ended Contract? Termination Has a Notice Period: 3 Months for Monthly-Paid Workers, 1 Month for Others",
          art44LabourText: "If the employment contract is of indefinite duration, either party may terminate it after notifying the other party as follows: (a) at least three months before termination for monthly-paid workers; (b) at least one month before termination for other workers. If the party terminating the contract does not observe the notice period, it shall pay the other party a notice allowance equal to the worker's wage for the same period. (c) If the notice is given by the employer, the worker is entitled to be absent for one full day per week or eight hours during the week to look for another job, with pay for the day or hours of absence. The worker chooses the day and hours of absence, provided he notifies the employer at least the day before. (d) The employer may exempt the worker from work during the notice period, with the worker's service counted as continuing until the end of that period, together with its effects, in particular the worker's entitlement to his wage for the notice period.",
          art44LabourSimple: "<strong>In simple terms:</strong> An open-ended contract ends on notice: at least 3 months for monthly-paid workers and at least 1 month for other workers. Whoever ends the contract without observing the notice period pays the other party a notice allowance equal to the wage for that period. If the employer gives the notice, you get a full day a week or 8 hours to look for another job, with pay, and you choose the day and hours, provided you notify the employer at least a day before. The employer may also exempt you from work during the notice period while your service and wage continue. This rule is for open-ended contracts; fixed-term contracts have different rules.",
          art44LabourRef1: "Law No. 6 of 2010",
          art44LabourRef2: "Labour Law in the Private Sector",
          art44LabourRef3: "Text of Article 44",
          art28MedicalTitle: "Article 28 of the Medical Practice Law — Want Your Medical Report or Test Results? That Is Your Right",
          art28MedicalText: "Every patient shall have a dedicated file at the health facility that provided him with treatment, consultation, service or healthcare, documenting all information and data relating to the patient and his health condition; the file shall record the procedures, examinations and tests performed for the patient, their results and diagnoses, the treatments and guidance he received, the reviews and follow-ups made, and the permanent and temporary medical devices, equipment and instruments implanted in or used on the patient's body. The patient or his legal representative may request a detailed or summary medical report, according to the purpose of the report and within the limits of his request, from the treating physician, the physician supervising his case, or whoever the facility's administration assigns; in this case the physician shall provide him with the report based on his medical file, provided a written request from him or his legal representative is submitted to the facility's administration, and a copy of the report given to the patient shall be kept in the medical file. The patient may also request a copy of the reports, examination or test results, treatments, invoices and medical fees relating to him, and the health facility's administration shall provide him with what he requested; the Minister shall issue a decision setting the fees and procedures governing the above.",
          art28MedicalSimple: "<strong>In simple terms:</strong> Every patient has a dedicated file at the health facility documenting his condition, examinations, tests and treatment. You — or your legal representative — may request a detailed or summary medical report with a written request to the facility's administration, and the physician must provide it from your file. You may also request copies of the reports, test and examination results, treatments, invoices and fees, and the facility must provide them. The Minister sets the fees and procedures for these requests by decision.",
          art28MedicalRef1: "Law No. 70 of 2020",
          art28MedicalRef2: "Law on the Practice of Medicine, Patients' Rights and Health Facilities",
          art28MedicalRef3: "Text of Article 28",
          art19MontrealTitle: "Article 19 of the Montreal Convention — Your International Flight Was Delayed? The Carrier Is Liable for the Damage",
          art19MontrealText: "The carrier is liable for damage occasioned by delay in the carriage by air of passengers, baggage or cargo. Nevertheless, the carrier shall not be liable for damage occasioned by delay if it proves that it and its servants and agents took all measures that could reasonably be required to avoid the damage or that it was impossible for it or them to take such measures.",
          art19MontrealSimple: "<strong>In simple terms:</strong> If your international flight was delayed, the airline is liable for the damage the delay caused — such as hotel costs, a replacement ticket, or other proven losses — and is only excused if it proves it took all reasonable measures to avoid the damage or that doing so was impossible. Compensation is assessed according to the damage; it is not a fixed amount. To complain: first submit your complaint to the airline, and if it is not resolved, escalate it to the Civil Aviation Authority via the “Sahel” app, with the supporting documents. Kuwait approved the Convention by Law No. 30 of 2002.",
          art19MontrealRef1: "Montreal Convention 1999",
          art19MontrealRef2: "Unification of Certain Rules for International Carriage by Air",
          art19MontrealRef3: "Text of Article 19",
          art1420RentTitle: "Articles 14 and 20 of the Rent Law — Subletting Your Flat? You Need the Lessor's Written Permission",
          art1420RentText: "Article 14: The tenant may not sublet or assign the lease, for all or part of what he leased, except with the express written permission of the lessor. Among the grounds for eviction (Article 20, paragraph 2): subletting, assigning the contract, vacating the property for someone other than its owner, or housing a person who is not a party to the contract, without express written permission; occupation of the property by someone other than the tenant is presumed in favour of the lessor, and the tenant may prove the contrary.",
          art1420RentSimple: "<strong>In simple terms:</strong> As a tenant, you may not sublet the property — in whole or in part — or assign your contract to someone else, except with the lessor's express written permission. Without that permission, the lessor may seek eviction of the property; indeed, occupation by someone other than the tenant is presumed in the lessor's favour as establishing the ground for eviction, and you may prove the contrary. Article 20 was amended by Law No. 8 of 1994.",
          art1420RentRef1: "Decree-Law No. 35 of 1978",
          art1420RentRef2: "Law on the Lease of Real Estate",
          art1420RentRef3: "Text of Articles 14 and 20",
          art65EvidenceTitle: "Article 65 of the Evidence Law — Your Opponent Took the Decisive Oath? The Dispute Is Settled... So Do Not Rush",
          art65EvidenceText: "A litigant may not prove the falsity of the oath after it has been taken by the litigant to whom it was tendered or referred back; however, if the falsity of the oath is established by a criminal judgment, the litigant who has suffered damage as a result of it may claim compensation, without prejudice to any right he may have to challenge the judgment rendered against him.",
          art65EvidenceSimple: "<strong>In simple terms:</strong> Tendering the decisive oath to your opponent is a fateful decision, not a mere formality — once he takes the oath, the dispute is settled on what he swore to and judgment is given in his favour, and you may no longer prove the oath false. All that remains is a claim for compensation if the falsity of the oath is established by a criminal judgment, together with your right to challenge the judgment rendered against you. Do not tender the oath until you have exhausted your other evidence and consulted your lawyer.",
          art65EvidenceRef1: "Decree-Law No. 39 of 1980",
          art65EvidenceRef2: "Law of Evidence in Civil and Commercial Matters",
          art65EvidenceRef3: "Text of Article 65",
          art166ProcTitle: "Article 166 of the Procedures Law — Do You Have a Written Debt? A Payment Order Is Your Fastest Route",
          art166ProcText: "As an exception to the general rules for filing lawsuits, the provisions in the following articles may be followed through the ordinary or electronic channels specified by a decision of the Minister of Justice, where the creditor's right is established in writing and due for payment, and what is claimed is a debt of money of a definite amount, with or without its legal interest. These provisions must be followed where the right-holder is a creditor under a commercial paper and his recourse is limited to the drawer, the maker, the acceptor or the avalist of any of them; if he wishes to have recourse against others, he must follow the general rules for filing lawsuits.",
          art166ProcSimple: "<strong>In simple terms:</strong> If someone or a company owes you money and you have it in writing (a contract, an acknowledgment, a cheque, a bill of exchange), you can claim it by payment order — a faster route than an ordinary lawsuit — provided the debt is established in writing, due for payment now (not deferred), and of a definite amount. The Court of Cassation has held that a deferred debt whose term has not yet fallen due cannot be claimed by payment order, but only by an ordinary lawsuit (Appeal No. 101 of 2001, Civil, session of 26/11/2001). Gather your written evidence before you start.",
          art166ProcRef1: "Decree-Law No. 38 of 1980",
          art166ProcRef2: "Civil and Commercial Procedures Law",
          art166ProcRef3: "Text of Article 166 (as amended by Decree-Law 71 of 2025)",
          art54LabourTitle: "Article 54 of the Labour Law — Finished Your Service? Ask for Your End-of-Service Certificate",
          art54LabourText: "A worker whose employment contract has ended is entitled to obtain from the employer an end-of-service certificate stating the period of his service, his work and the last wage he received. The certificate may not contain any expressions that may offend the worker or be issued in a form that reduces his employment opportunities, expressly or by implication. The employer is obliged to return to the worker any documents, certificates or tools he deposited with him.",
          art54LabourSimple: "<strong>In simple terms:</strong> Do not leave without your end-of-service certificate — it is your right by law when your contract ends. It states your period of service, your work and your last wage, and it may not contain expressions that offend you or reduce your job opportunities, expressly or by implication. The employer must also return your deposited documents, certificates and tools. The certificate is your right, not a favour; keep a copy of your contract and payslips to prove your service period and last wage.",
          art54LabourRef1: "Law No. 6 of 2010",
          art54LabourRef2: "Private Sector Labour Law",
          art54LabourRef3: "Text of Article 54",
          art1921LabourTitle: "Articles 19, 20 and 21 of the Labour Law — Employing Minors Has a Clear Age Limit and Conditions",
          art1921LabourText: "Article 19: Employing persons under fifteen Gregorian years of age is prohibited. Article 20: Minors who have reached fifteen but not eighteen may be employed with the Ministry's permission, on the following conditions: (a) their employment must not be in dangerous or health-harming industries or occupations specified by ministerial decision; (b) they must undergo a medical examination before being taken into work, and thereafter at periodic intervals not exceeding six months. Article 21: The maximum working hours for minors are six hours a day, provided they are not employed for more than four consecutive hours followed by a rest period of not less than one hour; employing them for overtime, on weekly rest days or official holidays, or from seven in the evening until six in the morning is prohibited.",
          art1921LabourSimple: "<strong>In simple terms:</strong> Employing anyone under 15 Gregorian years is prohibited, even with a guardian's consent. Those aged 15 to under 18 may be employed only with the Ministry's permission, not in dangerous or health-harming industries or occupations, with a medical examination before work and periodically every six months. A minor's working day is capped at 6 hours, with no more than 4 consecutive hours before a rest of at least one hour, and no overtime, no work on weekly rest days or official holidays, and no work from 7 p.m. to 6 a.m.",
          art1921LabourRef1: "Law No. 6 of 2010",
          art1921LabourRef2: "Private Sector Labour Law",
          art1921LabourRef3: "Text of Articles 19, 20 and 21",
          art145bisPenalTitle: "Article 145 bis of the Penal Code — A False Report of a Disaster Is a Crime",
          art145bisPenalText: "Whoever disturbs a public authority, an administrative body or persons charged with a public service by reporting, by any means, the occurrence of disasters, accidents or dangers that do not exist shall be punished by imprisonment for a term not exceeding three years and a fine not exceeding one thousand dinars, or by either of these two penalties; the court shall, in addition, order payment of the expenses caused by this disturbance.",
          art145bisPenalSimple: "<strong>In simple terms:</strong> Calling emergency services to report an incident that never happened? A false report is a crime. Reporting, by any means, a disaster, accident or danger that does not exist, disturbing public authorities, administrative bodies or persons charged with a public service, is punishable by up to 3 years' imprisonment and a fine of up to 1,000 dinars, or either penalty, and the court also orders payment of the expenses the disturbance caused. A prank call reporting a fake fire falls under this provision.",
          art145bisPenalRef1: "Law No. 16 of 1960",
          art145bisPenalRef2: "Penal Code",
          art145bisPenalRef3: "Text of Article 145 bis (added by Law 62 of 1976)",
          dogsLaw9Title: "Dog Ownership Law No. 9 of 1969 — Is Your Dog Licensed?",
          dogsLaw9Text: "The law requires a licence from the competent veterinary authority before owning any dog, together with its examination and vaccination against rabies, its registration, and a collar bearing a metal plate with its number. In public places the dog must be muzzled or leashed, otherwise it will be seized and impounded. A violation is punishable by imprisonment for a term not exceeding one month and a fine not exceeding 30 dinars, or by either penalty.",
          dogsLaw9Simple: "<strong>In simple terms:</strong> Is your dog licensed? The Dog Ownership Law No. 9 of 1969 requires a licence from the competent veterinary authority before owning any dog, with vaccination and a collar with a metal plate bearing its number. In public places it must be muzzled or leashed, otherwise it will be seized and impounded. The penalty is up to one month's imprisonment and a fine of up to 30 dinars, or either. Check with the competent veterinary authority for the current licensing procedures.",
          dogsLaw9Ref1: "Law No. 9 of 1969",
          dogsLaw9Ref2: "Dog Ownership and Rabies Prevention Measures",
          dogsLaw9Ref3: "Articles 1, 5, 6 and 16",
          art11ResidenceTitle: "Articles 11 and 27 of the Foreigners' Residence Law — Your Visit Has a Three-Month Maximum",
          art11ResidenceText: "Article 11: A foreigner who entered the State of Kuwait for the purpose of a visit may stay in it for a period not exceeding three months, and must leave when it ends unless he obtains a residence permit from the Ministry of Interior. The penalty for violating Article 11 (Article 27) is imprisonment for a term not exceeding one year and a fine of not less than one thousand dinars and not more than two thousand dinars, or either of these two penalties.",
          art11ResidenceSimple: "<strong>In simple terms:</strong> Came to Kuwait on a visit and stayed too long? A visitor may stay for a maximum of three months and must leave when that period ends; the only exception is obtaining a residence permit from the Ministry of Interior. Violating this carries up to one year's imprisonment and a fine of 1,000 to 2,000 dinars, or either penalty.",
          art11ResidenceRef1: "Decree-Law No. 114 of 2024",
          art11ResidenceRef2: "Foreigners' Residence Law",
          art11ResidenceRef3: "Text of Articles 11 and 27",
          art1bisPhotoTitle: "Article 1 bis of the Telecommunications Misuse Law — Filming You Without Your Knowledge to Offend You?",
          art1bisPhotoText: "Whoever deliberately offends or defames another by using a telephone communication device or means, or otherwise, to take one or more photographs or video clips of him without his knowledge or consent, or exploits the capabilities of these devices and extracts images from them without the permission or knowledge of their owners, or fabricates images offensive to public morals of other persons, shall be punished by imprisonment for a term not exceeding two years and a fine not exceeding two thousand dinars, or by either of these two penalties.",
          art1bisPhotoSimple: "<strong>In simple terms:</strong> Photographing a person without his knowledge or consent, intending to offend or defame him, is a crime punishable by up to two years' imprisonment and a fine of up to 2,000 dinars, or either penalty — note that the provision requires deliberate intent to offend or defame. The penalty increases for sending, publishing or circulating the images: up to 3 years and 3,000 dinars, or either, rising to up to 5 years and 5,000 dinars if accompanied by threats, blackmail, or exploiting the images to breach modesty, attack honour, or incite immorality.",
          art1bisPhotoRef1: "Law No. 9 of 2001",
          art1bisPhotoRef2: "Misuse of Telephone Communication and Eavesdropping Devices",
          art1bisPhotoRef3: "Text of Article 1 bis (added by Law 40 of 2007)",
          tobaccoDec27Title: "Ministry of Commerce Decision No. 27 of 2026 — Cigarettes Delivered by App? Prohibited",
          tobaccoDec27Text: "Ministerial Decision No. 27 of 2026, issued by the Ministry of Commerce and Industry, prohibits the sale of tobacco, cigarettes, electronic cigarettes and the tools and accessories used in consuming them through delivery platforms or any similar digital means, effective from 15 March 2026. For violations, the Ministry may impose penalties including a warning and temporary administrative closure, and licence cancellation in case of repeated violation.",
          tobaccoDec27Simple: "<strong>In simple terms:</strong> Selling tobacco and cigarettes — including e-cigarettes and their consumption tools and accessories — through delivery platforms or any similar digital means is officially prohibited under Ministry of Commerce and Industry Decision No. 27 of 2026, effective 15 March 2026. A violation exposes the establishment to a warning or temporary administrative closure, and licence cancellation if repeated. The ban is on the digital sales channel, so buy directly from a licensed outlet.",
          tobaccoDec27Ref1: "Ministerial Decision No. 27 of 2026",
          tobaccoDec27Ref2: "Ministry of Commerce and Industry",
          tobaccoDec27Ref3: "Ban on Selling Tobacco and Cigarettes via Delivery Platforms",
          dvReportTitle: "Articles 11, 19 and 20 of the Domestic Violence Protection Law — See Domestic Violence? Reporting Is a Duty",
          dvReportText: "Article 11: Reporting is obligatory for anyone who witnesses or becomes aware of a case of domestic violence, with legal protection for the reporter and confidentiality of his identity unless judicial procedures require otherwise. Article 19: The penalty for failing to report domestic violence committed against children or persons lacking or with diminished capacity is up to one year's imprisonment and a fine not exceeding 200 dinars, or either penalty. Article 20: The penalty for filing a false report of a domestic violence case is imprisonment for a term not exceeding two years and a fine not exceeding 500 dinars, or either of these two penalties.",
          dvReportSimple: "<strong>In simple terms:</strong> If you witness or learn of a case of domestic violence, reporting it is your duty, and the law protects you and keeps your identity confidential unless judicial procedures require otherwise. Failing to report violence against children or persons lacking or with diminished capacity carries up to one year and 200 dinars, or either. Conversely, a false domestic violence report carries up to two years and 500 dinars, or either — report truthfully, and do not hesitate.",
          dvReportRef1: "Decree-Law No. 11 of 2026",
          dvReportRef2: "Protection from Domestic Violence",
          dvReportRef3: "Articles 11, 19 and 20",
          spittingDL9Title: "Decree-Law No. 9 of 1987 — Spitting in the Street Will Fine You",
          spittingDL9Text: "Article 1: Throwing litter, papers, tissues, cigarette packs and butts, or waste of any kind, on pavements, streets, roads, squares, yards, parking areas, gardens and public land is prohibited; spitting in the places referred to, or urinating or defecating other than in places designated for that, is also prohibited. Article 3: Without prejudice to any harsher penalty, whoever violates the provisions of this law shall be punished by a fine of not less than five dinars and not more than two hundred dinars.",
          spittingDL9Simple: "<strong>In simple terms:</strong> Spitting in the street, on pavements, or in squares, yards, parking areas, gardens and public land is prohibited, as is throwing litter, papers, tissues, cigarette packs and butts or any waste, and urinating or defecating other than in designated places. The fine is 5 to 200 dinars, without prejudice to any harsher penalty. Reconciliation is possible by paying the minimum fine within a week of it being offered, ending the criminal case and its effects.",
          spittingDL9Ref1: "Decree-Law No. 9 of 1987",
          spittingDL9Ref2: "Prohibiting Acts Harmful to Public Cleanliness and Plantings",
          spittingDL9Ref3: "Text of Articles 1 and 3",
          art126FamilyTitle: "Article 126 of the Personal Status Law — Harm That Prevents Cohabitation? The Law Allows Seeking Separation",
          art126FamilyText: "Either spouse, before or after consummation, may seek separation on the ground that the other has harmed them by word or deed, in a way that makes continued cohabitation between persons like them impossible.",
          art126FamilySimple: "<strong>In simple terms:</strong> If one spouse harms the other by word or deed to an extent that makes continued cohabitation between persons like them impossible, the harmed spouse may seek separation, whether before or after consummation. The court first exerts its efforts to reconcile them; if that fails and the harm is proven, it decrees separation by an irrevocable divorce, and if the harm is not proven it appoints two arbitrators for reconciliation or separation (Article 127). Assessing the harm and its evidence is for the trial court.",
          art126FamilyRef1: "Law No. 51 of 1984",
          art126FamilyRef2: "Personal Status Law",
          art126FamilyRef3: "Text of Article 126",
          art75LabourTitle: "Article 75 of the Labour Law — Paid Study Leave, Then a Commitment to Work",
          art75LabourText: "The employer may grant the worker paid study leave to obtain a higher qualification in his field of work, provided the worker undertakes to work for the employer for a period equal to the study leave, up to a maximum of five years; if the worker breaches this condition, he must repay the wages he received during the leave in proportion to the remaining period he was required to spend at work.",
          art75LabourSimple: "<strong>In simple terms:</strong> Study leave is not an automatic right: the employer may grant it with pay so you can obtain a higher qualification in your field, and in return you undertake to work for him afterwards for a period equal to the leave, up to 5 years at most. Leave early? You repay the leave wages in proportion to the remaining commitment, not necessarily all of them — a hypothetical example: one year's leave and a one-year commitment; if you leave after 6 months, you repay roughly half the leave wages.",
          art75LabourRef1: "Law No. 6 of 2010",
          art75LabourRef2: "Private Sector Labour Law",
          art75LabourRef3: "Text of Article 75",
          art48LabourTitle: "Article 48 of the Labour Law — Did the Employer Breach the Contract or the Law? You May End Your Contract Without Notice",
          art48LabourText: "The worker may terminate the employment contract without notice, while remaining entitled to the end-of-service benefit, in any of the following cases: (a) if the employer does not abide by the terms of the contract or the provisions of the law; (b) if he is assaulted by the employer, his deputy, or at the instigation of either; (c) if his continued work threatens his safety or health pursuant to a decision of the Medical Arbitration Committee at the Ministry of Health; (d) if the employer or his deputy practised fraud or deception at the time of contracting regarding a work condition; (e) if the employer accused him of a criminally punishable act and he was finally acquitted; (f) if the employer or his deputy committed an act contrary to morals towards the worker.",
          art48LabourSimple: "<strong>In simple terms:</strong> In these cases you may end your contract without notice and keep your entitlement to the end-of-service benefit — including where the employer does not abide by the contract terms or the law, assaults you personally or through a deputy, or commits an act contrary to morals towards you. Document the breach and keep your contract and papers before you act.",
          art48LabourRef1: "Law No. 6 of 2010",
          art48LabourRef2: "Private Sector Labour Law",
          art48LabourRef3: "Text of Article 48",
          art33TrafficFleeTitle: "Article 33(11) of the Traffic Law — Scraped a Car, Damaged It and Drove Off? Fleeing Is a Traffic Offence",
          art33TrafficFleeText: "Without prejudice to the measures prescribed in this Law or any harsher penalty in any other law, whoever commits any of the following acts shall be punished with imprisonment of up to three months and a fine of no more than three hundred dinars and no less than one hundred and fifty dinars, or either penalty — including: whoever flees or attempts to flee after committing a traffic accident that caused damage to public property or to others.",
          art33TrafficFleeSimple: "<strong>In simple terms:</strong> Fleeing or attempting to flee after an accident that damaged public property or someone else's property — such as scraping and damaging a parked car — is one of the acts punishable under Article 33; the reconciliation order is 75 dinars under Article 41, and if referred to court the penalty is up to 3 months' imprisonment and/or a fine of 150 to 300 dinars. Stop and report it; do not drive off.",
          art33TrafficFleeRef1: "Decree-Law No. 67 of 1976",
          art33TrafficFleeRef2: "Traffic Law as amended by Decree-Law No. 5 of 2025",
          art33TrafficFleeRef3: "Text of Article 33(11)",
          art33bisWrongWayTitle: "Articles 33 bis and 41 of the Traffic Law — Driving Against the Traffic on Highways and Ring Roads",
          art33bisWrongWayText: "Without prejudice to the measures prescribed in this Law or any harsher penalty in any other law, whoever commits any of the following acts shall be punished with imprisonment exceeding one year and not exceeding three years and a fine of no more than one thousand dinars and no less than six hundred dinars, or either penalty — including: driving a vehicle against the direction of traffic on highways and ring roads.",
          art33bisWrongWaySimple: "<strong>In simple terms:</strong> Driving a vehicle against the direction of traffic on highways and ring roads is an offence punishable by more than one year up to 3 years' imprisonment and a fine of 600 to 1,000 dinars, or either, without prejudice to any harsher penalty. Reconciliation may be accepted for 150 dinars under Article 41.",
          art33bisWrongWayRef1: "Decree-Law No. 67 of 1976",
          art33bisWrongWayRef2: "Traffic Law as amended by Decree-Law No. 5 of 2025",
          art33bisWrongWayRef3: "Text of Articles 33 bis and 41",
          art30MedicalTitle: "Article 30 of the Patients' Rights Law — Changed Your Mind About a Medical Procedure? You May Refuse or Withdraw Consent",
          art30MedicalText: "The patient has the right to refuse informed consent or advance directives, or to withdraw them, at any time without needing to state a reason; the medical team and the health facility's management must respect his will and record it in his file after informing him of the consequences, following the same procedures prescribed for giving them under this Law. If the patient refuses or withdraws from any medical procedure, the doctor remains bound to fulfil his duties towards the patient by offering medical alternatives for his healthcare.",
          art30MedicalSimple: "<strong>In simple terms:</strong> Consented to a medical procedure and then changed your mind? You may refuse informed consent or advance directives, or withdraw them, at any time without stating a reason. The medical team and the facility's management must respect your decision and document it in your file after explaining the consequences, and the doctor remains bound to offer you medical alternatives for your care.",
          art30MedicalRef1: "Law No. 70 of 2020",
          art30MedicalRef2: "Practice of Medicine, Patients' Rights and Health Facilities",
          art30MedicalRef3: "Text of Article 30",
          art2128ConsumerTitle: "Articles 21 and 28 of the Consumer Protection Law — Selling Hazardous Materials to Your Children?",
          art2128ConsumerText: "Article 21: It is prohibited to sell or rent hazardous materials or products to anyone under eighteen years of age at the time of contracting; the executive regulation specifies the hazardous materials and products. Article 28: Without prejudice to any harsher penalty in another law, any provider who violates Articles (20) and (21) of this Law shall be punished with imprisonment not exceeding six months and a fine not exceeding five thousand dinars, or either penalty. Imprisonment is mandatory in case of recidivism; the accused is considered a repeat offender if he commits a similar offence within three years from the date of completing the sentence imposed on him.",
          art2128ConsumerSimple: "<strong>In simple terms:</strong> Hazardous materials or products may not be sold or rented to anyone under 18 at the time of contracting, and the executive regulation specifies what those materials and products are. A violating provider faces up to 6 months' imprisonment and a fine of up to 5,000 dinars, or either, and imprisonment is mandatory if he repeats a similar offence within 3 years of completing his sentence.",
          art2128ConsumerRef1: "Law No. 39 of 2014",
          art2128ConsumerRef2: "Consumer Protection Law",
          art2128ConsumerRef3: "Text of Articles 21 and 28",
          art7AdminTitle: "Article 7 of the Administrative Division Law — An Administrative Decision Against You? You Have 60 Days to Challenge It",
          art7AdminText: "The time limit for filing an annulment action is sixty days from the date the challenged administrative decision is published in the Official Gazette or in bulletins issued by government departments, or notified to the person concerned, or from proof of his certain knowledge of it. This period is interrupted by a grievance to the administrative body that issued the decision or to its superior bodies; the grievance must be decided within sixty days of its submission, and a rejection decision must be reasoned. The lapse of sixty days from submitting the grievance without a response from the competent authorities is deemed a rejection, and the time limit for filing the action is calculated from the date of the express or implied rejection, as the case may be.",
          art7AdminSimple: "<strong>In simple terms:</strong> An action to annul an administrative decision must be filed within 60 days of publication, notification or certain knowledge. A grievance to the issuing body or its superiors interrupts the period; the body has 60 days to decide, and silence for 60 days counts as rejection, with the filing period running from the express or implied rejection.",
          art7AdminRef1: "Decree-Law No. 20 of 1981",
          art7AdminRef2: "Establishing a Division of the Court of First Instance for Administrative Disputes",
          art7AdminRef3: "Text of Article 7",
          art76TrafficInsTitle: "Article 76 of the Traffic Law Executive Regulation — Drove Without a Licence? The Insurer Can Claim Back From You",
          art76TrafficInsText: "The insurer may claim back from the insured the amount of compensation it has paid in the following cases: ... where the driver of the vehicle — whether the insured or another person driving with his consent — does not hold a driving licence for that type of vehicle.",
          art76TrafficInsSimple: "<strong>In simple terms:</strong> The insurer compensates the injured party, but if the driver did not hold a licence for that type of vehicle — whether the insured himself or someone driving with his consent — the insurer may claim back from the insured what it paid. Check your licence before driving; insurance does not protect you from that recourse.",
          art76TrafficInsRef1: "Minister of Interior Decision No. 81 of 1976",
          art76TrafficInsRef2: "Executive Regulation of the Traffic Law",
          art76TrafficInsRef3: "Text of Article 76 (licence case)",
          art55LabourTitle: "Article 55 of the Labour Law — Does Labour Support Count in the End-of-Service Benefit?",
          art55LabourText: "Wage means the basic wage the worker receives, or should receive, for and because of his work, plus all elements provided for in the contract or the employer's regulations. Without prejudice to the social allowance and children's allowance prescribed under Law No. 19 of 2000, the wage calculation includes what the worker periodically receives by way of allowances, bonuses, benefits, grants, gifts or cash advantages.",
          art55LabourSimple: "<strong>In simple terms:</strong> The wage on which entitlements are calculated is the basic wage plus contract and employer-regulation elements and periodic allowances, bonuses and cash benefits. The social and children's allowances (labour support) are granted by the State under Law No. 19 of 2000, not by the employer, so they do not form part of the wage for the end-of-service benefit; calculate it on your employer-paid salary and check your salary certificate before signing any clearance.",
          art55LabourRef1: "Law No. 6 of 2010",
          art55LabourRef2: "Labour Law for the Private Sector",
          art55LabourRef3: "Text of Article 55",
          art80LabourTitle: "Article 80 of the Labour Law — What Must Be in Your Work File?",
          art80LabourText: "Every employer must keep a work file for each worker containing a copy of the work permit, a copy of the employment contract, a copy of the civil ID card, documents evidencing annual and sick leave and overtime hours, work injuries and occupational diseases, penalties imposed on him, the date his service ended and the reasons, copies of receipts for papers and tools he deposited with the employer, and the experience certificates delivered to him after his work ended.",
          art80LabourSimple: "<strong>In simple terms:</strong> Every private-sector employer must keep a work file for each worker including: copies of the work permit, contract and civil ID; documents on annual and sick leave and overtime; work injuries, occupational diseases and penalties; the service-end date and reasons; receipts for deposited papers and tools; and delivered experience certificates.",
          art80LabourRef1: "Law No. 6 of 2010",
          art80LabourRef2: "Labour Law for the Private Sector",
          art80LabourRef3: "Text of Article 80",
          art29LabourTitle: "Article 29 of the Labour Law — Is Your Employment Contract Not in Arabic?",
          art29LabourText: "All contracts shall be drawn up in Arabic; a translation into another language may be added, with the Arabic text prevailing in the event of any dispute. This article also applies to all correspondence, bulletins, regulations and circulars issued by the employer to his workers.",
          art29LabourSimple: "<strong>In simple terms:</strong> All employment contracts are drawn up in Arabic; a translation may be added, but the Arabic text prevails in any dispute. The same applies to the employer's correspondence, bulletins, regulations and circulars to workers. Do not sign a non-Arabic contract before asking for and reading its Arabic version.",
          art29LabourRef1: "Law No. 6 of 2010",
          art29LabourRef2: "Labour Law for the Private Sector",
          art29LabourRef3: "Text of Article 29",
          art39LabourTitle: "Article 39 of the Labour Law — Suspended From Work for Investigation?",
          art39LabourText: "A worker may be suspended in the interest of an investigation conducted by the employer or his representative for a period not exceeding ten days; if the investigation ends with a finding that he is not responsible, his wage for the suspension period shall be paid to him.",
          art39LabourSimple: "<strong>In simple terms:</strong> A worker may be suspended for an employer-conducted investigation for no more than ten days, and if the investigation finds he is not responsible, his wage for the suspension period is paid. The text does not provide for half pay during suspension.",
          art39LabourRef1: "Law No. 6 of 2010",
          art39LabourRef2: "Labour Law for the Private Sector",
          art39LabourRef3: "Text of Article 39",
          art1927ResidenceTitle: "Articles 19 and 27 of the Foreigners' Residence Law — A Worker Not Under Your Sponsorship? Employing Him Is an Offence",
          art1927ResidenceText: "Article 19: An employer or recruiter of a foreigner is prohibited from employing him for a purpose other than that for which he was recruited, enabling or facilitating his work for others without a licence from the Ministry of Interior, or withholding his entitlements without right. A foreigner is prohibited from working for others without permission from his government employer or the competent bodies. In all cases, third parties are prohibited from sheltering or employing a foreigner whether his residence is valid or expired, and from housing him if he has no valid residence in the country. Article 27: Anyone who violates the last paragraph of Article 18 or Article 19 of this Law shall be punished with imprisonment not exceeding two years and a fine of not less than five thousand dinars and not more than ten thousand dinars, or either penalty.",
          art1927ResidenceSimple: "<strong>In simple terms:</strong> A foreigner may not be employed outside his recruitment purpose or enabled to work for others without a Ministry of Interior licence, and third parties may not shelter or employ him whether his residence is valid or expired. The Article 27 penalty is up to two years' imprisonment and a fine of 5,000 to 10,000 dinars, or either; reconciliation for an Article 19 violation is 3,000 dinars per foreigner under Article 31.",
          art1927ResidenceRef1: "Decree-Law No. 114 of 2024",
          art1927ResidenceRef2: "Foreigners' Residence Law",
          art1927ResidenceRef3: "Text of Articles 19 and 27",
          domestic212948Title: "Articles 21, 29 and 48 of the Domestic Workers Law — Recruiting a Domestic Worker? Mind the Age and Licence",
          domestic212948Text: "Article 21: Recruiting or employing domestic workers of either sex who are under (21) or over (60) Gregorian years of age is prohibited; the competent Minister may grant an exception to the age condition. Article 29: Anyone who recruits a domestic worker under 21 years of age to work for him shall be punished with imprisonment not exceeding six months and a fine not exceeding five hundred dinars, or either penalty. Article 48: Without prejudice to any harsher penalty in the Penal Code or any other law, anyone who practises domestic-worker recruitment activity without a licence issued by the Ministry of Interior shall be punished with imprisonment not exceeding three years and a fine not exceeding ten thousand dinars; the penalty is doubled in case of recidivism within two years from the final judgment in the first offence.",
          domestic212948Simple: "<strong>In simple terms:</strong> A domestic worker under 21 or over 60 Gregorian years may not be recruited or employed, except by ministerial exception. Recruiting an under-21 domestic worker to work for you carries up to 6 months' imprisonment and a fine up to 500 dinars, or either. Unlicensed recruitment activity carries up to 3 years and a fine up to 10,000 dinars, doubled on recidivism within two years of the final judgment.",
          domestic212948Ref1: "Law No. 68 of 2015",
          domestic212948Ref2: "Domestic Workers Law",
          domestic212948Ref3: "Text of Articles 21, 29 and 48",
          tint34TrafficTitle: "Article 34(9) of the Traffic Law — Car Window Tinting: When Is It an Offence?",
          tint34TrafficText: "Article 34: Without prejudice to the measures prescribed in this Law or any harsher penalty in another law, anyone who commits any of the following acts shall be punished with imprisonment not exceeding two months and a fine not exceeding 200 dinars and not less than 100 dinars, or either penalty: ... 9 — Violating the controls on vehicle glass colour or transparency, or tinting vehicle glass contrary to the regulations issued in that regard.",
          tint34TrafficSimple: "<strong>In simple terms:</strong> Violating vehicle glass colour, transparency or tinting controls contrary to the regulations is an offence under Article 34(9), punishable by up to two months' imprisonment and a fine of 100 to 200 dinars, or either, with a 50-dinar reconciliation amount in the Ministry of Interior table. Vehicle impoundment may reach a maximum of 60 days under the Article 43 impoundment system and its controls, not automatically in every case.",
          tint34TrafficRef1: "Decree-Law No. 67 of 1976",
          tint34TrafficRef2: "Traffic Law, as amended by Decree-Law No. 5 of 2025",
          tint34TrafficRef3: "Text of Article 34(9)",
          adhesion8082Title: "Articles 80 and 82 of the Civil Code — An Ambiguous Clause in an Adhesion Contract?",
          adhesion8082Text: "Article 80: A contract is not prevented from arising where one party's acceptance comes by submission to the other party's will, accepting a draft contract prepared in advance by the other party who does not accept discussion of its terms. Article 82: In adhesion contracts, doubt is always interpreted in favour of the adhering party.",
          adhesion8082Simple: "<strong>In simple terms:</strong> An adhesion contract is where one party accepts a draft prepared in advance by the other, who does not allow discussion of its terms. If doubt remains about a clause's meaning, it is always interpreted in favour of the adhering party — the one who accepted the ready-made terms.",
          adhesion8082Ref1: "Decree-Law No. 67 of 1980",
          adhesion8082Ref2: "Civil Code",
          adhesion8082Ref3: "Text of Articles 80 and 82",
          art264CivilTitle: "Article 264 of the Civil Code — Paid the Same Bill Twice by Mistake?",
          art264CivilText: "Anyone who receives what is not due to him is obliged to return it.",
          art264CivilSimple: "<strong>In simple terms:</strong> If you paid the bill in full in the first payment and the recipient had no right to the second, he is in principle obliged to return the extra payment, because whoever receives what is not due must return it. Keep both receipts to show they were for the same bill.",
          art264CivilRef1: "Decree-Law No. 67 of 1980",
          art264CivilRef2: "Civil Code",
          art264CivilRef3: "Text of Article 264",
          consumer1327Title: "Articles 13 and 27 of the Consumer Protection Law — Goods Displayed Without a Price?",
          consumer1327Text: "Article 13: When displaying goods, the provider must place the price on each item clearly and directly; the same obligation applies to a service provider to state the charge for the service he provides to the consumer. Temporary discounts or special offers on prices of goods displayed to the public may not in any case be made except under a licence from the Ministry of Commerce and Industry. Article 27: Without prejudice to any harsher penalty in another law and to the consumer's right to compensation, violating Articles 12, 13, 14, 15, 16, 17, 18 and 19 of Chapter Five of this Law concerning supplier or provider obligations is punishable by a fine not exceeding twenty thousand dinars and imprisonment not exceeding two years, or either penalty; on recidivism the penalty is doubled at both limits, the accused being a repeat offender if he commits a similar offence within five years.",
          consumer1327Simple: "<strong>In simple terms:</strong> A seller displaying goods must put the price on each item clearly and directly, and a service provider must likewise state his charge; temporary discounts or special offers require a Ministry of Commerce and Industry licence. The Article 27 penalty is a fine up to 20,000 dinars and imprisonment up to two years, or either, doubled at both limits for a similar offence within five years.",
          consumer1327Ref1: "Law No. 39 of 2014",
          consumer1327Ref2: "Consumer Protection Law",
          consumer1327Ref3: "Text of Articles 13 and 27",
          art210CivilTitle: "Article 210 of the Civil Code — An “Automatically Terminated” Clause Does Not Always Work",
          art210CivilText: "Article 210: 1- A clause deeming the contract terminated automatically without a court judgment, or a clause restricting the court's power over termination, shall not be given effect unless it is clear that both parties expressly intended it, with awareness of its true effect. 2- A clause providing for automatic termination on non-performance does not, outside commercial matters, dispense with formal notice (i'dhar), even if exemption from it was agreed.",
          art210CivilSimple: "<strong>In simple terms:</strong> Merely printing an automatic-termination clause in the contract is not enough; both parties must be shown to have expressly intended it while aware of its true effect. And even if exemption from formal notice was agreed, outside commercial matters that notice remains required.",
          art210CivilRef1: "Decree-Law No. 67 of 1980",
          art210CivilRef2: "Civil Code",
          art210CivilRef3: "Text of Article 210",
          art191FamilyTitle: "Article 191 of the Personal Status Law — When Does a Custodian's Remarriage End Her Custody?",
          art191FamilyText: "Article 191: (a) If the female custodian marries a man who is not a mahram of the child in her custody, and the husband consummates the marriage with her, her custody lapses. (b) Silence by the person entitled to custody for one year, without excuse, after learning of the consummation extinguishes his right to custody, and claiming ignorance of this rule is no excuse.",
          art191FamilySimple: "<strong>In simple terms:</strong> Custody lapses here only when both conditions meet: marriage to a non-mahram of the child and consummation; the marriage contract alone is not enough. Mind the deadline too: whoever is entitled to custody and stays silent for a year without excuse after learning of the consummation loses his right, and ignorance of the rule is no excuse.",
          art191FamilyRef1: "Law No. 51 of 1984",
          art191FamilyRef2: "Personal Status Law",
          art191FamilyRef3: "Text of Article 191",
          shoulder33TrafficTitle: "Articles 33(7) and 41 of the Traffic Law — Do Not Skip the Jam via the Road Shoulder",
          shoulder33TrafficText: "Article 33: Without prejudice to the measures prescribed in this Law or any harsher penalty in another law, whoever commits any of the following acts shall be punished with imprisonment not exceeding three months and a fine not exceeding three hundred dinars and not less than one hundred and fifty dinars, or either penalty: ... 7- Driving on the road shoulder. Article 41(1): Reconciliation may be accepted from an accused who commits an act under Article 33 upon payment of seventy-five dinars, payable at the body designated by the General Traffic Department within two months of the act or of notifying the accused if the report was drawn up in his absence.",
          shoulder33TrafficSimple: "<strong>In simple terms:</strong> Driving on the road shoulder — including overtaking stationary cars via the shoulder — is punishable under Article 33(7) with imprisonment up to three months and a fine of 150 to 300 dinars, or either; reconciliation under Article 41(1) is 75 dinars, payable within two months of the act or of your notification if the report was made in your absence.",
          shoulder33TrafficRef1: "Decree-Law No. 67 of 1976, as amended by Decree-Law No. 5 of 2025",
          shoulder33TrafficRef2: "Traffic Law",
          shoulder33TrafficRef3: "Text of Articles 33(7) and 41(1)",
          art31LabourTitle: "Article 31 of the Labour Law — Your Fixed-Term Contract Expired but You Kept Working?",
          art31LabourText: "Article 31: If the employment contract is for a fixed term and the parties continue performing it after its expiry without renewal, it is deemed renewed for similar periods on the same terms, unless the parties agree to renew it on other terms; in all cases the renewal must not affect the worker's acquired entitlements arising from the previous contract.",
          art31LabourSimple: "<strong>In simple terms:</strong> If your fixed-term contract expires and you and the employer keep performing it without renewal, it counts as renewed for similar periods on the same terms, unless you agree other terms, and the renewal cannot touch your acquired entitlements from the previous contract. Note: this rule is in Article 31; Article 36 concerns ministry approval of the disciplinary-penalties regulation.",
          art31LabourRef1: "Law No. 6 of 2010",
          art31LabourRef2: "Labour Law (Private Sector)",
          art31LabourRef3: "Text of Article 31",
          art83LabourTitle: "Article 83 of the Labour Law — Protective Equipment Is on the Employer, Never Deducted from Your Wage",
          art83LabourText: "Article 83: The employer must take all safety precautions necessary to protect workers, machinery, materials handled in the establishment and its visitors from work hazards, and provide the necessary occupational safety and health means, as prescribed by decision of the competent minister after consulting the concerned bodies. The worker may not be charged any expenses, nor may amounts be deducted from his wage, in return for providing him protective means.",
          art83LabourSimple: "<strong>In simple terms:</strong> The employer must provide safety precautions and occupational safety and health means protecting workers, machinery, materials and visitors, and he may not charge you anything or deduct from your wage for your protective means — they are at his expense.",
          art83LabourRef1: "Law No. 6 of 2010",
          art83LabourRef2: "Labour Law (Private Sector)",
          art83LabourRef3: "Text of Article 83",
          art734CivilTitle: "Article 734 of the Civil Code — Bag Lost at the Hotel? Report at Once; Your Claim Lapses after 6 Months",
          art734CivilText: "Article 734: 1- The guest must notify the hotelier of the theft, loss or damage of the item as soon as he discovers it; if he delays notification without reasonable cause, the hotelier is not liable if he proves that timely notification would have enabled him to avoid the harm. 2- The guest's claim against the hotelier lapses six months after the time he leaves the hotel.",
          art734CivilSimple: "<strong>In simple terms:</strong> Notify the hotelier of theft, loss or damage as soon as you discover it; unreasonable delay can defeat his liability if he proves timely notice would have let him avoid the harm, and your claim lapses six months after you leave. Note: any clause exempting or reducing the hotelier's liability is void under Article 735, and compensation for money, securities and valuables is capped at one thousand dinars except in the cases stated in Article 733.",
          art734CivilRef1: "Decree-Law No. 67 of 1980",
          art734CivilRef2: "Civil Code",
          art734CivilRef3: "Text of Article 734",
          art813CivilTitle: "Article 813 of the Civil Code — The Boundary between Your Land and Your Neighbour's Is Unclear?",
          art813CivilText: "Article 813: Every owner may compel his neighbour to set boundaries for their adjoining properties, and the costs of demarcation are shared equally between them.",
          art813CivilSimple: "<strong>In simple terms:</strong> Where properties adjoin and the boundary is unclear, either owner can compel the other to set the boundaries, and the demarcation costs are split equally even if only one of them asked for it.",
          art813CivilRef1: "Decree-Law No. 67 of 1980",
          art813CivilRef2: "Civil Code",
          art813CivilRef3: "Text of Article 813",
          passport120Title: "Articles 1 and 20 of the Passports Law — Passport Expired at the Airport?",
          passport120Text: "Article 1: A Kuwaiti may not leave Kuwait or return to it unless he holds a passport in accordance with the law. Article 20 (as amended by Decree-Law No. 15 of 1977): Whoever violates Article 1 or Article 3 shall be punished with imprisonment not exceeding three months and a fine not exceeding two hundred dinars, or either penalty.",
          passport120Simple: "<strong>In simple terms:</strong> A Kuwaiti may leave and return to Kuwait only with a passport held in accordance with the law; violating that carries imprisonment up to three months and a fine up to two hundred dinars, or either — so renew your passport well before travelling.",
          passport120Ref1: "Law No. 11 of 1962",
          passport120Ref2: "Passports Law",
          passport120Ref3: "Text of Articles 1 and 20",
          art6CyberTitle: "Article 6 of the Cybercrime Law — An Offensive Tweet Is Public Publishing the Law Punishes",
          art6CyberText: "Article 6: Whoever commits, via the information network or using an information-technology means covered by this Law, any of the acts described in Articles 19, 20 and 21 of the Press and Publications Law shall be punished, as the case may be, with the penalty prescribed in items 1, 2 and 3 of Article 27 of that Law.",
          art6CyberSimple: "<strong>In simple terms:</strong> What you write on your social-media account is not merely a private opinion; the acts prohibited by Articles 19, 20 and 21 of the Press and Publications Law, when committed via the information network or IT means, carry the penalties in Article 27(1)-(3) of that Law. Avoid insult and defamation before you post or repost.",
          art6CyberRef1: "Law No. 63 of 2015",
          art6CyberRef2: "Cybercrime Law",
          art6CyberRef3: "Text of Article 6",
          pension108Title: "Article 108 of the Social Insurance Law — Pension Miscalculated? You Have Only Two Years to Sue",
          pension108Text: "Article 108: An action to amend the rights prescribed by this Law may not be brought after two years from notification of the final assessment of the pension, or from payment for other rights, except for re-settlement increasing those rights as a result of a settlement made under a law or a final court judgment, and material calculation errors made at settlement.",
          pension108Simple: "<strong>In simple terms:</strong> An action to amend your insurance rights — including a pension or gratuity difference — cannot be brought after two years from final notification of the pension assessment, or from payment for other rights, except for increase re-settlement under a law or final judgment and material calculation errors. Mind Article 107 too: claim from the Institution in writing within five years of the right falling due, and grieve its decision within thirty days of notification before suing.",
          pension108Ref1: "Amiri Order Law No. 61 of 1976",
          pension108Ref2: "Social Insurance Law",
          pension108Ref3: "Text of Article 108",
          art34LabourTitle: "Article 34 of the Labour Law — When Is Housing on the Employer?",
          art34LabourText: "Article 34: An employer contracted to execute a government project, or who employs his workers in areas far from urban development, must provide suitable housing for the workers and means of transport to remote areas free of charge; if housing is not provided, a suitable housing allowance is granted. The remote areas, suitable-housing conditions and housing allowance are set by ministerial decision. In all other cases where the employer must house his workers, that decision's rules on suitable housing and the allowance apply.",
          art34LabourSimple: "<strong>In simple terms:</strong> If the employer is contracted for a government project or employs workers far from urban areas, he must provide suitable housing and free transport to remote areas; if he does not provide housing, a suitable housing allowance is due, under the ministerial decision's conditions.",
          art34LabourRef1: "Law No. 6 of 2010",
          art34LabourRef2: "Labour Law (Private Sector)",
          art34LabourRef3: "Text of Article 34",
          sidewalkOccTitle: "Articles 1, 8, 9 and 12 of the Road and Sidewalk Occupation Regulation — Goods on the Sidewalk?",
          sidewalkOccText: "Article One: Public roads, squares, sidewalks and public spaces may not be occupied without a Municipality licence. Article Eight: Whoever violates Article One, where the occupied area does not exceed four square metres, is punished with a fine of not less than one hundred dinars and not more than five hundred dinars; on conviction the court must also, at the Municipality's request, award the fees due to it. Article Nine: Whoever violates Article One is punished with a fine of not less than five hundred dinars and not more than five thousand dinars. Article Twelve: On conviction the court may, in addition to the fine, order licence withdrawal permanently or for a set period, closure and immediate removal.",
          sidewalkOccSimple: "<strong>In simple terms:</strong> Occupying a public sidewalk needs a Municipality licence; unlicensed occupation of up to 4 square metres carries a fine of 100 to 500 dinars plus Municipality fees if claimed, and over that area 500 to 5,000 dinars. On conviction the court may also withdraw the licence permanently or for a period, and order closure and immediate removal.",
          sidewalkOccRef1: "Ministerial Decision No. 30 of 2021",
          sidewalkOccRef2: "Regulation on Licensing Occupation of Public Roads, Squares, Sidewalks and Public Spaces",
          sidewalkOccRef3: "Text of Articles 1, 8, 9 and 12",
          art50LabourTitle: "Article 50 of the Labour Law — The Establishment Was Sold? Your Contract Continues",
          art50LabourText: "Article 50: The employment contract ends in the following cases: (a) a final judgment declaring the employer bankrupt; (b) final closure of the establishment. But if the establishment is sold, merged into another, or transferred by inheritance, gift or other legal dispositions, the employment contract remains effective against the successor on the same terms, and the previous employer's obligations and rights toward the workers pass to the employer who replaced him.",
          art50LabourSimple: "<strong>In simple terms:</strong> Sale, merger, inheritance or gift of the establishment does not end your contract; it continues against the new employer on the same terms, with the previous employer's rights and obligations toward workers passing to him. The contract ends on a final bankruptcy judgment or final closure.",
          art50LabourRef1: "Law No. 6 of 2010",
          art50LabourRef2: "Labour Law (Private Sector)",
          art50LabourRef3: "Text of Article 50",
          art22ConsumerTitle: "Article 22 of the Consumer Protection Law — The Ad Says Waterproof? If the Specs Say Otherwise",
          art22ConsumerText: "Article 22: Advertising the sale, display, provision or promotion of goods or services by any means containing false information or data is prohibited, as is advertising any spoiled goods; goods are deemed adulterated or spoiled if they do not conform to the prescribed standard specifications, are unfit for use, or their validity period has expired.",
          art22ConsumerSimple: "<strong>In simple terms:</strong> Advertising goods or services with false information or data is prohibited, as is advertising spoiled goods. If an ad claims a product withstands more than its specifications say, compare the ad with the specs and keep a copy before buying.",
          art22ConsumerRef1: "Law No. 39 of 2014",
          art22ConsumerRef2: "Consumer Protection Law",
          art22ConsumerRef3: "Text of Article 22",
          lostPassportResTitle: "Articles 7, 27 and 31 of the Foreigners' Residence Law — Lost Your Passport? Report within Two Weeks",
          lostPassportResText: "Article 7(2): Foreigners must, if their passport or substitute document is lost or damaged, report it to the competent Ministry of Interior authorities within two weeks of the loss or damage. Article 27: Whoever violates Article 7(2) is punished with imprisonment not exceeding three months and a fine of not less than 200 dinars and not more than 400 dinars, or either. Article 31: Reconciliation may be accepted from a violator of Article 7(2) on payment of two dinars per day of delay in the first month, then four dinars per day thereafter, capped at the maximum fine; payment extinguishes the criminal action and its effects, and the Minister of Interior may refuse reconciliation if he sees justification.",
          lostPassportResSimple: "<strong>In simple terms:</strong> If your passport or substitute document is lost or damaged, report it to the Ministry of Interior within two weeks; breaching that duty carries imprisonment up to three months and a fine of 200 to 400 dinars, or either. Reconciliation is two dinars per day of delay in the first month, then four dinars per day, capped at the maximum fine, and the Minister may refuse it if justified.",
          lostPassportResRef1: "Decree-Law No. 114 of 2024",
          lostPassportResRef2: "Foreigners' Residence Law",
          lostPassportResRef3: "Text of Articles 7(2), 27 and 31",
          art692CivilTitle: "Articles 692 and 696 of the Civil Code — A Defect Threatening the Building? A 10-Year Warranty on Its Terms",
          art692CivilText: "Article 692: 1- The contractor and engineer guarantee any total or partial collapse or failure in the buildings they erected or fixed installations they built, for ten years from completion of the building or installation, subject to the following articles. 2- If it is proved the parties intended the buildings or installations to last less than ten years, the warranty is for that intended period. 3- The warranty covers collapse even if caused by a defect in the land itself or if the employer authorised the defective buildings, and covers defects appearing in buildings that threaten their strength and safety. Article 696: The warranty action against the engineer or contractor lapses three years after the collapse occurs or the defect is discovered.",
          art692CivilSimple: "<strong>In simple terms:</strong> The contractor and engineer guarantee total or partial collapse or failure and defects threatening the building's strength or safety for 10 years from completion; if a shorter intended life is proved, the warranty is for that period. It covers collapse even from a land defect or authorised defective work, and the warranty action lapses 3 years after collapse or discovery of the defect.",
          art692CivilRef1: "Decree-Law No. 67 of 1980",
          art692CivilRef2: "Civil Code",
          art692CivilRef3: "Text of Articles 692 and 696",
          art13MedicalTitle: "Article 13(2) of the Medical Practice Law — Your Medical Secret and Your Spouse? Disclosure with Your Written Consent",
          art13MedicalText: "Article 13: A practitioner is prohibited from disclosing a patient's secret, whether it came to his knowledge or he discovered it through his profession, the patient entrusted it to him, or he heard it from another; the prohibition extends to all staff of the concerned health facilities or other bodies who learned the secret. Disclosure is nevertheless permitted in the following cases: ... 2- Disclosing marital medical matters concerning one spouse to the other spouse, personally to that spouse after obtaining written consent from the spouse concerned; consent is not required if disclosure averts an imminent health danger to the other.",
          art13MedicalSimple: "<strong>In simple terms:</strong> The rule is no disclosure of a patient's secret; by exception, marital medical matters may be disclosed to the other spouse personally only after the concerned spouse's written consent, unless disclosure averts an imminent health danger to the other spouse. The Law has other permitted cases.",
          art13MedicalRef1: "Law No. 70 of 2020",
          art13MedicalRef2: "Medical Practice, Patients' Rights and Health Facilities Law",
          art13MedicalRef3: "Text of Article 13(2)",
          ped36TrafficTitle: "Article 36(3) of the Traffic Law — Crossing on Foot? Use the Designated Place",
          ped36TrafficText: "Article 36: Without prejudice to the measures prescribed in this Law or any harsher penalty in another law, whoever commits any of the following acts shall be punished with a fine not exceeding seventy-five dinars and not less than forty-five dinars: ... 3- Pedestrians and riders of ordinary bicycles (electric or pedal) violating traffic rules.",
          ped36TrafficSimple: "<strong>In simple terms:</strong> Pedestrians and ordinary-bicycle riders violating traffic rules — including crossing outside the designated place — face a court fine of 45 to 75 dinars, without prejudice to prescribed measures or a harsher penalty elsewhere; per Ministry of Interior guidance, the reconciliation order is 20 dinars.",
          ped36TrafficRef1: "Decree-Law No. 67 of 1976, as amended by Decree-Law No. 5 of 2025",
          ped36TrafficRef2: "Traffic Law",
          ped36TrafficRef3: "Text of Article 36(3)",
          art458CivilTitle: "Article 458 of the Civil Code — Trying the Goods before Buying? Silence after the Period Is Acceptance on Its Terms",
          art458CivilText: "Article 458: Trial or tasting may be stipulated, for a known period, to accept or reject the sale. If the parties are silent on fixing the period in the contract, it is taken as the customary period. If the period expires and the buyer does not declare rejection, while able to try or taste the sold item, his silence is deemed acceptance.",
          art458CivilSimple: "<strong>In simple terms:</strong> In a sale on trial or tasting terms you may accept or reject within the agreed period, or the customary period if none was fixed; if it expires without you declaring rejection while able to try or taste the item, your silence counts as acceptance.",
          art458CivilRef1: "Decree-Law No. 67 of 1980",
          art458CivilRef2: "Civil Code",
          art458CivilRef3: "Text of Article 458",
          collectiveLabourTitle: "Articles 115, 116 and 121 of the Labour Law — Not a Union Member? The Collective Agreement May Still Cover You",
          collectiveLabourText: "Article 121: A collective labour agreement concluded by the establishment's union applies to all workers of the establishment even if they are not union members, without prejudice to Article 115 regarding terms more favourable to the worker; an agreement concluded by a federation or union with a specific employer applies only to that employer's workers. Article 116: A collective labour agreement is effective only after registration with the competent ministry and publication of its summary in the Official Gazette; the ministry may object to terms it deems contrary to law, and the parties must amend the agreement within fifteen days of receiving the objection or the registration request is deemed never made.",
          collectiveLabourSimple: "<strong>In simple terms:</strong> If the establishment's union concludes a collective agreement, it covers all the establishment's workers, members or not, subject to terms more favourable to the worker (Article 115); an agreement with a specific employer covers only his workers. It takes effect only after registration with the competent ministry and publication of its summary in the Official Gazette. General awareness, not legal consultation.",
          collectiveLabourRef1: "Law No. 6 of 2010",
          collectiveLabourRef2: "Private Sector Labour Law",
          collectiveLabourRef3: "Text of Articles 115, 116 and 121",
          penaltyRegsLabourTitle: "Article 36 of the Labour Law — Penalty Regulations Need Ministry Approval before They Apply",
          penaltyRegsLabourText: "Article 36: The employer must have the penalty regulations approved by the ministry before applying them. The ministry may amend them according to the nature of the establishment's activity or working conditions, in line with this law. The ministry must present these regulations to the competent organisation if one exists; if none exists, recourse is to the General Union to give its observations and proposals on them.",
          penaltyRegsLabourSimple: "<strong>In simple terms:</strong> The employer must obtain the ministry's approval of the penalty regulations before applying them; the ministry may amend them to comply with the law and presents them to the competent organisation or the General Union for observations. Note: this rule is in Article 36; Article 32 concerns the probation period. General awareness, not legal consultation.",
          penaltyRegsLabourRef1: "Law No. 6 of 2010",
          penaltyRegsLabourRef2: "Private Sector Labour Law",
          penaltyRegsLabourRef3: "Text of Article 36",
          cyberFraud35Title: "Article 3(5) of the Cybercrime Law — An Impersonating Account Took Your Friend's Money?",
          cyberFraud35Text: "Article 3: Imprisonment not exceeding three years and a fine of not less than three thousand dinars and not more than ten thousand dinars, or either penalty, applies to whoever: 5- obtains, through the information network or by using an information-technology means, for himself or another, money, a benefit, a document or a signature on a document, by a fraudulent method, a false name or impersonating an incorrect capacity, where that is apt to deceive the victim.",
          cyberFraud35Simple: "<strong>In simple terms:</strong> Obtaining money, a benefit, a document or a signature by technical means through fraud, a false name or impersonation that deceives the victim — such as an impersonating account asking for a transfer — is punishable by up to 3 years' imprisonment and a fine of 3,000 to 10,000 KD, or either penalty. General awareness, not legal consultation.",
          cyberFraud35Ref1: "Law No. 63 of 2015",
          cyberFraud35Ref2: "Law on Combating Information Technology Crimes",
          cyberFraud35Ref3: "Text of Article 3(5)",
          buggy33bisTitle: "Articles 33 bis(5) and 41(2) of the Traffic Law — Buggies and Motorbikes outside Their Designated Places",
          buggy33bisText: "Article 33 bis: Without prejudice to the measures in this law or any harsher penalty in another law, imprisonment exceeding one year and not exceeding three years and a fine of not more than one thousand dinars and not less than six hundred dinars, or either penalty, applies to whoever commits any of: 5- driving buggies and motorbikes outside the places designated for them. Article 41(2): Reconciliation may be accepted from whoever commits an Article 33 bis act on paying one hundred and fifty dinars, payable to the body designated by the General Traffic Department within two months of the act or of notifying the accused if the report was drawn up in his absence.",
          buggy33bisSimple: "<strong>In simple terms:</strong> Riding a buggy or motorbike outside its designated place: if reconciliation is accepted it is 150 KD; if referred to court, imprisonment of more than one year up to 3 years and a fine of 600 to 1,000 KD, or either penalty, without prejudice to measures or a harsher penalty. General awareness, not legal consultation.",
          buggy33bisRef1: "Decree-Law No. 67 of 1976, as amended by Decree-Law No. 5 of 2025",
          buggy33bisRef2: "Traffic Law",
          buggy33bisRef3: "Text of Articles 33 bis(5) and 41(2)",
          easement964Title: "Article 964 of the Civil Code — Your Neighbour Wants to Move a Passage You Have an Easement Over?",
          easement964Text: "Article 964: 1- The owner of the servient property may not do anything that diminishes the use of the easement right or makes it more burdensome. 2- However, if the originally designated place has come to increase the burden of the easement, or the easement has become an obstacle to improvements to the servient property, its owner may request moving the easement to another place on the property, or to another property owned by him or by another who accepts, provided use of the easement in its new position is as easy as it was in its previous position.",
          easement964Simple: "<strong>In simple terms:</strong> The servient owner may not diminish or complicate use of the easement; but if the original place now increases its burden or blocks improving his property, he may request moving it elsewhere on his property, or to another property of his or of another who consents, so long as use remains equally easy. General awareness, not legal consultation.",
          easement964Ref1: "Decree-Law No. 67 of 1980",
          easement964Ref2: "Civil Code",
          easement964Ref3: "Text of Article 964",
          writeAgreementTitle: "Put Your Agreement in Writing before Any Commitment",
          writeAgreementText: "Before committing to any agreement, document it in writing. An oral agreement can be forgotten or interpreted in more than one way, while a written one preserves both parties' rights and clarifies the obligations from the start. Write down: the parties, the consideration, the duration, and the termination terms.",
          writeAgreementSimple: "<strong>In simple terms:</strong> A simple reminder today may save you a long dispute tomorrow; before any commitment, write down the parties, the consideration, the duration and the termination terms, and keep a copy. General awareness, not legal advice.",
          writeAgreementRef1: "General awareness",
          writeAgreementRef2: "Al-Qanun bil-Kuwaiti",
          writeAgreementRef3: "Documenting agreements in writing",
          chequeVsBillTitle: "Articles 453 and 532 of the Commercial Code — Cheque vs Bill of Exchange: When Is Each Due?",
          chequeVsBillText: "Article 453: A bill of exchange matures in one of the following ways: (a) at sight; (b) after a set period from sight; (c) after a set period from its date; (d) on a set day. Bills with other or successive maturity dates are void. Article 532: A cheque is payable at sight and any contrary statement is deemed unwritten; if presented for payment before the day shown as its issue date, it must be paid on the day of presentation.",
          chequeVsBillSimple: "<strong>In simple terms:</strong> A cheque is payable at sight, even if presented before the date written on it. A bill of exchange matures as written on it: at sight, after a period from sight or from its date, or on a set day; read the maturity date before accepting it. General awareness, not legal advice.",
          chequeVsBillRef1: "Decree-Law No. 68 of 1980",
          chequeVsBillRef2: "Commercial Code",
          chequeVsBillRef3: "Text of Articles 453 and 532",
          art8RentTitle: "Article 8 of the Real Estate Lease Law — Landlord Delayed Repairing a Leak or Essential Fault?",
          art8RentText: "Article 8: The landlord must maintain the leased property and carry out necessary repairs during the lease, in particular works needed to maintain roofs, stairs, lifts, water pipes and sewage drainage; if he delays after being put on notice, the tenant may obtain court authorisation to carry them out and recover their cost from the rent. But if necessary-maintenance costs reach a burdensome level for the landlord, he is bound only up to the suitable limit assessed by the judge — considering the rent and the tenant's remaining period — and the tenant may either terminate the contract or bear the excess. The tenant may not prevent the landlord from urgent repairs necessary to preserve the property; if they impair use of it, the tenant may seek termination of the lease or a rent reduction.",
          art8RentSimple: "<strong>In simple terms:</strong> Necessary maintenance is on the landlord, especially roofs, stairs, lifts, water pipes and sewage. If he delays after notice, you may seek court authorisation to repair and recover the cost from the rent; do not deduct from or stop the rent yourself — deduction needs court authorisation. General awareness, not legal advice.",
          art8RentRef1: "Decree-Law No. 35 of 1978",
          art8RentRef2: "Real Estate Lease Law",
          art8RentRef3: "Text of Article 8",
          agency701Title: "Articles 701 and 702 of the Civil Code — You Appointed an Agent? Not Every Power Lets Him Sell",
          agency701Text: "Article 701: 1- A power of attorney in general words, with no specification even of the type of legal act, gives the agent authority only for acts of administration. 2- Acts of administration include leasing for no more than three years, preservation and maintenance, collecting rights and paying debts, and any act of disposition required by administration. Article 702: 1- A special power is required for every act that is not administration, in particular donations, sale, settlement, mortgage, acknowledgment and arbitration, and directing the oath and pleading before the courts. 2- A special power for a particular type of legal act is valid even if its subject is not specifically identified, unless the act is a donation.",
          agency701Simple: "<strong>In simple terms:</strong> A general power in general words covers administration only — such as leasing up to three years, preservation, maintenance, collecting rights and paying debts — while sale, mortgage, gift and settlement need a special power naming them. Define the powers in writing, name every act you want expressly, and set a duration. General awareness, not legal advice.",
          agency701Ref1: "Decree-Law No. 67 of 1980",
          agency701Ref2: "Civil Code",
          agency701Ref3: "Text of Articles 701 and 702",
          installment136Title: "Articles 136–139 of the Commercial Code — Bought on Instalments and Fell Behind?",
          installment136Text: "Article 136: In an instalment sale, if the buyer fails to pay one agreed instalment, the sale may not be rescinded if it appears he has performed the greater part of his obligations. Article 137: If the seller retains ownership of the sold movable until all instalments are paid, the buyer acquires ownership on paying the last instalment, and bears the risk of the item's loss from delivery. Article 138: The buyer may not dispose of the item before paying all instalments unless the seller agrees in writing; a disposition in breach is not effective against the seller if the third party knew at the time that the price was not fully paid. Article 139: If the buyer disposes of the item before paying all instalments without the seller's consent, the seller may demand immediate payment of the remaining instalments.",
          installment136Simple: "<strong>In simple terms:</strong> If you have performed the greater part of your obligations, the sale cannot be rescinded for missing one instalment. If the seller retained ownership until the end, ownership passes with the last instalment, and you cannot dispose of the item before then without his written consent; disposing without it lets him demand the rest at once. Read the contract and keep every instalment receipt. General awareness, not legal advice.",
          installment136Ref1: "Decree-Law No. 68 of 1980",
          installment136Ref2: "Commercial Code",
          installment136Ref3: "Text of Articles 136–139",
          transferProofTitle: "Articles 1 and 21 of the Evidence Law and Article 3 of the Electronic Transactions Law — Transferred Money? Keep the Proof",
          transferProofText: "Article 1 of the Evidence Law: The creditor must prove the obligation and the debtor must prove discharge from it. Article 21 of the Evidence Law: The creditor's annotation in his own hand on the debt instrument, unsigned, indicating the debtor's discharge is evidence against him until the contrary is proved; likewise an annotation not in his hand or signed, so long as the instrument never left his possession; and likewise if the creditor writes, unsigned, what indicates discharge on another original copy or a clearance in the debtor's hands. Article 3 of the Electronic Transactions Law (replaced by Decree-Law No. 148 of 2025): Electronic records, documents, messages, transactions and signatures in civil, commercial and administrative dealings produce the same legal effects as paper documents and written signatures, and all elements required for concluding the disposition or arranging any other legal effect are deemed fulfilled, including registration or publicity if the competent body creates an electronic register for entering data or transactions under that Law's provisions and controls, without prejudice to any other law.",
          transferProofSimple: "<strong>In simple terms:</strong> A bank statement proves the money moved, not why: loan, gift, or repayment? Transfer through the bank, write the reason in the statement field, and keep the transfer notice and any message confirming the amount and repayment date. If you repaid a debt, ask for a written clearance or the creditor's handwritten annotation on the instrument showing your discharge. General awareness, not legal advice.",
          transferProofRef1: "Decree-Law No. 39 of 1980 and Law No. 20 of 2014",
          transferProofRef2: "Evidence Law and Electronic Transactions Law",
          transferProofRef3: "Text of Articles 1, 21 and 3",
          art19ConsumerTitle: "Article 19 of the Consumer Protection Law — Ordering from an Online Store? Know Who the Seller Is",
          art19ConsumerText: "Article 19: The provider must place on all correspondence, documents and instruments issued by him in dealing or contracting with the consumer, including electronic instruments and documents, the data identifying him, in particular his registration data in the register for his activity and his trademark if any.",
          art19ConsumerSimple: "<strong>In simple terms:</strong> An account name alone does not always show who you are dealing with; the Law requires the provider to put identifying data on his correspondence and documents, including electronic ones, in particular his activity-register data and trademark if any. Before paying, ask for a document showing the provider's data and keep a copy. General awareness, not legal advice.",
          art19ConsumerRef1: "Law No. 39 of 2014",
          art19ConsumerRef2: "Consumer Protection Law",
          art19ConsumerRef3: "Text of Article 19",
          domestic4Title: "Article 4 of the Domestic Workers Law and Article 17 of Its Regulation — Asked the Domestic Worker for Money to Employ Him?",
          domestic4Text: "Article 4 of the Law: The licensee, his employees and collaborators inside and outside Kuwait are prohibited from taking any sums from the domestic worker or equivalent in return for employing him with the employer or keeping him there, directly or indirectly; if proved at any stage of employment, the licensee is punished under the Penal Code for extortion and illicit gain, and may not use the recruitment office as workers' housing. Article 17 of the Executive Regulation: The licensee, his employees and collaborators — inside or outside Kuwait — are prohibited from taking any sums from the domestic worker, directly or indirectly, in return for recruiting him or keeping him with the employer.",
          domestic4Simple: "<strong>In simple terms:</strong> A licensed recruitment office, its staff and collaborators inside and outside Kuwait may not take any sum from the domestic worker for employing or keeping him with the employer, directly or through an intermediary. If money is asked for that reason, keep the messages and any receipt. General awareness, not legal advice.",
          domestic4Ref1: "Law No. 68 of 2015 and Decision No. 22 of 2022",
          domestic4Ref2: "Domestic Workers Law and Its Executive Regulation",
          domestic4Ref3: "Text of Articles 4 and 17",
          disability20Title: "Articles 1(6) and 20 of the Disability Rights Law — Building Accessibility Starts with Design",
          disability20Text: "Article 1(6): Universal design: buildings, installations and public facilities and private-use installations, as well as products, programmes and services, are designed to suit use by persons with disabilities. Article 20: Governmental and private bodies, when creating public-use facilities and buildings, must observe the universal design referred to in Article 1 of this Law.",
          disability20Simple: "<strong>In simple terms:</strong> When a governmental or private body creates a building or facility for public use, the Law requires it to observe universal design — designing the place from the start to suit use by persons with disabilities. General awareness, not legal advice.",
          disability20Ref1: "Law No. 8 of 2010",
          disability20Ref2: "Rights of Persons with Disabilities Law",
          disability20Ref3: "Text of Articles 1(6) and 20",
          art243CivilTitle: "Article 243 of the Civil Code — If an Animal Escapes and Causes Harm, Who Is Liable?",
          art243CivilText: "Article 243: 1- Whoever has custody of a thing requiring special care to prevent harm from it must compensate the harm it causes, unless he proves the harm occurred due to an extraneous cause: force majeure, a sudden incident, the injured person's act, or a third party's act. 2- Things requiring special care include cars, aircraft and other vehicles, mechanical machines, ships, weapons, electrical wires and equipment, animals, buildings, and anything else dangerous by nature or position. 3- Custody of an animal remains with the custodian even if the animal strays or escapes, until another controls it for his own account.",
          art243CivilSimple: "<strong>In simple terms:</strong> An animal escaping does not end the custodian's custody; it remains his until another controls it for his own account, and if the animal causes harm the custodian compensates unless he proves an extraneous cause such as force majeure or the injured person's or a third party's act. What matters is who had custody, not merely the owner's name. General awareness, not legal advice.",
          art243CivilRef1: "Decree-Law No. 67 of 1980",
          art243CivilRef2: "Civil Code",
          art243CivilRef3: "Text of Article 243",
          art33LabourTitle: "Article 33 of the Labour Law — Working for a Subcontractor? When Do Your Rights Equal the Original Employer's Workers?",
          art33LabourText: "Article 33: If the employer entrusts another with performing work of his, or part of it, by subcontract, in the same working conditions, the subcontractor must equalise his workers with the original employer's workers in all rights, and each is jointly liable with the other for that.",
          art33LabourSimple: "<strong>In simple terms:</strong> If the employer subcontracts work or part of it and working conditions are the same, the subcontractor must equalise his workers with the original employer's workers in all rights, and both are jointly liable. A subcontract alone is not enough; the Law requires the same working conditions. General awareness, not legal advice.",
          art33LabourRef1: "Law No. 6 of 2010",
          art33LabourRef2: "Labour Law (Private Sector)",
          art33LabourRef3: "Text of Article 33",
          consumerReg53Title: "Article 53(6) and (10) of the Consumer Protection Executive Regulation — Agent Replaced a Part during Maintenance? You May See It before Paying",
          consumerReg53Text: "Article 53: When providing periodic maintenance services for a product under warranty, the agent must: ... 6- Provide a statement of the estimated maintenance cost at any time at the consumer's request. ... 10- Keep the replaced spare parts and present them to the consumer before payment of the due fees; the consumer may waive them to the agent for disposal by suitable means.",
          consumerReg53Simple: "<strong>In simple terms:</strong> If the agent services a product under warranty, he must keep the replaced parts and present them to you before you pay the due fees; if you do not want them, you may waive them to the agent for suitable disposal. You may also ask him for a statement of the estimated maintenance cost. General awareness, not legal advice.",
          consumerReg53Ref1: "Decision No. 27 of 2015",
          consumerReg53Ref2: "Executive Regulation of Consumer Protection Law No. 39 of 2014",
          consumerReg53Ref3: "Text of Article 53(6) and (10)",
          art858CivilTitle: "Article 858 of the Civil Code — Shared Lift Needs Maintenance? How Is the Cost Divided?",
          art858CivilText: "Article 858: 1- Expenses of preserving, maintaining, managing and renewing common parts are borne by all owners, each in proportion to his share in those parts. 2- However, expenses of common services concerning some owners, or whose benefit clearly varies, are divided in proportion to the benefit accruing to each floor or flat. 3- All unless otherwise agreed.",
          art858CivilSimple: "<strong>In simple terms:</strong> If the lift is a common part, preservation, maintenance, management and renewal expenses are divided by each owner's share — not necessarily equally. A common service concerning some owners, or clearly varying in benefit, is divided by the benefit to each floor or flat, unless the owners agree otherwise. General awareness, not legal advice.",
          art858CivilRef1: "Decree-Law No. 67 of 1980",
          art858CivilRef2: "Civil Code",
          art858CivilRef3: "Text of Article 858",
          art477CivilTitle: "Article 477 of the Civil Code — Who Bears Delivery Expenses, Seller or Buyer?",
          art477CivilText: "Article 477: Delivery expenses are on the seller unless agreement or custom provides otherwise.",
          art477CivilSimple: "<strong>In simple terms:</strong> The rule is that delivery expenses are on the seller, but if seller and buyer agree otherwise, or custom so provides, the agreement or custom applies as the case may be; delivery fees are not prohibited in themselves if you agreed the buyer bears them. General awareness, not legal advice.",
          art477CivilRef1: "Decree-Law No. 67 of 1980",
          art477CivilRef2: "Civil Code",
          art477CivilRef3: "Text of Article 477",
          art22EvidenceTitle: "Article 22 of the Evidence Law — The Document You Need for the Case Is with Your Opponent?",
          art22EvidenceText: "Article 22: A party may in the following cases request compelling his opponent to produce any document relevant to the case in his possession: (a) if the law permits demanding its production or delivery; (b) if it is common between him and his opponent, a document being common in particular if it is for both parties' benefit or evidences their mutual obligations and rights; (c) if his opponent relied on it at any stage of the case. The request must state the document's descriptions and contents in detail, the fact to be proved by it, the indications and circumstances supporting its being in the opponent's possession, and the ground for compelling production.",
          art22EvidenceSimple: "<strong>In simple terms:</strong> You may ask the court to compel your opponent to produce a document he holds that helps the case if the law permits demanding it, it is common between you, or he relied on it at any stage. Specify its descriptions and contents, the fact you want to prove, what shows he holds it, and why he must produce it; his merely holding it is not enough. General awareness, not legal advice.",
          art22EvidenceRef1: "Decree-Law No. 39 of 1980",
          art22EvidenceRef2: "Evidence Law in Civil and Commercial Matters",
          art22EvidenceRef3: "Text of Article 22",
          art12ProcTitle: "Article 12 of the Civil Procedure Law — Electronic Judicial Service: Sending or Proof of Receipt?",
          art12ProcText: "Article 12 (as amended by Law No. 9 of 2020): Electronic service produces its effects from the time the person served is proved to have received it, as extractable later from the competent authority charged with executing it; data issued by electronic systems counts as the original where the law requires acting on the original document, and absence of the recipient's signature does not cause nullity. Paper service produces its effects from delivery of the copy to the person served, or his refusal to receive it or sign the original for receipt, provided the procedures in Article 9(4) were followed.",
          art12ProcSimple: "<strong>In simple terms:</strong> In civil and commercial procedure, electronic service takes effect when the person served is proved to have received it, and proof of receipt is extracted from the authority charged with executing service; merely sending it is not the same as proving receipt. General awareness, not legal advice.",
          art12ProcRef1: "Decree-Law No. 38 of 1980, as amended by Law No. 9 of 2020",
          art12ProcRef2: "Civil and Commercial Procedure Law",
          art12ProcRef3: "Text of Article 12",
          info8Title: "Article 8 of the Right to Access Information Law — Filed an Information Request? When Must They Reply?",
          info8Text: "Article 8: The competent employee — after referral to the head of the entity or his delegate — must reply to the applicant within ten working days of receiving the request; this period may be extended by an equal period or more if the request includes a large amount of information or access requires consulting another entity, provided the applicant is notified, and the total of these periods shall not in any case exceed three months.",
          info8Simple: "<strong>In simple terms:</strong> The rule is a reply within 10 working days of receipt; the period may be extended if you requested much information or access needs consulting another entity, with notice to you, up to 3 months in total. And not every reply means approval. General awareness, not legal advice.",
          info8Ref1: "Law No. 12 of 2020",
          info8Ref2: "Right to Access Information Law",
          info8Ref3: "Text of Article 8",
          competition5Title: "Article 5(a) of the Competition Protection Law — Two Competing Shops Agreed to Fix the Price?",
          competition5Text: "Article 5: Persons are prohibited from any agreements or acts linked to horizontal relations as follows: (a) fixing prices of the products dealt in, directly or indirectly, by raising, lowering or stabilising them, or imposing restrictive commercial terms on selling or distributing goods or supplying a service, or in any other form contrary to the market mechanism.",
          competition5Simple: "<strong>In simple terms:</strong> The Competition Protection Law prohibits competitors agreeing to fix the prices of products they deal in, by raising, lowering or stabilising them, directly or indirectly. Mere similarity of prices is not itself an agreement; the rule concerns their agreement or joint practice to set the price. General awareness, not legal advice.",
          competition5Ref1: "Law No. 72 of 2020",
          competition5Ref2: "Competition Protection Law",
          competition5Ref3: "Text of Article 5(a)",
          copyright31Title: "Article 31, Second, of the Copyright Law — Want to Quote a Paragraph from a Book? Citing the Source Alone Is Not Enough",
          copyright31Text: "Article 31: Without prejudice to the author's moral and financial rights under this Law, others may use the work in certain special cases without the copyright holder's permission and without compensation, provided the use does not conflict with normal exploitation of the work or unjustifiably harm the holder's legitimate interests, mentioning the source and author's name whenever possible. Lawful use includes in particular: ... Second: quoting passages from that work in another work, provided the quotation accords with current practice, is not substantial, is to the extent justified by the intended purpose, and the source and author's name are mentioned; this applies to press summaries taken from newspapers and periodicals.",
          copyright31Simple: "<strong>In simple terms:</strong> Quoting passages in another work is allowed if it accords with practice, is not substantial, is limited to what the purpose justifies, mentions source and author, and does not conflict with normal exploitation or unjustifiably harm the holder's legitimate interests; citing the source is not an open licence to copy the book or a substantial part. General awareness, not legal advice.",
          copyright31Ref1: "Law No. 75 of 2019",
          copyright31Ref2: "Copyright and Related Rights Law",
          copyright31Ref3: "Text of Article 31, Second",
          art218PenalTitle: "Article 218 of the Penal Code — Found a Lost Wallet? It Does Not Become Yours",
          art218PenalText: "Article 218: Whoever picks up a lost thing with the intention of owning it is deemed a thief, whether that intention existed at the time of picking it up or afterwards.",
          art218PenalSimple: "<strong>In simple terms:</strong> The Law distinguishes picking up a lost thing from picking it up intending to own it; whoever picks up a lost thing intending it to become his is deemed a thief, whether the intention existed at pickup or formed later. Picking up a wallet to return it is not theft by itself, but deciding later to keep it does not change the rule. General awareness, not legal advice.",
          art218PenalRef1: "Law No. 16 of 1960",
          art218PenalRef2: "Penal Code",
          art218PenalRef3: "Text of Article 218",
          art51LabourTitle: "Article 51 of the Labour Law — Private-Sector Monthly-Paid Worker? How Is Your End-of-Service Gratuity Calculated?",
          art51LabourText: "Article 51: The worker is entitled to an end-of-service gratuity as follows: ... (b) fifteen days' wage for each of the first five years and one month's wage for each following year, the total not exceeding one and a half years' wage, for workers paid monthly. The worker is entitled to gratuity for fractions of a year in proportion to time worked, and debts or loans owed by the worker are deducted from the gratuity due.",
          art51LabourSimple: "<strong>In simple terms:</strong> If your wage is monthly, your gratuity is 15 days' wage for each of the first five years and a full month's wage for each year after, capped at one and a half years' wage. Fractions of a year count in proportion to time worked, so extra months are not lost. General awareness, not legal advice.",
          art51LabourRef1: "Law No. 6 of 2010",
          art51LabourRef2: "Labour Law (Private Sector)",
          art51LabourRef3: "Text of Article 51(b)",
          rentExpiry1926Title: "Articles 19, 20 and 26bis(b) of the Real Estate Lease Law — Your Home Lease Term Ended? Expiry Alone Is Not Enough for Eviction",
          rentExpiry1926Text: "Article 19: The lease ends on expiry of the term set in the contract. Article 20: By exception to Article 19, the landlord may not request — even on expiry of the lease term — eviction from the leased property, except vacant land, other than for one of the grounds stated in this Article. Article 26bis(b): In properties leased for housing, the landlord may terminate the lease after five years from the contract date unless the parties agreed a longer period, and the contract extends for the landlord for a similar period or periods, but on the terms the parties agree, unless the landlord notifies the tenant of his wish to vacate the property at least three months before the end of the last year, notification of eviction being through the service officer, all without prejudice to the landlord's right to request eviction for the grounds in Article 20 of this Law; if the parties do not agree new terms and the tenant remains using the leased property with the landlord's knowledge and without his objection, the contract extends for the landlord for another five years on the same terms, without preventing application of Article 11 of this Law.",
          rentExpiry1926Simple: "<strong>In simple terms:</strong> Expiry of a home lease alone is not enough for eviction, and the Article 20 eviction grounds remain. But for housing, the landlord may terminate after five years from the contract date, unless you agreed longer, by notification through the service officer at least three months before the end of the last year. If he did not notify you, you agreed no new terms, and you stayed using the home with his knowledge and without objection, the contract extends another five years on the same terms; this does not mean eviction is barred for any reason before five years — the Article 20 grounds remain. General awareness, not legal advice.",
          rentExpiry1926Ref1: "Decree-Law No. 35 of 1978",
          rentExpiry1926Ref2: "Real Estate Lease Law",
          rentExpiry1926Ref3: "Text of Articles 19, 20 and 26bis(b)",
          art10ConsumerTitle: "Article 10 of the Consumer Protection Law — Bought Something and Changed Your Mind? You Have 14 Days to Return It",
          art10ConsumerText: "Article 10: Without prejudice to any better legal or agreed guarantees or terms for the consumer, and except for shorter periods the Committee sets given the nature of the good, the consumer may, within fourteen days of receiving any good, exchange it or return it and recover its value without any additional cost, provided the good is in the same condition as at purchase. In all cases providers' and suppliers' liability in this regard is joint, the Executive Regulation setting return controls. This text does not apply to quickly perishable consumer goods, unless their spoilage or expiry for human consumption at the purchase date is proved. The first paragraph also applies where the consumer received a defective or deficient service, according to the nature of the service, its contract terms and prevailing commercial custom; the service provider must then refund its price, or the amount making up the deficiency, or provide it again. Any dispute over a defect in the good, its conformity to specifications or the contracted purpose, or a defect or deficiency in the service, is referred to the Committee for a binding decision, the Executive Regulation stating the procedures for applying this Article.",
          art10ConsumerSimple: "<strong>In simple terms:</strong> Within 14 days of receiving the good you may exchange or return it and recover its value with no additional cost, provided it is in the same condition as at purchase. The exception: quickly perishable goods, to which the rule does not apply unless spoilage or expiry at purchase is proved. Keep the invoice and delivery date. General awareness, not legal advice.",
          art10ConsumerRef1: "Law No. 39 of 2014",
          art10ConsumerRef2: "Consumer Protection Law",
          art10ConsumerRef3: "Text of Article 10",
          art24LabourTitle: "Article 24 of the Labour Law — Maternity Leave: How Long Is It?",
          art24LabourText: "Article 24: A pregnant working woman is entitled to paid leave, not counted against her other leave, of seventy days for childbirth, provided childbirth occurs during it. After maternity leave ends, the employer may, at her request, grant her unpaid leave of no more than four months for childcare. The employer may not terminate the worker's service during that leave or her absence due to illness proved by medical certificate to result from pregnancy or childbirth.",
          art24LabourSimple: "<strong>In simple terms:</strong> A pregnant working woman is entitled to 70 days' paid maternity leave, not counted against her other leave, provided childbirth occurs during it. Afterwards the employer may, at her request, grant unpaid leave of up to four months for childcare. Her service may not be terminated during maternity leave or absence due to illness medically certified as resulting from pregnancy or childbirth. General awareness, not legal advice.",
          art24LabourRef1: "Law No. 6 of 2010",
          art24LabourRef2: "Labour Law (Private Sector)",
          art24LabourRef3: "Text of Article 24",
          custody189194Title: "Articles 189, 190 and 194 of the Personal Status Law — After Separation, Who Has Priority for Custody of the Child?",
          custody189194Text: "Article 189: (a) Custody belongs to the mother, then her mother however high, then the maternal aunt, then the mother's maternal aunt, then the mother's paternal aunt, then the paternal grandmother, then the father, then the sister, then the paternal aunt, then the father's paternal aunt, then the father's maternal aunt, then the brother's daughter, then the sister's daughter, full kin first, then maternal, then paternal, in all. (b) If none of these is entitled, custody passes to the chosen guardian, then the brother, then the agnatic grandfather, then the uterine grandfather, then the brother's son, then the paternal uncle, then his son, full first, then maternal, then paternal, where possible. (c) If those entitled are equal, the judge chooses the most suitable for the child. Article 190: (a) The person entitled to custody must be of age, sane, trustworthy, and able to raise the child and safeguard him in health and morals. (b) A male custodian must be a mahram to a female child and have a woman suitable for custody with him. Article 194: Women's custody of a boy ends at puberty, and of a girl at her marriage and the husband's consummation with her.",
          custody189194Simple: "<strong>In simple terms:</strong> The Law orders those entitled to custody, starting with the mother, then the mother's mother however high, then the maternal aunt, with the father after the paternal grandmother, provided custody conditions such as trustworthiness and ability to raise and safeguard the child in health and morals are met. If those entitled are equal, the judge chooses the most suitable. Women's custody of a boy ends at puberty, and of a girl at her marriage and consummation. General awareness, not legal advice.",
          custody189194Ref1: "Law No. 51 of 1984",
          custody189194Ref2: "Personal Status Law",
          custody189194Ref3: "Text of Articles 189, 190 and 194",
          art4AdminTitle: "Article 4 of Decree-Law No. 20 of 1981 — Administration Silent or Refusing? Challengeable as an Administrative Decision?",
          art4AdminText: "Article 4: Admission of the requests in items Second, Third, Fourth and Fifth of Article One requires the challenge to be based on one of the following grounds: (a) lack of jurisdiction; (b) a defect in form; (c) violation of laws and regulations or error in interpreting or applying them; (d) abuse of power. Refusal by administrative authorities, or their abstention from taking a decision they were bound to take under laws and regulations, is deemed an administrative decision.",
          art4AdminSimple: "<strong>In simple terms:</strong> An administrative body's refusal, or abstention from taking a decision it was bound to take under laws and regulations, counts as an administrative decision and may be challenged for annulment before the Administrative Division if a ground exists: lack of jurisdiction, defect in form, violation of laws and regulations or error in interpreting or applying them, or abuse of power. Mind the annulment-action and grievance time limits in Article 7. General awareness, not legal advice.",
          art4AdminRef1: "Decree-Law No. 20 of 1981",
          art4AdminRef2: "Establishing a Division of the Court of First Instance for Administrative Disputes",
          art4AdminRef3: "Text of Article 4",
          tadlis151Title: "Articles 151, 152 and 153 of the Civil Code — Tricked into a Contract? When May You Seek Annulment for Fraud?",
          tadlis151Text: "Article 151: Annulment of a contract for fraud may be sought by one whose consent resulted from stratagems directed at him to deceive him and thereby induce him to contract, if he proves he would not have accepted the contract, as he accepted it, but for being deceived by those stratagems, subject to Articles 153 and 154. Article 152: Stratagems constituting fraud include lying in giving information on the facts and circumstances of contracting, or remaining silent about them, where that breaches a duty of honesty or frankness imposed by law, agreement, the nature of the transaction, or the special trust that circumstances entitle the deceived party to place in the deceiver. Article 153: 1- Annulment for fraud requires the stratagems to have come from the other contracting party, his representative, one of his followers, a person he used as intermediary in concluding the contract, or a person for whose benefit the contract is concluded. 2- If the stratagems came from a third party, the deceived party may not invoke annulment unless the other contracting party, at conclusion, knew of them or could have known of them.",
          tadlis151Simple: "<strong>In simple terms:</strong> Fraud is not mere sales talk; there must be stratagems meant to deceive you into contracting, and you must prove you would not have accepted the contract as you did but for the deception. Lying about, or concealing, contracting information may be fraud where it breaches a duty of honesty or frankness imposed by law, agreement, the nature of the transaction, or special trust. The stratagems must come from the other party, his representative, followers, intermediary, or beneficiary, or the other party must know or be able to know of a third party's stratagems. General awareness, not legal advice.",
          tadlis151Ref1: "Decree-Law No. 67 of 1980",
          tadlis151Ref2: "Civil Code",
          tadlis151Ref3: "Text of Articles 151, 152 and 153",
          art88LabourTitle: "Article 88 of the Labour Law — Who Insures You at Work?",
          art88LabourText: "Article 88: Subject to the Social Insurance Law, the employer must insure his workers with insurance companies against work injuries and occupational diseases.",
          art88LabourSimple: "<strong>In simple terms:</strong> If you work in the private sector, the employer must insure his workers with insurance companies against work injuries and occupational diseases, subject to the Social Insurance Law. General awareness, not legal advice.",
          art88LabourRef1: "Law No. 6 of 2010",
          art88LabourRef2: "Labour Law (Private Sector)",
          art88LabourRef3: "Text of Article 88",
          art135LabourTitle: "Article 135 of the Labour Law — A Machine Threatening Workers' Safety? Who Can Stop Its Use?",
          art135LabourText: "Article 135: Where the employer violates Articles 83, 84 and 86 of this Law and decisions issued under it in a manner threatening environmental pollution, public health, or workers' health or safety, the competent inspection officials may draw up a report of the violation and submit it to the competent Minister, who may, in coordination with the competent bodies, decide to close the premises wholly or partly or stop the use of a specific machine or machines until the violation is remedied.",
          art135LabourSimple: "<strong>In simple terms:</strong> If the employer violates Articles 83, 84 or 86 and their implementing decisions in a way threatening the environment, public health, or workers' health or safety, labour inspectors report the violation to the competent Minister, who may, with the competent bodies, close the premises wholly or partly or stop a specific machine or machines until the violation is remedied; the stop lasts until remedy, and is not by itself a final penalty. General awareness, not legal advice.",
          art135LabourRef1: "Law No. 6 of 2010",
          art135LabourRef2: "Labour Law (Private Sector)",
          art135LabourRef3: "Text of Article 135",
          passenger33bis8Title: "Articles 33bis(8) and 41(2) of the Traffic Law — Carrying Passengers for a Fare without a Permit? A Serious Violation",
          passenger33bis8Text: "Article 33bis: Without prejudice to the measures in this Law or any harsher penalty in another law, imprisonment for more than one year and not more than three years and a fine of not more than one thousand dinars and not less than six hundred dinars, or either penalty, applies to whoever commits any of the following acts: ... 8- Using a motor vehicle to carry passengers for a fare without a permit. ... The court may, of its own motion or at the Ministry of Interior's request, order confiscation of the motor vehicle for the Ministry of Interior if it convicts a person of any act in this Article, without prejudice to the Penal Code or a bona fide third party. Article 41(2): Reconciliation may be accepted from a person committing an act under Article 33bis on payment of one hundred and fifty dinars, payable to the body the General Traffic Department specifies within two months of the act or of notifying the accused if the report was drawn up in his absence; reconciliation may be refused if the violator committed more than one serious violation under Articles 33 (except item 3), 33bis (except item 10) and 43, or his violations are multiple.",
          passenger33bis8Simple: "<strong>In simple terms:</strong> Using a motor vehicle to carry passengers for a fare without a permit is a serious violation: if reconciliation is accepted it is 150 dinars, and reconciliation is not automatic and may be refused in cases including multiple serious violations. In court: imprisonment of more than one year up to 3 years and a fine of 600 to 1,000 dinars, or either penalty, without prejudice to Traffic Law measures or a harsher penalty in another law, and the court may confiscate the vehicle on conviction. General awareness, not legal advice.",
          passenger33bis8Ref1: "Decree-Law No. 67 of 1976, as amended by Decree-Law No. 5 of 2025",
          passenger33bis8Ref2: "Traffic Law",
          passenger33bis8Ref3: "Text of Articles 33bis(8) and 41(2)",
          fraud3_11Title: "Articles 3 and 11 of the Anti-Commercial Fraud Law — Took It off the Shelf but Left It in the Warehouse? Withdrawal Covers Warehouses",
          fraud3_11Text: "Article 3: The supplier must withdraw adulterated or spoiled goods from markets and warehouses, notify the competent authority, and announce it by appropriate means; the competent authority may withdraw adulterated and spoiled goods and dispose of or destroy them at the supplier's expense, without prejudice to the penalty against him, the Executive Regulation specifying the necessary procedures, controls and periods. Article 11 (replaced by Decree-Law No. 93 of 2026): Imprisonment for not more than two years and a fine of not less than 5,000 Saudi riyals or equivalent in GCC currencies and not more than 1,000,000 Saudi riyals or equivalent in GCC currencies, or either penalty, applies to whoever violates Articles 2, 3 and 5, and items (a) and (b) of Article 8 of this Law (Regulation). The Kuwaiti dinar is equated to the Saudi riyal at the exchange rate announced by the Central Bank on the day of judgment.",
          fraud3_11Simple: "<strong>In simple terms:</strong> Withdrawing adulterated or spoiled goods is not limited to the shelf; Article 3 requires the supplier to withdraw them from markets and warehouses, notify the competent authority and announce it appropriately, and the authority may withdraw and dispose of or destroy the goods at the supplier's expense, without prejudice to the penalty. Violating Article 3 falls under Article 11 as amended by Decree-Law No. 93 of 2026: imprisonment up to two years and a fine of 5,000 to 1,000,000 Saudi riyals or equivalent, or either penalty, the dinar equivalent calculated at the Central Bank's announced rate on judgment day. General awareness, not legal advice.",
          fraud3_11Ref1: "Law No. 20 of 2019, as amended by Decree-Law No. 93 of 2026",
          fraud3_11Ref2: "Unified Law (Regulation) on Combating Commercial Fraud of the GCC States",
          fraud3_11Ref3: "Text of Articles 3 and 11",
          art14MedicineTitle: "Article 14 of the Medical Practice Law — An Emergency and the Doctor Is Not of the Same Specialty?",
          art14MedicineText: "Article 14: A physician may not refrain from treating or assisting any patient or injured person, and providing the care he may need, unless his condition is entirely outside the physician's specialty or the physician has serious and reasonable grounds and justifications for refraining, except in emergency cases, where the physician must provide the necessary medical assistance and first aid to the patient or injured person unless he is sure that specialist physicians able to provide the medical service and healthcare the patient or injured person needs are present and following the case.",
          art14MedicineSimple: "<strong>In simple terms:</strong> In emergencies the physician must provide the necessary medical assistance and first aid, unless sure that specialist physicians able to provide the required care are present and following the case; outside emergencies he may not refrain from treatment or assistance unless the condition is entirely outside his specialty or he has serious and reasonable grounds. General awareness, not legal advice.",
          art14MedicineRef1: "Law No. 70 of 2020",
          art14MedicineRef2: "Law on the Practice of Medicine and Allied Professions, Patients' Rights and Health Facilities",
          art14MedicineRef3: "Text of Article 14",
          art509CivilTitle: "Article 509 of the Civil Code — Someone Sold You Something He Does Not Own?",
          art509CivilText: "Article 509: If a person sells another's property, ownership does not pass to the buyer unless it devolves to the seller or the owner ratifies the sale.",
          art509CivilSimple: "<strong>In simple terms:</strong> If a person sells another's property, the sale alone does not transfer ownership to the buyer; Article 509 excepts two cases: ownership later devolving to the seller, or the owner ratifying the sale. Before paying, verify the seller's ownership, and the owner's ratification if he is not the seller. General awareness, not legal advice.",
          art509CivilRef1: "Decree-Law No. 67 of 1980",
          art509CivilRef2: "Civil Code",
          art509CivilRef3: "Text of Article 509",
          alimony78Title: "Article 78 of the Personal Status Law — Your Maintenance Is Years Late? A Claim Beyond Two Years Is Not Heard",
          alimony78Text: "Article 78: (a) A wife's maintenance, from the date the husband refrains from spending though it is due, is a debt upon him not dependent on judgment or agreement, and lapses only by payment or release, subject to the following paragraph. (b) A claim for it is not heard for a preceding period exceeding two years ending on the date the action is filed, unless it was fixed by agreement. (c) If the husband does not admit that agreement, it is proved only in writing.",
          alimony78Simple: "<strong>In simple terms:</strong> A wife's maintenance from the date the husband withholds it though due is a debt that lapses only by payment or release, but a claim is not heard for more than the two years preceding the filing date, unless the maintenance was fixed by agreement — and an agreement the husband denies is proved only in writing. Put any agreed amount in writing, and do not delay filing. General awareness, not legal advice.",
          alimony78Ref1: "Law No. 51 of 1984",
          alimony78Ref2: "Personal Status Law",
          alimony78Ref3: "Text of Article 78",
          defence3236Title: "Articles 32, 33 and 36 of the Penal Code — You Defended Yourself? Lawful Defence Has Conditions",
          defence3236Text: "Article 32: There is no crime if the act is committed in defence of the actor's person or property, or in defence of another's person or property. Article 33: A state of lawful defence arises only if the danger threatening person or property is imminent and cannot be averted by resorting in good time to the protection of the public authorities. Article 36: If a person in good faith exceeds the limits of lawful defence by using force greater than an ordinary person in his circumstances would use, without intending harm graver than the defence requires, the judge may, if the act is a felony, deem him excused and sentence him to the misdemeanour penalty instead of the prescribed penalty.",
          defence3236Simple: "<strong>In simple terms:</strong> Defending yourself, your property, or another person or their property is no crime, but lawful defence arises only where the danger is imminent and cannot be averted by timely recourse to the public authorities. Exceeding its limits in good faith may be excused by the judge in a felony, with a misdemeanour penalty instead. If you can move away or call the police, do so, and document what happened. General awareness, not legal advice.",
          defence3236Ref1: "Law No. 16 of 1960",
          defence3236Ref2: "Penal Code",
          defence3236Ref3: "Text of Articles 32, 33 and 36",
          domestic1427Title: "Articles 14 and 27 of the Residence Law — A Domestic Worker Left? Do Not Miss the Report Deadline",
          domestic1427Text: "Article 14(2): The employer must notify the competent authority at the Ministry of Interior that the domestic worker, or one in his position, has left his work, within two weeks of leaving. Article 27(1): Whoever violates Articles (6), (14(2)), (15(4)) or (16) of this Decree-Law is punished with a fine of no less than six hundred dinars and no more than two thousand dinars.",
          domestic1427Simple: "<strong>In simple terms:</strong> If a domestic worker leaves, the employer must notify the competent Ministry of Interior authority within two weeks of the leaving; delay or failure to notify carries a fine of 600 to 2,000 dinars under Article 27. General awareness, not legal advice.",
          domestic1427Ref1: "Decree-Law No. 114 of 2024",
          domestic1427Ref2: "Residence of Foreigners Law",
          domestic1427Ref3: "Text of Articles 14 and 27",
          art25LabourTitle: "Article 25 of the Labour Law — Two Breastfeeding Hours and a Workplace Nursery",
          art25LabourText: "Article 25: A working woman must be granted two hours for breastfeeding during work in accordance with the conditions and arrangements set by ministerial decision, and the employer must establish nurseries for children under 4 years of age in work centres where the number of female workers exceeds 50 or the number of workers exceeds 200.",
          art25LabourSimple: "<strong>In simple terms:</strong> In the private sector, a working woman is granted two breastfeeding hours during work under the conditions set by ministerial decision. The employer must establish nurseries for children under 4 in work centres with more than 50 female workers or more than 200 workers in total. General awareness, not legal advice.",
          art25LabourRef1: "Law No. 6 of 2010",
          art25LabourRef2: "Private Sector Labour Law",
          art25LabourRef3: "Text of Article 25",
          art82LabourTitle: "Article 82 of the Labour Law — Working Hours and Rest Must Be Posted Visibly",
          art82LabourText: "Article 82: The employer must post in a visible place at the workplace a regulation approved by the competent labour department containing, in particular, daily working hours, the rest period within them, weekly rest and official holidays.",
          art82LabourSimple: "<strong>In simple terms:</strong> In the private sector, the employer must post visibly at the workplace an approved regulation stating in particular daily working hours, the rest period within them, weekly rest and official holidays — so your hours and break are in the posted regulation. General awareness, not legal advice.",
          art82LabourRef1: "Law No. 6 of 2010",
          art82LabourRef2: "Private Sector Labour Law",
          art82LabourRef3: "Text of Article 82",
          nightPark35Title: "Article 35(7) of the Traffic Law — Parked at Night With Your Lights Off?",
          nightPark35Text: "Article 35: Without prejudice to the measures prescribed in this Law or any heavier penalty in another law, whoever commits any of the following acts is punished with imprisonment for no more than one month and a fine of no more than one hundred dinars and no less than fifty dinars, or either penalty: 7- Parking a vehicle at night on highways or unlit roads without lighting its small lights or the prescribed light reflector.",
          nightPark35Simple: "<strong>In simple terms:</strong> Parking at night on a highway or unlit road without the small lights or the prescribed reflector is a violation: its reconciliation order is 30 dinars under the traffic violations table, and reconciliation is not automatic. If referred to court: up to one month's imprisonment and a fine of 50 to 100 dinars, or either penalty, without prejudice to Traffic Law measures or a heavier penalty elsewhere. General awareness, not legal advice.",
          nightPark35Ref1: "Decree-Law No. 67 of 1976",
          nightPark35Ref2: "Traffic Law as amended by Decree-Law No. 5 of 2025",
          nightPark35Ref3: "Text of Article 35(7)",
          bbqBeachesTitle: "Barbecue Places Decision — Beach Barbecuing Has Places and Times; Anjafa and Fintas Are Prohibited",
          bbqBeachesText: "Decision of the Director General of Kuwait Municipality regulating barbecue places in public places, squares, facilities, waterfronts and public lands (2024): Article One: Barbecuing is allowed from 1 November to 31 March each year, from twelve noon until four in the afternoon. Article Two: Barbecuing is allowed on beaches under the Tourism Enterprises Company: behind Meghana Restaurant, behind Burger King and Pizza Hut at a service centre, and behind Villa Fayrouz Restaurant at a service centre; also at Egaila Beach and Al-Khairan Park (park members only), at times set by the Tourism Enterprises Company. Article Five: Barbecuing is prohibited on all Kuwaiti islands. Article Six: Barbecuing is prohibited on beaches under Kuwait Municipality: Shuwaikh Beach from Seif Palace to the oil complex, Anjafa Beach No. 17 opposite Salwa Block 12, Fintas Beach No. 8 beside Egaila Park, Mahboula Beach No. 10, and Abu Al Hasaniya Beach No. 5 in Abu Al Hasaniya Block 11.",
          bbqBeachesSimple: "<strong>In simple terms:</strong> Note: Anjafa and Fintas are not permitted barbecue places; they are municipality beaches where barbecuing is prohibited, like Shuwaikh, Mahboula, Abu Al Hasaniya and all the islands. Permitted barbecuing is on the Tourism Enterprises Company beaches named in the decision, from 1 November to 31 March, 12 noon to 4 pm, under the prescribed controls. General awareness, not legal advice.",
          bbqBeachesRef1: "Kuwait Municipality Director General Decision 2024",
          bbqBeachesRef2: "Regulating Barbecue Places",
          bbqBeachesRef3: "Text of Articles 1, 2, 5 and 6",
          witness43Title: "Article 43 of the Evidence Law — The Witness Is Your Opponent's Relative? Kinship Alone Does Not Bar Him",
          witness43Text: "Article 43, first paragraph: A witness may not be challenged even if he is a relative or in-law of one of the parties, unless he is unable to discern by reason of old age, young age, illness or any other reason. The statements of one under fourteen years of age are heard without oath and by way of guidance.",
          witness43Simple: "<strong>In simple terms:</strong> In civil and commercial cases, a witness's kinship or affinity to a party does not by itself bar his testimony; the bar is inability to discern due to old or young age, illness or the like. A person under 14 may be heard without oath, by way of guidance. General awareness, not legal advice.",
          witness43Ref1: "Decree-Law No. 39 of 1980",
          witness43Ref2: "Evidence in Civil and Commercial Matters Law",
          witness43Ref3: "Text of Article 43, first paragraph",
          art62CivilTitle: "Article 62 of the Civil Code — You Authorised Someone to Sell Your Property; Can He Sell It to Himself?",
          art62CivilText: "Article 62: A representative may not, without special permission, contract with himself in the name of the person he represents, even if he makes that contract for the account of another person; if he does so, his act is not effective against the principal unless ratified by him, all unless the law or commercial custom provides otherwise.",
          art62CivilSimple: "<strong>In simple terms:</strong> A representative cannot contract with himself in the principal's name without special permission, even for another person's account. Without that permission the act is not effective against the principal unless he ratifies it, unless law or commercial custom provides otherwise. General awareness, not legal advice.",
          art62CivilRef1: "Decree-Law No. 67 of 1980",
          art62CivilRef2: "Civil Code",
          art62CivilRef3: "Text of Article 62",
          art11ConsumerTitle: "Article 11 of the Consumer Protection Law — A Clause Waiving Your Consumer Rights? It Is Void",
          art11ConsumerText: "Article 11: Any condition in a contract, document, instrument or other matter relating to contracting with the consumer is void if it would exempt the supplier of the goods or the service provider from any of his obligations or diminish the consumer's rights set out in this Law.",
          art11ConsumerSimple: "<strong>In simple terms:</strong> If a contract, invoice or any related document contains a clause exempting the supplier or service provider from his obligations, or diminishing your consumer rights under the Consumer Protection Law, that clause is void. General awareness, not legal advice.",
          art11ConsumerRef1: "Law No. 39 of 2014",
          art11ConsumerRef2: "Consumer Protection Law",
          art11ConsumerRef3: "Text of Article 11",
          electronic23Title: "Articles 2 and 3 of the Electronic Transactions Law — Signed an Electronic Contract? No Less Than Paper",
          electronic23Text: "Article 2 (replaced by Decree-Law No. 148 of 2025): Unless the parties agree otherwise, this Law applies to electronic records, messages, transactions, documents and signatures relating to civil, commercial and administrative transactions and dispositions, and to any dispute arising from their use, subject to the special provisions for any of them in other laws. Denial of the legal effects of the electronic records, messages, transactions, documents and signatures referred to in the preceding paragraph is not recognised for any reason. Article 3 (replaced by Decree-Law No. 148 of 2025): Electronic records, documents, messages, transactions and signatures in civil, commercial and administrative dealings produce the same legal effects as paper documents and written signatures, and all elements required for concluding the disposition or arranging any other legal effect are deemed fulfilled, including registration or publicity if the competent body creates an electronic register in which data or transactions are entered under this Law's provisions and controls, without prejudice to any other law.",
          electronic23Simple: "<strong>In simple terms:</strong> After Articles 2 and 3 were replaced by Decree-Law No. 148 of 2025, electronic records, documents, messages, transactions and signatures in civil, commercial and administrative dealings produce the same legal effects as paper documents and written signatures, with the elements for concluding the disposition deemed fulfilled where the Law's provisions are observed, and denial of their legal effects is not recognised for any reason. Note: parties may agree otherwise, and special provisions in other laws still apply. General awareness, not legal advice.",
          electronic23Ref1: "Law No. 20 of 2014",
          electronic23Ref2: "Electronic Transactions Law as amended by Decree-Law No. 148 of 2025",
          electronic23Ref3: "Text of Articles 2 and 3",
          art24ConsumerTitle: "Article 24 of the Consumer Protection Law — The Shop Says 'Sold Out' While the Price Soars?",
          art24ConsumerText: "Article 24: Subject to Law No. 10 of 1979 on supervision of trade in goods, services and crafts and fixing some prices, and Law No. 10 of 2007 on protection of competition, a supplier may not hide, or work by any means to hide, any goods or refrain from selling them with the intent of controlling the market price, nor impose buying specific quantities or buying other goods with them, nor charge a price higher than their price.",
          art24ConsumerSimple: "<strong>In simple terms:</strong> A supplier may not hide goods or refrain from selling them to control the market price, nor force buying specific quantities, require buying another item with them, or charge more than their price. Genuinely running out of stock is not a violation; the rule targets hiding or withholding to control price. General awareness, not legal advice.",
          art24ConsumerRef1: "Law No. 39 of 2014",
          art24ConsumerRef2: "Consumer Protection Law",
          art24ConsumerRef3: "Text of Article 24",
          dowry56Title: "Article 56 of the Personal Status Law — When Does Deferred Dowry Fall Due?",
          dowry56Text: "Article 56: A- Part of the dowry may be deferred; where there is no stipulation, custom is followed. B- The term fixed in the contract for the dowry to fall due lapses upon irrevocable divorce (baynuna) or death.",
          dowry56Simple: "<strong>In simple terms:</strong> Part of the dowry may be deferred, and where the contract is silent, custom applies. The term fixed for it to fall due lapses upon irrevocable divorce or death, making the deferred dowry immediately payable. State its amount and currency clearly in the marriage contract and keep a copy. General awareness, not legal advice.",
          dowry56Ref1: "Law No. 51 of 1984",
          dowry56Ref2: "Personal Status Law",
          dowry56Ref3: "Text of Article 56",
          art47LabourTitle: "Article 47 of the Labour Law — Fixed-Term Contract Ended Early Without Right? Compensation",
          art47LabourText: "Article 47: Where the employment contract is for a fixed term and either party terminates it without right, that party must compensate the other for the damage suffered, provided compensation does not exceed the worker's wage for the remaining contract term; custom, the nature of the work, the contract duration and all considerations affecting the damage are taken into account, and any debts owed to the other party are deducted.",
          art47LabourSimple: "<strong>In simple terms:</strong> If a fixed-term contract is ended early without right by either side, the side that ended it compensates the other for the damage, capped at the worker's wage for the remaining term, considering custom, the nature of the work and the contract duration, less any debts owed. Keep your contract copy and any termination letter. General awareness, not legal advice.",
          art47LabourRef1: "Law No. 6 of 2010",
          art47LabourRef2: "Private Sector Labour Law",
          art47LabourRef3: "Text of Article 47",
          engine415Title: "Decision 415 of 2019 — Fitted a Car Engine? How Long Is Its Warranty?",
          engine415Text: "Article 3: The warranty for a rebuilt (overhauled) engine shall not be less than 90 days, and for a used engine not less than 30 days, starting from the installation date shown on the repair workshop invoice. Article 16: The warranty is lost if the defect is shown, by technical report, to result from the consumer's misuse or negligence, accidents or sabotage; otherwise it remains in force.",
          engine415Simple: "<strong>In simple terms:</strong> A rebuilt engine carries at least a 90-day warranty and a used engine at least 30 days, from the installation date on the workshop invoice; these are minimum periods, subject to special warranties or agreement on longer. The warranty is lost if a technical report proves misuse, negligence, an accident or sabotage. General awareness, not legal advice.",
          engine415Ref1: "Ministry of Commerce and Industry Decision No. 415 of 2019",
          engine415Ref2: "Car Spare-Parts Installation Warranty",
          engine415Ref3: "Text of Articles 3 and 16",
          art84LabourTitle: "Article 84 of the Labour Law — Started Work Without the Risks Explained?",
          art84LabourText: "Article 84: The employer must explain to the worker, before starting work, the risks he may face and the preventive means he must take; the Minister issues decisions on instructions and warning signs placed visibly at the workplace and on personal safety equipment the employer must provide in the various activities.",
          art84LabourSimple: "<strong>In simple terms:</strong> Before you start, the employer must explain the risks you may face and the preventive measures to take. The Minister issues decisions on warning instructions and signs displayed visibly at work, and on personal safety equipment the employer must provide by activity. General awareness, not legal advice.",
          art84LabourRef1: "Law No. 6 of 2010",
          art84LabourRef2: "Private Sector Labour Law",
          art84LabourRef3: "Text of Article 84",
          cheque545Title: "Article 545 of the Commercial Code — Cheque Marked 'For Account Credit Only'?",
          cheque545Text: "Article 545: 1- The drawer or holder of a cheque may stipulate that it not be paid in cash by placing on its face 'for credit to account' or any expression to that effect; the drawee may then only settle it by book entries such as account credit, bank transfer or clearing, which stand in place of payment. 2- Striking out the 'credit to account' statement is disregarded. 3- If the drawee breaches these rules, he is liable for damage up to the cheque's value.",
          cheque545Simple: "<strong>In simple terms:</strong> The drawer or holder may mark the cheque 'for credit to account' so it is not paid in cash; the bank settles it by book entry, transfer or clearing, which counts as payment. Crossing out the phrase has no effect, and a bank that breaches the rule compensates damage up to the cheque value. General awareness, not legal advice.",
          cheque545Ref1: "Decree-Law No. 68 of 1980",
          cheque545Ref2: "Commercial Code",
          cheque545Ref3: "Text of Article 545",
          viewing196Title: "Article 196 of the Personal Status Law — Grandparents Seeking to See Their Grandchildren?",
          viewing196Text: "Article 196: A- The right of visitation belongs to the parents and grandparents only. B- The custodian may not prevent any of them from seeing the child. C- In case of prevention, and unwillingness to go to see the child at the other's place, the judge sets a periodic time and suitable place for seeing the child where the rest of his family can also see him.",
          viewing196Simple: "<strong>In simple terms:</strong> Visitation of the child belongs to the parents and grandparents only, and the custodian may not prevent any of them from seeing the child. If prevented, the judge sets a periodic time and suitable place. General awareness, not legal advice.",
          viewing196Ref1: "Law No. 51 of 1984",
          viewing196Ref2: "Personal Status Law",
          viewing196Ref3: "Text of Article 196",
          common856Title: "Article 856 of the Civil Code — Altering the Common Parts of a Flat?",
          common856Text: "Article 856: 1- Each owner may, at his own expense, make an alteration to the common parts if it improves their use without changing their allocation or harming the other owners. 2- Before making it, he must obtain the approval of the union's general assembly under Article 867, or, if there is no union, the approval of a three-quarters majority of shares; failing approval, he may ask the court to authorise it.",
          common856Simple: "<strong>In simple terms:</strong> An owner may alter common parts at his own expense if it improves their use without changing their allocation or harming other owners, but first needs the union general assembly's approval, or a three-quarters majority of shares if there is no union, otherwise court authorisation. General awareness, not legal advice.",
          common856Ref1: "Decree-Law No. 67 of 1980",
          common856Ref2: "Civil Code",
          common856Ref3: "Text of Article 856",
          noLicence33Title: "Article 33(1) of the Traffic Law — Licence Withdrawn or Suspended? Driving Counts as Unlicensed",
          noLicence33Text: "Article 33: Without prejudice to the measures in this Law or any severer penalty in another law, imprisonment up to three months and a fine of 150 to 300 dinars, or either penalty, punish whoever commits: 1- Driving a motor vehicle without a driving licence, or with a licence not permitting that vehicle, or one ordered withdrawn or suspended. Article 41(1): reconciliation may be accepted for Article 33 acts on payment of 75 dinars within two months of the act or of notifying the accused if the report was made in his absence.",
          noLicence33Simple: "<strong>In simple terms:</strong> Driving without a licence, with a licence for another category, or with a withdrawn or suspended licence all carry the same penalty: up to three months' imprisonment and a 150–300 dinar fine or either, without prejudice to traffic measures or a severer penalty. Reconciliation under Article 41(1) is 75 dinars within two months. General awareness, not legal advice.",
          noLicence33Ref1: "Decree-Law No. 67 of 1976",
          noLicence33Ref2: "Traffic Law as amended by Decree-Law No. 5 of 2025",
          noLicence33Ref3: "Text of Article 33(1)",
          llc92Title: "Article 92 of the Companies Law — Partner in an LLC? Your Liability Has a Limit",
          llc92Text: "Article 92: A limited liability company is one whose partners do not exceed fifty, none of whom is liable for the company's obligations beyond his share in the capital; the company may take a special name derived from its purpose or a partner's name, provided the name is followed by 'limited liability' or the term 'LLC'.",
          llc92Simple: "<strong>In simple terms:</strong> A limited liability company has at most fifty partners, and a partner is liable for its obligations only up to his share in the capital. Its name must be followed by 'limited liability' or 'LLC'. General awareness, not legal advice.",
          llc92Ref1: "Law No. 1 of 2016",
          llc92Ref2: "Companies Law",
          llc92Ref3: "Text of Article 92",
          wife74Title: "Article 74 of the Personal Status Law — Your Wife Has a Salary? Her Maintenance Remains Yours",
          wife74Text: "Article 74: A wife's maintenance is due from her husband under a valid contract, even if she is wealthy or of a different religion, if she has surrendered herself to him even constructively.",
          wife74Simple: "<strong>In simple terms:</strong> A wife's maintenance is due from her husband under a valid contract even if she is wealthy or of a different religion, once she has surrendered herself to him even constructively; her income or wealth does not drop her maintenance. General awareness, not legal advice.",
          wife74Ref1: "Law No. 51 of 1984",
          wife74Ref2: "Personal Status Law",
          wife74Ref3: "Text of Article 74",
          prescription438Title: "Articles 438, 445 and 452 of the Civil Code — An Old Debt? Time Alone Does Not Close the File",
          prescription438Text: "Article 438: A claim to a personal right is not heard, if denied, after fifteen years, except where the law sets another period and the cases in the following articles. Article 445: 1- The period runs only from the day the debt falls due, unless the law provides otherwise. 2- If fixing the payment date depends on the creditor's will, it runs from when the obligation arose. Article 452: 1- The court may not rule a claim time-barred of its own motion; it must be at the request of the debtor, his creditor or any interested person. 2- The plea may be raised at any stage, even first before the appellate court.",
          prescription438Simple: "<strong>In simple terms:</strong> Generally a personal-right claim, if denied, is not heard after fifteen years, unless the law sets a shorter period — not every obligation gets 15 years. Time runs from when the debt fell due, and the court cannot apply the bar itself; the debtor or an interested person must plead it, even first on appeal. General awareness, not legal advice.",
          prescription438Ref1: "Decree-Law No. 67 of 1980",
          prescription438Ref2: "Civil Code",
          prescription438Ref3: "Text of Articles 438, 445 and 452",
          art6LabourTitle: "Article 6 of the Labour Law — Your Contract Gives Less Than the Law? The Law Is Your Floor",
          art6LabourText: "Article 6: Without prejudice to any better benefits or rights established for workers in individual or collective employment contracts, special systems, regulations applied by the employer, or professional or general custom, the provisions of this Law represent the minimum of workers' rights.",
          art6LabourSimple: "<strong>In simple terms:</strong> Private-sector labour law is the floor of workers' rights; your contract cannot go below a right the law grants. Any better benefits in your individual or collective contract, the establishment's system, employer regulations, or professional or general custom remain preserved. General awareness, not legal advice.",
          art6LabourRef1: "Law No. 6 of 2010",
          art6LabourRef2: "Private Sector Labour Law",
          art6LabourRef3: "Text of Article 6",
                     struck59ProcTitle: "Article 59 of the Civil Procedures Law — Your Case Was Struck Off? Renew It and Notify Your Opponent Within 90 Days",
           struck59ProcText: "Article 59: If neither the plaintiff nor the defendant appears at the first or any other hearing, the court shall decide the case if it is ready for judgment, otherwise it shall strike it off, after verifying the validity of service; the court shall also strike off the case if both parties appear and agree to the striking off. If the plaintiff or appellant defaults a second time, the court may, instead of striking it off, deem the case as if it had never been brought. If the absent party appears before the end of the hearing, the striking off must be deemed as if it had not occurred. The case is deemed as if it had never been brought if neither party appears after it is resumed, or if neither party notifies the other of resuming the case within ninety days of its being struck off; any period of striking off counts toward this period if repeated, even if not consecutive. The period is only observed if the notice reaches the opponent before it expires.",
           struck59ProcSimple: "<strong>In simple terms:</strong> If your case is struck off, you must notify your opponent of resuming it within 90 days of the striking off, and the notice must reach them before the period expires, otherwise the case is deemed as if it had never been brought. General awareness, not legal advice.",
           struck59ProcRef1: "Decree-Law No. 38 of 1980",
           struck59ProcRef2: "Civil and Commercial Procedures Law",
           struck59ProcRef3: "Text of Article 59",
           diya251CivilTitle: "Article 251 of the Civil Code — How Much Is the Full Diya in Kuwait? 20,000 Dinars",
           diya251CivilText: "Article 251: 1- The full diya (blood money) is assessed at twenty thousand dinars. 2- A table of diyas shall be issued by decree, in accordance with Islamic Sharia, determining the cases in which diya is due in full or in part. (Paragraph 1 was replaced by Decree-Law No. 8 of 2025.)",
           diya251CivilSimple: "<strong>In simple terms:</strong> The full diya is assessed at 20,000 dinars, and the cases in which it is due in full or in part are set by the diya table issued by decree in accordance with Islamic Sharia. General awareness, not legal advice.",
           diya251CivilRef1: "Decree-Law No. 67 of 1980",
           diya251CivilRef2: "Civil Code",
           diya251CivilRef3: "Text of Article 251",
           injury8990LabourTitle: "Articles 89 and 90 of the Labour Law — Injured at Work? The Report Goes to Three Bodies",
           injury8990LabourText: "Article 89: Where work-injury insurance provisions apply under the Social Insurance Law, those provisions replace, for insured persons subject to that insurance, the provisions in the following articles concerning work injuries and occupational diseases. Article 90: If a worker is injured in an accident because of work, during work, or on the way to or from work, the employer must report the accident immediately upon its occurrence or upon learning of it, as the case may be, to each of: (a) the police station in whose jurisdiction the workplace lies; (b) the labour department in whose jurisdiction the workplace lies; (c) the Social Insurance Institution or the insurance company with which the workers are insured against work injuries. The worker may make this report if their condition permits, and their representative may also do so.",
           injury8990LabourSimple: "<strong>In simple terms:</strong> In the private sector, the employer must immediately report a work accident to the police station, the labour department, and the Public Institution for Social Security or the insurance company; the worker or their representative may also report it. General awareness, not legal advice.",
           injury8990LabourRef1: "Law No. 6 of 2010",
           injury8990LabourRef2: "Private Sector Labour Law",
           injury8990LabourRef3: "Text of Articles 89 and 90",
           dvBelongings1617Title: "Articles 16 and 17 of the Domestic Violence Protection Law — Your Belongings Left at Home?",
           dvBelongings1617Text: "Articles 16 and 17 of Decree-Law No. 11 of 2026 on Protection from Domestic Violence: the victim may request an order allowing them, or their representative, to receive their personal belongings or enter the home to retrieve them accompanied by a police force and a judicial officer; the request is submitted to the urgent matters judge at the competent court and the order is enforced by compulsory execution. If a dispute arises over ownership of the belongings, they are presented to the issuer of the order, who may hand them to whoever they deem entitled to possession.",
           dvBelongings1617Simple: "<strong>In simple terms:</strong> If your personal belongings remained at home after domestic violence, you may ask the urgent matters judge for an order to receive them or enter the home to retrieve them accompanied by the police and a judicial officer. General awareness, not legal advice.",
           dvBelongings1617Ref1: "Decree-Law No. 11 of 2026",
           dvBelongings1617Ref2: "Protection from Domestic Violence",
           dvBelongings1617Ref3: "Text of Articles 16 and 17",
           collective123LabourTitle: "Articles 123 and 132 of the Labour Law — Collective Disputes: When May Work Stop?",
           collective123LabourText: "Article 123: Collective labour disputes are disputes arising between one or more employers and all of their workers or a group of them because of work or working conditions. Article 132: The parties to the dispute are prohibited from stopping work wholly or partially during direct negotiation procedures, before the conciliation committee or the arbitration panel, or because of the competent ministry's intervention in disputes under this Law.",
           collective123LabourSimple: "<strong>In simple terms:</strong> In a collective dispute over work or working conditions, neither party may stop work wholly or partially during direct negotiation, before the conciliation committee, or before the arbitration panel. General awareness, not legal advice.",
           collective123LabourRef1: "Law No. 6 of 2010",
           collective123LabourRef2: "Private Sector Labour Law",
           collective123LabourRef3: "Text of Articles 123 and 132",
           complaint109CrimTitle: "Article 109 of the Criminal Procedures Law — Insulted or Defamed? The Case Needs a Complaint",
           complaint109CrimText: "Article 109: A criminal case may only be brought upon the victim's complaint in the following offences: First - insult, defamation and disclosure of secrets. Second - adultery. Third - abduction of females. Fourth - theft, extortion, fraud and breach of trust, where the victim is an ascendant, descendant or spouse of the offender. If the victim is a minor, their legal guardian may file the complaint on their behalf; if that is not possible, the Attorney General takes the guardian's place in this regard.",
           complaint109CrimSimple: "<strong>In simple terms:</strong> Some offences, including insult, defamation and disclosure of secrets, can only proceed as a criminal case upon the victim's complaint. General awareness, not legal advice.",
           complaint109CrimRef1: "Law No. 17 of 1960",
           complaint109CrimRef2: "Criminal Procedures and Trials Law",
           complaint109CrimRef3: "Text of Article 109",
           debrisMunicipalityTitle: "Transporting Debris and Waste — Only Under Licence, in Dedicated Covered Vehicles",
           debrisMunicipalityText: "Debris and waste may only be transported under licence, by dedicated covered vehicles, to the sites designated by the Municipality, and dumping them anywhere other than the designated places is prohibited.",
           debrisMunicipalitySimple: "<strong>In simple terms:</strong> Removing debris from a construction or renovation site? Transport must be licensed, in dedicated covered vehicles, to the sites designated by the Municipality, and dumping elsewhere is prohibited. General awareness, not legal advice.",
           debrisMunicipalityRef1: "Kuwait Municipality",
           debrisMunicipalityRef2: "Municipal Waste Management and Public Cleanliness Regulation",
           debrisMunicipalityRef3: "Transport of debris and waste",
           evidence20BooksTitle: "Article 20 of the Evidence Law — He Wrote in His Notebook That He Collected the Debt; Is It Evidence Against Him?",
           evidence20BooksText: "Article 20: Domestic books and papers are not evidence against their maker except in the following two cases: First: if they expressly state that he has collected his debt. Second: if they expressly state that he intended what he recorded to stand in place of a deed for the person in whose favour a right is established. In both cases, if what is so established is unsigned by its maker, he may prove the contrary by all means of evidence.",
           evidence20BooksSimple: "<strong>In simple terms:</strong> Household books and papers are only evidence against their maker if he expressly wrote that he collected his debt, or intended the entry to stand as a deed for the right-holder; if unsigned, he may prove the contrary by all means of evidence. General awareness, not legal advice.",
           evidence20BooksRef1: "Decree-Law No. 39 of 1980",
           evidence20BooksRef2: "Evidence Law in Civil and Commercial Matters",
           evidence20BooksRef3: "Text of Article 20",
           portabilityCitRATitle: "Porting Your Number to Another Telecom Operator — Your Old Balance Does Not Move With the Number",
           portabilityCitRAText: "Articles 7(a) and 9(a) of the Mobile Number Portability Regulation issued by CITRA Decision No. 404 of 2025: after the port is completed, the old subscription balance does not move with the number and the subscriber loses any remaining balance; the new operator may charge a fee not exceeding 5 dinars per successful port, and may waive it according to its policy.",
           portabilityCitRASimple: "<strong>In simple terms:</strong> Porting your number to another operator? Use your old balance before porting because it does not move with the number, and the new operator's porting fee may not exceed KD 5 per successful port. General awareness, not legal advice.",
           portabilityCitRARef1: "CITRA Decision No. 404 of 2025",
           portabilityCitRARef2: "Mobile Number Portability Regulation",
           portabilityCitRARef3: "Text of Articles 7(a) and 9(a)",
           usufruct952CivilTitle: "Article 952 of the Civil Code — Usufruct Ended While the Land Still Has Unripe Crops?",
           usufruct952CivilText: "Article 952: 1- The right of usufruct ends upon expiry of the fixed term; if no term is fixed, it is deemed granted for the usufructuary's lifetime, and it ends in any case upon the usufructuary's death. 2- If the land subject to usufruct is occupied, at the expiry of the term or the usufructuary's death, by standing crops, the land is left to the usufructuary or their heirs until the crops ripen, provided they pay the land rent for that period.",
           usufruct952CivilSimple: "<strong>In simple terms:</strong> Usufruct ends when its term expires or the usufructuary dies; if the land has standing unripe crops, it remains with the usufructuary or their heirs until the crops ripen, against payment of the land rent for that period. General awareness, not legal advice.",
           usufruct952CivilRef1: "Decree-Law No. 67 of 1980",
           usufruct952CivilRef2: "Civil Code",
           usufruct952CivilRef3: "Text of Article 952",
           profCo80CompaniesTitle: "Article 80 of the Companies Law — A Free Profession and You Want to Set Up a Company on Your Own?",
           profCo80CompaniesText: "Article 80: A professional company may be established by one or more persons practising a single free profession, provided each meets the conditions and controls for practising it; its purpose is to practise the profession through it, and it operates under a name derived from its purposes and the name of its sole owner, the partners, or one of them with the addition of the word (and partners, or his partner) as the case may be. The company takes the form of a one-person company if its founder is a sole practitioner, or a limited liability company, a general partnership, or a limited partnership if it has two or more partners, and is subject to the rules of the form it takes insofar as they do not conflict with this chapter. The company owner or partner does not acquire trader status. The executive regulation specifies the professions that may establish this type of company, the controls for protecting those dealing with it, and the general provisions on insurance against professional risks, without prejudice to special insurance requirements under the laws regulating the profession, whether relating to the professional company or its practitioners. (This article was replaced by Decree-Law No. 136 of 2026.)",
           profCo80CompaniesSimple: "<strong>In simple terms:</strong> A free-profession practitioner may establish a professional company alone if they meet the profession's practice conditions and controls; it takes the form of a one-person company, and the executive regulation specifies which professions may establish this type of company. General awareness, not legal advice.",
           profCo80CompaniesRef1: "Law No. 1 of 2016",
           profCo80CompaniesRef2: "Companies Law",
           profCo80CompaniesRef3: "Text of Article 80",
           prize221CivilTitle: "Article 221 of the Civil Code — Announced a Prize to the Public? The Announced Conditions Govern",
           prize221CivilText: "Article 221: Whoever addresses to the public a promise of a prize for a specific act is bound to give the prize to whoever performs that act, in accordance with the announced conditions, even if they performed it before the promise, without regard to it, or without knowledge of it.",
           prize221CivilSimple: "<strong>In simple terms:</strong> If you promise the public a prize for a specific act, you must give the prize to whoever performs it under the announced conditions, even if they did so before the promise or without knowing of it. General awareness, not legal advice.",
           prize221CivilRef1: "Decree-Law No. 67 of 1980",
           prize221CivilRef2: "Civil Code",
           prize221CivilRef3: "Text of Article 221",
           conf78LabourTitle: "Article 78 of the Labour Law — A Workers' Conference? Is the Leave Paid?",
           conf78LabourText: "Article 78: The employer may grant the worker paid leave to attend workers' conferences and periodic and social meetings, and the Minister shall issue a decision on the conditions and rules for granting this leave.",
           conf78LabourSimple: "<strong>In simple terms:</strong> In the private sector, the employer may grant paid leave to attend workers' conferences and meetings; the word 'may' means it is not an automatic right, and its conditions are set by a ministerial decision. General awareness, not legal advice.",
           conf78LabourRef1: "Law No. 6 of 2010",
           conf78LabourRef2: "Private Sector Labour Law",
           conf78LabourRef3: "Text of Article 78",
           retention319320CivilTitle: "Articles 319 and 320 of the Civil Code — You Have a Right to Retain a Thing? That Does Not Give You Priority Over It",
           retention319320CivilText: "Article 319: 1- The retainer must preserve the thing and render an account of its yield. 2- If the retained thing is at risk of perishing or deteriorating, the retainer may obtain the court's permission to sell it in accordance with procedures it sets, and may sell it without court permission in case of urgency; the right of retention then transfers from the thing to its price. Article 320: The mere right to retain a thing does not give the retainer a privilege over it.",
           retention319320CivilSimple: "<strong>In simple terms:</strong> Merely retaining a thing in your hands gives you no privilege or priority over other creditors, and while it is retained you must preserve it and account for its yield. General awareness, not legal advice.",
           retention319320CivilRef1: "Decree-Law No. 67 of 1980",
           retention319320CivilRef2: "Civil Code",
           retention319320CivilRef3: "Text of Articles 319 and 320",
           childMaint205Title: "Article 205 of the Personal Status Law — Children's Maintenance Is Due from the Day the Claim Is Filed",
           childMaint205Text: "Article 205: Maintenance is due from the date the claim is filed, or from the date it is agreed upon, and is a debt owed by the person liable for it, extinguished only by payment or release.",
           childMaint205Simple: "<strong>In simple terms:</strong> Children's maintenance is due from the date the claim is filed or agreed, not from when payment stopped; delaying the claim can lose a whole period's maintenance. General awareness, not legal advice.",
           childMaint205Ref1: "Law No. 51 of 1984",
           childMaint205Ref2: "Personal Status Law",
           childMaint205Ref3: "Text of Article 205",
           childMaint202Title: "Article 202 of the Personal Status Law — A Child's Maintenance Is According to His Need and His Father's Means",
           childMaint202Text: "Article 202: A solvent father, however high, must maintain his poor child who is unable to earn, however low, until he becomes self-sufficient.",
           childMaint202Simple: "<strong>In simple terms:</strong> Children's maintenance is not a fixed sum for everyone; it is assessed by the child's need and the father's ability, so prepare proof of their actual needs and of the father's income and means. General awareness, not legal advice.",
           childMaint202Ref1: "Law No. 51 of 1984",
           childMaint202Ref2: "Personal Status Law",
           childMaint202Ref3: "Text of Article 202",
           evidence39WitnessTitle: "Article 39 of the Evidence Law — Lent Your Friend More Than Five Thousand Dinars Without Paper?",
           evidence39WitnessText: "Article 39: In non-commercial matters, if a transaction exceeds five thousand dinars in value or is of undetermined value, witness testimony is not admissible to prove its existence or extinction unless an agreement or a text provides otherwise.",
           evidence39WitnessSimple: "<strong>In simple terms:</strong> In non-commercial matters, a transaction over five thousand dinars, or of undetermined value, cannot be proved by witness testimony alone; document your agreement in writing. General awareness, not legal advice.",
           evidence39WitnessRef1: "Decree-Law No. 39 of 1980",
           evidence39WitnessRef2: "Evidence Law in Civil and Commercial Matters",
           evidence39WitnessRef3: "Text of Article 39",
           sick69LabourTitle: "Article 69 of the Labour Law — Your Sick Leave Is 75 Days a Year at Decreasing Pay",
           sick69LabourText: "Article 69: The worker is entitled to the following sick leave during the year: fifteen days on full pay, ten days on three-quarters pay, ten days on half pay, ten days on quarter pay, and thirty days without pay. Illness is proved by a certificate from the doctor appointed by the employer or the doctor in charge at the government health unit.",
           sick69LabourSimple: "<strong>In simple terms:</strong> Sick leave totals 75 days a year: 15 days on full pay, then 10 at three-quarters, 10 at half, 10 at a quarter, and 30 unpaid, with a medical certificate. General awareness, not legal advice.",
           sick69LabourRef1: "Law No. 6 of 2010",
           sick69LabourRef2: "Private Sector Labour Law",
           sick69LabourRef3: "Text of Article 69",
           end49LabourTitle: "Article 49 of the Labour Law — When Does the Employment Contract End by Death, Incapacity or Illness?",
           end49LabourText: "Article 49: The employment contract ends upon the worker's death, proof of his incapacity to perform his work, or an illness that has exhausted his sick leave, by a certificate approved by the competent official medical authorities.",
           end49LabourSimple: "<strong>In simple terms:</strong> In the private sector, the contract ends on the worker's death, proven incapacity to perform his work, or an illness exhausting his sick leave, certified by the competent official medical authorities. General awareness, not legal advice.",
           end49LabourRef1: "Law No. 6 of 2010",
           end49LabourRef2: "Private Sector Labour Law",
           end49LabourRef3: "Text of Article 49",
           fund40LabourTitle: "Article 40 of the Labour Law — Where Do Deductions from Workers' Wages Go?",
           fund40LabourText: "Article 40: The employer must place the proceeds of deductions from his workers' wages in a fund allocated to spending on social, economic and cultural aspects benefiting the workers; deduction penalties imposed on a worker are recorded in a special register showing his name, the amount and the reason; on liquidation of the establishment, the fund's proceeds are distributed among the workers present at liquidation in proportion to each one's service.",
           fund40LabourSimple: "<strong>In simple terms:</strong> Deductions from workers' wages go into a fund spent on social, economic and cultural benefits for the workers, and every deduction penalty is entered in a special register with the worker's name, amount and reason. General awareness, not legal advice.",
           fund40LabourRef1: "Law No. 6 of 2010",
           fund40LabourRef2: "Private Sector Labour Law",
           fund40LabourRef3: "Text of Article 40",
           load3310TrafficTitle: "Articles 33(10) and 41 of the Traffic Law — Something Fell from Your Car on the Road?",
           load3310TrafficText: "Article 33(10): Driving a motor vehicle from which thick smoke rises, flammable or health-harmful materials fly, or things fall that endanger road users. The penalty in the opening of Article 33 is imprisonment of up to three months and a fine of 150 to 300 dinars, or either penalty; reconciliation under Article 41(1) is by paying seventy-five dinars.",
           load3310TrafficSimple: "<strong>In simple terms:</strong> Driving a vehicle from which things fall endangering road users is an offence; secure your load properly before moving. General awareness, not legal advice.",
           load3310TrafficRef1: "Decree-Law No. 67 of 1976",
           load3310TrafficRef2: "Traffic Law as amended by Decree-Law No. 5 of 2025",
           load3310TrafficRef3: "Text of Articles 33(10) and 41(1)",
           abuse30CivilTitle: "Article 30 of the Civil Code — “This Is My House and I Will Do What I Want in It”?",
           abuse30CivilText: "Article 30: Exercising a right is unlawful if its holder deviates from its purpose or social function, in particular: (d) if it would cause another gross and unusual harm.",
           abuse30CivilSimple: "<strong>In simple terms:</strong> Exercising a right is unlawful if it would cause another gross and unusual harm; not every minor annoyance from a neighbour reaches that threshold. General awareness, not legal advice.",
           abuse30CivilRef1: "Decree-Law No. 67 of 1980",
           abuse30CivilRef2: "Civil Code",
           abuse30CivilRef3: "Text of Article 30",
           interpret193CivilTitle: "Article 193 of the Civil Code — A Contract Clause That Is Clear, or Open to More Than One Meaning?",
           interpret193CivilText: "Article 193: 1- If the contract's wording is clear, it may not be departed from by interpreting it to ascertain the parties' intent. 2- If there is room to interpret the contract, the parties' common intent must be sought from all its facts and the circumstances of its conclusion, without stopping at the mere meanings of its words or phrases, guided by the nature of the dealing, current customs, and the good faith and honourable dealing that should exist between the parties.",
           interpret193CivilSimple: "<strong>In simple terms:</strong> Clear contract wording may not be departed from by interpretation; if interpretation is needed, we look for the common intent from all the contract's facts and circumstances, not its words alone. General awareness, not legal advice.",
           interpret193CivilRef1: "Decree-Law No. 67 of 1980",
           interpret193CivilRef2: "Civil Code",
           interpret193CivilRef3: "Text of Article 193",
           sublease15RentTitle: "Article 15 of the Real Estate Leasing Law — Subleased the Whole Premises? When Does Your Relationship Become Direct with the Lessor?",
           sublease15RentText: "Article 15: If the tenant subleases the whole premises under written permission and then vacates them after subleasing, thereby ending his lease, the relationship arises directly between the lessor and the subtenant, provided the original tenant has paid the rent due from him; the rental value is then the rent agreed in the original contract or the rent agreed in the sublease if higher.",
           sublease15RentSimple: "<strong>In simple terms:</strong> If the original tenant subleases you the whole premises with written permission, then vacates and ends his lease after paying the rent due from him, your relationship becomes direct with the lessor. General awareness, not legal advice.",
           sublease15RentRef1: "Decree-Law No. 35 of 1978",
           sublease15RentRef2: "Real Estate Leasing Law",
           sublease15RentRef3: "Text of Article 15",
           repair333TrafficTitle: "Articles 33(3) and 41 of the Traffic Law — Repairing Accident Damage? Get the Written Permission First",
           repair333TrafficText: "Article 33(3): Carrying out any repairs to a vehicle resulting from an accident without written permission issued by the competent authority at the Ministry of Interior. The penalty in the opening of Article 33 is imprisonment of up to three months and a fine of 150 to 300 dinars, or either penalty; reconciliation under Article 41(1) is by paying seventy-five dinars.",
           repair333TrafficSimple: "<strong>In simple terms:</strong> Repairing accident damage without written permission from the competent Ministry of Interior authority is an offence; the restriction is on accident repairs, not ordinary maintenance. General awareness, not legal advice.",
           repair333TrafficRef1: "Decree-Law No. 67 of 1976",
           repair333TrafficRef2: "Traffic Law as amended by Decree-Law No. 5 of 2025",
           repair333TrafficRef3: "Text of Articles 33(3) and 41(1)",
           occ97LabourTitle: "Article 97 of the Labour Law — An Occupational Disease After More Than One Job? Who Bears Responsibility?",
           occ97LabourText: "Article 97: 1- The medical report issued by the treating doctor, or what the Medical Arbitration Committee decides about the injured worker's condition, determines the responsibility of the former employers, each liable in proportion to the period the worker spent in his service, if the industries and works they practise are such as to cause the worker's disease. 2- The worker, or those entitled after him, receive the compensation in Article 94 from the Public Institution for Social Security or the insurer, as the case may be, and each may claim back from the former employers their obligations under paragraph 1.",
           occ97LabourSimple: "<strong>In simple terms:</strong> The medical report or the Medical Arbitration Committee's decision determines the former employers' responsibility, each liable in proportion to your service with him if his work can cause the disease. General awareness, not legal advice.",
           occ97LabourRef1: "Law No. 6 of 2010",
           occ97LabourRef2: "Private Sector Labour Law",
           occ97LabourRef3: "Text of Article 97",
           iqala217CivilTitle: "Article 217 of the Civil Code — Agreed to Go Back on the Contract? What Is the Condition for Mutual Rescission?",
           iqala217CivilText: "Article 217: 1- The contracting parties may mutually rescind the contract by their consent after its conclusion, so long as the subject matter remains existing and in the hands of one of them. 2- If part of the subject matter perishes, is damaged, or is disposed of to a third party, mutual rescission is permitted for the remainder in proportion to its share of the consideration.",
           iqala217CivilSimple: "<strong>In simple terms:</strong> After a contract is concluded, both parties may go back on it by consent while its subject matter still exists in one party's hands; if part has perished, rescission is allowed for the remainder in proportion to its share. General awareness, not legal advice.",
           iqala217CivilRef1: "Decree-Law No. 67 of 1980",
           iqala217CivilRef2: "Civil Code",
           iqala217CivilRef3: "Text of Article 217",
           civilClaim111CrimTitle: "Article 111 of the Criminal Procedures Law — Harmed by a Crime? Claim Your Compensation in the Same Case",
           civilClaim111CrimText: "Article 111: Anyone harmed by a crime may bring a civil action for his right before the court hearing the criminal case, at any stage of the case until pleadings are concluded, and in that case he has the status of a joined civil claimant if another person brought it. The civil claimant may also claim his right during the preliminary investigation by a request to the investigator, and is treated as a claimant party during the investigation.",
           civilClaim111CrimSimple: "<strong>In simple terms:</strong> If a crime harmed you, you can bring your civil compensation claim before the criminal court itself as long as pleadings have not concluded, and you can claim your right even during the preliminary investigation by a request to the investigator. Keep proof of your harm, such as reports and invoices. General awareness, not legal advice.",
           civilClaim111CrimRef1: "Criminal Procedures Law No. 17 of 1960",
           civilClaim111CrimRef2: "Ancillary civil claim",
           civilClaim111CrimRef3: "Text of Article 111",
           reg7RealEstateTitle: "Article 7 of the Real Estate Registration Law — Your Contract Is Unregistered? Ownership Passes Only by Registration",
           reg7RealEstateText: "Article 7: All dispositions that would create, transfer, alter or extinguish a principal real right in immovable property, as well as final judgments establishing any of that, must be registered by way of registration, including waqf and wills. Failure to register means those rights do not arise, pass, change or cease, neither between the parties nor against others, and unregistered dispositions have no effect other than personal obligations between the parties.",
           reg7RealEstateSimple: "<strong>In simple terms:</strong> Buying real estate under an unregistered contract does not transfer ownership to you; real rights in immovable property arise and pass only by registration, and an unregistered contract creates only personal obligations between its parties. Do not pay the full price before completing registration and checking the property is free of mortgages and attachments. General awareness, not legal advice.",
           reg7RealEstateRef1: "Decree No. 5 of 1959",
           reg7RealEstateRef2: "Real Estate Registration Law",
           reg7RealEstateRef3: "Text of Article 7",
           state19PropertyTitle: "Article 19 of the State Property Regime — Using State Land for Years? Possession Creates No Right",
           state19PropertyText: "Article 19: No right may arise for a natural or legal person over State property in violation of this law, and no legal effect follows from taking possession of such property, whether intending to own it or otherwise; no disposition of it by individuals or private bodies is recognised, and it may not be attached for their benefit. The State may remove any interference or encroachment on its property by administrative means, without the interferer or encroacher having any right to compensation.",
           state19PropertySimple: "<strong>In simple terms:</strong> Using State land for a long time gives you no right over it; possession of State property has no legal effect, and the State may remove the encroachment administratively without compensating the encroacher. Do not occupy State land or build on it before obtaining a licence or written contract from the competent authority. General awareness, not legal advice.",
           state19PropertyRef1: "Decree-Law No. 105 of 1980",
           state19PropertyRef2: "State Property Regime",
           state19PropertyRef3: "Text of Article 19",
           laundry9MunicipalTitle: "Article 9(b) of the Public Cleanliness Regulation — Hanging Laundry on a Balcony Overlooking the Street?",
           laundry9MunicipalText: "Article 9(b): It is prohibited to place or hang clothes or any other things on openings and apertures overlooking roads, squares or public places, for drying, ventilation or any other purpose.",
           laundry9MunicipalSimple: "<strong>In simple terms:</strong> Hanging laundry on windows, balconies and openings overlooking roads, squares and public places is prohibited under the Municipal Waste Management and Public Cleanliness Regulation, whether for drying, ventilation or any other purpose. This concerns openings overlooking roads and public places specifically, and the penalty under Article 27(1) is a fine of not less than 100 dinars and less than 500 dinars, without prejudice to any severer penalty under another law. General awareness, not legal advice.",
           laundry9MunicipalRef1: "Municipality Decision No. 354 of 2023",
           laundry9MunicipalRef2: "Municipal Waste and Public Cleanliness Regulation",
           laundry9MunicipalRef3: "Text of Articles 9(b) and 27(1)",
           absence14ResidenceTitle: "Article 14 of the Foreigners' Residence Law — Domestic Worker Staying Abroad Longer? Absence Permission Before Four Months",
           absence14ResidenceText: "Article 14 (final paragraph): A domestic worker may not stay outside the State of Kuwait for more than four months unless, before that period ends, he obtains permission for that from the Ministry of Interior; otherwise his right to the residence licensed to him lapses.",
           absence14ResidenceSimple: "<strong>In simple terms:</strong> If a domestic worker will stay outside Kuwait for more than four months, he must obtain absence permission from the Ministry of Interior before the four months end, otherwise his licensed residence right lapses; the written residence expiry date does not replace absence permission. This concerns domestic worker residence specifically. General awareness, not legal advice.",
           absence14ResidenceRef1: "Decree-Law No. 114 of 2024",
           absence14ResidenceRef2: "Foreigners' Residence Law",
           absence14ResidenceRef3: "Text of Article 14",
           impossible437CivilTitle: "Article 437 of the Civil Code — Performance of Your Obligation Became Impossible? When Does It End?",
           impossible437CivilText: "Article 437: An obligation is extinguished if the debtor proves that performance became impossible for him due to a foreign cause beyond his control.",
           impossible437CivilSimple: "<strong>In simple terms:</strong> An obligation ends if the debtor proves performance became impossible for him due to a foreign cause beyond his control; merely becoming harder or more expensive is not impossibility in itself. General awareness, not legal advice.",
           impossible437CivilRef1: "Decree-Law No. 67 of 1980",
           impossible437CivilRef2: "Civil Code",
           impossible437CivilRef3: "Text of Article 437",
           plates8TrafficTitle: "Article 8 of the Traffic Law — Where Do Vehicle Plates Go While Driving?",
           plates8TrafficText: "Article 8: Every motor vehicle while travelling must carry two plates issued by the competent section of the General Traffic Department upon completion of licensing procedures, one placed at its front and the second at its rear; for a trailer and semi-trailer, one plate at the rear suffices. Plates must always be visible with clear data readable from a suitable distance; their placement may not be changed, plates may be used only for the vehicle they were issued for, and replacing plates or changing their data or shape is prohibited.",
           plates8TrafficSimple: "<strong>In simple terms:</strong> A motor vehicle on the road must carry two plates issued by Traffic: one at the front and one at the rear, while a trailer and semi-trailer need only one plate at the rear. Plates must stay visible with clear data, and you may not change their placement, use them on another vehicle, or alter their shape or data. General awareness, not legal advice.",
           plates8TrafficRef1: "Decree-Law No. 67 of 1976",
           plates8TrafficRef2: "Traffic Law",
           plates8TrafficRef3: "Text of Article 8",
           spare17ConsumerTitle: "Article 17 of the Consumer Protection Law — Need a Spare Part? What Is the Provider's Obligation?",
           spare17ConsumerText: "Article 17: The provider is obliged to provide after-sales services of repair and maintenance of goods, and to provide original spare parts according to their type and origin, for the period or periods and in the manner determined by the executive regulation of this law.",
           spare17ConsumerSimple: "<strong>In simple terms:</strong> The Consumer Protection Law obliges the provider to provide after-sales services, including repair and maintenance of goods and original spare parts according to type and origin; the period and manner are set by the executive regulation, so do not assume every good has the same period or that repair is always free. General awareness, not legal advice.",
           spare17ConsumerRef1: "Law No. 39 of 2014",
           spare17ConsumerRef2: "Consumer Protection Law",
           spare17ConsumerRef3: "Text of Article 17",
           sale16RentTitle: "Article 16 of the Property Rent Law — The Property You Rent Was Sold? What Happens to Your Lease?",
           sale16RentText: "Article 16: If ownership of the leased property passes, voluntarily or compulsorily, to another person, the lease is effective against the new owner even if it has no fixed date prior to the disposition that transferred ownership, and the contract's provisions continue as to its effects and the period needed to adjust the rent in relation to the new owner. This requires the tenant to be occupying the leased property on the date ownership passes. However, the lease is not effective against the new owner if he proves it is sham or proves fraud that invalidates it.",
           sale16RentSimple: "<strong>In simple terms:</strong> If ownership passes while you occupy the leased place on the transfer date, your lease is effective against the new owner even without a fixed date before the transfer, and the contract's effects and rent-adjustment period continue; but if the new owner proves the contract is sham or proves invalidating fraud, it is not effective against him. General awareness, not legal advice.",
           sale16RentRef1: "Decree-Law No. 35 of 1978",
           sale16RentRef2: "Property Rent Law",
           sale16RentRef3: "Text of Article 16",
           gift528CivilTitle: "Article 528 of the Civil Code — Want to Gift Your Undivided Share? Partition Is Not a Condition",
           gift528CivilText: "Article 528: Gifting an undivided share is permitted even if the gifted property is capable of partition.",
           gift528CivilSimple: "<strong>In simple terms:</strong> If you own an undivided share, such as a quarter of a jointly owned property without a specific part of it being yours, you may gift your undivided share; the article covers even property capable of partition, so your share need not be separated before the gift merely because it is undivided. This concerns your own share, not another's, and the permissibility of gifting it, not the procedures for documenting it or transferring ownership. General awareness, not legal advice.",
           gift528CivilRef1: "Decree-Law No. 67 of 1980",
           gift528CivilRef2: "Civil Code",
           gift528CivilRef3: "Text of Article 528",
           mukhalasa115LabourTitle: "Signed a Settlement? Article 115 Voids Waiving Your Rights",
           mukhalasa115LabourText: "Article 115(2): Any term or agreement, made before or after this Law came into force, by which the worker waives any right granted by the Law is void; likewise, any settlement or clearance that reduces or waives the worker's rights arising under the employment contract during its term or within three months of its end is void where it violates this Law.",
           mukhalasa115LabourSimple: "<strong>In simple terms:</strong> A worker's mere signature on a settlement does not forfeit his right to the end-of-service benefit and his other dues, and does not exempt the employer from payment unless actual payment is proven by a payment voucher or bank transfer. Keep a copy of any paper you sign, your employment contract, and your salary slips or transfers. General awareness, not legal advice.",
           mukhalasa115LabourRef1: "Law No. 6 of 2010",
           mukhalasa115LabourRef2: "Private Sector Labour Law",
           mukhalasa115LabourRef3: "Text of Article 115(2)",
           rent25ServiceTitle: "Article 25 of the Property Rent Law — Unit Closed? Service by Posting on the Door Takes Effect",
           rent25ServiceText: "Article 25: The action is brought before the Rent Circuit by a statement of claim in an original and copies equal to the number of defendants, filed by the claimant or his representative with the court registry, containing the particulars required for statements of claim; the claimant pays the full fee when filing, and a lawyer's signature is not required. The registry sets a hearing within a week, the claimant endorses the original as aware of the hearing date (endorsement by whoever filed on his behalf suffices), and the registry gives the filer a certificate of the filing date and the number of attached copies. The registry administration sends the original and copies the same day or the next day at the latest to the service department to serve the defendant at least two days before the hearing, under the Civil and Commercial Procedure Code; exceptionally, the tenant (other than the State or a public person) may be served as follows: 1- the copy is delivered to the tenant at the leased property, or if he is absent, to whoever states he is his agent, works with or for him, or lives with him. 2- service is by posting on the door of the leased property or on a wall in a visible place at its entrance where: (a) no one validly receivable is found; (b) a person present, other than the tenant himself, refuses to sign for receipt; or (c) the leased property is closed. In all cases the server must draw up a report stating all steps taken; the Minister of Justice decides the form of the posting and its required particulars. Service takes effect from lawful delivery, from the tenant's own refusal, or from posting. Service in rent disputes is made once only. The original is returned to the registry for the case file before the hearing.",
           rent25ServiceSimple: "<strong>In simple terms:</strong> In rent cases, if the leased unit is closed or no one can validly receive the copy, service may be by posting on the door or a visible wall at the entrance, effective from the posting, and service in rent disputes is made once. Keep your contract address correct and have someone check the unit while you are away. General awareness, not legal advice.",
           rent25ServiceRef1: "Decree-Law No. 35 of 1978",
           rent25ServiceRef2: "Property Rent Law",
           rent25ServiceRef3: "Text of Article 25",
           press21UnnamedTitle: "Article 21(7) of the Press and Publications Law — Didn't Name Him? It Is Enough That the Intended Person Is Known",
           press21UnnamedText: "Article 21: It is prohibited to publish anything that: 7- harms the dignity, life or religious beliefs of persons, incites hatred or contempt of any group in society, publishes information about their financial affairs, or discloses a secret that would harm their reputation, wealth or trade name.",
           press21UnnamedSimple: "<strong>In simple terms:</strong> Not naming the person expressly does not protect you if the intended person is known from the published statements and the circumstances; the trial court may identify who the statements were directed at from their content. Think before you publish or repost. General awareness, not legal advice.",
           press21UnnamedRef1: "Law No. 3 of 2006",
           press21UnnamedRef2: "Press and Publications Law",
           press21UnnamedRef3: "Text of Article 21(7)",
           union122LabourTitle: "Article 122 of the Labour Law — Can the Union Sue on Behalf of a Member?",
           union122LabourText: "Article 122: Workers' and employers' organisations that are party to a collective labour contract may bring all actions arising from breach of the contract's provisions for the benefit of any of their members, without needing a power of attorney from him.",
           union122LabourSimple: "<strong>In simple terms:</strong> If a workers' or employers' organisation is party to the collective labour contract, it may bring actions arising from breach of that contract for any member, without a power of attorney from him. General awareness, not legal advice.",
           union122LabourRef1: "Law No. 6 of 2010",
           union122LabourRef2: "Private Sector Labour Law",
           union122LabourRef3: "Text of Article 122",
           safety87LabourTitle: "Articles 87 and 95 of the Labour Law — Didn't Use Protective Equipment? Your Compensation May Be Lost",
           safety87LabourText: "Article 87: The worker must use the protective means, undertake to use what is in his possession with care, and carry out the instructions set for his safety, health and protection from injuries and occupational diseases. Article 95: The worker's right to compensation for injury lapses if the investigation proves: (a) the worker deliberately injured himself; (b) the injury was due to the worker's gross and deliberate misconduct, including any act under the influence of alcohol or drugs and any violation of the instructions on protection from work hazards and occupational harm posted in a visible place at work, unless the injury causes the worker's death or permanent disability exceeding 25 percent of total disability.",
           safety87LabourSimple: "<strong>In simple terms:</strong> You must use protective equipment, care for what is in your possession, and follow occupational safety instructions. Violating posted protection instructions may forfeit injury compensation under Article 95, unless the injury causes death or permanent disability over 25% of total disability. General awareness, not legal advice.",
           safety87LabourRef1: "Law No. 6 of 2010",
           safety87LabourRef2: "Private Sector Labour Law",
           safety87LabourRef3: "Text of Articles 87 and 95",
           dv18CoerceTitle: "Article 18 of the Domestic Violence Protection Law — Forced to Withdraw the Complaint?",
           dv18CoerceText: "Article 18 of Decree-Law No. 11 of 2026 on Protection from Domestic Violence: coercing the victim of a domestic-violence crime to withdraw the complaint is punishable by imprisonment of not less than one week and not more than six months and a fine of not less than one hundred dinars and not more than one thousand dinars, or either penalty, unless another law provides a harsher penalty.",
           dv18CoerceSimple: "<strong>In simple terms:</strong> Coercing, threatening or pressuring the victim to withdraw a domestic-violence complaint is itself a crime, punishable by one week to six months' imprisonment and a fine of 100 to 1,000 dinars, or either, unless another law provides a harsher penalty. General awareness, not legal advice.",
           dv18CoerceRef1: "Decree-Law No. 11 of 2026",
           dv18CoerceRef2: "Protection from Domestic Violence",
           dv18CoerceRef3: "Text of Article 18",
           dv9NoWithdrawTitle: "Article 9 of the Domestic Violence Protection Law — When May the Complaint Not Be Withdrawn?",
           dv9NoWithdrawText: "Article 9 of Decree-Law No. 11 of 2026 on Protection from Domestic Violence: the victim or his legal representative may not withdraw the complaint, settle with the aggressor, or pardon him in: 1- crimes and acts of sexual abuse; 2- domestic-violence crimes against a child or a person lacking or of diminished capacity; 3- domestic-violence crimes by a child against a parent.",
           dv9NoWithdrawSimple: "<strong>In simple terms:</strong> In sexual-abuse cases, violence against a child or a person lacking or of diminished capacity, and children's violence against a parent, the complaint may not be withdrawn, settled or pardoned. General awareness, not legal advice.",
           dv9NoWithdrawRef1: "Decree-Law No. 11 of 2026",
           dv9NoWithdrawRef2: "Protection from Domestic Violence",
           dv9NoWithdrawRef3: "Text of Article 9",
           refuse401CivilTitle: "Article 401 of the Civil Code — The Creditor Refused to Accept Performance?",
           refuse401CivilText: "Article 401: 1- If the creditor, without acceptable justification, refuses performance duly offered to him, refuses to do the acts without which performance cannot be completed, or declares that he refuses performance, the debtor may serve notice on him recording this refusal. 2- Once notice is served, the creditor bears the risk of the thing's loss or damage, and the debtor may deposit the thing at the creditor's expense and claim compensation if warranted.",
           refuse401CivilSimple: "<strong>In simple terms:</strong> If the creditor unjustifiably refuses a valid offer of performance, you may serve notice recording the refusal; after notice he bears the risk of loss or damage, and you may deposit the thing at his expense and claim compensation if warranted. General awareness, not legal advice.",
           refuse401CivilRef1: "Decree-Law No. 67 of 1980",
           refuse401CivilRef2: "Civil Code",
           refuse401CivilRef3: "Text of Article 401",
           insurance6TrafficTitle: "Article 6 of the Traffic Law — Renewing Your Car Licence? Check the Insurance Period",
           insurance6TrafficText: "Article 6: Licensing any motor vehicle or renewing its licence requires insurance against civil liability arising from the vehicle's accidents, valid for the licence period; the Minister of Interior issues a decision on the rules, conditions and tariff of this insurance and the cases in which insurance companies must pay compensation arising from vehicle accidents upon settlement. (Amended by Decree-Law No. 5 of 2025)",
           insurance6TrafficSimple: "<strong>In simple terms:</strong> To license a motor vehicle or renew its licence, it must carry civil-liability insurance for its accidents, valid throughout the licence period; the condition is about the type of cover and its duration, not merely having a policy on renewal day. General awareness, not legal advice.",
           insurance6TrafficRef1: "Decree-Law No. 67 of 1976",
           insurance6TrafficRef2: "Traffic Law",
           insurance6TrafficRef3: "Text of Article 6",
art70LeaveTitle: "Articles 70 and 73 of the Labour Law — Cash for Unused Leave on Termination",
          art70LeaveText: "The worker is entitled to annual leave of no less than thirty working days with pay, provided that the worker becomes entitled to leave for the first year after spending at least six months in the employer's service. Weekly rest days, official holidays and sick leave days falling within the annual leave are not counted as part of it, and the worker is entitled to leave for fractions of a year in proportion to the period spent at work, even if it is the first year of service.",
          art70LeaveSimple: "<strong>In simple terms:</strong> You get 30 working days of annual leave per year of service — so a year and a half means 45 days; subtract the days you took and the rest is your balance. When your service ends, the employer must pay you cash for every unused day of that balance, based on your last wage (Article 73): one day's pay equals your last monthly wage divided by 30. That is in addition to the end-of-service benefit (Article 53) and three months' notice pay if the employer ended the contract without notice (Article 44). Ask for a written statement of your dues before signing any settlement, and note that a labour claim is not heard, when denied, after one year from the end of the contract (Article 144).",
          art70LeaveRef1: "Law No. 6 of 2010",
          art70LeaveRef2: "Private Sector Labour Law",
          art70LeaveRef3: "Text of Articles 70 and 73",
          art11RentTitle: "Article 11 of the Real Estate Leasing Law — The Agreed Rent Is Binding; No Unilateral Increase",
          art11RentText: "The rent agreed upon in the lease contract shall be binding on both contracting parties and may not be amended except by their agreement or for reasons prescribed by law. However, each of the lessor and the lessee may invoke the market rent if they have not agreed amicably on the rent at least once every five years, unless the lease was concluded for a longer period, in which case the agreed rent shall apply until the end of the contract term, and in estimating the market rent regard shall be had to Article 4 of this Law. In all cases, the difference between the rent in force between the parties and the market rent may not exceed one hundred per cent of the rent in force, and this percentage may be amended by decree. The provisions of this Article shall apply to contracts in force at the time this Law comes into effect.",
          art11RentSimple: "<strong>In simple terms:</strong> The rent written in the contract is binding on both parties: the landlord cannot raise it unilaterally and you cannot demand a reduction unilaterally; it can only be changed by mutual agreement or for reasons the law provides. If you have not agreed amicably on the rent at least once every five years, either party may invoke the market rent through the Rental Disputes Court, and the difference between the current rent and the market rent may not exceed 100% of the current rent. If the contract is for a longer term than five years, the agreed rent applies until the end of the term. The right move: pay your old rent, keep proof of payment, and if the landlord refuses to accept it, make a formal legal offer and then deposit it with the Enforcement Department's treasury.",
          art11RentRef1: "Decree-Law No. 35 of 1978",
          art11RentRef2: "Real Estate Leasing Law",
          art11RentRef3: "Text of Article 11",
          art23ClearTitle: "Article 23 of the Real Estate Leasing Law — Returning the Property and Getting a Clearance Before Handing Over the Key",
          art23ClearText: "Upon the expiry of the lease for any reason, the lessee must return the leased property; if he keeps it in his possession without right, he shall be liable to pay for the extra period compensation equal to double the rent, without prejudice to the lessor's right to evict him. The lessee shall return the property in the condition in which he received it, except for any destruction or damage that befell the property for a reason beyond his control. If the property was delivered to the lessee without a written record or a statement of its condition, it shall be presumed, until proof to the contrary, that the lessee received the property in good condition. If the lessee has made any construction, planting or other improvements in the property, he may, upon the expiry of the lease, leave them or remove them at his own expense without harming the property, unless otherwise agreed.",
          art23ClearSimple: "<strong>In simple terms:</strong> When the lease ends for any reason, you must return the flat in the condition you received it in, except for damage beyond your control. If you stay on after the contract ends without right, you pay compensation equal to double the rent for the extra period. If you received the flat without a handover record or a statement of its condition, the law presumes you received it in good condition until proven otherwise — which is why, before handing over the key, you should ask the landlord for a written clearance: receipt of the key, the property is sound and defect-free, with the date and signature. Photograph the flat with dated photos on handover day and keep a copy of the clearance.",
          art23ClearRef1: "Decree-Law No. 35 of 1978",
          art23ClearRef2: "Real Estate Leasing Law",
          art23ClearRef3: "Text of Article 23",
          art7477ArbounTitle: "Articles 74–77 of the Civil Code — Earnest Money Is the Price of the Option to Withdraw",
          art7477ArbounText: "Payment of earnest money at the time the contract is concluded implies that each party has the option to withdraw from it, unless it appears that they intended otherwise or custom provides otherwise. If the party who paid the earnest money withdraws, he forfeits it; if the party who received it withdraws, he must return it and pay an equal amount in addition — all without regard to any damage resulting from the withdrawal.",
          art7477ArbounSimple: "<strong>In simple terms:</strong> Earnest money is, in principle, the price of the option to withdraw: if you withdraw, you lose it; if the party who received it withdraws, he must return it plus an equal amount, even if no damage resulted — unless you agreed otherwise or custom provides otherwise. If no deadline for exercising the option was set, the option remains until one of the parties does something showing a wish to confirm the contract (Article 76). If performance becomes impossible for a reason attributable to one party, his liability is limited to the earnest money; if the impossibility is due to a foreign cause beyond either party's control, the earnest money must be returned in full to the payer (Article 77). Example: you pay 500 dinars as earnest money and withdraw — the 500 is gone; if the seller withdraws, he returns 1,000 dinars to you.",
          art7477ArbounRef1: "Civil Code No. 67 of 1980",
          art7477ArbounRef2: "Civil Code",
          art7477ArbounRef3: "Text of Articles 74–77",
          contract3Title: "Three Clauses to Check Before Signing Your Employment Contract (Articles 28, 30, 32 and 44)",
          contract3Text: "The employment contract must be in writing and must state, in particular, the date of its conclusion, the date it takes effect, the value of the wage, the duration of the contract if it is for a fixed term, and the nature of the work. It shall be drawn up in three copies, one given to each party and the third deposited with the competent authority at the Ministry. If the employment contract is not set out in a written instrument, the contract shall be deemed to exist, and in that case the worker may prove his rights by all means of proof.",
          contract3Simple: "<strong>In simple terms:</strong> Before signing your employment contract, check these three clauses. First, the contract must be in writing, stating its date, effective date, wage, duration and nature of work, in three copies — one for you, one for the employer, and the third deposited with the Ministry; if it is not written, the contract still exists and you may prove your rights by any means of proof (Article 28). Second, the probation period is at most 100 working days, either party may end the contract during it without notice, and it cannot be renewed with the same employer (Article 32). Third, a fixed-term contract runs from one to five years and is renewed by agreement of both parties (Article 30), and if your contract is open-ended, the notice period before termination is three months if you are paid monthly (Article 44).",
          contract3Ref1: "Law No. 6 of 2010",
          contract3Ref2: "Private Sector Labour Law",
          contract3Ref3: "Text of Articles 28, 30, 32 and 44",
          art582DefectTitle: "Articles 582 and 583 of the Civil Code — Hidden Defects in a Rented Flat",
          art582DefectText: "The lessor warrants to the lessee that the leased property is free of defects that prevent its use or substantially diminish that use. However, the lessor does not warrant a defect that custom tolerates, nor a defect the lessee knew of at the time of contracting or could have discovered had he inspected the property with due care — unless the lessee proves that the lessor assured him the property was free of that defect, or deliberately concealed it in bad faith.",
          art582DefectSimple: "<strong>In simple terms:</strong> The landlord warrants that the flat is free of defects that prevent its use or substantially diminish it — such as leaking pipes, hidden dampness or a broken air conditioner that does not show on inspection. If a defect appears, you may ask for it to be repaired, or repair it yourself at the landlord's expense if the repair does not burden the landlord, and you may then ask for the lease to be rescinded or the rent reduced, with compensation where applicable (Article 583). Any clause exempting the landlord from this warranty is void if he deliberately concealed the cause of the warranty (Article 584). But note: the landlord does not warrant a defect custom tolerates, nor one you knew of or could easily have discovered by ordinary inspection — unless he assured you the flat was free of it or deliberately concealed it. Notify the landlord as soon as you discover the defect (Article 593); minor repairs arising from ordinary use are on you (Article 594).",
          art582DefectRef1: "Civil Code No. 67 of 1980",
          art582DefectRef2: "Civil Code",
          art582DefectRef3: "Text of Articles 582, 583, 584, 593 and 594",
          moneyTransferredTitle: "Articles 543 and 548 of the Civil Code — You Transferred Money to Someone and He Did Not Return It",
          moneyTransferredText: "A loan is a contract under which the lender undertakes to pay the borrower a sum of money, on condition that the borrower returns to him the like of it in kind, quality and quantity.",
          moneyTransferredSimple: "<strong>In simple terms:</strong> If you transferred money to someone as a loan, he must return the like of it in kind, quality and quantity (Article 543); if you did not agree on a deadline, or agreed that repayment is when he is able, the judge sets a suitable time for repayment according to the circumstances (Article 548). A loan is without interest, and any interest condition is void without affecting the loan contract itself (Article 547) — so your principal comes back to you in full. The proof that turns a verbal promise into a right: the transfer receipt or bank statement, WhatsApp messages in which he admits the debt or promises to pay, and a written acknowledgement from him that he received the amount. If he took the money from the start by a trick — a fake project or a false promise — that is fraud under Article 231 of the Penal Code, punishable by up to 3 years' imprisonment and a fine of up to 3,000 dinars (Article 232). And even if you cannot prove it was a loan, you have an unjust-enrichment claim: whoever enriches himself without a lawful cause at another's expense must compensate him (Article 262).",
          moneyTransferredRef1: "Civil Code No. 67 of 1980",
          moneyTransferredRef2: "Civil Code",
          moneyTransferredRef3: "Text of Articles 543, 547, 548 and 262",
          usedCarDefectTitle: "Article 489 of the Civil Code — You Bought a Used Car and a Defect Appeared",
          usedCarDefectText: "The seller is bound by the warranty in accordance with Article 485 if, at the time of sale, the sold thing has a defect that diminishes its value or its usefulness according to the purpose intended from it, as gathered from what is stated in the contract, or from what is apparent from the nature of the thing sold or the purpose for which it was made.",
          usedCarDefectSimple: "<strong>In simple terms:</strong> The seller warrants a hidden defect — a defect that existed at the time of sale and diminishes the car's value or usefulness, such as a broken gearbox or an engine problem that does not show on an ordinary inspection. But note: the seller does not warrant a defect you knew of at the time of sale, nor one that was easy to discover by ordinary inspection (Article 491) — unless he assured you the car was free of it or deliberately concealed it in bad faith. Nor does he warrant a defect custom tolerates, such as ordinary wear (Article 490). If you discover a defect, you must notify the seller immediately in writing (Article 492), or your right lapses. You may ask to rescind the sale, return the car and recover your money with compensation, or keep the car and ask for a reduction of the price with compensation. And mind the deadline: a warranty claim lapses one year after the car is delivered, even if you discovered the defect only afterwards (Article 496) — unless the seller deliberately concealed it in bad faith, in which case he cannot rely on the one-year period. Even an 'as is' clause does not protect him if he deliberately concealed the defect (Article 495).",
          usedCarDefectRef1: "Civil Code No. 67 of 1980",
          usedCarDefectRef2: "Civil Code",
          usedCarDefectRef3: "Text of Articles 489, 490, 491, 492, 495 and 496",
          promissoryNoteTitle: "Articles 506 and 509 of the Commercial Code — Promissory Note vs Cheque and Signing in Blank",
          promissoryNoteText: "A promissory note shall contain the following particulars: (1) the order clause, or the words 'promissory note' written in the text of the note, in the language in which it was written; (2) the date and place of creation of the note; (3) the name of the person to whom payment is due, or to his order; (4) an unconditional promise to pay a specific sum of money; (5) the maturity date; (6) the place of payment; (7) the signature of the maker of the note.",
          promissoryNoteSimple: "<strong>In simple terms:</strong> A promissory note and a cheque are both commercial papers, but the difference between them is big. A promissory note is a promise by the maker — the person who signed it — to pay a specific sum to a specific person on a specific date, and the maker is bound in it as the acceptor of a bill of exchange is bound (Articles 506 and 509) — a debt deferred to a date. A cheque, under Article 532, is payable on sight — your money now, not later — it may only be drawn on a bank (Article 513), and the drawer must have funds with the drawee at the time of issue (Article 514). The most important difference: a cheque without funds is a crime — Article 237 of the Penal Code: up to 3 years' imprisonment and a fine of up to 500 dinars for whoever issues a cheque with no payment consideration in bad faith, withdraws his balance after issuing it, or instructs the bank not to pay it. And mind the deadline: the complaint to the Public Prosecution must be made within 4 months of the date written on the cheque (Article 237 bis (a)), and a cheque drawn in Kuwait must be presented for payment within one month (Article 533). A promissory note has no criminal protection like the cheque — it is collected civilly by a payment order. And the most dangerous thing: signing in blank — Article 262 of the Penal Code: whoever is entrusted with a paper signed in blank and writes above your signature a debt instrument contrary to what was agreed is punished with up to 3 years' imprisonment and a fine of up to 225 dinars.",
          promissoryNoteRef1: "Commercial Code No. 68 of 1980",
          promissoryNoteRef2: "Commercial Code",
          promissoryNoteRef3: "Text of Articles 506, 509, 532 and 533",
          homeLicenceTitle: "Article 1 of the Commercial Shop Licences Law — Home Licence vs Commercial Licence",
          homeLicenceText: "No establishment or office may be opened or owned for the purpose of engaging in trade or practising a profession or craft except after obtaining a licence to that effect from the Ministry of Commerce and Industry, unless the practice of the profession or craft is subject to special laws, decrees or resolutions.",
          homeLicenceSimple: "<strong>In simple terms:</strong> Any commercial activity without a licence is a violation from the start. The commercial licence: a shop or office, valid for four years, and its condition is to be Kuwaiti or GCC national and aged 21 or over (Article 3 of Law No. 111 of 2013). The home licence — the freelance business licence — is new, under Ministerial Decision No. 216 of 2026: you work from your home without a shop, but with conditions: a single-person company, with you as founder and manager, Kuwaiti national, aged 21 or over, of full capacity, and with no final judgment of a custodial sentence for a felony or a crime against honour or trust unless rehabilitated (Article 3), and the licence is for four years, renewable (Article 4). You must set an address for the company — a chosen address, a PO box, or a registered email with the Civil Information Authority — plus the property owner's consent if your home is the address (Article 3). Most importantly: you may not receive clients at home (Article 10) — sell online or at exhibitions and temporary markets (Article 12). You must have a bank account in the company's name and use only electronic payment approved by the Central Bank (Article 8), and display the company name and commercial registration number on your website and accounts (Article 9). Activities are not open-ended — they are set by an approved table under Decision No. 217 of 2026. And the risk: if you work under someone else's licence or rent your licence to someone else, that is commercial concealment — Decree-Law No. 78 of 2026 on combating commercial concealment enters into force in February 2027, and its penalty is imprisonment of no less than one year and no more than three years, and a fine of no less than ten thousand dinars and no more than one hundred thousand dinars, or the equivalent of the profits, whichever is greater (Articles 2 and 3).",
          homeLicenceRef1: "Law No. 111 of 2013",
          homeLicenceRef2: "Commercial Shop Licences Law",
          homeLicenceRef3: "Text of Article 1 + Ministerial Decision 216 of 2026",
          divorceSettlementTitle: "Article 111 of the Personal Status Law — Divorce-by-Agreement Settlement: What It Must Cover",
          divorceSettlementText: "Khula is the husband's divorce of his wife for compensation they agree upon, by the words of khula, divorce or mubara'a, or words of similar meaning. Khula may only be effected by the spouses, or by those they authorise.",
          divorceSettlementSimple: "<strong>In simple terms:</strong> Divorce by agreement — khula — is the husband divorcing his wife for compensation they agree upon (Article 111), and a divorce for compensation is irrevocable and ends the marriage immediately (Articles 98 and 110). Before you sign, agree on five points. First, custody: custody belongs to the mother (Article 189), and if the father conditions keeping the child with him during the custody period, the khula is valid but the condition is void, and the custodian takes the child (Article 118). Second, maintenance: a solvent father must maintain his poor child who is unable to earn until he becomes self-sufficient (Article 202), and the mut'a — which is no more than one year's maintenance — is not due if the divorce is with the wife's consent (Article 165), unless you agree on a substitute amount and write it down. Third, housing: the rent of the custody home is on whoever owes the child's maintenance (Article 198), and the custodian receives the child's maintenance, including his housing rent (Article 197). Fourth, visitation: the right of visitation belongs to the parents and grandparents only, and the custodian may not prevent any of them; if there is prevention, the judge sets a periodic time and a suitable place (Article 196). Fifth, the deferred dowry: the deferred dowry becomes due upon irrevocable divorce — that is, upon the divorce (Article 56) — so it must be written in the agreement: paid in full, or expressly waived as part of the compensation. And the golden rule (Article 115): the agreed compensation is what is due, and nothing that was not made compensation is dropped — any right you did not mention in the agreement remains yours. Write everything down before you sign.",
          divorceSettlementRef1: "Personal Status Law No. 51 of 1984",
          divorceSettlementRef2: "Personal Status Law",
          divorceSettlementRef3: "Text of Articles 111, 115, 118 and 196",
          travelChildrenTitle: "Article 195 of the Personal Status Law — Travelling with the Children Without the Other Parent's Consent",
          travelChildrenText: "The custodian may not travel with the child to another country for residence except with the permission of his guardian or his executor. The guardian, whether the father or another, may not travel with the child for residence during the period of custody except with the permission of the custodian.",
          travelChildrenSimple: "<strong>In simple terms:</strong> The custodian — usually the mother, since Article 189 gives her custody first — may not travel with the child to another country for residence except with the permission of his guardian or executor, and the guardian is usually the father. The reverse is also true: the father may not travel with the child for residence during the custody period except with the custodian's permission — the permission is mutual, not one-sided. This restriction runs throughout the custody period — the mother's custody of a boy ends when he reaches puberty, and of a girl when she marries and the marriage is consummated (Article 194). Article 195 speaks of residence travel, not a short trip — but if there is a dispute between you or a travel ban in force, do not travel except with permission. If the other party refuses to give permission, the solution is not to travel without it — the solution is to ask the interim judge at the Family Court for an order on petition permitting the travel, and the same judge may order a ban on the child's travel or the issuance, renewal and delivery of his passport (Article 11 of Family Court Law No. 12 of 2015). Travelling without permission violates Article 195, and the other party may go to court and ask for a travel ban — besides which, travel cuts off his right of visitation, and Article 196 gives the right of visitation to the parents and grandparents, and the custodian may not prevent them. Note: the rules above are from Personal Status Law No. 51 of 1984 (the general law); Jaafari family rules have a special regime under Law No. 124 of 2019.",
          travelChildrenRef1: "Personal Status Law No. 51 of 1984",
          travelChildrenRef2: "Personal Status Law",
          travelChildrenRef3: "Text of Articles 189, 194, 195 and 196",
          medicalErrorTitle: "Article 34 of the Medical Practice Law — Medical Error: Where and When to Complain",
          medicalErrorText: "The doctor is not liable for the outcome reached by the patient as long as he exercised the necessary care and resorted to all available means that a person in similar circumstances and speciality would explore and be expected to follow, according to his degree and his scientific, practical and professional level, in diagnosing or treating the disease.",
          medicalErrorSimple: "<strong>In simple terms:</strong> The doctor is not liable for the outcome if he exercised the necessary care and used all available means. But he is liable if he violates or is ignorant of established medical principles, falls short in your care and follow-up, or performs an operation outside his speciality (Article 34). And note: known complications are not a medical error — if the harm came from recognised complications, or from your own negligence or refusal of treatment, he is not liable. Where to complain? Not the Ministry of Health — the Medical Responsibility Authority is exclusively competent to give the technical opinion on medical errors, in the government or private sector (Article 37). File your complaint online on the Authority's website with Hawiyati, attach your documents, and track it on the Sahel app. The committee issues its report within ninety days (Article 48), and you may object to it within fifteen days of receiving it (Article 49). If the error is proven, the disciplinary penalties reach a fine of one thousand dinars and suspension of the licence for a year or its revocation (Article 75). Compensation, however, is a civil claim before the court — whoever causes harm to another by his wrongful act must compensate him (Article 227 of the Civil Code). And do not delay: claims lapse after three years from the date of the medical act (Article 84).",
          medicalErrorRef1: "Law No. 70 of 2020",
          medicalErrorRef2: "Medical Practice Law",
          medicalErrorRef3: "Text of Articles 34, 37, 48, 49, 75 and 84",
          art146Title: "Labour Lawsuits — The Complaint Comes First (Articles 144 and 146)",
          art146Text: "The lawsuit must be preceded by an application submitted by the worker, or those entitled through the worker, to the competent Labour Department. The Department shall summon the two parties to the dispute or their representatives, and if it fails to settle the dispute amicably it must refer it to the Court of First Instance within one month from the date the application was submitted. The referral shall be by a memorandum containing a summary of the dispute, the pleas of both parties and the Department’s observations.",
          art146Simple: "<strong>In simple terms:</strong> You cannot file a labour lawsuit straight away; first submit an application (complaint) to the competent Labour Department. The Department summons both parties and tries to settle, and if it cannot, it refers the dispute to the Court of First Instance within one month of the application. Note: a labour claim is not heard, when denied, after one year from the date the employment contract ended (Article 144).",
          art146Ref1: "Law No. 6 of 2010",
          art146Ref2: "Private Sector Labour Law",
          art146Ref3: "Text of Articles 144 and 146",
          art12cTitle: "Article 12 of the Consumer Protection Law — Production and Expiry Dates in Arabic",
          art12cText: "The supplier, producer or importer — as the case may be — must place in Arabic, on the goods, the particulars required by the standard specifications approved in Kuwait or in the GCC states, or any particulars required by any other law or by the Executive Regulation of this Law, in particular the specifications and production date of the goods, their expiry date, their components and characteristics, any dangers they may involve, any precautions for their use, and the precautions to be observed to avoid their risks, with a full analysis of their components, in a clear and easily readable manner.",
          art12cSimple: "<strong>In simple terms:</strong> Every product you buy must have its production date, expiry date, components and any danger or warning about its use written on it in Arabic — clearly and easy to read. If you find a product with no expiry date in Arabic, that violates Article 12 and you can report it to the Consumer Protection Department.",
          art12cRef1: "Law No. 39 of 2014",
          art12cRef2: "Consumer Protection Law",
          art12cRef3: "Text of Article 12",
          art33phTitle: "Using a Mobile Phone by Hand While Driving — Article 33 bis of the Traffic Law",
          art33phText: "Without prejudice to the measures prescribed in this Law or to any harsher penalty in any other law, whoever commits any of the following acts shall be punished with imprisonment of up to three months and a fine of no more than three hundred dinars and no less than one hundred and fifty dinars, or either penalty — including: using a mobile phone by hand while driving.",
          art33phSimple: "<strong>In simple terms:</strong> Holding your phone in your hand while driving is one of the acts punishable under Article 33 bis; the reconciliation order is 75 dinars, and if the violation is referred to court the penalty is up to 3 months’ imprisonment and/or a fine of 150 to 300 dinars.",
          art33phRef1: "Decree-Law No. 67 of 1976",
          art33phRef2: "Traffic Law as amended by Decree-Law No. 5 of 2025",
          art33phRef3: "Text of Article 33 bis",
          art33noiseTitle: "Tyre Screeching and Exhaust Noise — Article 33 bis of the Traffic Law",
          art33noiseText: "Without prejudice to the measures prescribed in this Law or to any harsher penalty in any other law, whoever commits any of the following acts shall be punished with imprisonment of up to three months and a fine of no more than three hundred dinars and no less than one hundred and fifty dinars, or either penalty — including: moving a vehicle with high acceleration so that the tyres make a disturbing noise, and driving a motor vehicle that makes disturbing noises.",
          art33noiseSimple: "<strong>In simple terms:</strong> Moving a vehicle with high acceleration so the tyres make a disturbing noise (drifting/screeching), and driving a motor vehicle that makes disturbing noises (exhaust noise), are acts punishable under Article 33 bis; the reconciliation order is 75 dinars, and if referred to court the penalty is up to 3 months’ imprisonment and/or a fine of 150 to 300 dinars.",
          art33noiseRef1: "Decree-Law No. 67 of 1976",
          art33noiseRef2: "Traffic Law as amended by Decree-Law No. 5 of 2025",
          art33noiseRef3: "Text of Article 33 bis",
          art3cybTitle: "Article 3 of the Cybercrime Law — Forging an Electronic Document",
          art3cybText: "Whoever forges or destroys an electronic document, record or signature, an electronic data-processing system, an automated electronic system, a website, a computer system or an electronic system, by fabrication, alteration, distortion or any other means, using a means of information technology, shall be punished with imprisonment of up to three years and a fine of no less than three thousand dinars and no more than ten thousand dinars, or either penalty.",
          art3cybSimple: "<strong>In simple terms:</strong> Forging an electronic document, record or signature — by any means — is a crime punishable by up to 3 years’ imprisonment and a fine of 3,000 to 10,000 dinars.",
          art3cybRef1: "Law No. 63 of 2015",
          art3cybRef2: "Information Technology Crimes Law",
          art3cybRef3: "Text of Article 3",
          art4cyb1Title: "Article 4 of the Cybercrime Law — Disrupting Access to an Electronic Service Website",
          art4cyb1Text: "Whoever deliberately obstructs or disrupts access to an electronic service website, or access to devices, software or sources of electronic data or information, by any means, through the information network or using a means of information technology, shall be punished with imprisonment of up to two years and a fine of no less than two thousand dinars and no more than five thousand dinars, or either penalty.",
          art4cyb1Simple: "<strong>In simple terms:</strong> Deliberately blocking access to an electronic service website or to data — by any means — is punishable by up to 2 years’ imprisonment and a fine of 2,000 to 5,000 dinars.",
          art4cyb1Ref1: "Law No. 63 of 2015",
          art4cyb1Ref2: "Information Technology Crimes Law",
          art4cyb1Ref3: "Text of Article 4",
          art4cyb3Title: "Article 4 of the Cybercrime Law — Eavesdropping on Other People’s Messages",
          art4cyb3Text: "Whoever deliberately eavesdrops on, picks up or intercepts, without right, anything sent through the information network or a means of information technology shall be punished with imprisonment of up to two years and a fine of no less than two thousand dinars and no more than five thousand dinars, or either penalty. If he discloses what he obtained, he shall be punished with imprisonment of up to three years and a fine of no less than three thousand dinars and no more than ten thousand dinars, or either penalty.",
          art4cyb3Simple: "<strong>In simple terms:</strong> Eavesdropping on, picking up or intercepting other people’s messages without right is a crime punishable by up to 2 years’ imprisonment and a fine of 2,000 to 5,000 dinars, and if you disclose what you obtained the penalty rises to up to 3 years’ imprisonment and a fine of 3,000 to 10,000 dinars.",
          art4cyb3Ref1: "Law No. 63 of 2015",
          art4cyb3Ref2: "Information Technology Crimes Law",
          art4cyb3Ref3: "Text of Article 4",
          art13cybTitle: "Article 13 of the Cybercrime Law — Confiscation of Devices Used in the Crime",
          art13cybText: "Confiscation may be ordered of the devices, software or means used in committing any of the crimes provided for in this Law, or of the proceeds thereof. Closure may be ordered of the shop or site in which any of these crimes was committed, if committed with the knowledge of its owner, for a period of up to one year as appropriate, without prejudice to the rights of bona fide third parties or the injured party’s right to appropriate compensation. Closure of the shop or site shall be mandatory if any of these crimes is repeated with the knowledge of its owner.",
          art13cybSimple: "<strong>In simple terms:</strong> If you use your phone or device in a cybercrime, the court may order the device confiscated, along with the proceeds of the crime, and may close the shop or site where the crime took place if its owner knew — and closure becomes mandatory if the crime is repeated with the owner’s knowledge.",
          art13cybRef1: "Law No. 63 of 2015",
          art13cybRef2: "Information Technology Crimes Law",
          art13cybRef3: "Text of Article 13",
          faqTitle: "Frequently Asked Questions",
          faqDesc: "Questions we are repeatedly asked on the page, with simplified answers.",
          faqEmpty: 'No questions match your search right now. Try another word, or ask us directly through the <a href="consult.html">consultation form</a>.',
          followTitle: "Follow Us on Social Media",
          followDesc: "Daily content — short reels and Q&A cards — is published first on Facebook, TikTok, Instagram, Threads and Telegram.",
          appTitle: "Alqanun Balkuwaiti Android App",
          appChoose: "Choose the version that suits you. Both are free and download directly from our website:",
          appFullTitle: "Full standalone app",
          appDesc: "A professional design with a side menu and your account benefits; topics, library, law articles and tools are bundled inside and work offline.",
          appFullDownload: "Download the full app APK",
          appMeta: "Official release 1.5 — 51 MB — Android 7 or later",
          appLiteTitle: "Light app connected to the website",
          appLiteDesc: "Very small, shows the website itself so every update reaches you as soon as it is published, and needs an internet connection.",
          appLiteDownload: "Download the light app APK",
          appLiteMeta: "Version 1.0 — 194 KB — Android 7 or later",
          appStep1: "Tap the download button and wait for the file to finish downloading.",
          appStep2: "Open the file and allow installation from this source if your phone asks.",
          appStep3: "Tap “Install”, then “Open”. The app will appear on your home screen.",
          appIos: "On iPhone: tap the browser Share button, then “Add to Home Screen”.",
          fbTitle: "Facebook — Alqanun Balkuwaiti",
          fbDesc: "A legal services page from Kuwait City, created on 1 November 2022, publishing a daily legal insight with the text of the article and the Court of Cassation judgment number.",
          fbPoint1: "A legal services page from Kuwait City",
          fbPoint2: "Created on 1 November 2022",
          fbPoint3: "Publishes a daily legal insight with the text of the article and the Court of Cassation judgment number",
          followers: "followers",
          visitPage: "Visit the page",
          ttTitle: "TikTok —",
          ttDesc: "Kuwaiti law made simple: short videos answering legal questions from your daily life, in a “did you know” Q&A style.",
          ttPoint1: "Kuwaiti law, made simple",
          ttPoint2: "Short videos answering legal questions from your daily life",
          ttPoint3: "In a “did you know” Q&A style",
          videos: "videos",
          likes: "likes",
          visitAccount: "Visit the account",
          igTitle: "Instagram —",
          thTitle: "Threads —",
          igDesc: "A creator account under the name “Alqanun Balkuwaiti” (Kuwaiti Law): reels and simplified legal awareness cards, with the text of the article and the Cassation judgment number.",
          igPoint1: "A creator account under the name “Alqanun Balkuwaiti” (Kuwaiti Law)",
          igPoint2: "Reels and simplified legal awareness cards",
          igPoint3: "With the text of the article and the Cassation judgment number",
          thPoint1: "An account under the name “Alqanun Balkuwaiti” (Kuwaiti Law) on Threads",
          thPoint2: "Short legal posts and simplified awareness cards",
          thPoint3: "With the text of the article and the Cassation judgment number",
          tgTitle: "Telegram —",
          tgPoint1: "A channel under the name “Alqanun Balkuwaiti” (Kuwaiti Law) on Telegram",
          tgPoint2: "Simplified legal awareness: work, family, traffic, rights",
          tgPoint3: "With the text of the article and the Cassation judgment number",
          dsTitle: "Brand Identity & Design System",
          dsDesc: "The site's approved colour palette: a navy befitting the gravity of law, and a gold that stands for distinction and trust — with clear Arabic typefaces for headings and body text.",
          sw1Name: "Primary Navy", sw1Use: "Headings, headers and formal backgrounds",
          sw2Name: "Gold", sw2Use: "Buttons, highlights and logos",
          sw3Name: "Deep Navy", sw3Use: "Dark section backgrounds and the footer",
          sw4Name: "Warm Light Background", sw4Use: "Page background in light mode",
          sw5Name: "Light Gold", sw5Use: "Gold text on dark backgrounds",
          sw6Name: "WhatsApp Green", sw6Use: "WhatsApp contact buttons only",
          typeTitle: "Fonts & Buttons",
          typeHeadLabel: "Headings font — Cairo Bold",
          typeHeadSample: "Kuwaiti law made simple",
          typeBodyLabel: "Body font — Tajawal",
          typeBodySample: "We explain your rights and duties in simple language, citing the text of the article and the Court of Cassation judgment number.",
          typeBtnLabel: "Site buttons",
          btnPrimary: "Primary button — Gold",
          btnSecondary: "Secondary button — Navy",
          dsNote: "The site automatically supports light and dark modes based on your device settings, and is available in Arabic (right-to-left) and English (left-to-right).",
          consultTitle: "Contact Us & Request Your Consultation",
          consultDesc: "Fill in the form and choose how to send it: WhatsApp or email, and we will read the details of your case carefully.",
          infoPhoneTitle: "Phone & WhatsApp",
          infoPhoneText: "Press the call button to reveal the number; it is also available for WhatsApp messages to request a consultation.",
          infoMailTitle: "Email",
          infoMailText: "Press the email button to reveal the address, then send your documents and case details to it.",
          infoStepsTitle: "How to request a consultation",
          step1T: "Fill in the form", step1D: "Write your name, phone number and a brief summary of your consultation topic.",
          step2T: "Send via WhatsApp or email", step2D: "Your request is prepared as ready text and opened in the app you choose.",
          step3T: "We review your case and contact you", step3D: "After reviewing the details, we will contact you about your consultation.",
          anonTitle: "Anonymous contact with a follow-up code",
          anonDesc: "Write your inquiry with no name, phone or email. You will get a secret code to save; with it you can see our reply and continue the conversation on this site. Replies are general legal awareness, not legal advice.",
          anonMsgPh: "Briefly write your inquiry: what happened? When? What do you want to know?",
          anonSend: "Send inquiry",
          anonHaveCode: "Already have a follow-up code?",
          anonCodePh: "Enter your follow-up code",
          anonOpen: "Open conversation",
          anonReplyPh: "Write another message…",
          formTitle: "Consultation Request Form",
          formDesc: 'Fields marked with <span style="color:#B3261E">*</span> are required. Do not share sensitive data you do not need to in your first message.',
          fNameLabel: "Full name", fNamePh: "Write your full name",
          fPhoneLabel: "Phone number", fPhonePh: "Write your phone number",
          fDeptLabel: "Branch of law", fDeptPlaceholder: "— Choose a section —",
          fMsgLabel: "Case details", fMsgPh: "Briefly explain your case: what happened? When? And what exactly do you want to know?",
          sendWa: "Send via WhatsApp",
          sendMailBtn: "Send via email",
          formNote: "When you press send, a ready message with your request opens in WhatsApp or your email app — review it, then send it yourself.",
          disclaimer: "<strong>Important notice:</strong> All content published on this website and on our pages is general legal awareness. It is not legal advice and does not replace consulting a lawyer about your specific case, as every incident has its own circumstances and details.",
          footBrandSub: "Lawyer & Legal Consultant — Kuwait City",
          footDesc: "A daily legal insight with the text of the article and the Court of Cassation judgment number, in simple Kuwaiti language that explains your rights and duties without complication.",
          footDeptsTitle: "Branches of Law",
          footLinksTitle: "Quick Links",
          footAboutTitle: "About the Site",
          footFollowTitle: "Follow Us",
          footContactTitle: "Contact Us",
          flConsult: "Request a consultation",
          flFb: "Our Facebook page",
          flTt: "Our TikTok account",
          flIg: "Our Instagram account",
          flTh: "Our Threads account",
          flTg: "Our Telegram channel",
          callLabel: "Call:",
          footRights: "All rights reserved to Alqanun Balkuwaiti 2026",
          footDisclaimer: "Content is general awareness, not legal advice.",
          visitorsLabel: "Site visits:",
          waAria: "Contact us on WhatsApp",
          waLabel: "Chat on WhatsApp"
        }
      };

      function setLang(next){
        lang = next;
        try { window.localStorage.setItem("qbk-lang", next); } catch (e) {}
        var dict = I18N[next];
        document.documentElement.lang = next;
        document.documentElement.dir = next === "en" ? "ltr" : "rtl";
        Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function(el){
          var k = el.getAttribute("data-i18n");
          if (dict[k] != null) el.textContent = dict[k];
        });
        Array.prototype.forEach.call(document.querySelectorAll("[data-ar][data-en]"), function(el){
          el.textContent = el.getAttribute(next === "en" ? "data-en" : "data-ar");
        });
        Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-html]"), function(el){
          var k = el.getAttribute("data-i18n-html");
          if (dict[k] != null) el.innerHTML = dict[k];
        });
        Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-ph]"), function(el){
          var k = el.getAttribute("data-i18n-ph");
          if (dict[k] != null) el.setAttribute("placeholder", dict[k]);
        });
        Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-alt]"), function(el){
          var k = el.getAttribute("data-i18n-alt");
          if (dict[k] != null) el.setAttribute("alt", dict[k]);
        });
        Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-aria]"), function(el){
          var k = el.getAttribute("data-i18n-aria");
          if (dict[k] != null) el.setAttribute("aria-label", dict[k]);
        });
        var toggle = document.getElementById("langToggle");
        if (toggle) {
          toggle.textContent = next === "en" ? "العربي" : "English";
          toggle.setAttribute("aria-label", next === "en" ? "التبديل إلى العربية" : "Switch language to English");
        }
        renderDepts();
        renderFootDepts();
        renderDeptOptions();
        renderFaqs();
        renderLibrary();
        if (typeof window.renderPortal === "function") window.renderPortal();
        renderTopicShares();
        applySearch(searchInput ? searchInput.value : "");
        setPageTitle();
        document.documentElement.removeAttribute("data-qbk-lang-pending");
      }
      var __langToggle = document.getElementById("langToggle");
      if (__langToggle) __langToggle.addEventListener("click", function(){
        setLang(lang === "en" ? "ar" : "en");
      });
      /* قائمة الجوال: زر همبرغر يفتح/يغلق القائمة المنسدلة، وتُغلق عند اختيار رابط أو الضغط على Escape */
      var __navToggle = document.getElementById("navToggle");
      var __mainNav = document.getElementById("mainNav");
      var __siteHeader = document.querySelector("header.site");
      function __setNav(open){
        if (!__navToggle || !__siteHeader) return;
        __siteHeader.classList.toggle("nav-open", open);
        __navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      }
      if (__navToggle) {
        __navToggle.addEventListener("click", function(){
          __setNav(!__siteHeader.classList.contains("nav-open"));
        });
        if (__mainNav) __mainNav.addEventListener("click", function(ev){
          if (ev.target.closest(".nav-drop-btn")) return;
          if (ev.target.closest("a,button")) __setNav(false);
        });
        document.addEventListener("keydown", function(ev){
          if (ev.key === "Escape") __setNav(false);
        });
      }
      /* قوائم منسدلة بسهم للأقسام الفرعية: الضغط يفتح/يغلق،
         وواحدة فقط مفتوحة، وتُغلق بالضغط خارجها أو Escape */
      (function initNavDrops(){
        var drops = Array.prototype.slice.call(document.querySelectorAll("header.site nav.main .nav-drop"));
        if (!drops.length) return;
        function closeAll(except){
          drops.forEach(function(d){
            if (d === except) return;
            d.classList.remove("open");
            var b = d.querySelector(".nav-drop-btn");
            if (b) b.setAttribute("aria-expanded", "false");
          });
        }
        drops.forEach(function(d){
          var btn = d.querySelector(".nav-drop-btn");
          if (!btn) return;
          btn.addEventListener("click", function(ev){
            ev.stopPropagation();
            var willOpen = !d.classList.contains("open");
            closeAll(d);
            d.classList.toggle("open", willOpen);
            btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
          });
        });
        document.addEventListener("click", function(ev){
          if (!ev.target.closest("header.site nav.main .nav-drop")) closeAll(null);
        });
        document.addEventListener("keydown", function(ev){
          if (ev.key === "Escape") closeAll(null);
        });
      })();
      if (lang === "en") setLang("en"); else setPageTitle();
      applyPageQuery();
      renderTopicShares();

      /* ============ عدّاد زيارات الموقع — Visitor counter ============
         خدمة مجانية بدون حساب وبدون كوكيز: CountAPI
         (countapi.mileshilliard.com — بديل مفتوح المصدر لـ countapi.xyz المتوقفة).
         كل تحميل صفحة يزيد العدّاد العام للموقع +1 ويعرض الرقم في التذييل.
         إن تعذّر الوصول للخدمة (مثلاً مانع إعلانات) يبقى العدّاد مخفياً
         ولا يظهر أي خطأ للزائر. لإحصائيات كاملة (صفحات/مصادر/دول)
         استخدم خانة Analytics في <head> — تحتاج حساب GoatCounter مجاني. */
      (function initVisitorCounter(){
        var el = document.querySelector("[data-visitor-count]");
        if (!el || !window.fetch) return;
        fetch("https://countapi.mileshilliard.com/api/v1/hit/alqanunbilkuwaiti-site-views", { cache: "no-store" })
          .then(function(r){ if (!r.ok) throw new Error("counter " + r.status); return r.json(); })
          .then(function(data){
            if (data == null || typeof data.value !== "number") return;
            el.textContent = data.value.toLocaleString("en-US");
            var wrap = el.closest("[data-visitor-count-wrap]");
            if (wrap) wrap.hidden = false;
          })
          .catch(function(){ /* العدّاد اختياري: يبقى مخفياً عند أي مشكلة */ });
      })();

      /* ============ المساعد الذكي — Smart assistant ============ */
      (function initAssistant(){
        if (document.getElementById("qbkAssistantBtn")) return;
        var WA = "96551795131";
        var STR = {
          ar: {
            btn: "المساعد الذكي", beta: "تحت التجربة", title: "المساعد الذكي",
            sub: "مساعد القانون بالكويتي — اسأل عن موضوعك القانوني",
            greet: "أهلًا بك في «القانون بالكويتي». هذا المساعد تحت التجربة، وقد لا يكون رده دقيقًا أو مقنعًا دائمًا. اسألني عن أي موضوع قانوني، مثل الإجازة السنوية أو الشيك بدون رصيد أو زيادة الإيجار، وسأجيبك مع رابط الموضوع.",
            ph: "اكتب سؤالك القانوني…", send: "إرسال", close: "إغلاق المساعد",
            disclaimer: "تنبيه: ردود المساعد توعية قانونية عامة، وليست استشارة قانونية لحالتك.",
            found: "الموضوع الأقرب لسؤالك:", more: "موضوعات ذات صلة:", readMore: "اقرأ الموضوع كاملًا",
            faqLink: "افتح السؤال في الأسئلة الشائعة", libLink: "افتح في المكتبة القانونية",
            notFound: "لم أجد إجابة دقيقة عن سؤالك. يمكنك مراسلتنا واتساب لطلب استشارة، أو جرّب صياغة أخرى بكلمات أبسط.",
            wa: "اطلب استشارة عبر واتساب", waMsg: "السلام عليكم، عندي سؤال قانوني: ",
            chips: ["كم يوم إجازتي السنوية؟", "شيك بدون رصيد، ما العقوبة؟", "هل يجوز رفع الإيجار؟", "فصلوني من العمل، ما حقوقي؟", "مكافأة نهاية الخدمة كيف تُحسب؟"],
            kindTopic: "موضوع", kindFaq: "سؤال شائع", kindLib: "المكتبة القانونية",
            kindPortal: "بوابة القانون بالكويتي", portalLink: "افتح في بوابة القانون بالكويتي",
            forward: "حوّل استفسارك للمستشار عبر واتساب",
            trialEnd: "شكرًا لاستخدامك المساعد الذكي. الاستمرار في المحادثة متاح للمشتركين، ويمكنك مراسلتنا واتساب لطلب استشارة."
          },
          en: {
            btn: "Smart Assistant", beta: "Beta", title: "Smart Assistant",
            sub: "Alqanun Balkuwaiti assistant — ask about your legal topic",
            greet: "Welcome to Alqanun Balkuwaiti. This assistant is in beta and its replies may not always be accurate or convincing. Ask me about any legal topic — annual leave, a bounced cheque, a rent increase — and I will answer with a link to the topic.",
            ph: "Type your legal question…", send: "Send", close: "Close assistant",
            disclaimer: "Note: the assistant's replies are general legal awareness, not legal advice for your case.",
            found: "Closest topic to your question:", more: "Related topics:", readMore: "Read the full topic",
            faqLink: "Open in the FAQs", libLink: "Open in the legal library",
            notFound: "I could not find an accurate answer to your question. You can message us on WhatsApp to request a consultation, or try simpler words.",
            wa: "Request a consultation on WhatsApp", waMsg: "Hello, I have a legal question: ",
            chips: ["How many days is my annual leave?", "Bounced cheque — what is the penalty?", "Can my rent be increased?", "I was dismissed — what are my rights?", "How is the end-of-service benefit calculated?"],
            kindTopic: "Topic", kindFaq: "FAQ", kindLib: "Legal library",
            kindPortal: "Alqanun Balkuwaiti Portal", portalLink: "Open in the Alqanun Balkuwaiti portal",
            forward: "Forward your question to the consultant on WhatsApp",
            trialEnd: "Thank you for using the smart assistant. Continuing the chat is available to subscribers; you can also message us on WhatsApp to request a consultation."
          }
        };
        function T(){ return STR[lang === "en" ? "en" : "ar"]; }

        /* مرادفات قانونية شائعة توسّع البحث */
        var SYN = {
          "اجازه": ["اجازه","عطله","leave"], "عطله": ["اجازه"], "راتب": ["اجر","راتب","salary","wage"],
          "اجر": ["راتب","اجر"], "فصل": ["فصل","انهاء","تسريح","تعسفي","dismissal","termination"],
          "تسريح": ["فصل","انهاء"], "طرد": ["فصل","اخلاء"], "اخلاء": ["اخلاء","eviction"],
          "ايجار": ["ايجار","اجره","تاجير","موجر","مستاجر","rent","lease"], "رفع": ["زياده","رفع"], "زياده": ["زياده","رفع"], "اجره": ["ايجار","اجره"],
          "شيك": ["شيك","cheque","check"], "سند": ["سند","promissory"],
          "مخالصه": ["مخالصه","براءه ذمه","clearance"], "براءه": ["مخالصه","براءه"],
          "حضانه": ["حضانه","custody"], "طلاق": ["طلاق","خلع","divorce"], "خلع": ["خلع","طلاق"],
          "نفقه": ["نفقه","alimony"], "زواج": ["زواج","marriage"], "ميراث": ["ميراث","ارث","inheritance"],
          "مخالفه": ["مخالفه","غرامه","fine"], "غرامه": ["غرامه","مخالفه","penalty"],
          "حادث": ["حادث","accident"], "سياره": ["سياره","مركبه","car"],
          "عقد": ["عقد","contract"], "تعويض": ["تعويض","compensation"],
          "مكافاه": ["مكافاه","نهايه الخدمه","end of service"], "خدمه": ["نهايه الخدمه","مكافاه"],
          "عامل": ["عامل","موظف","employee"], "موظف": ["عامل","موظف"],
          "كفيل": ["كفيل","اقامه","sponsor"], "اقامه": ["اقامه","residence"],
          "مستهلك": ["مستهلك","consumer"], "استرجاع": ["استرجاع","استبدال","return"],
          "عربون": ["عربون","deposit"], "عيب": ["عيب","خفي","defect"],
          "leave": ["اجازه","leave"], "annual": ["annual","سنويه","سنوي"], "salary": ["راتب","اجر","salary"], "rent": ["ايجار","rent"],
          "cheque": ["شيك","cheque"], "check": ["شيك","cheque"], "dismissal": ["فصل","dismissal"],
          "fired": ["فصل","dismissal"], "custody": ["حضانه","custody"], "divorce": ["طلاق","divorce"]
        };
        var STOP = {};
        ("ما ماذا هل كيف متى اين لماذا من في على الى عن ان أن إن أو او و يا لا لم لن هو هي كان كانت يكون تكون عند بعد قبل مع هذا هذه ذلك التي الذي ما هي شو شنو كم ليه ليش ابي اريد عندي عليه عليّ فيه فيها منه منها به بها له لها لي لك لنا هل يجوز يمكن اقدر أقدر the a an is are was were what how when where why can could do does i my me to of in on for and or if it this that with from at be am have has days day قانونيا قانوني يوم ايام").split(" ").forEach(function(w){ STOP[normalize(w)] = 1; });

        function stem(w){
          w = normalize(w).replace(/[^a-z0-9ء-ي٠-٩]/g, "");
          if (w.length > 4 && w.indexOf("ال") === 0) w = w.slice(2);
          if (w.length > 3) w = w.replace(/(وني|تي|ها|هم|هن|نا|ني|ي)$/, "");
          return w;
        }
        function tokens(s){
          return normalize(s).split(/[^a-z0-9ء-ي٠-٩]+/).map(stem).filter(function(w){ return w.length > 1 && !STOP[w]; });
        }
        function expand(toks){
          var out = {}, list = [];
          toks.forEach(function(w){
            if (!out[w]) { out[w] = 1; list.push({ w: w, weight: 1 }); }
            (SYN[w] || []).forEach(function(s){
              tokens(s).forEach(function(sw){
                if (!out[sw]) { out[sw] = 1; list.push({ w: sw, weight: 0.6 }); }
              });
            });
          });
          return list;
        }

        /* فهرس المحتوى: أسئلة + مكتبة من بيانات الموقع، وموضوعات من صفحة الموضوعات نفسها */
        var index = null, indexPromise = null;
        function stripHtml(s){
          var d = document.createElement("div"); d.innerHTML = s || "";
          return (d.textContent || "").replace(/\s+/g, " ").trim();
        }
        function buildIndex(){
          if (indexPromise) return indexPromise;
          var entries = [];
          FAQS.forEach(function(f){
            entries.push({ kind: "faq", titleAr: f.q, titleEn: f.qEn, bodyAr: f.a, bodyEn: f.aEn,
              simpleAr: "", simpleEn: "", refsAr: deptName(f.dept), refsEn: "",
              url: "faq.html?q=" + encodeURIComponent(f.q.split(" ").slice(0, 4).join(" ")) });
          });
          entries.push({ kind: "lib", titleAr: "مجموعة القواعد القانونية", titleEn: "Collection of Legal Principles",
            bodyAr: "322 موضوعًا مرتبًا أبجديًا بالحروف: إثبات، أحوال شخصية، تعويض، حضانة وغيرها، كل موضوع بقواعده ومبادئه.",
            bodyEn: "322 topics arranged alphabetically by letter, each with its legal principles.",
            simpleAr: "", simpleEn: "", refsAr: "المكتبة القانونية", refsEn: "Legal Library", url: "qawaed.html" });
          entries.push({ kind: "lib", titleAr: "الرسوم القضائية — حاسبة وجداول", titleEn: "Court Fees — Calculator & Tables",
            bodyAr: "حساب رسوم رفع دعوى مالية محددة القيمة حسب جدول الرسوم القضائية المعتمد لدينا: من 1 إلى 200 دينار رسم ثابت 10 دنانير، ومن 201 حتى 30,000 نسبة 5%، ومن 30,001 حتى 150,000 نسبة 3.5%، ومن 150,001 حتى 500,000 نسبة 2.5%، ومن 500,001 حتى 5,000,000 نسبة 1.5%، وأكثر من ذلك 1%. الدعوى غير محددة القيمة 10 دنانير، وغير المالية أمام المحكمة الكلية أو الجزئية 100 دينار، والمستعجلة 150 دينارًا، وطلب تعيين خبير إضافي 300 دينار.",
            bodyEn: "Calculate court fees for a monetary claim under our approved court-fee schedule: KD 1–200 fixed KD 10; KD 201–30,000 at 5%; KD 30,001–150,000 at 3.5%; KD 150,001–500,000 at 2.5%; KD 500,001–5,000,000 at 1.5%; above that 1%. Unspecified amount KD 10; non-monetary Court of First Instance or partial court KD 100; urgent KD 150; additional expert request KD 300.",
            simpleAr: "", simpleEn: "", refsAr: "أدوات القانون بالكويتي — قانون الرسوم القضائية 17/1973", refsEn: "Legal tools — Court Fees Law 17/1973", url: "tools.html#courtFees" });
          LIBRARY.forEach(function(it){
            entries.push({ kind: "lib", libItem: it, titleAr: it.title, titleEn: it.titleEn, bodyAr: it.desc, bodyEn: it.descEn,
              simpleAr: "", simpleEn: "", refsAr: it.ref, refsEn: it.refEn,
              url: "library.html?q=" + encodeURIComponent(it.title) });
          });
          function addTopics(doc){
            Array.prototype.forEach.call(doc.querySelectorAll("article.daily"), function(art){
              var h = art.querySelector("h3[id]"); if (!h) return;
              var key = h.getAttribute("data-i18n") || "";
              var bodyAr = [], bodyEn = [], simpleAr = "", simpleEn = "", refsAr = [], refsEn = [];
              Array.prototype.forEach.call(art.querySelectorAll("blockquote, p"), function(el){
                var txt = (el.textContent || "").replace(/\s+/g, " ").trim(); if (!txt) return;
                var k = el.getAttribute("data-i18n") || el.getAttribute("data-i18n-html") || "";
                var en = k && I18N.en[k] ? stripHtml(I18N.en[k]) : "";
                if (el.className.indexOf("simple") !== -1) { simpleAr = txt; simpleEn = en; }
                else { bodyAr.push(txt); if (en) bodyEn.push(en); }
              });
              Array.prototype.forEach.call(art.querySelectorAll(".refs span"), function(el){
                var txt = (el.textContent || "").trim(); if (txt) refsAr.push(txt);
                var k = el.getAttribute("data-i18n") || "";
                if (k && I18N.en[k]) refsEn.push(I18N.en[k]);
              });
              entries.push({ kind: "topic",
                titleAr: (h.textContent || "").trim(),
                titleEn: (key && I18N.en[key]) || (h.textContent || "").trim(),
                bodyAr: bodyAr.join(" "), bodyEn: bodyEn.join(" "),
                simpleAr: simpleAr, simpleEn: simpleEn,
                refsAr: refsAr.join(" — "), refsEn: refsEn.join(" — "),
                url: "topics.html#" + h.id });
            });
          }
          /* كتالوج البوابة العام (نبذات فقط): إن توفّر أُضيف للفهرس بمرجعه QK،
             وإن غاب أو تعذّر جلبه استمر المساعد بمحتوى الموقع وحده دون أي كسر.
             تُستبعد العناصر خارج نطاق البوابة دائمًا،
             ولا يُعرض إلا العنوان والنبذة العامة — النص الكامل في البوابة للمشتركين. */
          var portalReady = Promise.resolve();
          if (window.fetch) {
            portalReady = fetch("assets/portal-catalog/featured.json")
              .then(function(r){ if (!r.ok) throw 0; return r.json(); })
              .then(function(data){
                var items = Array.isArray(data) ? data : (data && (data.items || data.featured)) || [];
                items.forEach(function(it){
                  if (!it) return;
                  var branch = String(it.branch || ""), country = String(it.country || "");
                  if (/egypt|مصر/i.test(branch + " " + country)) return;
                  var title = it.titleAr || it.title || it.name || "";
                  var titleEn = it.titleEn || title;
                  if (!title) return;
                  var ref = String(it.ref || it.id || it.code || "");
                  var summary = it.summaryAr || it.summary || it.previewAr || it.preview || it.descAr || it.desc || "";
                  var summaryEn = it.summaryEn || it.previewEn || it.descEn || summary;
                  var kw = Array.isArray(it.keywords) ? it.keywords.join(" ")
                         : (Array.isArray(it.tags) ? it.tags.join(" ") : (it.keywords || it.tags || ""));
                  var BR = { "عمالي": "labor", "أحوال-شخصية": "personal-status", "أحوال شخصية": "personal-status",
                             "تجاري": "commercial", "مدني": "civil", "جنائي": "criminal", "جزائي": "criminal",
                             "عقاري": "real-estate", "إيجارات": "real-estate", "إداري": "administrative", "تنفيذ": "execution" };
                  var TY = { "حكم": "judgment", "تمييز": "cassation", "نموذج": "form", "صيغة": "form",
                             "صحيفة": "pleading", "مذكرة": "memo", "عقد": "contract" };
                  var bSlug = BR[branch] || (/^[a-z-]+$/i.test(branch) ? branch : "");
                  var tSlug = TY[String(it.type || "")] || (/^[a-z-]+$/i.test(String(it.type || "")) ? String(it.type) : "");
                  var parts = ["q=" + encodeURIComponent(it.subject || title)];
                  if (bSlug) parts.push("branch=" + encodeURIComponent(bSlug));
                  if (tSlug) parts.push("type=" + encodeURIComponent(tSlug));
                  if (/^QK/i.test(ref)) parts.push("ref=" + encodeURIComponent(ref));
                  entries.push({ kind: "portal", ref: ref,
                    titleAr: title, titleEn: titleEn,
                    bodyAr: summary + " " + kw + " " + (it.subject || "") + " " + branch + " " + (it.type || ""), bodyEn: summaryEn,
                    simpleAr: summary, simpleEn: summaryEn,
                    refsAr: ref, refsEn: ref,
                    url: "portal.html?" + parts.join("&") });
                });
              }).catch(function(){});
          }
          var topicsReady;
          if (document.querySelector("article.daily")) { addTopics(document); topicsReady = Promise.resolve(); }
          else if (window.fetch) {
            topicsReady = fetch("topics.html").then(function(r){ return r.text(); }).then(function(html){
              addTopics(new DOMParser().parseFromString(html, "text/html"));
            }).catch(function(){});
          } else topicsReady = Promise.resolve();
          indexPromise = Promise.all([topicsReady, portalReady]).then(function(){
            entries.forEach(function(e){
              e.hayTitle = normalize(e.titleAr + " " + e.titleEn);
              e.hayRefs = normalize(e.refsAr + " " + e.refsEn);
              e.hayBody = normalize(e.bodyAr + " " + e.simpleAr + " " + e.bodyEn + " " + e.simpleEn);
            });
            index = entries;
            return entries;
          });
          return indexPromise;
        }

        function search(query){
          var toks = tokens(query);
          if (!toks.length || !index) return [];
          var expanded = expand(toks);
          var scored = [];
          index.forEach(function(e){
            var score = 0, matched = 0;
            expanded.forEach(function(t){
              var hit = false;
              if (e.hayTitle.indexOf(t.w) !== -1) { score += 6 * t.weight; hit = true; }
              if (e.hayRefs.indexOf(t.w) !== -1) { score += 3 * t.weight; hit = true; }
              var i = e.hayBody.indexOf(t.w), c = 0;
              while (i !== -1 && c < 4) { c++; i = e.hayBody.indexOf(t.w, i + t.w.length); }
              if (c) { score += c * t.weight; hit = true; }
              if (hit && t.weight === 1) matched++;
            });
            for (var bi = 0; bi + 1 < toks.length; bi++) {
              var phrase = toks[bi] + " " + toks[bi + 1];
              if (e.hayTitle.indexOf(phrase) !== -1) score += 8;
              else if (e.hayBody.indexOf(phrase) !== -1) score += 5;
            }
            if (e.kind === "topic") score *= 1.15;
            /* البحث بمسمى قانون بصفة عامة: القانون الكامل من المكتبة أولًا */
            var lawKey = lawNameMatch(query);
            if (lawKey && e.kind === "lib" && e.libItem) {
              var r = libRank(e.libItem, query);
              if (r === 0) score += 1000;
              else if (r === 1) score += 500;
              else if (r === 2) score += 250;
              if (r <= 2 && matched === 0) matched = 1;
            }
            if (score > 0) scored.push({ e: e, score: score, matched: matched, total: toks.length });
          });
          scored.sort(function(a, b){ return b.score - a.score; });
          /* كلمة غير معروفة في السؤال */
          var unknown = toks.filter(function(w){
            return !index.some(function(e){ return e.hayTitle.indexOf(w) !== -1 || e.hayBody.indexOf(w) !== -1; });
          });
          if (unknown.length && (!scored.length || scored[0].matched < 3)) return [];
          /* عتبة صدق: لا إجابة إلا بتطابق حقيقي مع كلمات السؤال */
          var kept = [], portalKept = 0;
          scored.filter(function(s){
            return s.score >= 4 && (s.matched >= 2 || (s.total === 1 && s.matched === 1) || s.score >= 12);
          }).forEach(function(s){
            if (kept.length >= 4) return;
            if (s.e.kind === "portal" && ++portalKept > 2) return; /* البوابة تُكمل ولا تزاحم المواضيع */
            kept.push(s);
          });
          return kept;
        }

        function excerpt(e){
          var en = lang === "en";
          var txt = (en ? (e.simpleEn || e.bodyEn) : (e.simpleAr || e.bodyAr)) || (en ? e.bodyAr : e.bodyEn) || "";
          txt = txt.replace(/^ببساطة:\s*/, "").replace(/^In simple terms:\s*/i, "");
          if (txt.length > 420) {
            var cut = txt.slice(0, 420);
            var dot = Math.max(cut.lastIndexOf("."), cut.lastIndexOf("۔"), cut.lastIndexOf("،"));
            txt = (dot > 200 ? cut.slice(0, dot + 1) : cut) + " …";
          }
          return txt;
        }
        function articleRef(e){
          var m = (e.titleAr + " " + e.refsAr).match(/الماد(?:ة|تان|تين)\s*\(?\d+\)?(?:\s*و\s*\(?\d+\)?)?/);
          if (lang === "en") {
            var me = (e.titleEn + " " + e.refsEn).match(/Articles?\s*\d+(?:\s*and\s*\d+)?/i);
            return me ? me[0] : (m ? m[0] : "");
          }
          return m ? m[0] : "";
        }

        /* الواجهة */
        var scaleSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>';
        var btn = document.createElement("button");
        btn.id = "qbkAssistantBtn"; btn.type = "button"; btn.className = "qbk-asst-btn";
        btn.innerHTML = scaleSvg + '<span class="lbl qbk-asst-btn-label"></span><span class="qbk-asst-beta"></span>';
        var panel = document.createElement("section");
        panel.className = "qbk-asst-panel"; panel.hidden = true;
        panel.setAttribute("role", "dialog"); panel.setAttribute("aria-modal", "false");
        panel.innerHTML =
          '<header class="qbk-asst-head">' + scaleSvg +
            '<div><strong class="qbk-asst-title"></strong><small class="qbk-asst-sub"></small></div>' +
            '<button type="button" class="qbk-asst-close" aria-label="">×</button></header>' +
          '<div class="qbk-asst-msgs" aria-live="polite"></div>' +
          '<div class="qbk-asst-chips"></div>' +
          '<form class="qbk-asst-form"><input type="text" class="qbk-asst-input" autocomplete="off">' +
            '<button type="submit" class="qbk-asst-send"></button></form>' +
          '<p class="qbk-asst-disclaimer"></p>';
        document.body.appendChild(btn);
        document.body.appendChild(panel);
        var msgs = panel.querySelector(".qbk-asst-msgs");
        var chipsBox = panel.querySelector(".qbk-asst-chips");
        var input = panel.querySelector(".qbk-asst-input");
        var greeted = false;

        function renderChrome(){
          var t = T();
          btn.querySelector(".qbk-asst-btn-label").textContent = t.btn;
          btn.querySelector(".qbk-asst-beta").textContent = t.beta;
          btn.setAttribute("aria-label", t.btn);
          panel.querySelector(".qbk-asst-title").innerHTML = esc(t.title) + ' <span class="qbk-asst-beta-chip">' + esc(t.beta) + '</span>';
          panel.querySelector(".qbk-asst-sub").textContent = t.sub;
          panel.querySelector(".qbk-asst-close").setAttribute("aria-label", t.close);
          panel.querySelector(".qbk-asst-disclaimer").textContent = t.disclaimer;
          input.placeholder = t.ph;
          panel.querySelector(".qbk-asst-send").textContent = t.send;
          panel.dir = lang === "en" ? "ltr" : "rtl";
          chipsBox.innerHTML = "";
          t.chips.forEach(function(c){
            var b = document.createElement("button");
            b.type = "button"; b.className = "qbk-asst-chip"; b.textContent = c;
            b.addEventListener("click", function(){ ask(c); });
            chipsBox.appendChild(b);
          });
        }
        function addMsg(cls, html){
          var d = document.createElement("div");
          d.className = "qbk-asst-msg " + cls;
          d.innerHTML = html;
          msgs.appendChild(d);
          msgs.scrollTop = msgs.scrollHeight;
          return d;
        }
        function esc(s){ return (s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
        function kindLabel(k){ var t = T(); return k === "topic" ? t.kindTopic : (k === "faq" ? t.kindFaq : (k === "portal" ? t.kindPortal : t.kindLib)); }
        function linkLabel(k){ var t = T(); return k === "topic" ? t.readMore : (k === "faq" ? t.faqLink : (k === "portal" ? t.portalLink : t.libLink)); }

        var TRIAL_MAX = 2;
        function unlimited(){try{var s=JSON.parse(window.localStorage.getItem("qbk-auth-nav")||"null");return !!(s&&(s.isAdmin||s.status==="active"));}catch(e){return false;}}
        function triesUsed(){
          try { return parseInt(window.localStorage.getItem("qbk-asst-tries") || "0", 10) || 0; } catch (e) { return 0; }
        }
        function forwardHtml(query){
          var t = T();
          return '<p><a class="qbk-asst-forward" target="_blank" rel="noopener" href="https://wa.me/' + WA +
            "?text=" + encodeURIComponent(t.waMsg + query) + '">' + esc(t.forward) + "</a></p>";
        }
        /* رسوم الدعوى: نفس جدول أداة الاحتساب بالموقع (كشف الرسوم الحالي) */
        function feeAmount(query){
          var s = normalize(query)
            .replace(/[٠-٩]/g, function(d){ return "٠١٢٣٤٥٦٧٨٩".indexOf(d); })
            .replace(/[۰-۹]/g, function(d){ return "۰۱۲۳۴۵۶۷۸۹".indexOf(d); })
            .replace(/(\d)[,٬](?=\d{3}\b)/g, "$1");
          var words = { "الف":1000, "ألف":1000, "الفين":2000, "ألفين":2000, "عشره الاف":10000, "عشرة الاف":10000,
            "عشرين الف":20000, "ثلاثين الف":30000, "خمسين الف":50000, "مائه الف":100000, "مائة الف":100000, "مليون":1000000 };
          var m = s.match(/(\d+(?:\.\d+)?)\s*(الف|ألف|الاف|آلاف|مليون)?/);
          if (m) {
            var n = parseFloat(m[1]);
            if (m[2] === "مليون") n *= 1000000;
            else if (m[2]) n *= 1000;
            return n;
          }
          for (var k in words) if (s.indexOf(normalize(k)) !== -1) return words[k];
          return NaN;
        }
        function feeAnswer(query){
          var q = normalize(query), en = lang === "en";
          var asksFees = /(رسوم|رسم|court fees?|filing fees?)/.test(q);
          if (!asksFees) return null;
          var expert = /(خبير|expert)/.test(q) ? 300 : 0;
          var amount = feeAmount(query), base, bracketAr, bracketEn, kindAr, kindEn;
          if (/(غير محدده|غير محددة|unspecified)/.test(q)) {
            base = 10; bracketAr = "رسم ثابت"; bracketEn = "fixed fee";
            kindAr = "دعوى مالية غير محددة القيمة"; kindEn = "a monetary claim of unspecified amount";
          } else if (/(مستعجل|urgent)/.test(q) && !(amount > 0)) {
            base = 150; bracketAr = "رسم ثابت"; bracketEn = "fixed fee";
            kindAr = "دعوى مستعجلة"; kindEn = "an urgent claim";
          } else if (/(غير ماليه|غير مالية|non-?monetary)/.test(q) && !(amount > 0)) {
            base = 100; bracketAr = "رسم ثابت"; bracketEn = "fixed fee";
            kindAr = /جزئيه|جزئية|partial/.test(q) ? "دعوى غير مالية أمام المحكمة الجزئية" : "دعوى غير مالية أمام المحكمة الكلية";
            kindEn = /partial/.test(q) ? "a non-monetary claim before the partial court" : "a non-monetary claim before the Court of First Instance";
          } else if (amount > 0) {
            kindAr = "دعوى مالية قيمتها " + amount.toLocaleString("en-US") + " دينار";
            kindEn = "a monetary claim of KD " + amount.toLocaleString("en-US");
            if (amount <= 200) { base = 10; bracketAr = "شريحة 1–200 دينار: رسم ثابت"; bracketEn = "KD 1–200 bracket: fixed fee"; }
            else if (amount <= 30000) { base = amount * 0.05; bracketAr = "شريحة 201–30,000 دينار: 5% من القيمة"; bracketEn = "KD 201–30,000 bracket: 5% of the amount"; }
            else if (amount <= 150000) { base = amount * 0.035; bracketAr = "شريحة 30,001–150,000 دينار: 3.5% من القيمة"; bracketEn = "KD 30,001–150,000 bracket: 3.5% of the amount"; }
            else if (amount <= 500000) { base = amount * 0.025; bracketAr = "شريحة 150,001–500,000 دينار: 2.5% من القيمة"; bracketEn = "KD 150,001–500,000 bracket: 2.5% of the amount"; }
            else if (amount <= 5000000) { base = amount * 0.015; bracketAr = "شريحة 500,001–5,000,000 دينار: 1.5% من القيمة"; bracketEn = "KD 500,001–5,000,000 bracket: 1.5% of the amount"; }
            else { base = amount * 0.01; bracketAr = "أكثر من 5,000,000 دينار: 1% من القيمة"; bracketEn = "over KD 5,000,000: 1% of the amount"; }
          } else {
            return "<p>" + (en
              ? "Court fees depend on the claim amount and type. Tell me the amount claimed — for example, a KD 10,000 claim falls in the 5% bracket, so the estimated fee is KD 500."
              : "رسوم الدعوى تتحدد بحسب قيمة المطالبة ونوعها. اذكر لي قيمة الدعوى؛ فمثلًا دعوى قيمتها 10,000 دينار تقع في شريحة 5%، فرسمها التقديري 500 دينار.") + "</p>" +
              '<p><a class="qbk-asst-link" href="tools.html#courtFees">' + (en ? "Open the court-fee calculator" : "افتح حاسبة الرسوم القضائية") + "</a></p>" +
              '<p><a class="qbk-asst-link" href="library.html?q=' + encodeURIComponent("قانون الرسوم القضائية") + '">' + (en ? "Open the Court Fees Law in the library" : "افتح قانون الرسوم القضائية في المكتبة") + "</a></p>";
          }
          var fmtFee = function(n){ return n.toLocaleString("en-US", { minimumFractionDigits: 3, maximumFractionDigits: 3 }); };
          var total = base + expert;
          var html = "<p>" + (en
            ? "For " + kindEn + ", the estimated court fee is <strong>KD " + fmtFee(total) + "</strong> (" + bracketEn + (expert ? ", plus KD 300 for the expert-appointment request" : "") + "), under our approved court-fee schedule."
            : "رسم " + kindAr + " التقديري <strong>" + fmtFee(total) + " دينار</strong> (" + bracketAr + (expert ? "، مضافًا إليه 300 دينار لطلب تعيين خبير" : "") + ")، حسب جدول الرسوم القضائية المعتمد لدينا.") + "</p>";
          if (/(عمالي|عامل|مستحقات|labour|labor|worker)/.test(q)) {
            html += "<p>" + (en
              ? "Note: claims brought by workers or their beneficiaries are exempt from court fees under Labour Law 6/2010, Art. 144, though costs may be awarded if the claim is dismissed."
              : "تنبيه: الدعاوى التي يرفعها العمال أو المستحقون عنهم معفاة من الرسوم القضائية وفق قانون العمل 6/2010، المادة 144، مع جواز الحكم بالمصروفات عند رفضها.") + "</p>";
          }
          html += "<p>" + (en
            ? "This is an estimate for general awareness; additional requests may carry separate fees."
            : "هذه نتيجة تقديرية للتوعية العامة، وقد تكون للطلبات الإضافية رسوم مستقلة.") + "</p>" +
            '<p><a class="qbk-asst-link" href="tools.html#courtFees">' + (en ? "Open the court-fee calculator" : "افتح حاسبة الرسوم القضائية") + "</a></p>" +
            '<p><a class="qbk-asst-link" href="library.html?q=' + encodeURIComponent("قانون الرسوم القضائية") + '">' + (en ? "Open the Court Fees Law in the library" : "افتح قانون الرسوم القضائية في المكتبة") + "</a></p>";
          return html;
        }
        function answer(query){
          var t = T(), en = lang === "en";
          var feeHtml = feeAnswer(query);
          if (feeHtml) { addMsg("bot", feeHtml + forwardHtml(query)); return; }
          var hits = search(query);
          if (!hits.length) {
            addMsg("bot", "<p>" + esc(t.notFound) + '</p><p><a class="qbk-asst-wa" target="_blank" rel="noopener" href="https://wa.me/' + WA + "?text=" +
              encodeURIComponent(t.waMsg + query) + '">' + esc(t.wa) + "</a></p>");
            return;
          }
          var top = hits[0].e;
          var ref = articleRef(top);
          var html = '<p class="qbk-asst-found">' + esc(t.found) + "</p>" +
            '<p class="qbk-asst-ans-title">' + esc(en ? top.titleEn : top.titleAr) +
            (ref ? ' <span class="qbk-asst-ref">' + esc(ref) + "</span>" : "") +
            (top.ref ? ' <span class="qbk-asst-ref" dir="ltr">' + esc(top.ref) + "</span>" : "") + "</p>" +
            "<p>" + esc(excerpt(top)) + "</p>" +
            '<p><a class="qbk-asst-link" href="' + top.url + '">' + esc(linkLabel(top.kind)) + "</a></p>";
          if (hits.length > 1) {
            html += '<p class="qbk-asst-more">' + esc(t.more) + "</p><ul class=\"qbk-asst-related\">";
            hits.slice(1).forEach(function(h){
              html += '<li><a href="' + h.e.url + '">' + esc(en ? h.e.titleEn : h.e.titleAr) +
                '</a> <span class="qbk-asst-kind">' + esc(kindLabel(h.e.kind)) + "</span></li>";
            });
            html += "</ul>";
          }
          html += forwardHtml(query);
          addMsg("bot", html);
        }
        function ask(query){
          query = (query || "").trim(); if (!query) return;
          addMsg("user", "<p>" + esc(query) + "</p>");
          input.value = "";
          if (!unlimited() && triesUsed() >= TRIAL_MAX) {
            var t = T();
            addMsg("bot", "<p>" + esc(t.trialEnd) + '</p><p><a class="qbk-asst-wa" target="_blank" rel="noopener" href="https://wa.me/' +
              WA + "?text=" + encodeURIComponent(t.waMsg + query) + '">' + esc(t.wa) + "</a></p>");
            return;
          }
          if (!unlimited()) { try { window.localStorage.setItem("qbk-asst-tries", String(triesUsed() + 1)); } catch (e) {} }
          buildIndex().then(function(){ answer(query); });
        }
        function openPanel(){
          panel.hidden = false;
          btn.classList.add("open");
          renderChrome();
          buildIndex();
          if (!greeted) { greeted = true; addMsg("bot", "<p>" + esc(T().greet) + "</p>"); }
          input.focus();
        }
        function closePanel(){ panel.hidden = true; btn.classList.remove("open"); btn.focus(); }
        btn.addEventListener("click", function(){ panel.hidden ? openPanel() : closePanel(); });
        panel.querySelector(".qbk-asst-close").addEventListener("click", closePanel);
        panel.querySelector(".qbk-asst-form").addEventListener("submit", function(ev){
          ev.preventDefault(); ask(input.value);
        });
        document.addEventListener("keydown", function(ev){
          if (ev.key === "Escape" && !panel.hidden) closePanel();
        });
        var lt = document.getElementById("langToggle");
        if (lt) lt.addEventListener("click", function(){ setTimeout(renderChrome, 0); });
        renderChrome();
        window.__qbkAssistant = { search: search, buildIndex: buildIndex, tokens: tokens, feeAnswer: feeAnswer };
      })();

/* ===== News ticker under header (daily bulletin) ===== */
(function(){
  function build(data){
    var header=document.querySelector('header.site'); if(!header||!data||!data.items||!data.items.length) return;
    if(document.querySelector('.qbk-ticker')) return;
    var lang='ar'; try{var s=localStorage.getItem('qbk-lang'); if(s==='en')lang='en';}catch(e){}
    var style=document.createElement('style');
    style.textContent='.qbk-ticker{display:flex;align-items:stretch;background:#0B2C4A;color:#fff;border-top:2px solid #C9A227;border-bottom:2px solid #C9A227;overflow:hidden;font-size:14px}'
    +'.qbk-ticker-label{flex:0 0 auto;background:#C9A227;color:#0B2C4A;font-weight:800;padding:7px 14px;display:flex;align-items:center;gap:6px;z-index:2}'
    +'.qbk-ticker-viewport{flex:1;min-width:0;overflow:hidden;display:flex;align-items:center;direction:ltr}'
    +'.qbk-ticker-track{display:flex;flex:0 0 auto;width:max-content;gap:48px;white-space:nowrap;padding-left:24px;will-change:transform}'
    +'.qbk-ticker a{color:#fff;text-decoration:none}.qbk-ticker a:hover{color:#f3d97b;text-decoration:underline}'
    +'.qbk-ticker .src{color:#C9A227;font-weight:700}'
    +'@media(max-width:640px){.qbk-ticker{font-size:13px}.qbk-ticker-label{padding:6px 9px}}';
    document.head.appendChild(style);
    var bar=document.createElement('div'); bar.className='qbk-ticker'; bar.setAttribute('aria-label',lang==='en'?'Daily news bulletin':'نشرة الأخبار اليومية');
    var label=document.createElement('div'); label.className='qbk-ticker-label';
    label.textContent=(lang==='en'?'Daily Bulletin':'النشرة اليومية')+' • '+data.updated;
    var vp=document.createElement('div'); vp.className='qbk-ticker-viewport';
    var track=document.createElement('div'); track.className='qbk-ticker-track'+(lang==='en'?'':' ar');
    function itemHtml(it){
      var a=document.createElement('a'); a.href=it.url; a.target='_blank'; a.rel='noopener'; a.style.direction=(lang==='en'?'ltr':'rtl');
      var src=document.createElement('span'); src.className='src';
      src.textContent='◆ '+(lang==='en'?it.sourceEn:it.sourceAr)+' '+it.date+': ';
      a.appendChild(src); a.appendChild(document.createTextNode(lang==='en'?it.en:it.ar));
      return a;
    }
    for(var r=0;r<2;r++) data.items.forEach(function(it){track.appendChild(itemHtml(it));});
    vp.appendChild(track); bar.appendChild(label); bar.appendChild(vp);
    header.parentNode.insertBefore(bar,header.nextSibling);
    /* JS-driven scroll (requestAnimationFrame), not CSS animation: iOS standalone
       (installed PWA) can leave CSS animations paused/sticky after touch.
       Arabic moves rightward (natural reading flow), English leftward.
       Pause only while actually held/hovered with a fine pointer, auto-resume
       on release and after a safety timeout; restart on pageshow/visibility. */
    var dir=(lang==='en'?-1:1), period=0, pos=0, last=0, raf=0, held=false, hovered=false, holdTimer=0;
    function measure(){
      var kids=track.children, n=data.items.length;
      if(kids.length>n) period=kids[n].offsetLeft-kids[0].offsetLeft;
      if(!(period>0)) period=track.scrollWidth/2;
    }
    function frame(ts){
      raf=requestAnimationFrame(frame);
      if(!period) measure();
      if(!last){last=ts;return;}
      var dt=Math.min(ts-last,100); last=ts;
      if(held||hovered||document.hidden||!(period>0)) return;
      var speed=(window.innerWidth<=640?38:48); /* px/sec: calm, readable pace */
      pos+=dir*speed*dt/1000;
      if(pos>=0) pos-=period;
      if(pos<=-period) pos+=period;
      track.style.transform='translate3d('+pos.toFixed(2)+'px,0,0)';
    }
    function start(){ if(!raf){last=0; raf=requestAnimationFrame(frame);} }
    measure(); pos=(dir>0?-period:0);
    track.style.transform='translate3d('+pos+'px,0,0)';
    start();
    if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){measure();});
    window.addEventListener('resize',measure);
    window.addEventListener('pageshow',start);
    document.addEventListener('visibilitychange',function(){last=0;start();});
    function hold(){held=true;clearTimeout(holdTimer);holdTimer=setTimeout(function(){held=false;},3000);}
    function release(){held=false;clearTimeout(holdTimer);last=0;start();}
    bar.addEventListener('pointerdown',hold);
    bar.addEventListener('pointerup',release);
    bar.addEventListener('pointercancel',release);
    bar.addEventListener('touchstart',hold,{passive:true});
    bar.addEventListener('touchend',release,{passive:true});
    bar.addEventListener('touchcancel',release,{passive:true});
    if(window.matchMedia&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
      bar.addEventListener('mouseenter',function(){hovered=true;});
      bar.addEventListener('mouseleave',function(){hovered=false;last=0;});
    }
    var lt=document.getElementById('langToggle');
    if(lt) lt.addEventListener('click',function(){setTimeout(function(){bar.remove();build(data);},0);});
  }
  function load(){
    fetch('assets/news.json?v='+new Date().toISOString().slice(0,10)).then(function(r){return r.json();}).then(build).catch(function(){});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',load); else load();
})();

/* ============================================================
   روابط بوابة القانون بالكويتي — ربط مرحلي آمن (إضافات فقط)
   عقد رابط البحث في البوابة:
     portal.html?q=<نص البحث>&branch=<فرع>&type=<نوع>[&ref=QK-…]
     branch: civil|commercial|criminal|labor|personal-status|
             administrative|real-estate|execution  (تُحذف إن لم تُعرف)
     type:   cassation|judgment|form|pleading|memo|contract
             (تُحذف لروابط «ملفات مرتبطة» العامة)
   لا يُولَّد رابط خارج نطاق البوابة.
   لا أسعار ولا دفع ولا كلام داخلي في أي نص هنا.
   الصفحات: المواضيع (رابط لكل موضوع) — الأسئلة الشائعة (رابط
   لكل سؤال) — الرئيسية (قسم بحث في البوابة). أي صفحة أخرى:
   لا شيء. الفشل في أي خطوة صامت ولا يكسر الصفحة.
   ============================================================ */
(function () {
  "use strict";
  var page = document.body && document.body.getAttribute("data-page");
  if (page !== "latest" && page !== "faq" && page !== "home") return;

  var STR = {
    ar: { related: "ملفات مرتبطة في بوابة القانون بالكويتي ←",
          title: "بوابة القانون بالكويتي",
          desc: "ابحث في ملفات البوابة المرتبطة بموضوعك: أحكام تمييز ونماذج وصيغ ومذكرات وعقود — نبذة لكل ملف، والاطلاع الكامل للمشتركين.",
          ph: "ابحث في البوابة عن موضوعك…", btn: "بحث في البوابة",
          chips: [["أحكام التمييز", "type=cassation"], ["نماذج وصيغ", "type=form"],
                  ["مذكرات", "type=memo"], ["عقود", "type=contract"]] },
    en: { related: "Related files in the Alqanun Balkuwaiti portal →",
          title: "Alqanun Balkuwaiti Portal",
          desc: "Search the portal files related to your topic: cassation judgments, forms, memoranda and contracts — a summary of each file, with full access for subscribers.",
          ph: "Search the portal for your topic…", btn: "Search the portal",
          chips: [["Cassation judgments", "type=cassation"], ["Forms & templates", "type=form"],
                  ["Memoranda", "type=memo"], ["Contracts", "type=contract"]] }
  };
  function lang() { return document.documentElement.lang === "en" ? "en" : "ar"; }
  function T() { return STR[lang()]; }

  /* استنتاج الفرع من عنوان الموضوع/السؤال — عند الشك يُحذف */
  var BRANCH_RULES = [
    ["labor", /عمل|عامل|أجر|راتب|إجازة|مكافأة نهاية|فصل تعسفي|كفيل|إقامة/],
    ["real-estate", /إيجار|مؤجر|مستأجر|إخلاء/],
    ["personal-status", /حضانة|طلاق|خلع|نفقة|زواج|ميراث|أحوال شخصية/],
    ["criminal", /شيك بدون رصيد|جزائي|جنائي|عقوبة|حبس|غرامة جزائية/],
    ["commercial", /تجاري|شركة|شركات|إفلاس|كمبيالة/],
    ["administrative", /إداري|قرار إداري|وظيفة عامة/],
    ["execution", /تنفيذ|حجز|أمر أداء/],
    ["civil", /مدني|تعويض|عقد مدني|دين/]
  ];
  function branchOf(text) {
    for (var i = 0; i < BRANCH_RULES.length; i++)
      if (BRANCH_RULES[i][1].test(text || "")) return BRANCH_RULES[i][0];
    return "";
  }
  function portalUrl(q, branch, type) {
    var parts = [];
    if (q) parts.push("q=" + encodeURIComponent(q));
    if (branch) parts.push("branch=" + branch);
    if (type) parts.push("type=" + type);
    return "portal.html" + (parts.length ? "?" + parts.join("&") : "");
  }
  function cleanTitle(s) {
    return String(s || "").replace(/\s+/g, " ").trim()
      .replace(/^(المادة|مادة)\s*\(?\d+\)?\s*[:：\-—]?\s*/, "").slice(0, 120);
  }

  var style = document.createElement("style");
  style.textContent =
    ".qbk-portal-related{margin-top:14px}" +
    ".qbk-portal-related a{color:var(--gold-2,#8a6d14);font-weight:800;text-decoration:underline;text-underline-offset:4px}" +
    ".qbk-portal-band .qbk-portal-box{display:flex;flex-wrap:wrap;gap:12px;margin-top:18px}" +
    ".qbk-portal-band input{flex:2 1 260px;min-height:50px;border-radius:12px;border:1.5px solid var(--line-strong,rgba(11,44,74,.3));background:var(--surface-2,transparent);color:var(--ink,inherit);padding:9px 14px;font-size:1rem}" +
    ".qbk-portal-band .qbk-portal-chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}" +
    ".qbk-portal-band .qbk-portal-chips a{border:1px solid rgba(201,162,39,.6);border-radius:999px;padding:7px 16px;font-weight:700;color:var(--gold-2,#8a6d14);text-decoration:none}";
  document.head.appendChild(style);

  function relatedLink(q) {
    var p = document.createElement("p");
    p.className = "qbk-portal-related";
    var a = document.createElement("a");
    a.href = portalUrl(q, branchOf(q), "");
    a.textContent = T().related;
    a.setAttribute("data-qbk-portal-q", q);
    p.appendChild(a);
    return p;
  }
  function refreshLabels() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-qbk-portal-q]"), function (a) {
      a.textContent = T().related;
    });
    var band = document.querySelector(".qbk-portal-band");
    if (band) buildBand(band);
  }

  /* ---- المواضيع: رابط ملفات مرتبطة أسفل كل موضوع ---- */
  function topics() {
    Array.prototype.forEach.call(document.querySelectorAll("article.daily"), function (art) {
      if (art.querySelector(".qbk-portal-related")) return;
      var h = art.querySelector("h3[id]"); if (!h) return;
      var q = cleanTitle(h.textContent); if (!q) return;
      (art.querySelector(":scope > div:last-of-type") || art).appendChild(relatedLink(q));
    });
  }

  /* ---- الأسئلة الشائعة: رابط أسفل كل سؤال (تُبنى بالجافاسكربت) ---- */
  function faqs() {
    var list = document.getElementById("faqList"); if (!list) return;
    Array.prototype.forEach.call(list.children, function (item) {
      if (item.querySelector(".qbk-portal-related")) return;
      var head = item.querySelector("summary, h3, button, .faq-q");
      var q = cleanTitle(head ? head.textContent : "");
      if (!q) return;
      item.appendChild(relatedLink(q));
    });
  }

  /* ---- الرئيسية: قسم بحث في البوابة بعد شريط بحث الموقع ---- */
  function buildBand(sec) {
    var t = T();
    sec.innerHTML = "";
    var wrap = document.createElement("div"); wrap.className = "wrap";
    var head = document.createElement("div"); head.className = "sec-head";
    var h2 = document.createElement("h2"); h2.textContent = t.title;
    var desc = document.createElement("p"); desc.textContent = t.desc;
    head.appendChild(h2); head.appendChild(desc); wrap.appendChild(head);
    var box = document.createElement("form"); box.className = "qbk-portal-box";
    box.setAttribute("role", "search");
    var input = document.createElement("input");
    input.type = "search"; input.placeholder = t.ph;
    input.setAttribute("aria-label", t.ph); input.autocomplete = "off";
    var btn = document.createElement("button");
    btn.type = "submit"; btn.className = "btn btn-gold"; btn.textContent = t.btn;
    box.appendChild(input); box.appendChild(btn); wrap.appendChild(box);
    box.addEventListener("submit", function (e) {
      e.preventDefault();
      window.location.href = portalUrl(input.value.trim(), branchOf(input.value), "");
    });
    var chips = document.createElement("div"); chips.className = "qbk-portal-chips";
    t.chips.forEach(function (c) {
      var a = document.createElement("a");
      a.href = "portal.html?" + c[1]; a.textContent = c[0];
      chips.appendChild(a);
    });
    wrap.appendChild(chips);
    sec.appendChild(wrap);
  }
  function home() {
    if (document.querySelector(".qbk-portal-band")) return;
    var anchor = document.querySelector(".search-band"); if (!anchor) return;
    var sec = document.createElement("section");
    sec.className = "block qbk-portal-band";
    sec.setAttribute("aria-label", T().title);
    buildBand(sec);
    anchor.parentNode.insertBefore(sec, anchor.nextSibling);
  }

  function run() {
    try { if (page === "latest") topics(); else if (page === "faq") faqs(); else home(); }
    catch (e) { /* الربط إضافي: أي فشل لا يكسر الصفحة */ }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
  /* الأسئلة تُبنى/تُصفّى لاحقًا، واللغة تتبدل: أعد الحقن والعناوين */
  if (window.MutationObserver) {
    var faqList = document.getElementById("faqList");
    if (faqList) new MutationObserver(run).observe(faqList, { childList: true });
    new MutationObserver(refreshLabels).observe(document.documentElement,
      { attributes: true, attributeFilter: ["lang"] });
  }
})();


/* ---- سهم الرجوع للأعلى — Back to top ---- */
(function () {
  "use strict";
  function init() {
    if (!document.body || document.querySelector(".qbk-back-top")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "qbk-back-top";
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>';
    function label() {
      var en = document.documentElement.lang === "en";
      var text = en ? "Back to top" : "الرجوع للأعلى";
      btn.setAttribute("aria-label", text);
      btn.title = text;
    }
    function toggle() {
      btn.classList.toggle("is-visible", window.scrollY > 600);
    }
    label();
    btn.addEventListener("click", function () {
      var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, left: 0, behavior: reduce ? "auto" : "smooth" });
    });
    document.body.appendChild(btn);
    window.addEventListener("scroll", toggle, { passive: true });
    window.addEventListener("resize", toggle);
    if (window.MutationObserver) {
      new MutationObserver(label).observe(document.documentElement,
        { attributes: true, attributeFilter: ["lang"] });
    }
    toggle();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
