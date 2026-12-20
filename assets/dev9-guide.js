/* ============================================================
   القانون بالكويتي — دليلك القانوني (dev9)
   وحدة مستقلة لصفحة guide.html تُدرج بعد assets/site.js.
   المحتوى مقصور على موضوعات/أسئلة الموقع الموثقة بنص المادة
   (topics.html وassets/site.js وassets/laws-data.js) دون إضافة
   مهل أو عناوين أو أرقام من خارجها. اللغة تتبع لغة الموقع
   (qbk-lang + مراقبة lang على <html>). توعية عامة وليست استشارة.
   ============================================================ */
(function () {
  "use strict";
  var root = document.getElementById("dev9Guide");
  if (!root) return;

  var lang = "ar";
  try { var s = window.localStorage.getItem("qbk-lang"); if (s === "en" || s === "ar") lang = s; } catch (e) {}
  function L(pair) { return pair[lang === "en" ? 1 : 0]; }
  function esc(x) { return String(x).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  var T = {
    ar: {
      docTitle: "دليلك القانوني — القانون بالكويتي",
      pageTitle: "دليلك القانوني",
      intro: "خطواتك خطوة بخطوة، وفحص البنود قبل ما توقّع، ووين تروح، ومسرد بالكويتي — كلها من موضوعات الموقع الموثقة بنص المادة.",
      navGuide: "دليلك القانوني",
      tabs: ["خطواتك خطوة بخطوة", "قبل ما توقّع", "وين تروح؟", "مسرد بالكويتي", "مكتبة الريلز", "أسئلة المتابعين"],
      guidesTitle: "خطواتك خطوة بخطوة",
      guidesLead: "اختر حالتك وامشِ على الخطوات بالترتيب، وعلّم كل خطوة تنجزها لتشاهد تقدمك. كل خطوة فيها: ماذا تفعل، وأين، والأوراق، والمهلة، والمادة.",
      do: "ماذا تفعل", where: "أين", docs: "الأوراق", when: "المهلة", ref: "المادة",
      doneStep: "أنجزت هذه الخطوة", reset: "ابدأ من جديد",
      progress: function (d, t) { return "تقدمك: " + d + " من " + t + " خطوات"; },
      allDone: "أنجزت كل الخطوات المذكورة هنا — احتفظ بأوراقك مرتبة، وراجع محاميًا إن تعثرت أي خطوة أو اقتربت مهلة.",
      checkerTitle: "قبل ما توقّع — فاحص البنود",
      checkerLead: "اختر نوع العقد وعلّم أي بند موجود في عقدك أو يقلقك، وسيظهر تحذيره بالمادة فورًا. الفحص للتوعية العامة وليس مراجعة لعقدك الخاص.",
      contracts: ["عقد عمل", "عقد إيجار", "عقد بيع"],
      warn: "انتبه:",
      finishCheck: "إنهاء الفحص وعرض الخلاصة",
      checkAgain: "فحص جديد",
      resultNone: "لم تعلّم أي بند. هذا لا يعني أن العقد سليم بالكامل — اقرأ كل بند، ولا توقّع على بياض أبدًا.",
      resultSome: function (n) { return "علّمت " + n + " بندًا يستحق الوقوف عنده. راجع التحذيرات أعلاه بالمادة، واسأل عن تعديل البند أو توضيحه كتابة قبل التوقيع."; },
      guideTrialEnd: "شكرًا لاستخدامك دليلك القانوني. الاطلاع على أدلة أكثر متاح للمشتركين، ويمكنك مراسلتنا واتساب إن احتجت مساعدة في حالتك.", trialEnd: "شكرًا لاستخدامك فاحص البنود. استخدامه أكثر متاح للمشتركين، ويمكنك مراسلتنا واتساب إن احتجت مساعدة في حالتك.",
      wa: "راسلنا واتساب",
      waMsg: "مرحبًا، أرغب في الاستفسار عن الاشتراك لاستخدام فاحص البنود.",
      authTitle: "دليل الجهات — وين تروح؟",
      authLead: "الجهة الصحيحة تختصر عليك الطريق. هذا دور كل جهة ومتى تروح لها، والرابط الرسمي مذكور فقط حيث تأكدنا من نطاقه الرسمي.",
      role: "دورها", whenGo: "متى تروح؟", officialSite: "الموقع الرسمي",
      glossTitle: "مسرد قانوني بالكويتي",
      glossLead: "مصطلحات تسمعها كل يوم، بشرح بسيط باللهجة والمادة أو الموضوع المرتبط بها. ابحث بأي كلمة.",
      searchGloss: "ابحث عن مصطلح… مثال: مخالصة",
      reelsTitle: "مكتبة الريلز",
      reelsLead: "مواضيع ريلزاتنا الموثقة بنص المادة، مرتبة بالفرع. شاهدها على منصاتنا، واقرأ الموضوع كاملًا في الموقع.",
      all: "الكل", readTopic: "اقرأ الموضوع في الموقع", watchOn: "شاهدنا على",
      branches: { labour: "عمل", rent: "إيجارات", civil: "مدني", commercial: "تجاري", family: "أحوال شخصية", medical: "طبي", debts: "ديون وأوراق تجارية" },
      faqTitle: "أسئلة المتابعين",
      faqLead: "أسئلة واقعية وصلتنا من متابعينا — دون أي أسماء — بإجابات موجزة بالمادة. ابحث أو صفِّ بالفرع.",
      searchFaq: "ابحث في الأسئلة… مثال: إجازة",
      empty: "لا توجد نتائج مطابقة — جرّب كلمة أخرى أو أعد الفلتر إلى «الكل».",
      disclaimer: "تنبيه: هذا الدليل توعية قانونية عامة وليس استشارة قانونية، ولا يغني عن مراجعة محامٍ في حالتك الخاصة، لأن لكل واقعة ظروفها ومهلها."
    },
    en: {
      docTitle: "Your Legal Guide — Alqanun Balkuwaiti",
      pageTitle: "Your Legal Guide",
      intro: "Step-by-step guides, a clause checker before you sign, where to go, and a Kuwaiti-dialect glossary — all from the site's documented topics, citing the article.",
      navGuide: "Legal Guide",
      tabs: ["Step by Step", "Before You Sign", "Where to Go?", "Kuwaiti Glossary", "Reels Library", "Followers' Questions"],
      guidesTitle: "Your Steps, Step by Step",
      guidesLead: "Pick your situation and follow the steps in order, ticking each one you finish to see your progress. Every step states what to do, where, the papers, the deadline and the article.",
      do: "What to do", where: "Where", docs: "Papers", when: "Deadline", ref: "Article",
      doneStep: "I have done this step", reset: "Start over",
      progress: function (d, t) { return "Your progress: " + d + " of " + t + " steps"; },
      allDone: "You have finished every step listed here — keep your papers in order, and see a lawyer if any step stalls or a deadline approaches.",
      checkerTitle: "Before You Sign — Clause Checker",
      checkerLead: "Choose the contract type and tick any clause that is in your contract or worries you; its warning, with the article, appears at once. This checker is general awareness, not a review of your own contract.",
      contracts: ["Employment contract", "Lease contract", "Sale contract"],
      warn: "Watch out:",
      finishCheck: "Finish the check and show the summary",
      checkAgain: "New check",
      resultNone: "You ticked no clause. That does not mean the contract is fully sound — read every clause, and never sign a blank paper.",
      resultSome: function (n) { return "You ticked " + n + " clause(s) worth pausing over. Review the warnings above with their articles, and ask for the clause to be amended or clarified in writing before signing."; },
      guideTrialEnd: "Thank you for using the legal guide. Viewing more guides is available to subscribers; you can also message us on WhatsApp if you need help with your case.", trialEnd: "Thank you for using the clause checker. Further use is available to subscribers; you can also message us on WhatsApp if you need help with your case.",
      wa: "Message us on WhatsApp",
      waMsg: "Hello, I would like to ask about subscribing to use the clause checker.",
      authTitle: "Authorities Guide — Where to Go?",
      authLead: "The right authority shortens your road. Here is each body's role and when to go to it; an official link is shown only where we are sure of its official domain.",
      role: "Its role", whenGo: "When do you go?", officialSite: "Official website",
      glossTitle: "Legal Glossary in Kuwaiti Dialect",
      glossLead: "Terms you hear every day, explained simply in dialect with the related article or topic. Search by any word.",
      searchGloss: "Search a term… e.g. clearance",
      reelsTitle: "Reels Library",
      reelsLead: "Our reel topics documented by article text, arranged by branch. Watch them on our platforms and read the full topic on the site.",
      all: "All", readTopic: "Read the topic on the site", watchOn: "Watch us on",
      branches: { labour: "Labour", rent: "Rentals", civil: "Civil", commercial: "Commercial", family: "Personal status", medical: "Medical", debts: "Debts & commercial papers" },
      faqTitle: "Followers' Questions",
      faqLead: "Real questions that reached us from followers — with no names at all — answered briefly with the article. Search or filter by branch.",
      searchFaq: "Search the questions… e.g. leave",
      empty: "No matching results — try another word or reset the filter to “All”.",
      disclaimer: "Note: this guide is general legal awareness, not legal advice, and does not replace seeing a lawyer for your own case, as every situation has its own facts and deadlines."
    }
  };

  /* ===== 1) الأدلة الستة — خطوات من موضوعات الموقع الموثقة ===== */
  function step(t, d, w, p, when, ref) { return { t: t, d: d, w: w, p: p, when: when, ref: ref }; }
  var GUIDES = [
    { id: "cheque", title: ["شيك مرتجع", "Bounced cheque"], steps: [
      step(["قدّم الشيك للبنك واحتفظ بإفادة الارتجاع", "Present the cheque to the bank and keep the return memo"],
        ["الشيك مستحق الوفاء بمجرد الاطلاع عليه، فقدمه للبنك المسحوب عليه واطلب ما يثبت سبب عدم الصرف كتابة.",
         "A cheque is payable on sight, so present it to the drawee bank and ask for the reason for non-payment in writing."],
        ["البنك المسحوب عليه الشيك", "The bank the cheque is drawn on"],
        ["أصل الشيك، وبطاقة الهوية", "The original cheque and your ID"],
        ["الشيك المسحوب في الكويت يُقدَّم للوفاء خلال شهر", "A cheque drawn in Kuwait is presented for payment within one month"],
        ["قانون التجارة م532 و533", "Commercial Law Arts. 532 & 533"]),
      step(["طالب الساحب كتابة واحتفظ بالمراسلات", "Demand payment from the drawer in writing and keep the correspondence"],
        ["أرسل مطالبة مكتوبة واضحة بقيمة الشيك، واحتفظ بأي رد أو وعد بالسداد — فهو دليلك على المماطلة.",
         "Send a clear written demand for the cheque amount and keep any reply or promise to pay — it evidences the delay."],
        ["مباشرة إلى الساحب، برسالة موثقة", "Directly to the drawer, by a documented message"],
        ["صورة الشيك، إفادة الارتجاع، المراسلات", "Copy of the cheque, the return memo, the correspondence"],
        ["لا تؤجل: مهلة الشكوى الجزائية بالأسفل قصيرة", "Do not delay: the criminal-complaint deadline below is short"],
        ["قانون الجزاء م237", "Penal Law Art. 237"]),
      step(["قدّم شكوى للنيابة العامة", "File a complaint with the Public Prosecution"],
        ["الشيك بدون رصيد جريمة بشرط سوء النية، والدعوى الجزائية لا تُرفع إلا بشكوى من المجني عليه للنيابة العامة.",
         "A cheque without funds is a crime where bad faith exists, and the criminal case is brought only on the victim's complaint to the Public Prosecution."],
        ["النيابة العامة", "The Public Prosecution"],
        ["أصل الشيك، إفادة البنك بالارتجاع، الهوية، المراسلات", "Original cheque, the bank's return memo, ID, correspondence"],
        ["خلال 4 أشهر من التاريخ المكتوب على الشيك", "Within 4 months of the date written on the cheque"],
        ["قانون الجزاء م237 و237 مكررًا أ", "Penal Law Arts. 237 & 237 bis A"]),
      step(["تابع التحقيق والمحاكمة", "Follow the investigation and trial"],
        ["العقوبة حبس حتى 3 سنوات وغرامة حتى 500 دينار أو إحداهما، ويجوز للمحكمة إعفاء الجاني من العقوبة إذا أوفى بقيمة الشيك قبل صدور الحكم النهائي.",
         "The penalty is up to 3 years' imprisonment and/or a fine of up to KD 500, and the court may exempt the offender if he pays the cheque amount before the final judgment."],
        ["النيابة العامة ثم المحكمة المختصة", "The Public Prosecution, then the competent court"],
        ["رقم الشكوى/القضية وكل مستنداتك مرتبة", "The complaint/case number and all your documents in order"],
        ["احضر الجلسات والاستدعاءات في مواعيدها", "Attend hearings and summonses on their dates"],
        ["قانون الجزاء م237", "Penal Law Art. 237"]),
      step(["طالب بالمبلغ مدنيًا إن لزم", "Claim the amount civilly if needed"],
        ["إذا كان حقك ثابتًا بالكتابة وحال الأداء ومعين المقدار، فطريق أمر الأداء أسرع من الدعوى العادية للمطالبة بالمبلغ.",
         "Where your right is documented in writing, due and fixed in amount, the payment-order route is faster than an ordinary claim for the sum."],
        ["المحكمة المختصة", "The competent court"],
        ["الشيك ومستندات الدين الثابت بالكتابة", "The cheque and the written debt documents"],
        ["راجع محاميًا لمهلة المطالبة المدنية في حالتك", "Ask a lawyer about the civil-claim deadline in your case"],
        ["قانون المرافعات م166", "Civil Procedure Art. 166"])
    ]},
    { id: "labour", title: ["فصل / مستحقات عمالية", "Dismissal / labour entitlements"], steps: [
      step(["اجمع أوراقك قبل أي توقيع", "Gather your papers before signing anything"],
        ["اطلب كشفًا مكتوبًا بمستحقاتك قبل ما توقّع على أي مخالصة، واطلب شهادة نهاية الخدمة بمدة خدمتك وعملك وآخر أجر.",
         "Ask for a written statement of your entitlements before signing any clearance, and request the end-of-service certificate showing your service, job and last wage."],
        ["صاحب العمل", "The employer"],
        ["عقد العمل، كشوف/تحويلات الراتب، قرار إنهاء الخدمة، شهادة نهاية الخدمة",
         "Employment contract, salary slips/transfers, termination decision, end-of-service certificate"],
        ["من أول يوم لإنهاء الخدمة", "From the first day of termination"],
        ["قانون العمل م54", "Labour Law Art. 54"]),
      step(["احسب مستحقاتك بندًا بندًا", "Work out your entitlements item by item"],
        ["مكافأة نهاية الخدمة، وبدل مهلة الإخطار إن لم تُراعَ، وبدل رصيد الإجازات السنوية على أساس آخر أجر — كل بند له مادته.",
         "End-of-service gratuity, pay in lieu of notice if notice was not observed, and cash for unused annual leave on the last wage — each item has its article."],
        ["راجع حسابك مع كشف صاحب العمل", "Check your calculation against the employer's statement"],
        ["آخر راتب، مدة الخدمة، رصيد الإجازات", "Last salary, length of service, leave balance"],
        ["قبل توقيع المخالصة", "Before signing the clearance"],
        ["قانون العمل م44 و51 و53 و70 و73", "Labour Law Arts. 44, 51, 53, 70 & 73"]),
      step(["اشتكِ لإدارة العمل أولًا", "Complain to the Labour Department first"],
        ["الدعوى العمالية يسبقها طلب لإدارة العمل المختصة، فتستدعي الطرفين وتحاول التسوية الودية قبل أي محكمة.",
         "A labour claim is preceded by an application to the competent Labour Department, which summons both sides and tries an amicable settlement before any court."],
        ["إدارة العمل المختصة / الهيئة العامة للقوى العاملة", "The competent Labour Department / Public Authority for Manpower"],
        ["العقد، إثبات الأجر، قرار الفصل، كشف المستحقات", "Contract, wage proof, dismissal decision, entitlements statement"],
        ["الإدارة تحيل النزاع للمحكمة الكلية خلال شهر من الطلب إن لم تتم التسوية",
         "The department refers the dispute to the Court of First Instance within a month of the application if no settlement is reached"],
        ["قانون العمل م146", "Labour Law Art. 146"]),
      step(["تابع الإحالة للدائرة العمالية", "Follow the referral to the labour circuit"],
        ["إذا لم تُسوَّ المنازعة وديًا أُحيلت للمحكمة الكلية بمذكرة تلخص النزاع ودفوع الطرفين وملاحظات الإدارة.",
         "If the dispute is not settled amicably it is referred to the Court of First Instance with a memorandum summarising the dispute, both sides' defences and the department's notes."],
        ["المحكمة الكلية — الدائرة العمالية", "Court of First Instance — labour circuit"],
        ["مذكرة الإحالة وكل مستنداتك", "The referral memorandum and all your documents"],
        ["الدعوى العمالية لا تُسمع عند الإنكار بمضي سنة من انتهاء عقد العمل",
         "A labour claim is not heard, if denied, after one year from the end of the contract"],
        ["قانون العمل م144 و146", "Labour Law Arts. 144 & 146"]),
      step(["إن كان الفصل تعسفيًا اطعن فيه", "If the dismissal was arbitrary, challenge it"],
        ["لا يجوز إنهاء خدمتك دون مبرر أو بسبب النقابة أو مطالبتك بحقوقك أو الجنس أو الأصل أو الدين، وإن ثبت التعسف استحققت المكافأة وتعويضًا عن الضرر المادي والأدبي.",
         "Your service may not be ended without justification, or for union activity, claiming your rights, sex, origin or religion; if arbitrariness is proven you are owed the gratuity and compensation for material and moral harm."],
        ["الدائرة العمالية المختصة", "The competent labour circuit"],
        ["قرار الفصل وأي دليل على سبب الإنهاء الحقيقي", "The dismissal decision and any evidence of the real reason"],
        ["ضمن مهلة السنة من انتهاء العقد بالمادة 144", "Within the one-year period from the contract's end under Art. 144"],
        ["قانون العمل م41 و46", "Labour Law Arts. 41 & 46"])
    ]},
    { id: "rent", title: ["مطالبة أجرة / إخلاء", "Rent claim / eviction"], steps: [
      step(["راجع عقدك والأجرة المتفق عليها", "Review your contract and the agreed rent"],
        ["الأجرة المتفق عليها ملزمة للطرفين ولا تُعدَّل إلا باتفاقهما أو لأسباب يقررها القانون — فلا زيادة ولا تخفيض من طرف واحد.",
         "The agreed rent binds both parties and is changed only by their agreement or for reasons the law provides — no unilateral increase or reduction."],
        ["عقد الإيجار نفسه", "The lease contract itself"],
        ["عقد الإيجار وإيصالات الأجرة", "The lease and rent receipts"],
        ["قبل أي مطالبة أو رد", "Before any demand or reply"],
        ["قانون تأجير العقارات م11", "Rentals Law Art. 11"]),
      step(["وثّق الدفع أو رفض الاستلام", "Document payment or refusal to receive it"],
        ["ادفع الأجرة المتفق عليها واحتفظ بالإثبات، وإذا رفض المؤجر استلامها اعرضها عليه عرضًا قانونيًا ثم أودعها خزانة إدارة التنفيذ.",
         "Pay the agreed rent and keep proof; if the landlord refuses it, tender it legally and then deposit it with the Execution Department treasury."],
        ["المؤجر، ثم إدارة التنفيذ عند الرفض", "The landlord, then the Execution Department on refusal"],
        ["إيصالات/تحويلات الأجرة ومحضر العرض والإيداع", "Rent receipts/transfers and the tender and deposit records"],
        ["في موعد استحقاق كل أجرة", "On each rent due date"],
        ["قانون تأجير العقارات م11", "Rentals Law Art. 11"]),
      step(["طالب أو أنذر كتابة بسبب واضح", "Demand or warn in writing with a clear ground"],
        ["المطالبة بالأجرة أو طلب الإخلاء يحتاج سببًا من القانون، مثل التأجير من الباطن أو التنازل دون إذن كتابي صريح من المؤجر.",
         "A rent demand or eviction request needs a ground in law, such as subletting or assignment without the landlord's express written permission."],
        ["الطرف الآخر بإنذار/مطالبة موثقة", "The other party, by a documented warning/demand"],
        ["العقد، كشف الأجرة المستحقة، الإنذار", "Contract, statement of rent due, the warning"],
        ["بحسب ما يحدده الإنذار والعقد — راجع محاميًا قبل فواته", "As the warning and contract set — see a lawyer before it lapses"],
        ["قانون تأجير العقارات م14 و20", "Rentals Law Arts. 14 & 20"]),
      step(["ارفع النزاع لمحكمة منازعات الإيجار", "Take the dispute to the Rent Disputes Court"],
        ["أجرة المثل تُطلب عن طريق محكمة منازعات الإيجار إذا لم يتفق الطرفان رضائيًا على الأجرة مرة كل خمس سنوات على الأقل، والفرق لا يتجاوز 100% من الأجرة السارية.",
         "Fair rent is sought through the Rent Disputes Court if the parties have not agreed the rent amicably at least once every five years, and the difference may not exceed 100% of the current rent."],
        ["محكمة منازعات الإيجار", "The Rent Disputes Court"],
        ["العقد، إثباتات الدفع، الإنذارات والمراسلات", "Contract, payment proofs, warnings and correspondence"],
        ["أجرة المثل مرة كل خمس سنوات على الأقل ما لم يكن العقد أطول",
         "Fair rent once at least every five years unless the contract is longer"],
        ["قانون تأجير العقارات م11", "Rentals Law Art. 11"]),
      step(["عند انتهاء الإيجار ردّ العين وخذ براءة ذمة", "At the end of the lease, return the property and take a clearance"],
        ["ردّ العين بالحالة التي تسلمتها عليها، واطلب ورقة براءة ذمة مكتوبة باستلام المفتاح وسلامة العين مع التاريخ والتوقيع، وصوّرها بصور مؤرخة.",
         "Return the property in the condition you received it, ask for a written clearance of receipt of the key and the property's sound condition with date and signature, and photograph it with dated photos."],
        ["المؤجر عند التسليم", "The landlord at handover"],
        ["ورقة براءة الذمة، صور مؤرخة، نسخة العقد", "The clearance paper, dated photos, contract copy"],
        ["البقاء دون حق بعد الانتهاء يلزمك بتعويض يعادل ضعف الأجرة عن المدة الزائدة",
         "Staying without right after expiry obliges you to compensation equal to double the rent for the extra period"],
        ["قانون تأجير العقارات م23", "Rentals Law Art. 23"])
    ]},
    { id: "money", title: ["تحويل مال لم يُرد", "Money transferred and not returned"], steps: [
      step(["اجمع دليلك من أول يوم", "Gather your evidence from day one"],
        ["إيصال التحويل أو كشف الحساب، ورسائل الواتساب التي يعترف فيها بالدين أو يعد بالسداد، وأي إقرار مكتوب باستلام المبلغ.",
         "The transfer receipt or bank statement, WhatsApp messages acknowledging the debt or promising repayment, and any written acknowledgment of receiving the sum."],
        ["بنكك ومحادثاتك", "Your bank and your chats"],
        ["إيصال التحويل، كشف الحساب، الرسائل، الإقرار إن وجد", "Transfer receipt, bank statement, messages, acknowledgment if any"],
        ["قبل أي مطالبة", "Before any demand"],
        ["القانون المدني م543", "Civil Code Art. 543"]),
      step(["طالب كتابة بمهلة واضحة", "Demand in writing with a clear deadline"],
        ["أرسل مطالبة موثقة بالمبلغ وسبب التحويل ومهلة للرد، واحتفظ بها — فهي تثبت المماطلة إن وصلت للمحكمة.",
         "Send a documented demand stating the amount, the reason for the transfer and a deadline to pay, and keep it — it proves delay if you reach court."],
        ["الطرف الآخر برسالة موثقة", "The other party, by a documented message"],
        ["المطالبة وإثبات إرسالها", "The demand and proof of sending it"],
        ["المهلة التي تحددها في مطالبتك", "The deadline you set in your demand"],
        ["القانون المدني م543 و548", "Civil Code Arts. 543 & 548"]),
      step(["حدّد طبيعة المبلغ: قرض أم غيره؟", "Pin down the nature of the sum: a loan or something else?"],
        ["إن كان قرضًا وجب رد مثله نوعًا وصفة وقدرًا، وإن لم تتفقا على أجل عيّن القاضي ميعادًا مناسبًا، وأي شرط بفائدة يقع باطلًا دون مساس بعقد القرض.",
         "If it was a loan, its like must be returned in kind, quality and amount; if no term was agreed the judge sets a suitable date, and any interest clause is void without affecting the loan itself."],
        ["راجع اتفاقك والرسائل", "Review your agreement and messages"],
        ["ما يثبت الاتفاق على القرض وأجله", "Whatever proves the loan agreement and its term"],
        ["بحسب الأجل المتفق عليه أو ما يعينه القاضي", "Per the agreed term or what the judge sets"],
        ["القانون المدني م543 و547 و548", "Civil Code Arts. 543, 547 & 548"]),
      step(["إن أُخذ المال بخدعة من البداية فهذا نصب", "If the money was taken by deception from the start, that is fraud"],
        ["المشروع الوهمي أو الوعد الكاذب لأخذ المال نصب، عقوبته الحبس حتى 3 سنوات وغرامة حتى 3,000 دينار.",
         "A fictitious project or false promise to take money is fraud, punishable by up to 3 years' imprisonment and a fine of up to KD 3,000."],
        ["المخفر / النيابة العامة بشكوى", "The police station / Public Prosecution by complaint"],
        ["إثبات التحويل وما يثبت الخدعة والوعود", "Transfer proof and whatever proves the deception and promises"],
        ["لا تؤجل الشكوى ووثّق كل شيء", "Do not delay the complaint, and document everything"],
        ["قانون الجزاء م231 و232", "Penal Law Arts. 231 & 232"]),
      step(["طالب قضائيًا بالمبلغ", "Claim the sum in court"],
        ["إن كان الدين ثابتًا بالكتابة وحال الأداء ومعين المقدار فأمر الأداء طريق أسرع، وحتى لو لم يثبت القرض فلك دعوى الإثراء بلا سبب.",
         "If the debt is documented in writing, due and fixed, a payment order is the faster route; and even if a loan is not proven, you have an unjust-enrichment claim."],
        ["المحكمة المختصة", "The competent court"],
        ["سندك المكتوب وإثباتات التحويل والمطالبة", "Your written document, transfer proofs and the demand"],
        ["راجع محاميًا لمهلة دعواك في حالتك", "Ask a lawyer about your claim's deadline in your case"],
        ["قانون المرافعات م166، والقانون المدني م262", "Civil Procedure Art. 166; Civil Code Art. 262"])
    ]},
    { id: "car", title: ["عيب خفي بسيارة مستعملة", "Hidden defect in a used car"], steps: [
      step(["وثّق العيب فور اكتشافه", "Document the defect as soon as you discover it"],
        ["العيب المضمون هو الموجود وقت البيع وينقص قيمة السيارة أو نفعها، مثل قير أو مكينة فيها مشكلة ما تبين بالفحص العادي — فافحص ووثّق بتقرير.",
         "The guaranteed defect is one existing at the time of sale that reduces the car's value or usefulness, such as a gearbox or engine fault not visible on ordinary inspection — so inspect and document it with a report."],
        ["ورشة/جهة فحص، واحتفظ بالتقرير", "A workshop/inspection body; keep the report"],
        ["عقد البيع، تقرير الفحص، إعلان البيع وأي تأكيد بسلامة السيارة",
         "Sale contract, inspection report, the sale advert and any assurance the car was sound"],
        ["فور الاكتشاف", "Immediately on discovery"],
        ["القانون المدني م489", "Civil Code Art. 489"]),
      step(["أخطر البائع كتابة فورًا", "Notify the seller in writing at once"],
        ["إذا اكتشفت العيب لازم تخطر البائع فورًا كتابة، وإلا سقط حقك في الضمان.",
         "If you discover the defect you must notify the seller in writing at once, or your right to the guarantee is lost."],
        ["البائع برسالة موثقة", "The seller, by a documented message"],
        ["الإخطار وإثبات إرساله وتقرير الفحص", "The notice, proof of sending it, and the inspection report"],
        ["فور اكتشاف العيب", "Immediately on discovering the defect"],
        ["القانون المدني م492", "Civil Code Art. 492"]),
      step(["اختر مطلبك: فسخ أو إنقاص ثمن", "Choose your remedy: rescission or price reduction"],
        ["لك طلب فسخ البيع ورد السيارة واسترداد فلوسك مع التعويض، أو إبقاء السيارة وطلب إنقاص الثمن مع التعويض.",
         "You may seek rescission of the sale, return the car and recover your money with compensation, or keep the car and seek a price reduction with compensation."],
        ["البائع أولًا بمطالبة مكتوبة", "The seller first, by written demand"],
        ["العقد، الإخطار، تقرير الفحص، إثبات الدفع", "Contract, notice, inspection report, payment proof"],
        ["قبل انقضاء سنة الضمان بالأسفل", "Before the one-year guarantee below expires"],
        ["القانون المدني م489–496", "Civil Code Arts. 489–496"]),
      step(["انتبه لحدود الضمان", "Mind the limits of the guarantee"],
        ["لا ضمان لعيب كنت تعرفه أو كان سهل اكتشافه بفحص عادي، ولا لما جرى العرف على التسامح فيه كالاستهلاك العادي — إلا إذا أكد البائع سلامة السيارة أو تعمّد إخفاء العيب غشًا.",
         "There is no guarantee for a defect you knew of or could easily have found on ordinary inspection, nor for what custom tolerates such as ordinary wear — unless the seller assured the car was sound or deliberately concealed the defect."],
        ["راجع عقدك وإعلان البيع", "Review your contract and the sale advert"],
        ["ما يثبت تأكيد البائع أو إخفاءه", "Whatever proves the seller's assurance or concealment"],
        ["عند تجهيز مطالبتك", "When preparing your demand"],
        ["القانون المدني م490 و491 و495", "Civil Code Arts. 490, 491 & 495"]),
      step(["ارفع دعوى الضمان في مهلتها", "Bring the guarantee claim within its period"],
        ["دعوى الضمان تسقط بعد سنة من تسليم السيارة حتى لو اكتشفت العيب بعدها، إلا إذا تعمّد البائع إخفاءه غشًا فلا يتمسك بالسنة، وشرط «بعتها على حالتها» لا يحميه عند الغش.",
         "The guarantee claim lapses one year after delivery of the car even if you discover the defect later, unless the seller deliberately concealed it, in which case he cannot rely on the year; an “as is” clause does not protect him in case of fraud."],
        ["المحكمة المختصة", "The competent court"],
        ["العقد، الإخطار، التقارير، المراسلات", "Contract, notice, reports, correspondence"],
        ["سنة من تسليم السيارة", "One year from delivery of the car"],
        ["القانون المدني م495 و496", "Civil Code Arts. 495 & 496"])
    ]},
    { id: "injury", title: ["إصابة عمل", "Work injury"], steps: [
      step(["تعالج ووثّق الحادث من أول يوم", "Get treated and document the accident from day one"],
        ["بلّغ صاحب العمل ووثّق أن الإصابة وقعت أثناء العمل أو بسببه، واحتفظ بكل تقرير طبي وإجازة مرضية.",
         "Inform the employer and document that the injury occurred during or because of work, and keep every medical report and sick leave."],
        ["المستشفى/المنشأة العلاجية وصاحب العمل", "The hospital/treatment facility and the employer"],
        ["التقارير الطبية، الإجازات، ما يثبت واقعة الحادث", "Medical reports, sick leaves, proof of the accident"],
        ["فور وقوع الإصابة", "Immediately when the injury occurs"],
        ["قانون العمل م91", "Labour Law Art. 91"]),
      step(["نفقات العلاج على صاحب العمل", "Treatment costs are on the employer"],
        ["صاحب العمل يتحمل نفقات علاج إصابة العمل وأمراض المهنة شاملة الأدوية ومصروفات الانتقال، في مستشفى حكومي أو منشأة علاجية يحددها.",
         "The employer bears the cost of treating a work injury or occupational disease, including medicines and transport, at a government hospital or a treatment facility he designates."],
        ["صاحب العمل", "The employer"],
        ["فواتير العلاج والأدوية والانتقال", "Treatment, medicine and transport bills"],
        ["طوال فترة العلاج", "Throughout the treatment period"],
        ["قانون العمل م91", "Labour Law Art. 91"]),
      step(["أجرك أثناء العلاج", "Your wage during treatment"],
        ["لك أجرك كاملًا طوال فترة العلاج، وإذا زادت على 6 أشهر فنصف الأجر حتى الشفاء أو ثبوت العاهة أو الوفاة.",
         "You are owed your full wage throughout treatment; if it exceeds 6 months, half wage until recovery, established disability or death."],
        ["صاحب العمل، وراجع كشف راتبك", "The employer; check your salary slip"],
        ["كشوف الراتب والتقارير المحددة لفترة العلاج", "Salary slips and reports fixing the treatment period"],
        ["فترة العلاج كاملة، ونصف الأجر بعد 6 أشهر", "The whole treatment period, half wage after 6 months"],
        ["قانون العمل م93", "Labour Law Art. 93"]),
      step(["راجع التقرير الطبي واعترض في مهلته", "Review the medical report and object in time"],
        ["الطبيب المعالج يحدد في تقريره فترة العلاج ونسبة العجز وقدرتك على الاستمرار بالعمل، ولك الاعتراض على التقرير أمام لجنة التحكيم الطبي بوزارة الصحة بطلب للإدارة المختصة.",
         "The treating doctor states in his report the treatment period, disability percentage and your ability to keep working; you may object to the report before the Medical Arbitration Committee at the Ministry of Health by application to the competent department."],
        ["الإدارة المختصة، للعرض على لجنة التحكيم الطبي بوزارة الصحة",
         "The competent department, for referral to the Medical Arbitration Committee at the Ministry of Health"],
        ["التقرير الطبي وطلب الاعتراض", "The medical report and the objection application"],
        ["خلال شهر من تاريخ العلم بالتقرير", "Within one month of learning of the report"],
        ["قانون العمل م91", "Labour Law Art. 91"]),
      step(["طالب بمستحقاتك بالطريق العمالي", "Claim your entitlements by the labour route"],
        ["إن رفض صاحب العمل مستحقاتك فالشكوى لإدارة العمل أولًا ثم الإحالة للمحكمة، ولا تنتظر حتى تفوتك المهلة.",
         "If the employer refuses your entitlements, complain to the Labour Department first, then referral to court — do not wait until the period passes."],
        ["إدارة العمل المختصة / الهيئة العامة للقوى العاملة", "The competent Labour Department / Public Authority for Manpower"],
        ["العقد، التقارير الطبية، كشوف الراتب", "Contract, medical reports, salary slips"],
        ["الدعوى العمالية لا تُسمع عند الإنكار بمضي سنة من انتهاء العقد",
         "A labour claim is not heard, if denied, after one year from the contract's end"],
        ["قانون العمل م144 و146", "Labour Law Arts. 144 & 146"])
    ]}
  ];

  /* ===== 2) فاحص البنود ===== */
  function clause(label, warn, ref) { return { label: label, warn: warn, ref: ref }; }
  var CHECKER = [
    [ /* عقد عمل */
      clause(["العقد غير مكتوب، أو ناقص الأجر/المدة/طبيعة العمل، أو ما استلمت نسختك",
              "The contract is unwritten, or missing the wage/term/nature of work, or you did not receive your copy"],
        ["عقد العمل لازم يكون ثابتًا بالكتابة ويبين تاريخه ونفاذه وقيمة الأجر ومدته وطبيعة العمل، ويحرر من 3 نسخ: لك ولصاحب العمل والثالثة تودع بالجهة المختصة. وإن لم يكن مكتوبًا فالعقد قائم وتثبت حقك بكافة طرق الإثبات.",
         "The employment contract must be in writing showing its date, effective date, wage, term and nature of work, in 3 copies: yours, the employer's, and a third deposited with the competent authority. If unwritten, the contract still stands and you prove your right by all means of proof."],
        ["قانون العمل م28", "Labour Law Art. 28"]),
      clause(["العقد محدد المدة بمدة أقل من سنة أو أكثر من 5 سنوات، أو يتجدد تلقائيًا دون موافقتك",
              "The fixed-term contract is under one year or over 5 years, or renews automatically without your consent"],
        ["العقد محدد المدة من سنة إلى 5 سنوات ويتجدد بموافقة الطرفين — فراجع المدة وبند التجديد قبل التوقيع.",
         "A fixed-term contract runs from one to 5 years and is renewed by both parties' consent — check the term and renewal clause before signing."],
        ["قانون العمل م30", "Labour Law Art. 30"]),
      clause(["فترة التجربة أكثر من 100 يوم عمل، أو سبق أن عملت تحت التجربة عند نفس صاحب العمل",
              "The probation period exceeds 100 working days, or you already worked on probation for the same employer"],
        ["فترة التجربة حدها الأقصى 100 يوم عمل، وأي طرف ينهي العقد خلالها دون إخطار، ولا يجوز استخدامك تحت التجربة لدى نفس صاحب العمل أكثر من مرة. وإن أنهاها صاحب العمل دفع مكافأة نهاية الخدمة عن فترة عملك.",
         "Probation is capped at 100 working days; either party may end the contract during it without notice, and you may not be put on probation by the same employer more than once. If the employer ends it, he pays the end-of-service gratuity for your period."],
        ["قانون العمل م32", "Labour Law Art. 32"]),
      clause(["مهلة الإخطار عند إنهاء العقد غير محدد المدة أقل من 3 أشهر (للشهري) أو شهر (لغيره)، أو لا بدل عنها",
              "The notice period for ending an indefinite-term contract is under 3 months (monthly-paid) or one month (others), or no pay in lieu"],
        ["الإنهاء بالإخطار: 3 أشهر على الأقل لصاحب الأجر الشهري وشهر على الأقل لغيره، ومن لا يراعي المهلة يدفع بدل إخطار يساوي أجر نفس المدة.",
         "Termination is by notice: at least 3 months for monthly-paid workers and at least one month for others; whoever does not observe it pays notice pay equal to the wage for that period."],
        ["قانون العمل م44", "Labour Law Art. 44"]),
      clause(["الراتب يُدفع نقدًا رغم أن عمال المنشأة 5 فأكثر، أو يُطلب منك رد جزء منه نقدًا بعد تحويله",
              "Salary is paid in cash although the establishment has 5+ workers, or you are asked to hand part of it back in cash after transfer"],
        ["صاحب العمل الذي يستخدم 5 عمال فأكثر ملزم بدفع مستحقات العاملين في حساباتهم لدى المؤسسات المالية المحلية، وللهيئة العامة للقوى العاملة طلب كشوف التحويل. وراتبك المتفق عليه حقك كاملًا.",
         "An employer with 5 or more workers must pay entitlements into workers' accounts at local financial institutions, and the Public Authority for Manpower may request the transfer statements. Your agreed salary is yours in full."],
        ["قانون العمل م57", "Labour Law Art. 57"]),
      clause(["بند يجيز تخفيض أجرك أثناء العمل، أو حساب مستحقاتك على أجر أقل من آخر أجر تقاضيتَه",
              "A clause allowing your wage to be reduced during employment, or your entitlements computed on less than your last wage"],
        ["لا يجوز تخفيض أجر العامل خلال مدة عمله لأي سبب، ويراعى في حساب مستحقاته آخر أجر تقاضاه.",
         "A worker's wage may not be reduced during employment for any reason, and entitlements are computed on the last wage received."],
        ["قانون العمل م62", "Labour Law Art. 62"]),
      clause(["الإجازة السنوية أقل من 30 يوم عمل، أو لا إجازة عن السنة الأولى بعد 6 أشهر خدمة",
              "Annual leave under 30 working days, or no first-year leave after 6 months' service"],
        ["لك إجازة سنوية لا تقل عن 30 يوم عمل مدفوعة الأجر، وتستحق إجازة السنة الأولى بعد 6 أشهر على الأقل في خدمة صاحب العمل، وإجازة عن كسور السنة بنسبة ما قضيته.",
         "You are entitled to annual leave of at least 30 paid working days, first-year leave after at least 6 months with the employer, and leave for fractions of the year pro rata."],
        ["قانون العمل م70", "Labour Law Art. 70"])
    ],
    [ /* عقد إيجار */
      clause(["بند يجيز للمؤجر رفع الأجرة منفردًا أثناء سريان العقد",
              "A clause letting the landlord raise the rent unilaterally during the contract"],
        ["الأجرة المتفق عليها ملزمة للمتعاقدين فلا يجوز تعديلها إلا باتفاقهما أو للأسباب التي يقررها القانون — فلا تعديل من طرف واحد.",
         "The agreed rent binds both parties and may be changed only by their agreement or for reasons the law provides — no unilateral change."],
        ["قانون تأجير العقارات م11", "Rentals Law Art. 11"]),
      clause(["زيادة أجرة مثل تتجاوز 100% من الأجرة السارية، أو مطالبة بها قبل مرور خمس سنوات دون اتفاق",
              "A fair-rent increase over 100% of the current rent, or demanded before five years without agreement"],
        ["التمسك بأجرة المثل يكون إذا لم يتفق الطرفان رضائيًا على الأجرة مرة كل خمس سنوات على الأقل، ولا يتجاوز الفرق بين الأجرة السارية وأجرة المثل 100% من الأجرة السارية، وإن كان العقد أطول سرت الأجرة المتفق عليها لنهايته.",
         "Fair rent is invoked if the parties have not agreed the rent amicably at least once every five years; the difference from the current rent may not exceed 100% of it, and if the contract is longer the agreed rent runs to its end."],
        ["قانون تأجير العقارات م11", "Rentals Law Art. 11"]),
      clause(["تنوي التأجير من الباطن أو التنازل عن العقد دون إذن كتابي صريح من المؤجر",
              "You intend to sublet or assign the contract without the landlord's express written permission"],
        ["لا يحق للمستأجر التأجير من الباطن ولا التنازل عن الإيجار كله أو بعضه إلا بإذن كتابي صريح، وبدونه يجوز للمؤجر طلب الإخلاء.",
         "The tenant may not sublet or assign the lease in whole or part except with express written permission; without it the landlord may seek eviction."],
        ["قانون تأجير العقارات م14 و20", "Rentals Law Arts. 14 & 20"]),
      clause(["استلام العين دون محضر أو بيان أوصاف، ودون اتفاق على براءة ذمة عند التسليم",
              "Receiving the property with no handover record or description, and no agreement on a clearance at return"],
        ["إن سُلّمت العين دون محضر أو بيان أوصاف افترض أنك تسلمتها بحالة حسنة حتى يقوم الدليل على العكس، وعند الانتهاء تردها بالحالة التي تسلمتها عليها — فاطلب محضرًا وبراءة ذمة مكتوبة عند التسليم.",
         "If the property is handed over with no record or description, you are presumed to have received it in good condition until proven otherwise, and at the end you return it as received — so ask for a record and a written clearance at handover."],
        ["قانون تأجير العقارات م23", "Rentals Law Art. 23"]),
      clause(["شرط يعفي المؤجر من ضمان العيوب التي تمنع الانتفاع بالعين أو تنقصه نقصًا كبيرًا",
              "A clause exempting the landlord from guaranteeing defects that prevent or greatly reduce use of the property"],
        ["المؤجر يضمن براءة المأجور من العيوب التي تحول دون الانتفاع به أو تنقصه إنقاصًا كبيرًا، ولك طلب إصلاح العيب أو فسخ الإيجار أو إنقاص الأجرة مع التعويض، وشرط الإعفاء باطل إذا تعمّد المؤجر إخفاء سبب الضمان.",
         "The landlord guarantees the property free of defects preventing or greatly reducing its use; you may seek repair, rescission or rent reduction with compensation, and an exemption clause is void if the landlord deliberately concealed the ground of the guarantee."],
        ["القانون المدني م582 و583 و584", "Civil Code Arts. 582, 583 & 584"])
    ],
    [ /* عقد بيع */
      clause(["دفعت عربونًا دون كتابة ما يفيد قصدكما منه أو ميعاد العدول",
              "You paid a deposit (arboun) without writing what you both intended by it or the withdrawal deadline"],
        ["دفع العربون يفيد أن لكل طرف خيار العدول ما لم يظهر قصد غير ذلك أو يقضي العرف بخلافه: إن عدل الدافع فقده، وإن عدل القابض ردّه ومثله. وإن لم يُحدد ميعاد للعدول بقي الخيار حتى يدل تصرف على تأكيد العقد.",
         "Paying a deposit implies each party may withdraw unless another intent appears or custom says otherwise: if the payer withdraws he loses it; if the receiver withdraws he returns it and its like. If no deadline is set, the option remains until conduct confirms the contract."],
        ["القانون المدني م74–77", "Civil Code Arts. 74–77"]),
      clause(["المبيع فيه عيب ينقص قيمته أو نفعه ولم يُذكر في العقد",
              "The sold item has a defect reducing its value or usefulness, not mentioned in the contract"],
        ["البائع ملزم بضمان العيب الموجود وقت البيع الذي ينقص قيمة المبيع أو نفعه بحسب الغاية المقصودة منه.",
         "The seller must guarantee a defect existing at the time of sale that reduces the item's value or usefulness for its intended purpose."],
        ["القانون المدني م489", "Civil Code Art. 489"]),
      clause(["عيب ظاهر كان سهل اكتشافه بفحص عادي، أو كنت تعرفه وقت الشراء",
              "An obvious defect easily found on ordinary inspection, or one you knew of when buying"],
        ["لا ضمان لعيب كنت تعرفه وقت البيع أو كان سهل اكتشافه بفحص عادي، ولا لما جرى العرف على التسامح فيه — إلا إذا أكد البائع خلو المبيع منه أو تعمّد إخفاءه غشًا. فافحص قبل التوقيع ودوّن تأكيدات البائع.",
         "There is no guarantee for a defect you knew of or could easily have found on ordinary inspection, nor for what custom tolerates — unless the seller assured the item was free of it or deliberately concealed it. Inspect before signing and record the seller's assurances."],
        ["القانون المدني م490 و491", "Civil Code Arts. 490 & 491"]),
      clause(["اكتشفت عيبًا ولم تُخطر البائع كتابة فورًا",
              "You discovered a defect and did not notify the seller in writing at once"],
        ["لازم تخطر البائع بالعيب فورًا كتابة عند اكتشافه، وإلا سقط حقك في الضمان.",
         "You must notify the seller of the defect in writing at once on discovering it, or your guarantee right is lost."],
        ["القانون المدني م492", "Civil Code Art. 492"]),
      clause(["شرط «بعتها على حالتها» أو إعفاء البائع من الضمان مع إخفاء متعمد للعيب",
              "An “as is” clause or seller exemption from the guarantee, with deliberate concealment of a defect"],
        ["شرط الإعفاء من الضمان لا يحمي البائع إذا تعمّد إخفاء العيب غشًا.",
         "An exemption-from-guarantee clause does not protect the seller if he deliberately concealed the defect."],
        ["القانون المدني م495", "Civil Code Art. 495"]),
      clause(["مرّت سنة على تسليم المبيع ولم ترفع دعوى الضمان",
              "A year has passed since delivery and you have not brought the guarantee claim"],
        ["دعوى الضمان تسقط بعد سنة من تسليم المبيع حتى لو اكتشفت العيب بعدها، إلا إذا تعمّد البائع إخفاءه غشًا فلا يتمسك بالسنة.",
         "The guarantee claim lapses one year after delivery even if you discover the defect later, unless the seller deliberately concealed it, in which case he cannot rely on the year."],
        ["القانون المدني م496", "Civil Code Art. 496"])
    ]
  ];

  /* ===== 3) دليل الجهات ===== */
  function auth(name, role, when, url) { return { name: name, role: role, when: when, url: url || "" }; }
  var AUTHORITIES = [
    auth(["الهيئة العامة للقوى العاملة", "Public Authority for Manpower"],
      ["شكاوى ومنازعات العمل في القطاع الأهلي، وتفتيش العمل، وطلب كشوف تحويل الرواتب، والتظلم من بلاغ التغيب.",
       "Private-sector labour complaints and disputes, labour inspection, requesting salary-transfer statements, and objecting to an absence report."],
      ["قبل رفع دعوى عمالية: الشكوى لإدارة العمل أولًا (م146)، وللتظلم من بلاغ تغيب خلال 60 يومًا من تسجيله.",
       "Before a labour claim: complain to the Labour Department first (Art. 146); to object to an absence report within 60 days of its registration."],
      "https://www.manpower.gov.kw"),
    auth(["وزارة العدل / المحاكم", "Ministry of Justice / the courts"],
      ["الدعاوى المدنية والتجارية والعمالية والإيجارية، وأمر الأداء، والتنفيذ والحجز بعد الحكم أو السند التنفيذي.",
       "Civil, commercial, labour and rent claims, payment orders, and execution and attachment after judgment or an executory title."],
      ["بعد استيفاء الشكوى العمالية أولًا في المنازعات العمالية، أو مباشرة في الديون الثابتة بالكتابة بأمر أداء (مرافعات م166).",
       "After the prior labour complaint in labour disputes, or directly for written debts by payment order (Procedure Art. 166)."],
      "https://www.moj.gov.kw"),
    auth(["وزارة الداخلية / المخافر", "Ministry of Interior / police stations"],
      ["البلاغات الجزائية وشؤون الإقامة والكفيل وبلاغات التغيب من جهة التسجيل والمتابعة الأمنية.",
       "Criminal reports, residency and sponsor matters, and absence reports on the registration and security side."],
      ["عند جريمة كالنصب، أو ما يتصل بالإقامة والكفالة؛ أما الشكوى الجزائية عن الشيك فتُقدم للنيابة العامة خلال 4 أشهر من تاريخه.",
       "For a crime such as fraud, or residency/sponsorship matters; a criminal cheque complaint goes to the Public Prosecution within 4 months of its date."],
      "https://www.moi.gov.kw"),
    auth(["المؤسسة العامة للتأمينات الاجتماعية", "Public Institution for Social Security"],
      ["المعاشات والتأمينات الاجتماعية وحسابها وتصحيح أخطائها للمشتركين والمتقاعدين.",
       "Pensions and social insurance, their calculation and correction of errors, for subscribers and pensioners."],
      ["عند خطأ في حساب المعاش: دعوى تصحيحه خلال سنتين (قانون التأمينات م108 كما في موضوعات الموقع).",
       "For an error in pension calculation: a correction claim within two years (Social Insurance Law Art. 108, as in the site's topics)."],
      "https://www.pifss.gov.kw"),
    auth(["إدارة التوثيق", "Notarisation Department"],
      ["توثيق الوكالات والمحررات والإقرارات الرسمية التي تحتاج صفة رسمية.",
       "Notarising powers of attorney, deeds and official acknowledgments needing official form."],
      ["قبل توقيع وكالة أو إقرار تريد له حجية رسمية، وراجع نطاق الوكالة بندًا بندًا قبل التوقيع.",
       "Before signing a power of attorney or acknowledgment you want to carry official weight; review its scope clause by clause first."]),
    auth(["حماية المستهلك (وزارة التجارة والصناعة)", "Consumer Protection (Ministry of Commerce & Industry)"],
      ["السلعة المعيبة والفاتورة والتخفيضات والإعلانات المضللة وحقوق المشتري عند البائع/المحل.",
       "Defective goods, invoices, sales/discounts, misleading adverts and the buyer's rights against the seller/shop."],
      ["عند سلعة معيبة: تُرجع أو تُبدل أو تُصلح مجانًا (قانون حماية المستهلك م14)، واحتفظ بالفاتورة.",
       "For a defective good: it is returned, replaced or repaired free of charge (Consumer Protection Law Art. 14); keep the invoice."]),
    auth(["بلدية الكويت", "Kuwait Municipality"],
      ["تراخيص البناء والمخالفات الإنشائية وإشغالات الطرق والأرصفة والنظافة العامة.",
       "Building licences, construction violations, road and pavement occupancy, and public cleanliness."],
      ["عند بناء دون ترخيص أو زيادة دور (قانون البلدية م38)، أو إشغال رصيف ببضاعة، أو سيارة معطلة في الشارع.",
       "For building without a licence or adding a floor (Municipality Law Art. 38), occupying a pavement with goods, or a broken-down car in the street."]),
    auth(["الهيئة العامة لشؤون ذوي الإعاقة", "Public Authority for Disability Affairs"],
      ["شؤون ذوي الإعاقة وخدماتهم وحقوقهم، ومنها ما يتصل بمواقف ذوي الإعاقة وحمايتها.",
       "Affairs, services and rights of persons with disabilities, including protection of disability parking spaces."],
      ["لطلب خدمة أو حق مقرر لذوي الإعاقة، أو عند الاعتداء على موقف مخصص لهم.",
       "To request a service or right established for persons with disabilities, or when a space reserved for them is encroached on."])
  ];

  /* ===== 4) المسرد ===== */
  function term(name, def, ref) { return { name: name, def: def, ref: ref }; }
  var GLOSSARY = [
    term(["مخالصة", "Clearance / release (mukhalasa)"],
      ["ورقة توقّع إنك استلمت مستحقاتك وما لك شي بعدها. لا توقّعها قبل كشف مكتوب بالمستحقات بندًا بندًا.",
       "A paper you sign stating you received your entitlements and are owed nothing more. Never sign it before a written item-by-item statement."],
      ["موضوعات الموقع: مستحقات نهاية الخدمة م51 و53 و70 و73", "Site topics: end-of-service entitlements, Arts. 51, 53, 70 & 73"]),
    term(["براءة ذمة", "Clearance of liability (bara'at dhimma)"],
      ["إقرار مكتوب إن ذمتك بريئة وما عليك شي — مثل ورقة المالك عند تسليم المفتاح إن الشقة سليمة بلا عيوب، مع التاريخ والتوقيع.",
       "A written acknowledgment that you owe nothing — like the landlord's paper on key handover that the flat is sound, with date and signature."],
      ["قانون تأجير العقارات م23", "Rentals Law Art. 23"]),
    term(["سند لأمر", "Promissory note"],
      ["تعهد مكتوب من الموقّع إنه يدفع مبلغًا معينًا لشخص معين في تاريخ معين — دين مؤجل، وتحصيله مدني بأمر أداء، وما عليه حماية جزائية مثل الشيك.",
       "A written undertaking by the signer to pay a fixed sum to a named person on a set date — a deferred debt, collected civilly by payment order, with no criminal protection like a cheque."],
      ["قانون التجارة م506 و509", "Commercial Law Arts. 506 & 509"]),
    term(["عربون", "Deposit / earnest money (arboun)"],
      ["مبلغ تدفعه عند إبرام العقد، وهو في الأصل ثمن خيار العدول: إن رجعت ضاع عليك، وإن رجع اللي قبضه ردّه لك ومثله.",
       "A sum paid when contracting, in principle the price of the option to withdraw: if you withdraw you lose it; if the receiver withdraws he returns it and its like."],
      ["القانون المدني م74–77", "Civil Code Arts. 74–77"]),
    term(["أجرة مثل", "Fair rent (ujrat mithl)"],
      ["الأجرة العادلة لمثل العين المؤجرة، تُطلب من محكمة منازعات الإيجار إذا ما اتفق الطرفان على الأجرة مرة كل خمس سنوات على الأقل، وبحد أقصى فرق 100% عن الأجرة السارية.",
       "The fair rent for a comparable property, sought from the Rent Disputes Court if the parties have not agreed the rent at least once every five years, capped at a 100% difference from the current rent."],
      ["قانون تأجير العقارات م11", "Rentals Law Art. 11"]),
    term(["أمر أداء", "Payment order"],
      ["طريق أسرع من الدعوى العادية للمطالبة بدين ثابت بالكتابة وحال الأداء ومعين المقدار.",
       "A route faster than an ordinary claim for a debt documented in writing, due and fixed in amount."],
      ["قانون المرافعات م166", "Civil Procedure Art. 166"]),
    term(["تظلم", "Objection / grievance (tazallum)"],
      ["اعتراض رسمي على قرار أو بلاغ عند الجهة المختصة قبل المحكمة — مثل التظلم من بلاغ التغيب عند الهيئة العامة للقوى العاملة خلال 60 يومًا من تسجيله.",
       "A formal objection to a decision or report before the competent body before court — such as objecting to an absence report at the Public Authority for Manpower within 60 days of its registration."],
      ["قرار الهيئة 842/2015 كما في أسئلة الموقع", "Authority Decision 842/2015, as in the site's FAQs"]),
    term(["تمييز", "Cassation"],
      ["أعلى درجة طعن على الأحكام أمام محكمة التمييز، وموضوعاتنا تذكر رقم حكم التمييز متى وُجد.",
       "The highest level of appeal against judgments, before the Court of Cassation; our topics cite the cassation judgment number where one exists."],
      ["موضوعات الموقع: أحكام التمييز", "Site topics: cassation judgments"]),
    term(["استئناف", "Appeal"],
      ["الطعن على حكم محكمة أول درجة أمام محكمة الاستئناف لإعادة نظر النزاع، وله مهلة قانونية لا تفوّتها.",
       "Challenging a first-instance judgment before the Court of Appeal for reconsideration; it has a legal deadline not to be missed."],
      ["أدوات الموقع: حاسبة مواعيد الطعون", "Site tools: appeal-deadline calculator"]),
    term(["تقادم", "Limitation / prescription"],
      ["سقوط الحق في الدعوى بمضي مدة يحددها القانون — مثل دعوى الضمان بعد سنة من التسليم، والدعوى العمالية بعد سنة من انتهاء العقد عند الإنكار.",
       "Loss of the right to sue after a period set by law — such as the guarantee claim one year after delivery, and the labour claim one year after the contract ends if denied."],
      ["القانون المدني م496، وقانون العمل م144", "Civil Code Art. 496; Labour Law Art. 144"]),
    term(["عيب خفي", "Hidden defect"],
      ["عيب كان موجودًا وقت البيع وما يبين بالفحص العادي وينقص قيمة الشيء أو نفعه — يضمنه البائع، ولازم تخطره كتابة فور اكتشافه.",
       "A defect existing at the time of sale, not visible on ordinary inspection, reducing the item's value or usefulness — the seller guarantees it, and you must notify him in writing at once on discovery."],
      ["القانون المدني م489–496", "Civil Code Arts. 489–496"]),
    term(["فصل تعسفي", "Arbitrary dismissal"],
      ["إنهاء خدمتك دون مبرر أو بسبب النقابة أو مطالبتك بحقوقك أو جنسك أو أصلك أو دينك — وإن ثبت استحققت المكافأة وتعويضًا ماديًا وأدبيًا.",
       "Ending your service without justification or for union activity, claiming your rights, sex, origin or religion — if proven, you are owed the gratuity and material and moral compensation."],
      ["قانون العمل م41 و46", "Labour Law Arts. 41 & 46"]),
    term(["بدل إخطار", "Pay in lieu of notice"],
      ["مبلغ يدفعه من أنهى العقد غير محدد المدة دون مراعاة مهلة الإخطار، يساوي أجر نفس المدة: 3 أشهر للشهري وشهر لغيره.",
       "A sum paid by whoever ends an indefinite-term contract without observing the notice period, equal to the wage for that period: 3 months for monthly-paid, one month for others."],
      ["قانون العمل م44", "Labour Law Art. 44"]),
    term(["مكافأة نهاية خدمة", "End-of-service gratuity"],
      ["مبلغ تستحقه عند انتهاء خدمتك بحسب أجرك ومدة خدمتك وسبب الإنهاء، وبحد أقصى يحدده القانون.",
       "A sum due at the end of your service according to your wage, length of service and reason for termination, subject to a statutory cap."],
      ["قانون العمل م51 و52 و53", "Labour Law Arts. 51, 52 & 53"]),
    term(["كفيل", "Sponsor (kafeel)"],
      ["صاحب العمل أو الجهة التي على كفالتها إقامة العامل الوافد وعمله — ولا يجوز تشغيل عامل على غير كفالة صاحب عمله.",
       "The employer or body under whose sponsorship an expatriate worker's residency and work sit — a worker may not be employed under someone other than his sponsor."],
      ["قانون إقامة الأجانب م19 و27 كما في موضوعات الموقع", "Aliens' Residency Law Arts. 19 & 27, as in the site's topics"]),
    term(["إقامة", "Residency (iqama)"],
      ["تصريح بقاء الوافد في الكويت لغرض محدد كالعمل، ولا يجوز العمل خارج غرض الاستقدام.",
       "A permit for an expatriate to stay in Kuwait for a set purpose such as work; working outside the recruitment purpose is not allowed."],
      ["قانون إقامة الأجانب م19", "Aliens' Residency Law Art. 19"]),
    term(["بلاغ تغيب", "Absence report"],
      ["بلاغ يسجله صاحب العمل بغياب العامل. إن كان كيديًا أو أثناء منازعة عمالية قائمة فهو لاغٍ، وتتظلم منه عند الهيئة خلال 60 يومًا.",
       "A report by the employer of the worker's absence. If malicious or during a pending labour dispute it is void, and you object to it at the Authority within 60 days."],
      ["قرار 842/2015 كما في أسئلة الموقع", "Decision 842/2015, as in the site's FAQs"]),
    term(["تحويل راتب", "Salary transfer"],
      ["دفع مستحقات العاملين في حساباتهم لدى المؤسسات المالية المحلية، وهو ملزم لصاحب العمل الذي يستخدم 5 عمال فأكثر.",
       "Paying workers' entitlements into their accounts at local financial institutions, obligatory for an employer with 5 or more workers."],
      ["قانون العمل م57", "Labour Law Art. 57"]),
    term(["شيك مرتجع", "Bounced / returned cheque"],
      ["شيك قدمته للبنك ورفض صرفه لعدم وجود رصيد أو غيره — والشيك بدون رصيد بسوء نية جريمة، والشكوى للنيابة خلال 4 أشهر من تاريخ الشيك.",
       "A cheque you presented and the bank refused for lack of funds or otherwise — a cheque without funds in bad faith is a crime, and the complaint to the Prosecution is within 4 months of the cheque date."],
      ["قانون الجزاء م237 و237 مكررًا أ", "Penal Law Arts. 237 & 237 bis A"]),
    term(["بروتستو", "Protest (protesto)"],
      ["محضر رسمي يثبت امتناع المدين عن وفاء ورقة تجارية كالشيك أو السند عند تقديمها — دليلك الرسمي على عدم الدفع عند المطالبة.",
       "An official record proving the debtor's refusal to pay a commercial paper such as a cheque or note when presented — your formal proof of non-payment when claiming."],
      ["موضوعات الموقع: الشيك والسند لأمر", "Site topics: cheque and promissory note"]),
    term(["حجز تحفظي", "Precautionary attachment"],
      ["حجز مؤقت على أموال المدين قبل الحكم أو أثناء النزاع حتى لا يتصرف فيها ويضيع حق الدائن.",
       "A temporary attachment of the debtor's assets before judgment or during the dispute so he cannot dispose of them and defeat the creditor's right."],
      ["موضوعات الموقع: الديون والتنفيذ", "Site topics: debts and execution"]),
    term(["تنفيذ", "Execution / enforcement"],
      ["مرحلة إجبار المدين على الدفع بعد الحكم أو السند التنفيذي، ومنها الحجز على أمواله عند الامتناع.",
       "The stage of compelling the debtor to pay after judgment or an executory title, including attachment of his assets if he refuses."],
      ["موضوعات الموقع: أمر الأداء والتنفيذ", "Site topics: payment order and execution"]),
    term(["خبرة", "Expertise (court expert)"],
      ["ندب المحكمة خبيرًا فنيًا لفحص مسألة تحتاج تخصصًا — كعيب سيارة أو حساب مستحقات — وتقريره دليل أمام المحكمة.",
       "The court appointing a technical expert to examine a specialist question — such as a car defect or entitlements calculation — whose report is evidence before the court."],
      ["أدوات الموقع: جدول الرسوم القضائية", "Site tools: court-fee schedule"]),
    term(["وكالة", "Power of attorney"],
      ["تفويض مكتوب لشخص يتصرف نيابة عنك في أمور محددة — اقرأ نطاقها بندًا بندًا قبل التوقيع، فما وقّعته يلزمك.",
       "A written authorisation for someone to act on your behalf in defined matters — read its scope clause by clause before signing, as what you sign binds you."],
      ["دليل الجهات: إدارة التوثيق", "Authorities guide: Notarisation Department"])
  ];

  /* ===== 5) مكتبة الريلز — المواضيع الـ12 الموثقة ===== */
  var PLATFORMS = [
    ["تيك توك", "TikTok", "https://www.tiktok.com/@elmostashar92"],
    ["إنستغرام", "Instagram", "https://www.instagram.com/kuwait_law92"],
    ["فيسبوك", "Facebook", "https://facebook.com/people/القانون-بالكويتي/100087441189296/"],
    ["ثريدز", "Threads", "https://www.threads.net/@kuwait_law92"],
    ["تيليجرام", "Telegram", "https://t.me/qanun_kuwaiti"]
  ];
  function reel(title, branch, ref, anchor) { return { title: title, branch: branch, ref: ref, anchor: anchor }; }
  var REELS = [
    reel(["زيادة أجرة الشقة — الأجرة المتفق عليها ملزمة ولا زيادة من طرف واحد",
          "Rent increase — the agreed rent binds both parties, no unilateral increase"],
      "rent", ["قانون تأجير العقارات م11", "Rentals Law Art. 11"], "art11RentTitle"),
    reel(["براءة الذمة قبل تسليم المفتاح — ردّ العين وحالتها",
          "Clearance before handing over the key — returning the property and its condition"],
      "rent", ["قانون تأجير العقارات م23", "Rentals Law Art. 23"], "art23ClearTitle"),
    reel(["العربون — ثمن خيار العدول: من يرجع يخسر ماذا؟",
          "The deposit (arboun) — the price of withdrawing: who loses what?"],
      "civil", ["القانون المدني م74–77", "Civil Code Arts. 74–77"], "art7477ArbounTitle"),
    reel(["3 بنود تراجعها قبل توقيع عقد العمل",
          "3 clauses to check before signing an employment contract"],
      "labour", ["قانون العمل م28 و30 و32 و44", "Labour Law Arts. 28, 30, 32 & 44"], "contract3Title"),
    reel(["عيب خفي في الشقة المستأجرة — ضمان المؤجر وحقوقك",
          "Hidden defect in a rented flat — the landlord's guarantee and your rights"],
      "rent", ["القانون المدني م582 و583", "Civil Code Arts. 582 & 583"], "art582DefectTitle"),
    reel(["حوّلت فلوس لشخص وما رجّعها — قرض أم نصب؟",
          "You transferred money and it was not returned — loan or fraud?"],
      "civil", ["القانون المدني م543 و548", "Civil Code Arts. 543 & 548"], "moneyTransferredTitle"),
    reel(["اشتريت سيارة مستعملة وطلع فيها عيب خفي",
          "You bought a used car and it has a hidden defect"],
      "civil", ["القانون المدني م489–496", "Civil Code Arts. 489–496"], "usedCarDefectTitle"),
    reel(["سند لأمر مقابل الشيك — وخطر التوقيع على بياض",
          "Promissory note vs cheque — and the danger of signing blank"],
      "debts", ["قانون التجارة م506 و509", "Commercial Law Arts. 506 & 509"], "promissoryNoteTitle"),
    reel(["رخصة منزلية مقابل رخصة تجارية — أيهما يناسب نشاطك؟",
          "Home licence vs commercial licence — which fits your activity?"],
      "commercial", ["قانون تراخيص المحلات التجارية م1", "Commercial Shops Licensing Law Art. 1"], "homeLicenceTitle"),
    reel(["تسوية الطلاق بالتراضي — وش تتضمن؟",
          "Divorce-by-agreement settlement — what does it include?"],
      "family", ["قانون الأحوال الشخصية م111", "Personal Status Law Art. 111"], "divorceSettlementTitle"),
    reel(["السفر بالأطفال بدون موافقة الطرف الثاني",
          "Travelling with children without the other parent's consent"],
      "family", ["قانون الأحوال الشخصية م195", "Personal Status Law Art. 195"], "travelChildrenTitle"),
    reel(["الخطأ الطبي — وين ومتى تشتكي؟",
          "Medical error — where and when do you complain?"],
      "medical", ["قانون مزاولة مهنة الطب م34", "Medical Practice Law Art. 34"], "medicalErrorTitle")
  ];

  /* ===== 6) أسئلة المتابعين — واقعية ومجهّلة الأسماء تمامًا ===== */
  function faq(q, a, branch, ref) { return { q: q, a: a, branch: branch, ref: ref }; }
  var FAQS = [
    faq(["صاحب العمل يحوّل راتبي كاملًا ثم يأخذ جزءًا منه نقدًا كل شهر — ما حقي؟",
         "My employer transfers my full salary then takes part of it back in cash every month — what is my right?"],
      ["راتبك المتفق عليه حقك كاملًا، وأي مبلغ يُؤخذ منك نقدًا بعد التحويل ليس خصمًا قانونيًا؛ فلا استقطاع لدين صاحب العمل إلا بحدود 10% من الأجر. وثّق كل مرة واشتكِ للهيئة العامة للقوى العاملة واطلب استرداد ما أُخذ.",
       "Your agreed salary is yours in full; any cash taken back after transfer is not a lawful deduction — deduction for the employer's debt is capped at 10% of the wage. Document each time, complain to the Public Authority for Manpower and seek repayment."],
      "labour", ["قانون العمل م56 و57 و59", "Labour Law Arts. 56, 57 & 59"]),
    faq(["طلبت إجازتي السنوية فقيل لي: خذها بلا أجر — هل هذا صحيح؟",
         "I asked for my annual leave and was told: take it unpaid — is that right?"],
      ["لا. لك إجازة سنوية لا تقل عن 30 يوم عمل مدفوعة الأجر، ويُدفع لك أجرك المستحق عنها قبل القيام بها، وعند انتهاء العقد لك مقابل نقدي عن رصيدها المجمع.",
       "No. You are entitled to annual leave of at least 30 paid working days, your wage for it is paid before you take it, and at the contract's end you are owed cash for the accumulated balance."],
      "labour", ["قانون العمل م70 و71 و73", "Labour Law Arts. 70, 71 & 73"]),
    faq(["راتبي محجوز وشكواي للخروج النهائي ما زالت قائمة — ماذا أفعل؟",
         "My salary is withheld while my final-exit complaint is still pending — what do I do?"],
      ["الأجر الشهري يُدفع مرة على الأقل كل شهر ولا يتأخر عن اليوم السابع من استحقاقه، ووجود شكوى قائمة لا يبرر حجز راتبك. تابع شكواك عند إدارة العمل أولًا، ولا تنتظر: الدعوى العمالية لا تُسمع عند الإنكار بمضي سنة من انتهاء العقد.",
       "Monthly wages are paid at least once a month and no later than the seventh day after falling due; a pending complaint does not justify withholding your salary. Pursue your complaint at the Labour Department first, and do not wait: a labour claim is not heard, if denied, after one year from the contract's end."],
      "labour", ["قانون العمل م56 و144 و146", "Labour Law Arts. 56, 144 & 146"]),
    faq(["وُقّعت على مخالصة بالإكراه قبل استلام مستحقاتي — هل ضاع حقي؟",
         "I was made to sign a clearance under coercion before receiving my entitlements — have I lost my right?"],
      ["لا تسكت ولا توقّع شيئًا آخر على بياض. اطلب كشفًا مكتوبًا بمستحقاتك، واشتكِ لإدارة العمل أولًا ثم المحكمة، واذكر ظروف التوقيع ووثّقها بالرسائل والشهود — وتقدير أثر الإكراه على المخالصة للمحكمة بحسب ظروف حالتك.",
       "Do not stay silent and sign nothing else blank. Ask for a written statement of your entitlements, complain to the Labour Department first then court, state the circumstances of signing and document them with messages and witnesses — the effect of coercion on the clearance is for the court on your case's facts."],
      "labour", ["قانون العمل م144 و146", "Labour Law Arts. 144 & 146"]),
    faq(["رصيد إجازتي 46 يومًا وصاحب العمل يرفض منحي إياها — ما الحل؟",
         "My leave balance is 46 days and my employer refuses to grant it — what is the solution?"],
      ["لك تجميع إجازاتك بما لا يزيد على إجازة سنتين والقيام بها دفعة واحدة بعد موافقة صاحب العمل، وله تحديد موعد الإجازة وتجزئتها برضاك بعد أول 14 يومًا. فإن رفض دون مبرر وثّق طلبك كتابة واشتكِ لإدارة العمل، وعند انتهاء العقد لك بدل نقدي عن الرصيد.",
       "You may accumulate leave up to two years' worth and take it at once with the employer's approval; he sets its timing and may split it with your consent after the first 14 days. If he refuses without justification, document your request in writing and complain to the Labour Department; at the contract's end you are owed cash for the balance."],
      "labour", ["قانون العمل م70 و72 و73", "Labour Law Arts. 70, 72 & 73"]),
    faq(["عند صاحب العمل 4 عمال فقط — هل يجوز ألا يحوّل الرواتب بنكيًا؟",
         "The employer has only 4 workers — may he skip bank-transfer wage payments?"],
      ["إلزام تحويل المستحقات لحسابات العمال لدى المؤسسات المالية المحلية يقع على من يستخدم 5 عمال فأكثر. لكن الأجر نفسه يجب دفعه كاملًا وفي وقته: الشهري مرة على الأقل كل شهر ودون تأخير عن اليوم السابع من الاستحقاق، وبطريقة تثبت الدفع.",
       "The duty to pay entitlements into workers' accounts at local financial institutions falls on employers with 5 or more workers. But the wage itself must be paid in full and on time: monthly at least once a month, no later than the seventh day after falling due, by a method that proves payment."],
      "labour", ["قانون العمل م56 و57", "Labour Law Arts. 56 & 57"]),
    faq(["مؤسسة فردية فيها عاملان — هل يجب فتح حساب رواتب لهما؟",
         "A sole proprietorship with two workers — must salary accounts be opened for them?"],
      ["لا؛ العبرة بعدد العمال لا بشكل المنشأة، وإلزام التحويل البنكي لمن يستخدم 5 عمال فأكثر. ومع ذلك ادفع بطريقة تثبت الدفع — تحويلًا أو إيصالًا موقعًا — حماية للطرفين.",
       "No; what matters is the number of workers, not the establishment's form, and the bank-transfer duty applies to employers with 5 or more workers. Still, pay by a method that proves payment — transfer or signed receipt — to protect both sides."],
      "labour", ["قانون العمل م56 و57", "Labour Law Arts. 56 & 57"]),
    faq(["رخصة فيها 5 عمال — هل الرواتب البنكية إلزامية؟",
         "A licence with 5 workers — are bank-paid salaries obligatory?"],
      ["نعم؛ صاحب العمل الذي يستخدم عددًا لا يقل عن خمسة عمال ملزم بدفع مستحقاتهم في حساباتهم لدى المؤسسات المالية المحلية، وللهيئة العامة للقوى العاملة طلب صورة من كشوف التحويل.",
       "Yes; an employer using no fewer than five workers must pay their entitlements into their accounts at local financial institutions, and the Public Authority for Manpower may request copies of the transfer statements."],
      "labour", ["قانون العمل م57", "Labour Law Art. 57"])
  ];

  /* ===== الحالة والعرض ===== */
  var state = {
    tab: 0, guide: 0, done: {}, contract: 0, flagged: {}, checkResult: null,
    glossQ: "", reelBranch: "all", faqBranch: "all", faqQ: ""
  };
  try {
    var saved = JSON.parse(window.localStorage.getItem("qbk-guide-progress") || "{}");
    if (saved && typeof saved === "object") state.done = saved;
  } catch (e) {}

  function unlimited(){try{var s=JSON.parse(window.localStorage.getItem("qbk-auth-nav")||"null");return !!(s&&(s.isAdmin||s.status==="active"));}catch(e){return false;}}
  function triesUsed() {
    if (unlimited()) return 0;
    try { return parseInt(window.localStorage.getItem("qbk-tool-tries-checker") || "0", 10) || 0; }
    catch (e) { return 0; }
  }
  function saveProgress() {
    try { window.localStorage.setItem("qbk-guide-progress", JSON.stringify(state.done)); } catch (e) {}
  }
  function branchChips(current, kind) {
    var t = T[lang], keys = ["all"], seen = {};
    (kind === "reel" ? REELS : FAQS).forEach(function (x) {
      if (!seen[x.branch]) { seen[x.branch] = 1; keys.push(x.branch); }
    });
    return '<div class="dev9-chips" role="group">' + keys.map(function (k) {
      var name = k === "all" ? t.all : (t.branches[k] || k);
      return '<button type="button" class="dev9-chip" data-branch-kind="' + kind + '" data-branch="' + k +
        '" aria-pressed="' + (current === k) + '">' + esc(name) + "</button>";
    }).join("") + "</div>";
  }

  function guideSeen(){try{return JSON.parse(window.localStorage.getItem("qbk-guide-seen")||"[]");}catch(e){return[];}}
  function renderGuides(t) {
    var g = GUIDES[state.guide];
    var seen = guideSeen();
    if (!unlimited() && seen.indexOf(g.id) < 0 && seen.length >= 2) {
      var chips = '<div class="dev9-chips" role="group" style="margin-bottom:18px">' + GUIDES.map(function (x, i) {
        return '<button type="button" class="dev9-chip" data-guide="' + i + '" aria-pressed="' + (i === state.guide) + '">' + esc(L(x.title)) + "</button>";
      }).join("") + "</div>";
      return chips + '<div class="dev9-lock"><p>' + esc(t.guideTrialEnd) + '</p><a class="dev9-btn dev9-btn-gold" target="_blank" rel="noopener" href="https://wa.me/96551795131?text=' + encodeURIComponent(t.waMsg) + '">' + esc(t.wa) + "</a></div>";
    }
    if (!unlimited() && seen.indexOf(g.id) < 0) { seen.push(g.id); try{window.localStorage.setItem("qbk-guide-seen",JSON.stringify(seen));}catch(e){} }
    var doneCount = g.steps.filter(function (_, i) { return state.done[g.id + ":" + i]; }).length;
    var pct = Math.round(doneCount * 100 / g.steps.length);
    var html = '<div class="dev9-chips" role="group" style="margin-bottom:18px">' + GUIDES.map(function (x, i) {
      return '<button type="button" class="dev9-chip" data-guide="' + i + '" aria-pressed="' +
        (i === state.guide) + '">' + esc(L(x.title)) + "</button>";
    }).join("") + "</div>";
    html += '<div class="dev9-progress-wrap"><div class="dev9-progress-label">' +
      esc(t.progress(doneCount, g.steps.length)) + '</div><div class="dev9-progress" role="progressbar" aria-valuenow="' +
      pct + '" aria-valuemin="0" aria-valuemax="100"><div class="dev9-progress-bar" style="width:' + pct + '%"></div></div></div>';
    html += '<div class="dev9-steps">' + g.steps.map(function (st, i) {
      var done = !!state.done[g.id + ":" + i];
      return '<article class="dev9-step' + (done ? " is-done" : "") + '">' +
        '<div class="dev9-step-head"><span class="dev9-step-num" aria-hidden="true">' + (i + 1) + "</span>" +
        "<h4>" + esc(L(st.t)) + "</h4></div><dl>" +
        "<div><dt>" + esc(t.do) + "</dt><dd>" + esc(L(st.d)) + "</dd></div>" +
        "<div><dt>" + esc(t.where) + "</dt><dd>" + esc(L(st.w)) + "</dd></div>" +
        "<div><dt>" + esc(t.docs) + "</dt><dd>" + esc(L(st.p)) + "</dd></div>" +
        "<div><dt>" + esc(t.when) + "</dt><dd>" + esc(L(st.when)) + "</dd></div>" +
        "<div><dt>" + esc(t.ref) + '</dt><dd><span class="dev9-ref">' + esc(L(st.ref)) + "</span></dd></div></dl>" +
        '<label class="dev9-done"><input type="checkbox" data-step="' + i + '"' + (done ? " checked" : "") +
        "> " + esc(t.doneStep) + "</label></article>";
    }).join("") + "</div>";
    if (doneCount === g.steps.length) html += '<p class="dev9-note">' + esc(t.allDone) + "</p>";
    html += '<div class="dev9-links"><button type="button" class="dev9-btn" id="dev9ResetGuide">' +
      esc(t.reset) + "</button></div>";
    return html;
  }

  function renderChecker(t) {
    var locked = triesUsed() >= 2 && !state.checkResult;
    var html = '<div class="dev9-chips" role="group" style="margin-bottom:18px">' + t.contracts.map(function (c, i) {
      return '<button type="button" class="dev9-chip" data-contract="' + i + '" aria-pressed="' +
        (i === state.contract) + '"' + (locked ? " disabled" : "") + ">" + esc(c) + "</button>";
    }).join("") + "</div>";
    if (locked) {
      html += '<div class="dev9-lock"><p>' + esc(t.trialEnd) + '</p><a class="dev9-btn dev9-btn-gold" target="_blank" rel="noopener" href="https://wa.me/96551795131?text=' +
        encodeURIComponent(t.waMsg) + '">' + esc(t.wa) + "</a></div>";
      return html;
    }
    html += CHECKER[state.contract].map(function (c, i) {
      var on = !!state.flagged[state.contract + ":" + i];
      return '<div class="dev9-check-item' + (on ? " is-flagged" : "") + '">' +
        '<label><input type="checkbox" data-clause="' + i + '"' + (on ? " checked" : "") + "><span>" +
        esc(L(c.label)) + "</span></label>" +
        '<div class="dev9-warn" role="alert"><strong>' + esc(t.warn) + "</strong> " + esc(L(c.warn)) +
        '<br><span class="dev9-ref">' + esc(L(c.ref)) + "</span></div></div>";
    }).join("");
    html += '<div class="dev9-links"><button type="button" class="dev9-btn dev9-btn-gold" id="dev9FinishCheck">' +
      esc(t.finishCheck) + '</button><button type="button" class="dev9-btn" id="dev9NewCheck">' +
      esc(t.checkAgain) + "</button></div>";
    if (state.checkResult !== null) {
      html += '<p class="dev9-note dev9-result">' +
        esc(state.checkResult === 0 ? t.resultNone : t.resultSome(state.checkResult)) + "</p>";
    }
    return html;
  }

  function renderAuthorities(t) {
    return '<p class="dev9-note"><a href="courts.html">' +
      esc(lang === "en" ? "Open the Courts & Authorities Map" : "افتح خريطة المحاكم والجهات") +
      '</a></p><div class="dev9-grid">' + AUTHORITIES.map(function (a) {
      return '<article class="dev9-card"><h4>' + esc(L(a.name)) + "</h4>" +
        "<p><strong>" + esc(t.role) + ":</strong> " + esc(L(a.role)) + "</p>" +
        "<p><strong>" + esc(t.whenGo) + "</strong> " + esc(L(a.when)) + "</p>" +
        (a.url ? '<div class="dev9-links"><a href="' + a.url + '" target="_blank" rel="noopener">' +
          esc(t.officialSite) + "</a></div>" : "") + "</article>";
    }).join("") + "</div>";
  }

  function renderGlossary(t) {
    var q = state.glossQ.trim().toLowerCase();
    var list = GLOSSARY.filter(function (x) {
      return !q || (x.name[0] + " " + x.name[1] + " " + x.def[0] + " " + x.def[1]).toLowerCase().indexOf(q) !== -1;
    });
    var html = '<div class="dev9-tools"><input type="search" class="dev9-search" id="dev9GlossSearch" placeholder="' +
      esc(t.searchGloss) + '" value="' + esc(state.glossQ) + '" aria-label="' + esc(t.searchGloss) + '"></div>';
    html += list.length ? '<div class="dev9-grid">' + list.map(function (x) {
      return '<article class="dev9-card dev9-term"><h4>' + esc(L(x.name)) + "</h4><p>" + esc(L(x.def)) +
        '</p><span class="dev9-ref">' + esc(L(x.ref)) + "</span></article>";
    }).join("") + "</div>" : '<p class="dev9-empty">' + esc(t.empty) + "</p>";
    return html;
  }

  function renderReels(t) {
    var list = REELS.filter(function (x) {
      return state.reelBranch === "all" || x.branch === state.reelBranch;
    });
    var html = '<div class="dev9-tools">' + branchChips(state.reelBranch, "reel") + "</div>";
    html += list.length ? '<div class="dev9-grid">' + list.map(function (x) {
      return '<article class="dev9-card"><span class="dev9-branch">' + esc(t.branches[x.branch] || x.branch) +
        "</span><h4>" + esc(L(x.title)) + '</h4><span class="dev9-ref">' + esc(L(x.ref)) + "</span>" +
        '<div class="dev9-links"><a href="topics.html#' + x.anchor + '">' + esc(t.readTopic) + "</a></div>" +
        "<p style=\"margin-top:12px\"><strong>" + esc(t.watchOn) + ":</strong></p>" +
        '<div class="dev9-links">' + PLATFORMS.map(function (p) {
          return '<a href="' + p[2] + '" target="_blank" rel="noopener">' + esc(lang === "en" ? p[1] : p[0]) + "</a>";
        }).join("") + "</div></article>";
    }).join("") + "</div>" : '<p class="dev9-empty">' + esc(t.empty) + "</p>";
    return html;
  }

  function renderFaqs(t) {
    var q = state.faqQ.trim().toLowerCase();
    var list = FAQS.filter(function (x) {
      return (state.faqBranch === "all" || x.branch === state.faqBranch) &&
        (!q || (x.q[0] + " " + x.q[1] + " " + x.a[0] + " " + x.a[1]).toLowerCase().indexOf(q) !== -1);
    });
    var html = '<div class="dev9-tools"><input type="search" class="dev9-search" id="dev9FaqSearch" placeholder="' +
      esc(t.searchFaq) + '" value="' + esc(state.faqQ) + '" aria-label="' + esc(t.searchFaq) + '">' +
      branchChips(state.faqBranch, "faq") + "</div>";
    html += list.length ? '<div class="dev9-grid">' + list.map(function (x) {
      return '<article class="dev9-card dev9-qa"><span class="dev9-branch">' +
        esc(t.branches[x.branch] || x.branch) + "</span><details><summary>" + esc(L(x.q)) +
        "</summary><p>" + esc(L(x.a)) + '</p><span class="dev9-ref">' + esc(L(x.ref)) +
        "</span></details></article>";
    }).join("") + "</div>" : '<p class="dev9-empty">' + esc(t.empty) + "</p>";
    return html;
  }

  function render() {
    var t = T[lang];
    var title = document.getElementById("guideTitle");
    var intro = document.getElementById("guideIntro");
    var nav = document.getElementById("navGuide");
    if (title) title.textContent = t.pageTitle;
    if (intro) intro.textContent = t.intro;
    if (nav) nav.textContent = t.navGuide;
    document.title = t.docTitle;
    var panels = [
      [t.guidesTitle, t.guidesLead, renderGuides(t)],
      [t.checkerTitle, t.checkerLead, renderChecker(t)],
      [t.authTitle, t.authLead, renderAuthorities(t)],
      [t.glossTitle, t.glossLead, renderGlossary(t)],
      [t.reelsTitle, t.reelsLead, renderReels(t)],
      [t.faqTitle, t.faqLead, renderFaqs(t)]
    ];
    root.innerHTML =
      '<div class="dev9-tabs" role="tablist">' + t.tabs.map(function (name, i) {
        return '<button type="button" role="tab" class="dev9-tab" data-tab="' + i +
          '" aria-selected="' + (i === state.tab) + '">' + esc(name) + "</button>";
      }).join("") + "</div>" +
      panels.map(function (p, i) {
        return '<section class="dev9-panel' + (i === state.tab ? " is-open" : "") + '"><h3>' +
          esc(p[0]) + '</h3><p class="dev9-lead">' + esc(p[1]) + "</p>" + p[2] + "</section>";
      }).join("") +
      '<p class="dev9-note">' + esc(t.disclaimer) + "</p>";
    bind();
  }

  function bind() {
    root.querySelectorAll("[data-tab]").forEach(function (b) {
      b.addEventListener("click", function () { state.tab = +b.getAttribute("data-tab"); render(); });
    });
    root.querySelectorAll("[data-guide]").forEach(function (b) {
      b.addEventListener("click", function () { state.guide = +b.getAttribute("data-guide"); render(); });
    });
    root.querySelectorAll("[data-step]").forEach(function (c) {
      c.addEventListener("change", function () {
        var g = GUIDES[state.guide];
        state.done[g.id + ":" + c.getAttribute("data-step")] = c.checked;
        saveProgress(); render();
      });
    });
    var reset = document.getElementById("dev9ResetGuide");
    if (reset) reset.addEventListener("click", function () {
      var g = GUIDES[state.guide];
      g.steps.forEach(function (_, i) { delete state.done[g.id + ":" + i]; });
      saveProgress(); render();
    });
    root.querySelectorAll("[data-contract]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (triesUsed() >= 2) { state.checkResult = null; render(); return; }
        state.contract = +b.getAttribute("data-contract"); state.checkResult = null; render();
      });
    });
    root.querySelectorAll("[data-clause]").forEach(function (c) {
      c.addEventListener("change", function () {
        if (triesUsed() >= 2) { state.checkResult = null; render(); return; }
        state.flagged[state.contract + ":" + c.getAttribute("data-clause")] = c.checked;
        state.checkResult = null; render();
      });
    });
    var finish = document.getElementById("dev9FinishCheck");
    if (finish) finish.addEventListener("click", function () {
      if (triesUsed() >= 2) { state.checkResult = null; render(); return; }
      state.checkResult = CHECKER[state.contract].filter(function (_, i) {
        return state.flagged[state.contract + ":" + i];
      }).length;
      try { window.localStorage.setItem("qbk-tool-tries-checker", String(triesUsed() + 1)); } catch (e) {}
      render();
    });
    var again = document.getElementById("dev9NewCheck");
    if (again) again.addEventListener("click", function () {
      state.flagged = {}; state.checkResult = null; render(); /* بعد مرتين يعرض render رسالة الاشتراك */
    });
    root.querySelectorAll("[data-branch]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (b.getAttribute("data-branch-kind") === "reel") state.reelBranch = b.getAttribute("data-branch");
        else state.faqBranch = b.getAttribute("data-branch");
        render();
      });
    });
    [["dev9GlossSearch", "glossQ"], ["dev9FaqSearch", "faqQ"]].forEach(function (pair) {
      var input = document.getElementById(pair[0]);
      if (!input) return;
      input.addEventListener("input", function () {
        state[pair[1]] = input.value;
        var pos = input.selectionStart;
        render();
        var next = document.getElementById(pair[0]);
        if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (e) {} }
      });
    });
  }

  function applyLang(next) { if (next !== lang) { lang = next; render(); } }
  render();
  /* اللغة الابتدائية من qbk-lang، وأي تبديل لاحق يصل عبر lang على <html> */
  if (document.documentElement.lang === "en" || document.documentElement.lang === "ar") {
    applyLang(document.documentElement.lang);
  }
  new MutationObserver(function () {
    var l = document.documentElement.lang === "en" ? "en" : "ar";
    applyLang(l);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
