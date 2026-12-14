/* ============================================================
   القانون بالكويتي — وحدة مستقلة: وضع ليلي/نهاري + تكبير الخط
   dev7-theme.js — تُربط مع dev7-theme.css (بعد site.css).
   - يضيف زرّين داخل ترويسة الموقع (قبل زر القائمة/التنقل)،
     بلا أي عنصر عائم، فلا تداخل مع واتساب أو المساعد الذكي
     أو أيقونتي تثبيت التطبيق في التذييل.
   - اختيار الزائر يُحفظ في localStorage (qbk-theme / qbk-font)
     ويُفرض فوق وضع نظام الجهاز؛ بلا اختيار محفوظ يتبع النظام.
   - لمنع وميض الوضع الخاطئ عند التحميل: الصق مقتطف التهيئة
     الصغير الموثّق في تقرير الدمج داخل <head> قبل site.css.
   ============================================================ */
(function () {
  "use strict";

  var THEME_KEY = "qbk-theme";
  var FONT_KEY = "qbk-font";
  var FONT_STEPS = ["0", "1", "2"]; /* 100% / 112.5% / 125% */

  var STR = {
    ar: {
      toDark: "التبديل إلى الوضع الليلي",
      toLight: "التبديل إلى الوضع النهاري",
      font: function (pct) { return "حجم الخط: " + pct + "٪ — اضغط للتكبير"; },
      fontReset: "حجم الخط: 125٪ — اضغط للعودة للحجم العادي"
    },
    en: {
      toDark: "Switch to dark mode",
      toLight: "Switch to light mode",
      font: function (pct) { return "Font size: " + pct + "% — tap to enlarge"; },
      fontReset: "Font size: 125% — tap to return to normal size"
    }
  };

  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

  function store(key, value) {
    try {
      if (value === null) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, value);
    } catch (e) { /* وضع التصفح الخاص: يعمل الاختيار للجلسة فقط */ }
  }
  function read(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function lang() {
    return (document.documentElement.getAttribute("lang") || "ar").indexOf("en") === 0 ? "en" : "ar";
  }
  function systemTheme() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  var theme = read(THEME_KEY);
  if (theme !== "light" && theme !== "dark") theme = null; /* null = اتباع النظام */
  var font = read(FONT_KEY);
  if (FONT_STEPS.indexOf(font) === -1) font = "0";

  function effectiveTheme() { return theme || systemTheme(); }

  function apply() {
    var root = document.documentElement;
    if (theme) root.setAttribute("data-qbk-theme", theme);
    else root.removeAttribute("data-qbk-theme");
    if (font === "0") root.removeAttribute("data-qbk-font");
    else root.setAttribute("data-qbk-font", font);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", effectiveTheme() === "dark" ? "#071E33" : "#0B2C4A");
  }

  /* تطبيق فوري حتى قبل بناء الأزرار (يقلل الوميض إن رُبط السكربت مبكرًا) */
  apply();

  function build() {
    var nav = document.querySelector("header.site .nav");
    if (!nav || nav.querySelector(".qbk-theme-tools")) return;

    var tools = document.createElement("span");
    tools.className = "qbk-theme-tools";

    var themeBtn = document.createElement("button");
    themeBtn.type = "button";
    themeBtn.className = "qbk-theme-btn";

    var fontBtn = document.createElement("button");
    fontBtn.type = "button";
    fontBtn.className = "qbk-font-btn";

    function paint() {
      var s = STR[lang()];
      var dark = effectiveTheme() === "dark";
      themeBtn.innerHTML = dark ? SUN : MOON;
      themeBtn.setAttribute("aria-label", dark ? s.toLight : s.toDark);
      themeBtn.title = dark ? s.toLight : s.toDark;
      themeBtn.setAttribute("aria-pressed", dark ? "true" : "false");
      var plus = font === "1" ? "+" : font === "2" ? "++" : "";
      fontBtn.innerHTML = '<span aria-hidden="true">A</span>' +
        (plus ? '<span class="qbk-font-plus" aria-hidden="true">' + plus + "</span>" : "");
      var label = font === "2" ? s.fontReset : s.font(font === "1" ? "112.5" : "100");
      fontBtn.setAttribute("aria-label", label);
      fontBtn.title = label;
    }

    themeBtn.addEventListener("click", function () {
      theme = effectiveTheme() === "dark" ? "light" : "dark";
      store(THEME_KEY, theme);
      apply();
      paint();
    });
    fontBtn.addEventListener("click", function () {
      font = FONT_STEPS[(FONT_STEPS.indexOf(font) + 1) % FONT_STEPS.length];
      store(FONT_KEY, font === "0" ? null : font);
      apply();
      paint();
    });

    tools.appendChild(themeBtn);
    tools.appendChild(fontBtn);

    /* قبل زر قائمة الجوال إن وُجد، وإلا قبل التنقل الرئيسي */
    var anchor = nav.querySelector(".nav-toggle") || nav.querySelector("nav.main");
    if (anchor) nav.insertBefore(tools, anchor);
    else nav.appendChild(tools);

    paint();

    /* تتبّع تبديل لغة الموقع (site.js يغيّر lang على <html>) */
    if (window.MutationObserver) {
      new MutationObserver(paint).observe(document.documentElement, {
        attributes: true, attributeFilter: ["lang"]
      });
    }
    /* إن لم يختر الزائر وضعًا، تتبّع تغيّر وضع نظام الجهاز مباشرة */
    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      var onChange = function () { if (!theme) { apply(); paint(); } };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
