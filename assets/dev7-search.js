/* ============================================================
   القانون بالكويتي — بحث يفهم كلمات الناس اليومية (dev7)
   ------------------------------------------------------------
   وحدة مستقلة تُدرج بعد assets/site.js في الصفحات التي فيها
   بحث الموقع (#siteSearch + #searchResultsList، حاليًا index.html).
   لا تعدّل بحث الموقع القائم ولا نص ما كتبه الزائر؛ تضيف أسفل
   نتائجه مجموعات مترابطة من بيانات الموقع نفسه:
     - موضوعات من topics.html
     - مواد من عارض القوانين law.html (بيانات assets/laws-data.js،
       تُحمَّل عند أول بحث فعلي فقط)
     - أحكام التمييز المنشورة في judgments.html إن وجدت فعلًا
   وكل مادة تُربط بموضوعها المنشور إن وجد، وبحكمها المنشور إن وجد.
   إن تعذّر جلب أي مصدر (مثل فتح الملفات محليًا دون خادم) تبقى
   نتائج البحث القائم كما هي دون أي كسر.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- تطبيع عربي (نفس روح تطبيع site.js + أرقام عربية) ---------- */
  function normalize(s) {
    return String(s || "")
      .replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); })
      .replace(/[ً-ٰٟـ]/g, "")
      .replace(/[إأآ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }
  function esc(s) {
    return String(s || "").replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  /* ============================================================
     قاموس المفاهيم: كلمات عامية كويتية/مصرية شائعة ← الصيغة
     الرسمية الواردة في نصوص الموقع ومواده، مع مقابل إنجليزي.
     formal: ما يُبحث به فعليًا في الموضوعات والمواد.
     colloquial / en: ما قد يكتبه الزائر.
     ============================================================ */
  var CONCEPTS = [
    { id: "salary", formal: ["اجر", "اجور", "راتب", "مستحقات", "استقطاع", "خصم", "دفع الاجور"],
      colloquial: ["معاش", "معاشي", "مرتب", "مرتبي", "ماهيه", "شهريتي", "راتبي", "معاشي تاخر", "تاخر راتبي", "ما نزل راتبي", "خصم من راتبي", "يخصم من راتبي", "اخذ من راتبي", "بياخد من راتبي", "كاش"],
      en: ["salary", "wage", "paycheck", "pay cheque", "monthly pay"] },
    { id: "dismissal", formal: ["فصل", "انهاء خدمه", "انهاء العقد", "تعسفي", "اخطار", "مبرر"],
      colloquial: ["فصلوني", "فصلني", "طردوني", "سرحوني", "مشوني", "رفدوني", "انهوا خدمتي", "فصل تعسفي", "فصل بدون سبب", "طردني من الشغل", "فصلني من العمل"],
      en: ["fired", "dismissal", "dismissed", "laid off", "unfair dismissal", "termination"] },
    { id: "cheque", formal: ["شيك بدون رصيد", "شيك", "مقابل وفاء"],
      colloquial: ["شيك مرتجع", "رجع الشيك", "شيك بلا رصيد", "شيك ما فيه رصيد", "شيك مطاطي"],
      en: ["bounced cheque", "bounced check", "cheque without funds", "dishonoured cheque"] },
    { id: "rent", formal: ["ايجار", "اجره", "موجر", "مستاجر", "عقد ايجار"],
      colloquial: ["اجار", "اجاري", "كرا", "اجره الشقه", "ايجار الشقه", "المالك", "صاحب الشقه", "صاحب البيت"],
      en: ["rent", "lease", "landlord", "tenant"] },
    { id: "rent-increase", formal: ["اجره المثل", "زياده الاجره", "تعديل الاجره", "الماده 11"],
      colloquial: ["رفع الاجار", "زود الايجار", "زياده الاجار", "يرفع علي الايجار", "رفع علي الاجار", "زاد الايجار",
        "يرفع علي اجار", "يرفع علي الاجار", "يزود الاجار", "زود الاجار", "زياده اجار", "رفع الايجار", "يرفع الايجار", "يرفع الاجار"],
      en: ["rent increase", "increase the rent", "raise the rent"] },
    { id: "eviction", formal: ["اخلاء", "ايجار"],
      colloquial: ["يطلعني من الشقه", "يخرجني من الشقه", "طرد من السكن", "اخلاء الشقه", "يبي يخليني"],
      en: ["eviction", "evict"] },
    { id: "clearance", formal: ["براءه ذمه", "مخالصه", "رد العين"],
      colloquial: ["براءه الذمه", "ورقه براءه", "مخالصه الشقه", "تسليم المفتاح"],
      en: ["clearance", "release of liability"] },
    { id: "custody", formal: ["حضانه", "محضون", "حاضنه"],
      colloquial: ["حضانه العيال", "العيال عند من", "الاولاد مع من", "عيالي عند امهم", "سقطت حضانتها"],
      en: ["custody", "child custody"] },
    { id: "alimony", formal: ["نفقه", "نفقات"],
      colloquial: ["نفقه العيال", "مصروف العيال", "نفقه الاولاد", "مصاريف الاولاد", "نفقتهم", "نفقتي"],
      en: ["alimony", "maintenance", "child support"] },
    { id: "divorce", formal: ["طلاق", "خلع", "تفريق", "تسويه"],
      colloquial: ["طلقني", "ابي اطلق", "طلاق بالتراضي", "اتفقنا على الطلاق"],
      en: ["divorce", "khula"] },
    { id: "children-travel", formal: ["سفر بالاطفال", "اطفال", "موافقه الطرف"],
      colloquial: ["اسافر بعيالي", "سفر بالاطفال", "اخذ عيالي واسافر", "سفر الاولاد"],
      en: ["travel with children", "children travel"] },
    { id: "traffic-fine", formal: ["مخالفه", "غرامه", "امر صلح", "مرور"],
      colloquial: ["مخالفه مرور", "غرامه مرور", "تذكره مخالفه", "علي مخالفه", "مخالفاتي"],
      en: ["traffic fine", "traffic violation", "fine"] },
    { id: "leave", formal: ["اجازه سنويه", "اجازه", "رصيد الاجازات", "بدل نقدي"],
      colloquial: ["اجازتي", "عطله", "رصيد اجازاتي", "بدل اجازات", "ما اخذت اجازتي", "اجازه مرضيه", "سكلف"],
      en: ["annual leave", "leave balance", "vacation", "sick leave"] },
    { id: "end-of-service", formal: ["مكافاه نهايه الخدمه", "نهايه الخدمه", "مستحقات"],
      colloquial: ["مكافاه نهايه خدمتي", "نهايه خدمتي", "مستحقاتي", "حساب نهايه الخدمه", "شهاده نهايه خدمه"],
      en: ["end of service", "end-of-service benefit", "severance"] },
    { id: "deposit", formal: ["عربون", "عدول"],
      colloquial: ["عربوني", "دفعت عربون", "رجع العربون", "يضيع العربون"],
      en: ["deposit", "earnest money"] },
    { id: "defect", formal: ["عيب خفي", "سلعه معيبه", "عيب"],
      colloquial: ["طلع فيه عيب", "طلعت معيبه", "خربان", "عيب بالشقه", "عيب بالسياره", "سياره مستعمله"],
      en: ["hidden defect", "defective", "used car defect"] },
    { id: "debt", formal: ["دين", "امر اداء", "تحصيل", "مدين"],
      colloquial: ["فلوسي عند", "ما رجع فلوسي", "حولت فلوس", "يماطل", "لي مبلغ عند", "دين مكتوب"],
      en: ["debt", "payment order", "collect my money", "owes me"] },
    { id: "promissory", formal: ["سند لامر", "سند", "كمبياله"],
      colloquial: ["سند لامر", "وقعت على بياض", "توقيع على بياض", "وقع على بياض"],
      en: ["promissory note", "signed blank"] },
    { id: "work-injury", formal: ["اصابه عمل", "نفقات علاج", "اصابه"],
      colloquial: ["انصبت بالشغل", "تعورت بالدوام", "اصابه بالشغل", "انصبت اثناء شغلي"],
      en: ["work injury", "injured at work"] },
    { id: "absence", formal: ["تغيب", "بلاغ تغيب", "غياب"],
      colloquial: ["بلاغ تغيب كيدي", "تغيب كيدي", "سووا علي تغيب"],
      en: ["absence report", "malicious absence"] },
    { id: "residence", formal: ["اقامه", "كفيل", "استقدام"],
      colloquial: ["كفيلي", "اقامتي", "على كفاله", "مو على كفالتي", "تحويل اقامه"],
      en: ["residence permit", "sponsor", "iqama"] },
    { id: "passport", formal: ["جواز سفر", "جواز", "فقد"],
      colloquial: ["ضاع جوازي", "جوازي منتهي", "فقدت جوازي"],
      en: ["lost passport", "passport expired"] },
    { id: "medical", formal: ["خطا طبي", "تقرير طبي", "حقوق المرضى", "سر المريض"],
      colloquial: ["غلطه دكتور", "تقريري الطبي", "نتايج تحاليلي", "وين اشتكي على المستشفى"],
      en: ["medical error", "medical report", "patient rights"] },
    { id: "consumer", formal: ["مستهلك", "فاتوره", "تخفيضات", "استبدال", "استرجاع"],
      colloquial: ["ارجع السلعه", "ابدل السلعه", "ما عطوني فاتوره", "سعر قبل التخفيض", "بضاعه بدون سعر"],
      en: ["consumer", "refund", "return the item", "invoice", "discount"] },
    { id: "contract", formal: ["عقد", "شرط جزائي", "فسخ"],
      colloquial: ["عقدي", "فسخ العقد", "بند غامض", "شرط جزائي"],
      en: ["contract", "penalty clause", "terminate the contract"] },
    { id: "compensation", formal: ["تعويض", "ضرر", "مسووليه"],
      colloquial: ["ابي تعويض", "ضرر لحق بي", "كسرت مراه"],
      en: ["compensation", "damages"] },
    { id: "inheritance", formal: ["ميراث", "تركه", "ارث"],
      colloquial: ["ورث", "التركه", "نصيبي من الورث"],
      en: ["inheritance", "estate"] },
    { id: "enforcement", formal: ["تنفيذ", "حجز", "منع سفر", "ضبط واحضار"],
      colloquial: ["منع سفر", "حجز على راتبي", "ضبط واحضار"],
      en: ["travel ban", "seizure", "enforcement"] },
    { id: "litigation", formal: ["دعوى", "محكمه", "استئناف", "تمييز", "طعن"],
      colloquial: ["ارفع دعوى", "ابي اشتكي", "حكم ضدي", "استأنف", "طعن بالتمييز"],
      en: ["lawsuit", "appeal", "cassation", "court"] },
    { id: "cyber", formal: ["دخول غير مشروع", "تقنيه المعلومات", "تصوير", "تنصت"],
      colloquial: ["فتح جوالي", "فتحت جوال", "اخترق حسابي", "صورني بدون علمي", "يتنصت على رسايلي", "تغريده مسيئه"],
      en: ["hacked my phone", "unlawful access", "photographed me"] },
    { id: "hours", formal: ["ساعات العمل", "ساعات", "رمضان"],
      colloquial: ["ساعات الدوام", "كم ساعه اشتغل", "اوفر تايم", "دوام اضافي"],
      en: ["working hours", "overtime"] },
    { id: "probation", formal: ["فتره التجربه", "تجربه"],
      colloquial: ["فتره تجربه", "تحت التجربه بالشغل"],
      en: ["probation period", "trial period"] },
    { id: "domestic", formal: ["عماله منزليه", "عامل منزلي"],
      colloquial: ["عامله منزليه", "خادمه", "شغاله", "استقدم عامله"],
      en: ["domestic worker", "housemaid"] },
    { id: "licence", formal: ["ترخيص", "رخصه", "محلات تجاريه"],
      colloquial: ["رخصه منزليه", "ابيع من البيت", "رخصه تجاريه", "ابيع على الانستغرام"],
      en: ["licence", "license", "home licence", "sell from home"] },
    { id: "pension", formal: ["معاش تقاعدي", "تامينات اجتماعيه", "تقاعد"],
      colloquial: ["معاشي التقاعدي", "راتب التقاعد", "التامينات"],
      en: ["pension", "social insurance", "retirement"] },
    { id: "sublet", formal: ["تاجير من الباطن", "من الباطن", "اذن الموجر"],
      colloquial: ["اجر من الباطن", "ااجر شقتي من الباطن"],
      en: ["sublet", "subletting"] },
    { id: "building", formal: ["بلديه", "بناء بدون ترخيص", "ترخيص بناء"],
      colloquial: ["بنيت بدون ترخيص", "زدت دور", "بضاعه على الرصيف"],
      en: ["building without licence", "municipality violation"] },
    { id: "disability-parking", formal: ["مواقف ذوي الاعاقه", "ذوي الاعاقه"],
      colloquial: ["موقف المعاقين", "وقفت بموقف ذوي الاعاقه"],
      en: ["disabled parking", "disability parking"] },
    { id: "driving", formal: ["حزام الامان", "تجاوز السرعه", "الهاتف اثناء القياده", "عكس السير", "كتف الطريق"],
      colloquial: ["ما ربطت حزام", "تجاوزت السرعه", "مسكت الجوال وانا اسوق", "تفحيط", "صوت العادم", "تظليل زجاج"],
      en: ["seatbelt", "speeding", "phone while driving", "window tint"] },
    { id: "donations", formal: ["تبرعات", "جمع التبرعات", "عمل خيري"],
      colloquial: ["اجمع تبرعات", "جمع تبرعات بدون ترخيص"],
      en: ["donations", "collect donations", "charity"] },
    { id: "smoking", formal: ["تدخين", "اماكن عامه", "بيئه"],
      colloquial: ["دخنت في مول", "سجاير بالتطبيق"],
      en: ["smoking in public", "smoking ban"] }
  ];

  /* أسماء القوانين كما ترد في عناوين الموضوعات ← معرّف القانون في عارض
     القوانين (assets/laws-data.js). ما ليس في العارض (مثل قانون تأجير
     العقارات) لا يُربط بمادة، ويظهر موضوعه فقط. الترتيب: الأطول أولًا. */
  var LAW_NAME_TO_ID = [
    ["قانون الاجراءات والمحاكمات الجزائيه", "criminal-procedures-17-1960"],
    ["قانون مكافحه جرائم تقنيه المعلومات", "cybercrime-63-2015"],
    ["قانون الجرائم الالكترونيه", "cybercrime-63-2015"],
    ["قانون التامينات الاجتماعيه", "social-insurance-61-1976"],
    ["قانون الاحوال الشخصيه", "personal-status-51-1984"],
    ["قانون حمايه المستهلك", "consumer-protection-39-2014"],
    ["قانون اقامه الاجانب", "residence-114-2024"],
    ["قانون العماله المنزليه", "domestic-workers-68-2015"],
    ["قانون حمايه البيئه", "environment-42-2014"],
    ["قانون العمل في القطاع الاهلي", "labour-6-2010"],
    ["قانون العمل", "labour-6-2010"],
    ["قانون المرافعات", "procedures-38-1980"],
    ["قانون الاثبات", "evidence-39-1980"],
    ["قانون التجاره البحريه", "maritime-trade-28-1980"],
    ["قانون التجاره", "commerce-68-1980"],
    ["قانون المرور", "traffic-67-1976"],
    ["قانون الجزاء", "penal-16-1960"],
    ["القانون المدني", "civil-code-67-1980"]
  ];

  var STOP = {};
  ("ما ماذا هل كيف متى اين وين لماذا ليش من في على الى عن ان او و يا لا لم لن هو هي كان عند بعد قبل مع هذا هذه شنو شو كم ابي اريد عندي عليه فيه فيها منه به له لها لي لك اقدر يمكن يجوز " +
   "the a an is are was what how when where why can could do does i my me to of in on for and or if it this that with from at be am have has")
    .split(" ").forEach(function (w) { STOP[normalize(w)] = 1; });

  function tokens(s) {
    return normalize(s).split(/[^a-z0-9ء-ي]+/).filter(function (w) {
      return w.length > 1 && !STOP[w];
    });
  }

  /* توسيع الاستعلام: يعيد المفاهيم المطابقة ومصطلحات البحث الموزونة */
  function expandQuery(raw) {
    var q = normalize(raw);
    var toks = tokens(raw);
    var matched = [];
    CONCEPTS.forEach(function (c) {
      var all = c.formal.concat(c.colloquial, c.en);
      var hit = false;
      for (var i = 0; i < all.length && !hit; i++) {
        var term = normalize(all[i]);
        if (!term) continue;
        if (term.indexOf(" ") !== -1) { if (q.indexOf(term) !== -1) hit = true; }
        else if (toks.indexOf(term) !== -1 || q.indexOf(term) !== -1) hit = true;
      }
      if (hit) matched.push(c);
    });
    var terms = {}, list = [];
    function add(term, weight) {
      var t = normalize(term);
      if (!t || STOP[t]) return;
      if (!terms[t] || terms[t] < weight) {
        if (!terms[t]) list.push(t);
        terms[t] = weight;
      }
    }
    var GENERIC = { "الشقه":1, "شقه":1, "الشغل":1, "شغل":1, "العمل":1, "عمل":1,
      "شخص":1, "الشركه":1, "شركه":1, "عندي":1, "ابي":1, "شنو":1 };
    toks.forEach(function (t) { add(t, GENERIC[t] ? 1 : 2.2); });
    matched.forEach(function (c) {
      c.formal.forEach(function (t) { add(t, 2.5); });
      c.colloquial.forEach(function (t) { if (t.indexOf(" ") === -1) add(t, 1.5); });
      c.en.forEach(function (t) { if (t.indexOf(" ") === -1) add(t, 1.5); });
    });
    return {
      query: q,
      concepts: matched,
      terms: list.map(function (t) { return { term: t, weight: terms[t] }; })
    };
  }

  /* درجة تطابق نص (عنوان/مراجع/متن) مع المصطلحات الموسعة */
  function scoreText(expanded, titleHay, refsHay, bodyHay) {
    var score = 0, hits = 0;
    expanded.terms.forEach(function (t) {
      var hit = false;
      if (titleHay && titleHay.indexOf(t.term) !== -1) { score += 6 * t.weight; hit = true; }
      if (refsHay && refsHay.indexOf(t.term) !== -1) { score += 3 * t.weight; hit = true; }
      if (bodyHay) {
        var i = bodyHay.indexOf(t.term), c = 0;
        while (i !== -1 && c < 4) { c++; i = bodyHay.indexOf(t.term, i + t.term.length); }
        if (c) { score += c * t.weight; hit = true; }
      }
      if (hit) hits++;
    });
    return { score: score, hits: hits };
  }

  /* استخراج (القانون + أرقام المواد) من عنوان موضوع ومراجعه */
  function parseTopicRef(title, refs) {
    var hay = normalize(title + " " + (refs || ""));
    var titleHay = normalize(title);
    var lawId = "";
    for (var i = 0; i < LAW_NAME_TO_ID.length; i++) {
      if (hay.indexOf(normalize(LAW_NAME_TO_ID[i][0])) !== -1) { lawId = LAW_NAME_TO_ID[i][1]; break; }
    }
    var nums = [];
    var bis = {};
    var m = titleHay.match(/الماد(?:ه|تان|تين)\s*\(?\s*(\d+)\s*(مكررا?)?\s*\)?(?:\s*و\s*\(?\s*(\d+)\s*\)?)?/);
    if (m) { nums.push(m[1]); if (m[2]) bis[m[1]] = 1; if (m[3]) nums.push(m[3]); }
    var m2 = titleHay.match(/المواد\s+([\d\sو\-–]+?)(?:\s+من\s|$)/);
    if (m2) {
      (m2[1].match(/\d+/g) || []).forEach(function (n) {
        if (nums.indexOf(n) === -1) nums.push(n);
      });
    }
    return { lawId: lawId, articleNums: nums, bisNums: bis };
  }

  /* تحليل أحكام judgments.html من نص الصفحة نفسها (بيانات الموقع) */
  function parseJudgments(html) {
    var out = [];
    var re = /appealNo:\s*"([^"]+)"[\s\S]*?year:\s*"([^"]+)"[\s\S]*?chamberAr:\s*"([^"]*)"[\s\S]*?chamberEn:\s*"([^"]*)"[\s\S]*?session:\s*"([^"]*)"[\s\S]*?previewAr:\s*"([^"]*)"[\s\S]*?previewEn:\s*"([^"]*)"[\s\S]*?principleAr:\s*"([^"]*)"[\s\S]*?principleEn:\s*"([^"]*)"[\s\S]*?sourceUrl:\s*"([^"]*)"[\s\S]*?keywords:\s*"([^"]*)"/g;
    var m;
    while ((m = re.exec(html || "")) !== null) {
      var anchor = (m[10].split("#")[1] || "");
      out.push({
        appealNo: m[1], year: m[2], chamberAr: m[3], chamberEn: m[4],
        session: m[5], previewAr: m[6], previewEn: m[7],
        principleAr: m[8], principleEn: m[9],
        sourceUrl: m[10], sourceAnchor: anchor, keywords: m[11],
        hay: normalize([m[1], m[2], m[3], m[4], m[6], m[7], m[11]].join(" "))
      });
    }
    return out;
  }

  function indexLaws(laws) {
    return laws.map(function (law) {
      return {
        id: law.id, titleAr: law.titleAr, titleEn: law.titleEn,
        hayTitle: normalize(law.titleAr + " " + law.titleEn),
        articles: (law.articles || []).map(function (a) {
          return {
            n: a.n, slug: a.slug, heading: a.heading || "", text: a.text || "",
            hay: normalize((a.heading || "") + " " + (a.text || ""))
          };
        })
      };
    });
  }
  function findArticle(laws, lawId, num, wantBis) {
    for (var i = 0; i < laws.length; i++) {
      if (laws[i].id !== lawId) continue;
      var plain = null;
      for (var j = 0; j < laws[i].articles.length; j++) {
        var a = laws[i].articles[j];
        var base = String(a.n).replace(/[^0-9]/g, "");
        if (base !== String(num)) continue;
        var isBis = /مكرر/.test(String(a.n)) || /mukarrar|bis/.test(String(a.slug));
        if (wantBis && isBis) return { law: laws[i], article: a };
        if (!wantBis && !isBis) return { law: laws[i], article: a };
        if (!plain) plain = { law: laws[i], article: a };
      }
      return plain;
    }
    return null;
  }

  /* ---------- بناء النتائج المترابطة ---------- */
  function buildResults(raw, topics, judgments, laws) {
    var expanded = expandQuery(raw);
    if (!expanded.terms.length) return null;

    var topicHits = topics.map(function (t) {
      var s = scoreText(expanded, t.hayTitle, t.hayRefs, t.hayBody);
      return { topic: t, score: s.score, hits: s.hits };
    }).filter(function (x) { return x.score >= 8 && x.hits >= 1; })
      .sort(function (a, b) { return b.score - a.score; })
      .slice(0, 6);

    /* مواد مرتبطة بالموضوعات الظاهرة + مواد مطابقة مباشرة */
    var articleMap = {};
    function addArticle(law, article, score, topic) {
      var key = law.id + "#" + article.slug;
      if (!articleMap[key]) {
        articleMap[key] = { law: law, article: article, score: score, topic: topic || null };
      } else {
        articleMap[key].score = Math.max(articleMap[key].score, score);
        if (!articleMap[key].topic && topic) articleMap[key].topic = topic;
      }
    }
    topicHits.forEach(function (th) {
      th.articles = [];
      if (!th.topic.lawId) return;
      th.topic.articleNums.forEach(function (num) {
        var found = findArticle(laws, th.topic.lawId, num,
          !!(th.topic.bisNums && th.topic.bisNums[num]));
        if (found) {
          th.articles.push(found);
          addArticle(found.law, found.article, th.score + 20, th.topic);
        }
      });
    });
    laws.forEach(function (law) {
      law.articles.forEach(function (a) {
        var s = scoreText(expanded, "", law.hayTitle, a.hay);
        if (s.score >= 14 && s.hits >= 2) addArticle(law, a, s.score, null);
      });
    });
    /* ربط المادة المباشرة بموضوعها إن وجد في بيانات الموضوعات */
    Object.keys(articleMap).forEach(function (key) {
      var item = articleMap[key];
      if (item.topic) return;
      for (var i = 0; i < topics.length; i++) {
        if (topics[i].lawId === item.law.id &&
            topics[i].articleNums.indexOf(String(item.article.n).replace(/[^0-9]/g, "")) !== -1) {
          item.topic = topics[i];
          break;
        }
      }
    });
    var perLaw = {};
    var articleHits = Object.keys(articleMap).map(function (k) { return articleMap[k]; })
      .sort(function (a, b) { return b.score - a.score; })
      .filter(function (ah) {
        perLaw[ah.law.id] = (perLaw[ah.law.id] || 0) + 1;
        return perLaw[ah.law.id] <= 3;
      })
      .slice(0, 6);

    /* أحكام منشورة: مطابقة للبحث أو مرتبطة بموضوع/مادة ظاهرة */
    var shownAnchors = {};
    topicHits.forEach(function (th) { shownAnchors[th.topic.anchor] = 1; });
    articleHits.forEach(function (ah) { if (ah.topic) shownAnchors[ah.topic.anchor] = 1; });
    var judgmentHits = judgments.filter(function (j) {
      if (j.sourceAnchor && shownAnchors[j.sourceAnchor]) return true;
      var s = scoreText(expanded, j.hay, "", "");
      return s.score >= 12 && s.hits >= 2;
    });
    function judgmentForTopic(anchor) {
      for (var i = 0; i < judgments.length; i++) {
        if (judgments[i].sourceAnchor === anchor) return judgments[i];
      }
      return null;
    }

    if (!topicHits.length && !articleHits.length && !judgmentHits.length &&
        !expanded.concepts.length) return null;
    return {
      expanded: expanded, topicHits: topicHits, articleHits: articleHits,
      judgmentHits: judgmentHits, judgmentForTopic: judgmentForTopic
    };
  }

  /* ---------- واجهة برمجية للاختبار ---------- */
  var api = {
    normalize: normalize, tokens: tokens, expandQuery: expandQuery,
    scoreText: scoreText, parseTopicRef: parseTopicRef,
    parseJudgments: parseJudgments, CONCEPTS: CONCEPTS,
    indexLaws: indexLaws, findArticle: findArticle, buildResults: buildResults
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.__dev7Search = api;
  if (typeof document === "undefined") return;

  /* ============================================================
     الربط بواجهة بحث الموقع القائم دون كسرها
     ============================================================ */
  var input = document.getElementById("siteSearch");
  var resultsBox = document.getElementById("searchResults");
  var resultsList = document.getElementById("searchResultsList");
  if (!input || !resultsBox || !resultsList) return;

  var STR = {
    ar: {
      hint: "ابحث بكلماتك اليومية، مثل: معاشي تأخر، فصلوني، شيك مرتجع، أجار الشقة…",
      topics: "موضوعات ذات صلة", articles: "مواد من عارض القوانين",
      judgments: "أحكام التمييز",
      article: "المادة", readArticle: "نص المادة في العارض",
      relatedTopic: "الموضوع المرتبط", judgmentLink: "حكم التمييز",
      appeal: "الطعن رقم", ofYear: "لسنة",
      faqsAbout: "أسئلة شائعة عن", libraryAbout: "في المكتبة القانونية عن",
      searching: "جارٍ البحث في الموضوعات والمواد…"
    },
    en: {
      hint: "Search in your everyday words, e.g. my pay is late, I was fired, bounced cheque, flat rent…",
      topics: "Related topics", articles: "Articles from the Law Viewer",
      judgments: "Cassation judgments",
      article: "Article", readArticle: "Article text in the viewer",
      relatedTopic: "Related topic", judgmentLink: "Cassation judgment",
      appeal: "Appeal No.", ofYear: "of",
      faqsAbout: "FAQs about", libraryAbout: "In the Legal Library:",
      searching: "Searching topics and articles…"
    }
  };
  function lang() { return document.documentElement.lang === "en" ? "en" : "ar"; }
  function T() { return STR[lang()]; }

  /* حاوية النتائج الإضافية داخل صندوق النتائج القائم، بعد قائمته */
  var extra = document.createElement("div");
  extra.id = "dev7SearchExtra";
  extra.className = "dev7-search";
  extra.setAttribute("aria-live", "polite");
  resultsList.parentNode.insertBefore(extra, resultsList.nextSibling);

  /* تلميح ودود أسفل خانة البحث (لا يكشف أي آلية داخلية) */
  var hint = document.createElement("p");
  hint.className = "dev7-search-hint";
  var searchBand = input.closest ? input.closest(".search-inner") : null;
  if (searchBand) searchBand.appendChild(hint);
  function renderHint() { hint.textContent = T().hint; }
  renderHint();

  /* ---------- تحميل بيانات الموقع عند الحاجة فقط ---------- */
  var topicsPromise = null, judgmentsPromise = null, lawsPromise = null;
  var topicsCache = null, judgmentsCache = null, lawsCache = null;

  function fetchText(url) {
    if (!window.fetch) return Promise.reject(new Error("no fetch"));
    return fetch(url, { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error(url + " " + r.status);
      return r.text();
    });
  }
  function loadTopics() {
    if (topicsCache) return Promise.resolve(topicsCache);
    if (!topicsPromise) {
      topicsPromise = fetchText("topics.html").then(function (html) {
        var doc = new DOMParser().parseFromString(html, "text/html");
        var list = [];
        Array.prototype.forEach.call(doc.querySelectorAll("article.daily"), function (art) {
          var h = art.querySelector("h3[id]");
          if (!h) return;
          var title = (h.textContent || "").replace(/\s+/g, " ").trim();
          var refs = Array.prototype.map.call(
            art.querySelectorAll(".refs span"),
            function (el) { return (el.textContent || "").trim(); }
          ).join(" — ");
          var body = Array.prototype.map.call(
            art.querySelectorAll("blockquote, p"),
            function (el) { return (el.textContent || "").replace(/\s+/g, " ").trim(); }
          ).join(" ");
          var ref = parseTopicRef(title, refs);
          list.push({
            anchor: h.id, title: title, refs: refs,
            lawId: ref.lawId, articleNums: ref.articleNums, bisNums: ref.bisNums,
            hayTitle: normalize(title), hayRefs: normalize(refs),
            hayBody: normalize(body)
          });
        });
        topicsCache = list;
        return list;
      }).catch(function () { topicsCache = []; return topicsCache; });
    }
    return topicsPromise;
  }
  function loadJudgments() {
    if (judgmentsCache) return Promise.resolve(judgmentsCache);
    if (!judgmentsPromise) {
      judgmentsPromise = fetchText("judgments.html").then(function (html) {
        judgmentsCache = parseJudgments(html);
        return judgmentsCache;
      }).catch(function () { judgmentsCache = []; return judgmentsCache; });
    }
    return judgmentsPromise;
  }
  function loadLaws() {
    if (lawsCache) return Promise.resolve(lawsCache);
    if (window.LAWS_DATA) { lawsCache = indexLaws(window.LAWS_DATA); return Promise.resolve(lawsCache); }
    if (!lawsPromise) {
      lawsPromise = new Promise(function (resolve) {
        var s = document.createElement("script");
        s.src = "assets/laws-data.js";
        s.onload = function () {
          lawsCache = window.LAWS_DATA ? indexLaws(window.LAWS_DATA) : [];
          resolve(lawsCache);
        };
        s.onerror = function () { lawsCache = []; resolve(lawsCache); };
        document.head.appendChild(s);
      });
    }
    return lawsPromise;
  }
  function articleUrl(lawId, slug) {
    return "law.html?law=" + encodeURIComponent(lawId) + "#art-" + encodeURIComponent(slug);
  }
  function fullAccess() {
    try {
      var st = JSON.parse(window.localStorage.getItem("qbk-auth-nav") || "null");
      return !!(st && (st.isAdmin || st.status === "active"));
    } catch (e) { return false; }
  }
  function render(raw, data) {
    var t = T(), en = lang() === "en", full = fullAccess();
    if (!data) { extra.innerHTML = ""; return; }
    var html = "";

    if (data.topicHits.length) {
      html += '<div class="sr-group dev7-group"><h3>' + esc(t.topics) + "</h3>";
      data.topicHits.forEach(function (th) {
        var topic = th.topic;
        html += '<div class="dev7-card">' +
          '<a class="dev7-card-title" href="topics.html#' + esc(topic.anchor) + '"' +
          (en ? ' lang="ar" dir="rtl"' : "") + ">" + esc(topic.title) + "</a>";
        var chips = "";
        (th.articles || []).forEach(function (found) {
          chips += '<a class="dev7-chip" href="' +
            articleUrl(found.law.id, found.article.slug) + '">' +
            esc(t.article + " " + found.article.n) + "</a>";
        });
        var j = data.judgmentForTopic(topic.anchor);
        if (j) {
          chips += '<a class="dev7-chip dev7-chip-judg" href="judgments.html">' +
            esc(t.judgmentLink + ": " + t.appeal + " " + j.appealNo + " " + t.ofYear + " " + j.year) + "</a>";
        }
        if (chips) html += '<div class="dev7-chips">' + chips + "</div>";
        html += "</div>";
      });
      html += "</div>";
    }

    if (data.articleHits.length) {
      html += '<div class="sr-group dev7-group"><h3>' + esc(t.articles) + "</h3>";
      data.articleHits.forEach(function (ah) {
        var lawTitle = en ? ah.law.titleEn : ah.law.titleAr;
        var snippet = (ah.article.heading || ah.article.text || "")
          .replace(/\s+/g, " ").trim().slice(0, 160);
        html += '<div class="dev7-card">' +
          '<a class="dev7-card-title" href="' + articleUrl(ah.law.id, ah.article.slug) + '">' +
          esc(t.article + " " + ah.article.n + " — " + lawTitle) + "</a>" +
          (snippet ? '<p class="dev7-snippet" lang="ar" dir="rtl">' + esc(snippet) + "…</p>" : "") +
          '<div class="dev7-chips">' +
          '<a class="dev7-chip" href="' + articleUrl(ah.law.id, ah.article.slug) + '">' +
          esc(t.readArticle) + "</a>";
        if (ah.topic) {
          html += '<a class="dev7-chip" href="topics.html#' + esc(ah.topic.anchor) + '">' +
            esc(t.relatedTopic) + "</a>";
          var j2 = data.judgmentForTopic(ah.topic.anchor);
          if (j2) {
            html += '<a class="dev7-chip dev7-chip-judg" href="judgments.html">' +
              esc(t.judgmentLink + ": " + t.appeal + " " + j2.appealNo + " " + t.ofYear + " " + j2.year) + "</a>";
          }
        }
        html += "</div></div>";
      });
      html += "</div>";
    }

    if (data.judgmentHits.length) {
      html += '<div class="sr-group dev7-group"><h3>' + esc(t.judgments) + "</h3>";
      data.judgmentHits.forEach(function (j) {
        html += '<div class="dev7-card">' +
          '<a class="dev7-card-title" href="judgments.html">' +
          esc(t.appeal + " " + j.appealNo + " " + t.ofYear + " " + j.year +
              " — " + (en ? j.chamberEn : j.chamberAr)) + "</a>" +
          '<p class="dev7-snippet"' + (en ? "" : ' lang="ar" dir="rtl"') + ">" +
          esc(full ? (en ? j.principleEn : j.principleAr)
                   : (en ? j.previewEn : j.previewAr)) + "</p>" +
          (full && j.sourceUrl
            ? '<div class="dev7-chips"><a class="dev7-chip" href="' + esc(j.sourceUrl) + '">' +
              esc(t.relatedTopic) + "</a></div>"
            : "") +
          "</div>";
      });
      html += "</div>";
    }

    /* روابط بالصيغة الرسمية إلى الأسئلة الشائعة والمكتبة */
    if (data.expanded.concepts.length) {
      var formal = data.expanded.concepts[0].formal[0];
      html += '<div class="dev7-formal-links">' +
        '<a href="faq.html?q=' + encodeURIComponent(formal) + '">' +
        esc(t.faqsAbout + " «" + formal + "»") + "</a>" +
        '<a href="library.html?q=' + encodeURIComponent(formal) + '">' +
        esc(t.libraryAbout + " «" + formal + "»") + "</a></div>";
    }
    extra.innerHTML = html;
  }

  var runToken = 0, debounce = null;
  function run() {
    var raw = input.value || "";
    var token = ++runToken;
    if (normalize(raw).length < 2) { extra.innerHTML = ""; return; }
    if (!topicsCache || !lawsCache) {
      extra.innerHTML = '<p class="dev7-searching">' + esc(T().searching) + "</p>";
    }
    Promise.all([loadTopics(), loadJudgments(), loadLaws()]).then(function (parts) {
      if (token !== runToken) return;
      if ((input.value || "") !== raw) return;
      render(raw, buildResults(raw, parts[0], parts[1], parts[2]));
    }).catch(function () {
      if (token === runToken) extra.innerHTML = "";
    });
  }
  function schedule(ms) {
    clearTimeout(debounce);
    debounce = setTimeout(run, ms == null ? 350 : ms);
  }

  input.addEventListener("input", function () { schedule(350); });
  ["searchBtn", "clearSearch", "clearSearch2"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("click", function () { schedule(60); });
  });
  Array.prototype.forEach.call(document.querySelectorAll(".chip"), function (chip) {
    chip.addEventListener("click", function () { schedule(60); });
  });
  if (window.MutationObserver) {
    new MutationObserver(function () { renderHint(); schedule(60); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }
  if ((input.value || "").trim()) schedule(60);
})();
