/* أدوات القانون بالكويتي — حاسبات ومهل موثقة من نصوص مكتبة الموقع فقط.
   كل صيغة مذكور مصدرها في الصفحة (القانون والمادة). النتائج تقديرية. */
(function () {
  "use strict";
  var lang = "ar";
  try { var s = window.localStorage.getItem("qbk-lang"); if (s === "en" || s === "ar") lang = s; } catch (e) {}

  var T = {
    ar: {
      kd: "د.ك", dailyWage: "الأجر اليومي المحسوب", first5: "السنوات الخمس الأولى", after5: "السنوات التالية",
      beforeCap: "قبل تطبيق الحد الأقصى", cap: "الحد الأقصى بالمادة (51)", capped: "طُبّق الحد الأقصى",
      factor: "نسبة الاستحقاق (مادة 53)", debts: "الديون/القروض المستقطعة (مادة 51)", net: "الصافي التقديري",
      noEnt: "وفق المادة (53) لا تستحق مكافأة عند إنهاء العامل للعقد غير محدد المدة قبل إتمام ثلاث سنوات خدمة.",
      leaveDays: "أيام الإجازة المستحقة عن الكسر", cash: "المقابل النقدي التقديري",
      noticeReq: "مهلة الإخطار المطلوبة", months: "شهر", shortfall: "المدة غير المراعاة", noticePay: "بدل مهلة الإخطار التقديري",
      ceiling: "الحد الأقصى للتعويض (أجر المدة المتبقية) — سقف لا مبلغ مستحق بذاته",
      lastDay: "آخر يوم (قبل تعديل العطلة)", adjusted: "آخر يوم بعد الامتداد لأول يوم عمل (عطلة أسبوعية/رسمية)", distanceNA: "ميعاد المسافة بالمادة 18 خاص بمهل المرافعات، فلم يُضف لهذه المهلة.", remaining: "المتبقي من اليوم",
      days: "يوم", passed: "انقضت هذه المهلة وفق التاريخ المدخل — راجع محاميًا فورًا للتحقق من بدء سريانها.",
      today: "اليوم هو آخر يوم وفق الحساب التقديري.", distance: "أُضيف ميعاد مسافة 60 يومًا (مادة 18 مرافعات).",
      enter: "أدخل القيم لعرض النتيجة.", invalid: "تحقق من القيم المدخلة (أرقام موجبة وتاريخ صحيح).",
      feeBracket: "الشريحة المطبقة", feeBase: "الرسم الأساسي", feeExpertRow: "طلب تعيين خبير (إضافي)", feeTotal: "إجمالي الرسم التقديري",
      feeFixed10: "رسم ثابت 10 دنانير (قيمة غير محددة أو شريحة 1–200)",
      presPeriod: "المدة المقررة", presYears: "سنة", presLast: "آخر يوم لسماع الدعوى عند الإنكار (بانقضائه تكمل المدة — مادة 444 مدني)",
      presTortKnow: "ثلاث سنوات من العلم (مادة 253) تنتهي", presTortOcc: "خمس عشرة سنة من الوقوع (مادة 253) تنتهي",
      presTortFirst: "المدة المنقضية أولًا هي المعتمدة (مادة 253)",
      presWarn: "عدم السماع عند الإنكار فقط، والحاسبة لا تحسب الوقف أو الانقطاع (مواد 446–450 مدني) ولا تمدّ آخر يوم لعطلة. تحقق من بدء السريان ومن أي سند محرر بالحق (مادة 443) قبل الاعتماد على التاريخ.",
      presPassed: "انقضت هذه المدة وفق التاريخ المدخل — لا يعني ذلك وحده سقوط حقك؛ راجع محاميًا فورًا للتحقق من الإنكار والوقف والانقطاع وبدء السريان.",
      presToday: "اليوم هو آخر يوم وفق الحساب التقديري — تحرك فورًا.",
      delayBase: "المستحقات المتأخرة", delayMonthsUsed: "شهور التأخير المحسوبة", delayComp: "تعويض التأخير التقديري (1% عن كل شهر)",
      delayTotal: "المستحقات + تعويض التأخير التقديري",
      delayWarn: "ليس تلقائيًا: يشترط أن يتبين للمحكمة تعنت صاحب العمل في صرف المستحقات وأن تقضي بالتعويض (مادة 146 عمل، فقرة أخيرة مضافة بالقانون 32/2016)، ويُحسب من تاريخ تقديم الطلب لإدارة العمل.",
      delayFromDate: "حُسبت الشهور الكاملة المنقضية من تاريخ تقديم الطلب حتى اليوم، ولم يُحسب الشهر الجزئي.",
      injDaily: "الأجر اليومي المحسوب", injByWage: "بديل الأجر", injByDiya: "بديل الدية", injGreater: "الأكبر منهما",
      injTotalComp: "تعويض العجز الكلي (أساس النسبة)", injPctRow: "نسبة العجز الجزئي", injComp: "التعويض التقديري",
      injDiyaWarn: "قيمة الدية المدخلة افتراضية قابلة للتعديل؛ تحقق من قيمتها المعمول بها وقت الاستحقاق. ويُتقاضى التعويض من المؤسسة العامة للتأمينات الاجتماعية أو شركة التأمين بحسب الأحوال (مادة 97 عمل).",
      trialEnd: "شكرًا لاستخدامك هذه الأداة. استخدامها أكثر متاح للمشتركين، ويمكنك مراسلتنا واتساب إن احتجت مساعدة في حالتك.",
      wa: "راسلنا واتساب", waMsg: "مرحبًا، أرغب في الاستفسار عن الاشتراك لاستخدام الأدوات القانونية.",
      feeNote: "حسب جدول الرسوم القضائية المعتمد لدينا؛ تُسدد الرسوم خلال مدة الاستئناف حتى لا يتم شطبه، وتُحسب على المبلغ المحكوم به لا قيمة الطلب الابتدائي فقط."
    },
    en: {
      kd: "KD", dailyWage: "Computed daily wage", first5: "First five years", after5: "Subsequent years",
      beforeCap: "Before the statutory cap", cap: "Statutory cap (Art. 51)", capped: "Cap applied",
      factor: "Entitlement ratio (Art. 53)", debts: "Debts/loans deducted (Art. 51)", net: "Estimated net amount",
      noEnt: "Under Art. 53 no gratuity is due where the worker ends an indefinite-term contract before completing three years of service.",
      leaveDays: "Leave days accrued for the fraction", cash: "Estimated cash equivalent",
      noticeReq: "Required notice period", months: "month(s)", shortfall: "Unobserved period", noticePay: "Estimated pay in lieu of notice",
      ceiling: "Compensation ceiling (wages for the remaining term) — a cap, not an amount due by itself",
      lastDay: "Last day (before holiday extension)", adjusted: "Last day after extension to the first working day (weekly/official holiday)", distanceNA: "The Art. 18 distance period applies to Procedure periods only, so it was not added here.", remaining: "Remaining from today",
      days: "day(s)", passed: "This period has lapsed on the date entered — consult a lawyer immediately to verify when it started running.",
      today: "Today is the last day on this estimated calculation.", distance: "60-day distance period added (Civil Procedure Art. 18).",
      enter: "Enter values to see the result.", invalid: "Check the values entered (positive numbers and a valid date).",
      feeBracket: "Bracket applied", feeBase: "Base fee", feeExpertRow: "Expert-appointment request (additional)", feeTotal: "Estimated total fee",
      feeFixed10: "Fixed KD 10 (unspecified amount, or the 1–200 bracket)",
      presPeriod: "Prescribed period", presYears: "year(s)", presLast: "Last day the claim is heard if denied (period completes at its end — Civil Art. 444)",
      presTortKnow: "Three years from knowledge (Art. 253) end", presTortOcc: "Fifteen years from the act (Art. 253) end",
      presTortFirst: "The period expiring first governs (Art. 253)",
      presWarn: "Non-hearing applies only where the right is denied; this calculator does not account for suspension or interruption (Civil Arts. 446–450) and does not extend the last day for a holiday. Verify the start date and any written instrument evidencing the right (Art. 443) before relying on this date.",
      presPassed: "This period has lapsed on the date entered — that alone does not mean your right is lost; consult a lawyer immediately to verify denial, suspension, interruption and the start date.",
      presToday: "Today is the last day on this estimated calculation — act immediately.",
      delayBase: "Delayed entitlements", delayMonthsUsed: "Months of delay counted", delayComp: "Estimated delay compensation (1% per month)",
      delayTotal: "Entitlements + estimated delay compensation",
      delayWarn: "Not automatic: the court must find the employer was obstinate in paying the entitlements and must award the compensation (Labour Art. 146, final paragraph added by Law 32 of 2016), counted from the date the application was filed with the Labour Department.",
      delayFromDate: "Completed months elapsed from the application date to today were counted; a partial month was not counted.",
      injDaily: "Computed daily wage", injByWage: "Wage alternative", injByDiya: "Diya alternative", injGreater: "The greater of the two",
      injTotalComp: "Total-disability compensation (basis for the percentage)", injPctRow: "Partial-disability percentage", injComp: "Estimated compensation",
      injDiyaWarn: "The diya value entered is an editable default; verify the value in force when entitlement arose. Compensation is collected from the Public Institution for Social Security or the insurer, as the case may be (Labour Art. 97).",
      trialEnd: "Thank you for using this tool. Further use is available to subscribers; you can also message us on WhatsApp if you need help with your case.",
      wa: "Message us on WhatsApp", waMsg: "Hello, I would like to ask about subscribing to use the legal tools.",
      feeNote: "Per the approved court-fee schedule held by us; fees are paid within the appeal period so the appeal is not struck off, and are computed on the amount awarded, not only the initial claim."
    }
  };

  function $(id) { return document.getElementById(id); }
  function num(id) { var v = parseFloat($(id).value); return isFinite(v) ? v : NaN; }
  function fmt(n) { return n.toLocaleString(lang === "en" ? "en-GB" : "ar-KW", { minimumFractionDigits: 3, maximumFractionDigits: 3 }); }
  function row(label, value) { return '<div class="t-row"><span>' + label + '</span><b>' + value + '</b></div>'; }
  function note(txt) { return '<p class="t-note">' + txt + '</p>'; }
  var DISCLAIMER = {
    ar: "نتيجة تقديرية للتوعية العامة وليست استشارة قانونية؛ يختلف المستحق الفعلي بحسب العقد والأجر المعتمد قانونًا وظروف كل حالة.",
    en: "An estimated result for general awareness, not legal advice; the actual amount varies with the contract, the legally recognised wage and each case's circumstances."
  };

  /* ===== مكافأة نهاية الخدمة: قانون العمل 6/2010 م51 + م52/53 ===== */
  function calcEOS() {
    var out = $("eosOut"), t = T[lang];
    var type = $("eosType").value, years = num("eosYears"), months = num("eosMonths") || 0;
    var reason = $("eosReason").value, debts = num("eosDebts") || 0;
    if (!(years >= 0) || months < 0 || months > 11 || debts < 0) { out.innerHTML = note(t.invalid); return false; }
    var service = years + months / 12, first = Math.min(service, 5), rest = Math.max(service - 5, 0);
    var a, b, cap, daily;
    if (type === "monthly") {
      var wage = num("eosWage"), divisor = num("eosDivisor");
      if (!(wage > 0) || !(divisor > 0)) { out.innerHTML = note(t.enter); return false; }
      daily = wage / divisor;                       /* م67: قسمة الراتب على أيام العمل الفعلية */
      a = first * 15 * daily;                       /* م51/ب: أجر 15 يومًا عن كل سنة من الخمس الأولى */
      b = rest * wage;                              /* م51/ب: أجر شهر عن كل سنة تالية */
      cap = 18 * wage;                              /* م51/ب: لا تزيد عن أجر سنة ونصف */
    } else {
      daily = num("eosDaily"); var dpy = num("eosDaysYear");
      if (!(daily > 0) || !(dpy > 0)) { out.innerHTML = note(t.enter); return false; }
      a = first * 10 * daily;                       /* م51/أ: أجر 10 أيام عن كل سنة من الخمس الأولى */
      b = rest * 15 * daily;                        /* م51/أ: 15 يومًا عن كل سنة تالية */
      cap = dpy * daily;                            /* م51/أ: لا تزيد على أجر سنة */
    }
    var gross = a + b, capped = gross > cap;
    if (capped) gross = cap;
    var factor = 1;                                 /* م52: كاملة؛ م53 عند استقالة العامل */
    if (reason === "resign") factor = service < 3 ? 0 : service < 5 ? 0.5 : service < 10 ? 2 / 3 : 1;
    var net = Math.max(gross * factor - debts, 0);
    var html = row(t.dailyWage, fmt(daily) + " " + t.kd)
      + row(t.first5, fmt(a) + " " + t.kd) + row(t.after5, fmt(b) + " " + t.kd)
      + row(t.beforeCap, fmt(a + b) + " " + t.kd) + row(t.cap, fmt(cap) + " " + t.kd)
      + (capped ? note(t.capped) : "")
      + (reason === "resign" ? row(t.factor, Math.round(factor * 1000) / 10 + "%") : "")
      + (debts ? row(t.debts, fmt(debts) + " " + t.kd) : "")
      + '<div class="t-total"><span>' + t.net + '</span><b>' + fmt(net) + " " + t.kd + "</b></div>"
      + (factor === 0 ? note(t.noEnt) : "") + note(DISCLAIMER[lang]);
    out.innerHTML = html;
    return true;
  }

  /* ===== بدل الإجازات: قانون العمل م70 (30 يوم عمل) + م73 (مقابل نقدي) ===== */
  function calcLeave() {
    var out = $("leaveOut"), t = T[lang];
    var wage = num("leaveWage"), divisor = num("leaveDivisor"), days = num("leaveDays"), fracMonths = num("leaveFracMonths");
    if (!(wage > 0) || !(divisor > 0)) { out.innerHTML = note(t.enter); return false; }
    var daily = wage / divisor, html = row(t.dailyWage, fmt(daily) + " " + t.kd);
    if (isFinite(fracMonths) && fracMonths > 0) {
      var accrued = 30 * Math.min(fracMonths, 12) / 12;  /* م70: إجازة عن كسور السنة بنسبة ما قضاه */
      html += row(t.leaveDays, (Math.round(accrued * 100) / 100) + " " + t.days);
      if (!(days >= 0)) days = accrued;
    }
    if (!(days >= 0)) { out.innerHTML = note(t.enter); return false; }
    html += '<div class="t-total"><span>' + t.cash + '</span><b>' + fmt(days * daily) + " " + t.kd + "</b></div>" + note(DISCLAIMER[lang]);
    out.innerHTML = html;
    return true;
  }

  /* ===== بدل الإخطار م44 + سقف تعويض العقد محدد المدة م47 ===== */
  function calcNotice() {
    var out = $("noticeOut"), t = T[lang];
    var wage = num("noticeWage"), given = num("noticeGiven") || 0;
    var required = $("noticeType").value === "monthly" ? 3 : 1;  /* م44/أ: 3 أشهر شهري؛ م44/ب: شهر لغيرهم */
    if (!(wage > 0) || given < 0) { out.innerHTML = note(t.enter); return false; }
    var short = Math.max(required - given, 0);
    out.innerHTML = row(t.noticeReq, required + " " + t.months)
      + row(t.shortfall, short + " " + t.months)
      + '<div class="t-total"><span>' + t.noticePay + '</span><b>' + fmt(short * wage) + " " + t.kd + "</b></div>"
      + note(DISCLAIMER[lang]);
    return true;
  }
  function calcFixed() {
    var out = $("fixedOut"), t = T[lang];
    var wage = num("fixedWage"), remain = num("fixedRemain");
    if (!(wage > 0) || !(remain >= 0)) { out.innerHTML = note(t.enter); return false; }
    out.innerHTML = '<div class="t-total"><span>' + t.ceiling + '</span><b>' + fmt(wage * remain) + " " + t.kd + "</b></div>"
      + note(DISCLAIMER[lang]);
    return true;
  }

  /* ===== مواعيد الطعون والتظلمات =====
     محصورة من قوانين مكتبة الموقع المنشورة فقط، وكل مهلة بمادتها في جدول الصفحة.
     الحساب مرافعات م17: لا يُحسب يوم البدء، ويمتد آخر الميعاد إن صادف عطلة
     رسمية أو أسبوعية (جمعة/سبت) إلى أول يوم عمل بعدها. */
  var DEADLINES = {"appeal": {"u": "d", "n": 30, "dist": true}, "urgent": {"u": "d", "n": 15, "dist": true}, "cassation": {"u": "d", "n": 60, "dist": true}, "iltimas": {"u": "d", "n": 30, "dist": true}, "payorder": {"u": "d", "n": 10, "dist": true}, "judge-recusal": {"u": "d", "n": 5, "dist": true}, "costs": {"u": "d", "n": 8, "dist": true}, "arb-appeal": {"u": "d", "n": 30, "dist": true}, "arb-null": {"u": "d", "n": 30, "dist": true}, "auction": {"u": "d", "n": 7, "dist": true}, "distribution": {"u": "d", "n": 10, "dist": true}, "crim-opp": {"u": "d", "n": 7, "dist": false}, "crim-appeal": {"u": "d", "n": 20, "dist": false}, "crim-archive": {"u": "m", "n": 2, "dist": false}, "jud-inspect": {"u": "d", "n": 15, "dist": false}, "jud-warn": {"u": "d", "n": 15, "dist": false}, "pros-warn": {"u": "d", "n": 15, "dist": false}, "jud-disc": {"u": "d", "n": 60, "dist": false}, "jud-admin": {"u": "d", "n": 60, "dist": false}, "jud-admin-appeal": {"u": "d", "n": 60, "dist": false}, "const-serious": {"u": "m", "n": 1, "dist": false}, "const-dissolve": {"u": "d", "n": 10, "dist": false}, "bank85": {"u": "d", "n": 10, "dist": false}, "bank88": {"u": "d", "n": 10, "dist": false}, "bank111": {"u": "d", "n": 10, "dist": false}, "bank122": {"u": "d", "n": 10, "dist": false}, "bank209": {"u": "d", "n": 10, "dist": false}, "bank210": {"u": "d", "n": 10, "dist": false}, "bank226": {"u": "d", "n": 10, "dist": false}, "bank228": {"u": "d", "n": 10, "dist": false}, "bank269": {"u": "d", "n": 10, "dist": false}, "bank272a": {"u": "m", "n": 1, "dist": false}, "bank272b": {"u": "m", "n": 1, "dist": false}, "bank303": {"u": "d", "n": 10, "dist": false}, "labour91": {"u": "m", "n": 1, "dist": false}, "labour108": {"u": "d", "n": 30, "dist": false}, "labour1y": {"u": "y", "n": 1, "dist": false}, "civil824": {"u": "d", "n": 30, "dist": false}, "civil827": {"u": "d", "n": 60, "dist": false}, "maritime33": {"u": "d", "n": 10, "dist": false}, "comp123": {"u": "d", "n": 60, "dist": false}, "comp145": {"u": "wd", "n": 5, "dist": false}, "comp220a": {"u": "m", "n": 2, "dist": false}, "comp220b": {"u": "m", "n": 2, "dist": false}, "comp251": {"u": "d", "n": 60, "dist": false}, "comp252": {"u": "d", "n": 30, "dist": false}, "comp254": {"u": "d", "n": 30, "dist": false}, "comp258": {"u": "d", "n": 30, "dist": false}, "comp259": {"u": "d", "n": 30, "dist": false}, "comp261": {"u": "d", "n": 60, "dist": false}, "comp264": {"u": "d", "n": 30, "dist": false}, "cma36": {"u": "d", "n": 15, "dist": false}, "cma43": {"u": "d", "n": 15, "dist": false}, "cma61": {"u": "d", "n": 15, "dist": false}, "cma73": {"u": "d", "n": 15, "dist": false}, "cma91": {"u": "d", "n": 15, "dist": false}, "cma133": {"u": "d", "n": 20, "dist": false}, "cma134": {"u": "d", "n": 15, "dist": false}, "cma147": {"u": "d", "n": 15, "dist": false}, "ins52a": {"u": "d", "n": 2, "dist": false}, "ins52b": {"u": "d", "n": 14, "dist": false}, "ins107a": {"u": "d", "n": 30, "dist": false}, "ins107b": {"u": "d", "n": 30, "dist": false}};
  /* عطل رسمية كويتية معروفة: ثابتة سنويًا + 2026 المعلنة + 2027 المتوقعة
     للمناسبات الإسلامية (قد تتغير بقرارات مجلس الوزراء/رؤية الهلال). */
  var HOLIDAYS_FIXED = ["01-01", "02-25", "02-26"];
  var HOLIDAYS = {
    "2026-01-18": 1, "2026-03-19": 1, "2026-03-20": 1, "2026-03-21": 1, "2026-03-22": 1, "2026-03-23": 1,
    "2026-05-26": 1, "2026-05-27": 1, "2026-05-28": 1, "2026-05-29": 1, "2026-05-31": 1,
    "2026-06-16": 1, "2026-08-27": 1,
    "2027-01-03": 1, "2027-01-07": 1, "2027-03-09": 1, "2027-03-10": 1, "2027-03-11": 1,
    "2027-05-15": 1, "2027-05-16": 1, "2027-05-17": 1, "2027-05-18": 1,
    "2027-06-06": 1, "2027-08-14": 1, "2027-12-25": 1
  };
  function isoDay(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (day < 10 ? "0" : "") + day;
  }
  function isHoliday(d) {
    var md = isoDay(d).slice(5);
    return d.getDay() === 5 || d.getDay() === 6 ||
      HOLIDAYS_FIXED.indexOf(md) !== -1 || !!HOLIDAYS[isoDay(d)];
  }
  function calcDeadline() {
    var out = $("dlOut"), t = T[lang];
    var val = $("dlDate").value, kind = $("dlKind").value, spec = DEADLINES[kind];
    if (!val || !spec) { out.innerHTML = note(t.enter); return false; }
    var p = val.split("-"), start = new Date(+p[0], +p[1] - 1, +p[2]);
    if (isNaN(start)) { out.innerHTML = note(t.invalid); return false; }
    var end = new Date(start);
    if (spec.u === "d") end.setDate(end.getDate() + spec.n);
    else if (spec.u === "m") end.setMonth(end.getMonth() + spec.n);
    else if (spec.u === "y") end.setFullYear(end.getFullYear() + spec.n);
    else if (spec.u === "wd") {           /* أيام عمل: لا تُحسب العطل */
      var left = spec.n;
      while (left > 0) { end.setDate(end.getDate() + 1); if (!isHoliday(end)) left--; }
    }
    var dist = $("dlOutside").checked && spec.dist;
    if (dist) end.setDate(end.getDate() + 60);      /* م18: ميعاد مسافة لمن موطنه خارج الكويت */
    var raw = new Date(end), guard = 0;
    while (isHoliday(end) && guard++ < 30) end.setDate(end.getDate() + 1);
    var fmtD = function (d) {
      return d.toLocaleDateString(lang === "en" ? "en-GB" : "ar-KW",
        { weekday: "long", year: "numeric", month: "long", day: "numeric" });
    };
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var remain = Math.round((end - today) / 86400000);
    var html = row(t.lastDay, fmtD(raw));
    if (end.getTime() !== raw.getTime()) html += row(t.adjusted, fmtD(end));
    html += row(t.remaining, remain + " " + t.days);
    if (dist) html += note(t.distance);
    if ($("dlOutside").checked && !spec.dist) html += note(t.distanceNA);
    if (remain < 0) html += note(t.passed); else if (remain === 0) html += note(t.today);
    html += note(DISCLAIMER[lang]);
    out.innerHTML = html;
    return true;
  }

  /* ===== الرسوم القضائية: جدول الرسوم المعتمد لدينا (آخر التعديلات) =====
     نسبي: 1-200 ثابت 10؛ 201-30,000 ‏5%؛ 30,001-150,000 ‏3.5%؛
     150,001-500,000 ‏2.5%؛ 500,001-5,000,000 ‏1.5%؛ أكثر 1%.
     غير محددة القيمة 10؛ ثابت: كلية 100، جزئية 100، مستعجلة 150، خبير 300 إضافي. */
  function calcFees() {
    var out = $("feeOut"); if (!out) return;
    var t = T[lang], kind = $("feeKind").value;
    $("feeAmountField").hidden = kind !== "money";
    var base, bracket;
    if (kind === "money") {
      var amt = num("feeAmount");
      if (!(amt > 0)) { out.innerHTML = note(t.enter); return false; }
      if (amt <= 200) { base = 10; bracket = t.feeFixed10; }
      else if (amt <= 30000) { base = amt * 0.05; bracket = "5%"; }
      else if (amt <= 150000) { base = amt * 0.035; bracket = "3.5%"; }
      else if (amt <= 500000) { base = amt * 0.025; bracket = "2.5%"; }
      else if (amt <= 5000000) { base = amt * 0.015; bracket = "1.5%"; }
      else { base = amt * 0.01; bracket = "1%"; }
    } else if (kind === "unspecified") { base = 10; bracket = t.feeFixed10; }
    else if (kind === "urgent") { base = 150; bracket = fmt(150) + " " + t.kd; }
    else { base = 100; bracket = fmt(100) + " " + t.kd; }
    var expert = $("feeExpert").checked ? 300 : 0;
    out.innerHTML = row(t.feeBracket, bracket) + row(t.feeBase, fmt(base) + " " + t.kd)
      + (expert ? row(t.feeExpertRow, fmt(expert) + " " + t.kd) : "")
      + '<div class="t-total"><span>' + t.feeTotal + '</span><b>' + fmt(base + expert) + " " + t.kd + "</b></div>"
      + note(t.feeNote) + note(DISCLAIMER[lang]);
    return true;
  }


  /* ===== التقادم وعدم سماع الدعوى عند الإنكار =====
     عمل م144: سنة من انتهاء العقد. مدني م438: 15 سنة؛ م439: دوري متجدد 5؛
     م440: مهن حرة 5؛ م441 (معدلة بالمرسوم بقانون 4/2025): ضرائب/رسوم دولة 10؛
     م442: تجار/صناع وفنادق ومطاعم وخدم منازل سنة مع يمين م442/2؛
     م253: عمل غير مشروع 3 من العلم أو 15 من الوقوع أيهما أول.
     م444: يُغفل اليوم الأول وتكمل المدة بانقضاء آخر يوم، فآخر يوم هو الذكرى
     السنوية لتاريخ البدء. لا يُحسب وقف/انقطاع (م446–450) ولا امتداد عطلة. */
  var PRESCRIPTION = {
    labour: { y: 1, ar: "سنة من انتهاء عقد العمل (عمل م144)", en: "1 year from contract end (Labour Art. 144)" },
    civil15: { y: 15, ar: "15 سنة (مدني م438)", en: "15 years (Civil Art. 438)" },
    periodic5: { y: 5, ar: "5 سنوات (مدني م439)", en: "5 years (Civil Art. 439)" },
    professions5: { y: 5, ar: "5 سنوات (مدني م440)", en: "5 years (Civil Art. 440)" },
    taxes10: { y: 10, ar: "10 سنوات (مدني م441 معدلة 2025)", en: "10 years (Civil Art. 441, amended 2025)" },
    traders1: { y: 1, ar: "سنة واحدة مع يمين من يتمسك بعدم السماع (مدني م442)", en: "1 year, with the oath of whoever invokes non-hearing (Civil Art. 442)" }
  };
  function parseDay(id) {
    var v = $(id).value; if (!v) return null;
    var p = v.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]);
    return isNaN(d) ? null : d;
  }
  function addYears(d, y) { var e = new Date(d); e.setFullYear(e.getFullYear() + y); return e; }
  function fmtDay(d) {
    return d.toLocaleDateString(lang === "en" ? "en-GB" : "ar-KW",
      { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  }
  function calcPrescription() {
    var out = $("presOut"); if (!out) return false;
    var t = T[lang], kind = $("presKind").value;
    $("presSecondField").hidden = kind !== "tort";
    var start = parseDay("presStart");
    if (!start) { out.innerHTML = note(t.enter); return false; }
    var html = "", last;
    if (kind === "tort") {
      var occ = parseDay("presOccurrence");
      if (!occ) { out.innerHTML = note(t.enter); return false; }
      var byKnow = addYears(start, 3), byOcc = addYears(occ, 15);   /* م253/1: أي المدتين تنقضي أولًا */
      last = byKnow < byOcc ? byKnow : byOcc;
      html += row(t.presTortKnow, fmtDay(byKnow)) + row(t.presTortOcc, fmtDay(byOcc))
        + note(t.presTortFirst);
    } else {
      var spec = PRESCRIPTION[kind]; if (!spec) { out.innerHTML = note(t.invalid); return false; }
      last = addYears(start, spec.y);
      html += row(t.presPeriod, spec[lang]);
    }
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var remain = Math.round((last - today) / 86400000);
    html += '<div class="t-total"><span>' + t.presLast + '</span><b>' + fmtDay(last) + "</b></div>"
      + row(t.remaining, remain + " " + t.days)
      + (remain < 0 ? note(t.presPassed) : remain === 0 ? note(t.presToday) : "")
      + note(t.presWarn) + note(DISCLAIMER[lang]);
    out.innerHTML = html;
    return true;
  }

  /* ===== تعويض تأخير مستحقات العامل: عمل م146 فقرة أخيرة (قانون 32/2016) =====
     1% من المستحقات عن كل شهر تأخير من تاريخ تقديم الطلب لإدارة العمل،
     بشرط تعنت صاحب العمل وبقضاء المحكمة. حساب بسيط غير مركب. */
  function completedMonths(from, to) {
    var m = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
    if (to.getDate() < from.getDate()) m--;
    return m;
  }
  function calcDelay() {
    var out = $("delayOut"); if (!out) return false;
    var t = T[lang], amount = num("delayAmount"), months = num("delayMonths"), fromDate = false;
    if (!(amount > 0)) { out.innerHTML = note(t.enter); return false; }
    if (!(months >= 0)) {
      var filed = parseDay("delayDate");
      if (!filed) { out.innerHTML = note(t.enter); return false; }
      var today = new Date(); today.setHours(0, 0, 0, 0);
      months = completedMonths(filed, today); fromDate = true;
      if (months < 0) { out.innerHTML = note(t.invalid); return false; }
    }
    var comp = amount * 0.01 * months;              /* م146: 1% عن كل شهر تأخير */
    out.innerHTML = row(t.delayBase, fmt(amount) + " " + t.kd)
      + row(t.delayMonthsUsed, months + " " + t.months)
      + row(t.delayComp, fmt(comp) + " " + t.kd)
      + '<div class="t-total"><span>' + t.delayTotal + '</span><b>' + fmt(amount + comp) + " " + t.kd + "</b></div>"
      + (fromDate ? note(t.delayFromDate) : "")
      + note(t.delayWarn) + note(DISCLAIMER[lang]);
    return true;
  }

  /* ===== تعويض إصابة العمل: عمل م94 + قرار 204/ع/2011 =====
     وفاة: أكبر أجر 1500 يوم أو الدية. عجز كلي: أكبر أجر 2000 يوم أو 4/3 الدية.
     عجز جزئي: بنسبة العجز من تعويض العجز الكلي. الدية قيمة مدخلة افتراضية. */
  function calcInjury() {
    var out = $("injOut"); if (!out) return false;
    var t = T[lang], daily;
    if ($("injWageType").value === "monthly") {
      var wage = num("injWage"), divisor = num("injDivisor");
      if (!(wage > 0) || !(divisor > 0)) { out.innerHTML = note(t.enter); return false; }
      daily = wage / divisor;
    } else {
      daily = num("injDaily");
      if (!(daily > 0)) { out.innerHTML = note(t.enter); return false; }
    }
    var diya = num("injDiya"), outcome = $("injOutcome").value;
    if (!(diya >= 0)) { out.innerHTML = note(t.enter); return false; }
    var byWage, byDiya, total;
    if (outcome === "death") { byWage = 1500 * daily; byDiya = diya; }
    else { byWage = 2000 * daily; byDiya = diya * 4 / 3; }
    total = Math.max(byWage, byDiya);
    var html = row(t.injDaily, fmt(daily) + " " + t.kd)
      + row(t.injByWage, fmt(byWage) + " " + t.kd)
      + row(t.injByDiya, fmt(byDiya) + " " + t.kd)
      + row(outcome === "partial" ? t.injTotalComp : t.injGreater, fmt(total) + " " + t.kd);
    var comp = total;
    if (outcome === "partial") {
      var pct = num("injPct");
      if (!(pct >= 0) || pct > 100) { out.innerHTML = note(t.enter); return false; }
      comp = total * pct / 100;                     /* جزئي: بنسبة العجز من تعويض الكلي */
      html += row(t.injPctRow, pct + "%");
    }
    html += '<div class="t-total"><span>' + t.injComp + '</span><b>' + fmt(comp) + " " + t.kd + "</b></div>"
      + note(t.injDiyaWarn) + note(DISCLAIMER[lang]);
    out.innerHTML = html;
    return true;
  }

  /* ===== مرتان مجانًا لكل أداة ثم الاشتراك ===== */
  var TOOLS = [
    { id: "eos", out: "eosOut", calc: calcEOS, fields: ["eosType","eosWage","eosDivisor","eosDaily","eosDaysYear","eosYears","eosMonths","eosReason","eosDebts"] },
    { id: "leave", out: "leaveOut", calc: calcLeave, fields: ["leaveWage","leaveDivisor","leaveDays","leaveFracMonths"] },
    { id: "notice", out: "noticeOut", calc: calcNotice, fields: ["noticeType","noticeWage","noticeGiven"] },
    { id: "fixed", out: "fixedOut", calc: calcFixed, fields: ["fixedWage","fixedRemain"] },
    { id: "fees", out: "feeOut", calc: calcFees, fields: ["feeKind","feeAmount","feeExpert"] },
    { id: "deadline", out: "dlOut", calc: calcDeadline, fields: ["dlKind","dlDate","dlOutside"] },
    { id: "prescription", out: "presOut", calc: calcPrescription, fields: ["presKind","presStart","presOccurrence"] },
    { id: "delay", out: "delayOut", calc: calcDelay, fields: ["delayAmount","delayMonths","delayDate"] },
    { id: "injury", out: "injOut", calc: calcInjury, fields: ["injWageType","injWage","injDivisor","injDaily","injOutcome","injPct","injDiya"] }
  ];
  function unlimited(){try{var s=JSON.parse(window.localStorage.getItem("qbk-auth-nav")||"null");return !!(s&&(s.isAdmin||s.status==="active"));}catch(e){return false;}}
  function triesUsed(id) {
    if (unlimited()) return 0;
    try { return parseInt(window.localStorage.getItem("qbk-tool-tries-" + id) || "0", 10) || 0; } catch (e) { return 0; }
  }
  function snapshot(tool) {
    return tool.fields.map(function (f) { var el = $(f); return el ? (el.type === "checkbox" ? (el.checked ? "1" : "0") : el.value) : ""; }).join("|");
  }
  function lockTool(tool) {
    var out = $(tool.out); if (!out) return;
    var t = T[lang];
    tool.fields.forEach(function (f) { var el = $(f); if (el) el.disabled = true; });
    out.innerHTML = '<p class="t-note">' + t.trialEnd + '</p>'
      + '<p style="margin:12px 0 4px"><a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/96551795131?text='
      + encodeURIComponent(t.waMsg) + '">' + t.wa + "</a></p>";
  }
  var lastCounted = {}, timers = {};
  function runTool(tool, countUse) {
    if (triesUsed(tool.id) >= 2) { lockTool(tool); return; }
    var ok = tool.calc();
    if (!ok || !countUse) return;
    var snap = snapshot(tool);
    if (snap === lastCounted[tool.id]) return;
    clearTimeout(timers[tool.id]);
    timers[tool.id] = setTimeout(function () {
      if (snapshot(tool) !== snap || snap === lastCounted[tool.id]) return;
      lastCounted[tool.id] = snap;
      if (!unlimited()) { try { window.localStorage.setItem("qbk-tool-tries-" + tool.id, String(triesUsed(tool.id) + 1)); } catch (e) {} }
      /* تبقى نتيجة المرة الثانية ظاهرة؛ يُقفل عند محاولة تالية أو إعادة فتح الصفحة */
    }, 1200);
  }
  function recalc(countUse) { TOOLS.forEach(function (tool) { runTool(tool, !!countUse); }); }

  function applyLang(next) {
    lang = next;
    document.querySelectorAll("[data-ar]").forEach(function (el) {
      var v = el.getAttribute(next === "en" ? "data-en" : "data-ar");
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll("[data-ph-ar]").forEach(function (el) {
      el.setAttribute("placeholder", el.getAttribute(next === "en" ? "data-ph-en" : "data-ph-ar") || "");
    });
    var nav = $("navTools");
    if (nav) nav.textContent = next === "en" ? "Legal Tools" : "الأدوات القانونية";
    document.title = next === "en" ? "Legal Tools & Calculators — Alqanun Balkuwaiti" : "الأدوات والحاسبات القانونية — القانون بالكويتي";
    recalc();
  }

  document.addEventListener("DOMContentLoaded", function () {
    ["eosType", "eosReason", "noticeType", "dlKind", "feeKind", "presKind", "injWageType", "injOutcome"].forEach(function (id) { $(id).addEventListener("change", function () { recalc(true); }); });
    document.querySelectorAll(".tools input").forEach(function (el) { el.addEventListener("input", function () { recalc(true); }); el.addEventListener("change", function () { recalc(true); }); });
    $("eosType").addEventListener("change", function () {
      var m = this.value === "monthly";
      $("eosMonthlyFields").hidden = !m; $("eosDailyFields").hidden = m;
    });
    $("presKind").addEventListener("change", function () {
      $("presSecondField").hidden = this.value !== "tort";
    });
    $("injWageType").addEventListener("change", function () {
      var m = this.value === "monthly";
      $("injMonthlyFields").hidden = !m; $("injDailyFields").hidden = m;
    });
    $("injOutcome").addEventListener("change", function () {
      $("injPartialField").hidden = this.value !== "partial";
    });
    document.addEventListener("qbk-auth-changed", function () {
      TOOLS.forEach(function (tool) { tool.fields.forEach(function (f) { var el = $(f); if (el) el.disabled = false; }); });
      recalc();
    });
    applyLang(document.documentElement.lang === "en" ? "en" : lang);
    new MutationObserver(function () {
      var l = document.documentElement.lang === "en" ? "en" : "ar";
      if (l !== lang) applyLang(l);
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  });
})();
