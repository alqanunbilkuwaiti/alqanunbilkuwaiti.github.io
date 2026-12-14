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
      lastDay: "آخر يوم (قبل تعديل العطلة)", adjusted: "آخر يوم بعد امتداد العطلة التقديري", remaining: "المتبقي من اليوم",
      days: "يوم", passed: "انقضت هذه المهلة وفق التاريخ المدخل — راجع محاميًا فورًا للتحقق من بدء سريانها.",
      today: "اليوم هو آخر يوم وفق الحساب التقديري.", distance: "أُضيف ميعاد مسافة 60 يومًا (مادة 18 مرافعات).",
      enter: "أدخل القيم لعرض النتيجة.", invalid: "تحقق من القيم المدخلة (أرقام موجبة وتاريخ صحيح).",
      feeBracket: "الشريحة المطبقة", feeBase: "الرسم الأساسي", feeExpertRow: "طلب تعيين خبير (إضافي)", feeTotal: "إجمالي الرسم التقديري",
      feeFixed10: "رسم ثابت 10 دنانير (قيمة غير محددة أو شريحة 1–200)",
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
      lastDay: "Last day (before holiday extension)", adjusted: "Last day after estimated holiday extension", remaining: "Remaining from today",
      days: "day(s)", passed: "This period has lapsed on the date entered — consult a lawyer immediately to verify when it started running.",
      today: "Today is the last day on this estimated calculation.", distance: "60-day distance period added (Civil Procedure Art. 18).",
      enter: "Enter values to see the result.", invalid: "Check the values entered (positive numbers and a valid date).",
      feeBracket: "Bracket applied", feeBase: "Base fee", feeExpertRow: "Expert-appointment request (additional)", feeTotal: "Estimated total fee",
      feeFixed10: "Fixed KD 10 (unspecified amount, or the 1–200 bracket)",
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
    if (!(years >= 0) || months < 0 || months > 11 || debts < 0) { out.innerHTML = note(t.invalid); return; }
    var service = years + months / 12, first = Math.min(service, 5), rest = Math.max(service - 5, 0);
    var a, b, cap, daily;
    if (type === "monthly") {
      var wage = num("eosWage"), divisor = num("eosDivisor");
      if (!(wage > 0) || !(divisor > 0)) { out.innerHTML = note(t.enter); return; }
      daily = wage / divisor;                       /* م67: قسمة الراتب على أيام العمل الفعلية */
      a = first * 15 * daily;                       /* م51/ب: أجر 15 يومًا عن كل سنة من الخمس الأولى */
      b = rest * wage;                              /* م51/ب: أجر شهر عن كل سنة تالية */
      cap = 18 * wage;                              /* م51/ب: لا تزيد عن أجر سنة ونصف */
    } else {
      daily = num("eosDaily"); var dpy = num("eosDaysYear");
      if (!(daily > 0) || !(dpy > 0)) { out.innerHTML = note(t.enter); return; }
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
  }

  /* ===== بدل الإجازات: قانون العمل م70 (30 يوم عمل) + م73 (مقابل نقدي) ===== */
  function calcLeave() {
    var out = $("leaveOut"), t = T[lang];
    var wage = num("leaveWage"), divisor = num("leaveDivisor"), days = num("leaveDays"), fracMonths = num("leaveFracMonths");
    if (!(wage > 0) || !(divisor > 0)) { out.innerHTML = note(t.enter); return; }
    var daily = wage / divisor, html = row(t.dailyWage, fmt(daily) + " " + t.kd);
    if (isFinite(fracMonths) && fracMonths > 0) {
      var accrued = 30 * Math.min(fracMonths, 12) / 12;  /* م70: إجازة عن كسور السنة بنسبة ما قضاه */
      html += row(t.leaveDays, (Math.round(accrued * 100) / 100) + " " + t.days);
      if (!(days >= 0)) days = accrued;
    }
    if (!(days >= 0)) { out.innerHTML = note(t.enter); return; }
    html += '<div class="t-total"><span>' + t.cash + '</span><b>' + fmt(days * daily) + " " + t.kd + "</b></div>" + note(DISCLAIMER[lang]);
    out.innerHTML = html;
  }

  /* ===== بدل الإخطار م44 + سقف تعويض العقد محدد المدة م47 ===== */
  function calcNotice() {
    var out = $("noticeOut"), t = T[lang];
    var wage = num("noticeWage"), given = num("noticeGiven") || 0;
    var required = $("noticeType").value === "monthly" ? 3 : 1;  /* م44/أ: 3 أشهر شهري؛ م44/ب: شهر لغيرهم */
    if (!(wage > 0) || given < 0) { out.innerHTML = note(t.enter); return; }
    var short = Math.max(required - given, 0);
    out.innerHTML = row(t.noticeReq, required + " " + t.months)
      + row(t.shortfall, short + " " + t.months)
      + '<div class="t-total"><span>' + t.noticePay + '</span><b>' + fmt(short * wage) + " " + t.kd + "</b></div>"
      + note(DISCLAIMER[lang]);
  }
  function calcFixed() {
    var out = $("fixedOut"), t = T[lang];
    var wage = num("fixedWage"), remain = num("fixedRemain");
    if (!(wage > 0) || !(remain >= 0)) { out.innerHTML = note(t.enter); return; }
    out.innerHTML = '<div class="t-total"><span>' + t.ceiling + '</span><b>' + fmt(wage * remain) + " " + t.kd + "</b></div>"
      + note(DISCLAIMER[lang]);
  }

  /* ===== مهل الطعن =====
     مرافعات 38/1980: استئناف 30ي م141، مستعجل 15ي م141، تمييز 60ي م153،
     التماس 30ي م149، تظلم أمر أداء 10ي من الإعلان م170؛
     عمل 6/2010: لا تُسمع دعوى العامل بمضي سنة من انتهاء العقد م144.
     الحساب م17: لا يُحسب يوم البدء، ويمتد آخر الميعاد إن صادف عطلة رسمية. */
  var DEADLINES = { appeal: 30, urgent: 15, cassation: 60, iltimas: 30, payorder: 10 };
  function calcDeadline() {
    var out = $("dlOut"), t = T[lang];
    var val = $("dlDate").value, kind = $("dlKind").value;
    if (!val) { out.innerHTML = note(t.enter); return; }
    var p = val.split("-"), start = new Date(+p[0], +p[1] - 1, +p[2]);
    if (isNaN(start)) { out.innerHTML = note(t.invalid); return; }
    var end;
    if (kind === "labour1y") { end = new Date(start.getFullYear() + 1, start.getMonth(), start.getDate()); }
    else { end = new Date(start); end.setDate(end.getDate() + DEADLINES[kind]); }
    var dist = $("dlOutside").checked && kind !== "labour1y";
    if (dist) end.setDate(end.getDate() + 60);      /* م18: ميعاد مسافة لمن موطنه خارج الكويت */
    var raw = new Date(end), guard = 0;
    while ((end.getDay() === 5 || end.getDay() === 6) && guard++ < 10) end.setDate(end.getDate() + 1);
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
    if (remain < 0) html += note(t.passed); else if (remain === 0) html += note(t.today);
    html += note(DISCLAIMER[lang]);
    out.innerHTML = html;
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
      if (!(amt > 0)) { out.innerHTML = note(t.enter); return; }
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
  }

  function recalc() { calcEOS(); calcLeave(); calcNotice(); calcFixed(); calcFees(); calcDeadline(); }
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
    ["eosType", "eosReason", "noticeType", "dlKind", "feeKind"].forEach(function (id) { $(id).addEventListener("change", recalc); });
    document.querySelectorAll(".tools input").forEach(function (el) { el.addEventListener("input", recalc); el.addEventListener("change", recalc); });
    $("eosType").addEventListener("change", function () {
      var m = this.value === "monthly";
      $("eosMonthlyFields").hidden = !m; $("eosDailyFields").hidden = m;
    });
    applyLang(document.documentElement.lang === "en" ? "en" : lang);
    new MutationObserver(function () {
      var l = document.documentElement.lang === "en" ? "en" : "ar";
      if (l !== lang) applyLang(l);
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  });
})();
