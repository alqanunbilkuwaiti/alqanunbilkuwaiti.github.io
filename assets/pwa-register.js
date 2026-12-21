/* ============================================================
   تسجيل PWA وأيقونتا تثبيت التطبيق في التذييل — القانون بالكويتي
   ------------------------------------------------------------
   لا شريط عائم: أيقونتان ثابتتان بنهاية الصفحة داخل التذييل،
   بصورة المتجر الرئيسي لكل نظام:
   - آبل (iPhone): الضغط يظهر طريقة التثبيت (مشاركة ثم
     «إضافة إلى الشاشة الرئيسية»).
   - أندرويد (Google Play الشكل): الضغط يودّي للتحميل الخارجي
     APK من موقعنا. إن لم يكن ملف APK منشورًا بعد، يبقى الرابط
     على قسم التطبيق في صفحة «تابعنا» حتى لا يظهر رابط مكسور،
     ويتحول تلقائيًا للملف فور توفره (فحص HEAD).
   ============================================================ */
(function () {
  "use strict";

  var T = {
    ar: {
      title: "ثبّت تطبيق القانون بالكويتي على هاتفك",
      appleSmall: "التثبيت على",
      appleBig: "iPhone",
      appleAria: "طريقة تثبيت التطبيق على آيفون",
      iosHint: "للتثبيت على آيفون: افتح الموقع في سفاري، اضغط زر المشاركة، ثم اختر «إضافة إلى الشاشة الرئيسية»، وسيظهر التطبيق على شاشتك.",
      playSmall: "التحميل الخارجي لأندرويد",
      playBig: "Google Play",
      playAria: "تحميل تطبيق أندرويد APK من موقعنا"
    },
    en: {
      title: "Install the Alqanun Balkuwaiti app on your phone",
      appleSmall: "Install on",
      appleBig: "iPhone",
      appleAria: "How to install the app on iPhone",
      iosHint: "To install on iPhone: open the site in Safari, tap Share, then choose “Add to Home Screen”. The app will appear on your home screen.",
      playSmall: "Direct Android download",
      playBig: "Google Play",
      playAria: "Download the Android APK app from our website"
    }
  };
  function lang() { return document.documentElement.lang === "en" ? "en" : "ar"; }
  function t(k) { return T[lang()][k]; }

  var APPLE_SVG =
    '<svg viewBox="0 0 384 512" aria-hidden="true" focusable="false"><path fill="currentColor" d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>';
  var PLAY_SVG =
    '<svg viewBox="0 0 512 512" aria-hidden="true" focusable="false">' +
    '<path fill="#00D2FF" d="M60 24v464c0 8 8.5 13 15.4 9L278 256 75.4 15C68.5 11 60 16 60 24z"/>' +
    '<path fill="#FFE900" d="M338.5 197.5L278 256l60.5 58.5 71-40.5c10.5-6 10.5-21 0-27l-71-49.5z"/>' +
    '<path fill="#FF3A44" d="M278 256L75.4 497c6.9 4 15.4 4.5 23 .2l240.1-137.7L278 256z"/>' +
    '<path fill="#00F076" d="M278 256l60.5-58.5L98.4 14.8C90.8 10.5 82.3 11 75.4 15L278 256z"/></svg>';

  function buildBadges() {
    var footer = document.querySelector("footer.site .wrap");
    if (!footer || footer.querySelector(".qbk-store")) return;

    var box = document.createElement("div");
    box.className = "qbk-store";
    box.id = "appInstall";

    var title = document.createElement("p");
    title.className = "qbk-store-title";
    box.appendChild(title);

    var row = document.createElement("div");
    row.className = "qbk-store-row";
    box.appendChild(row);

    var apple = document.createElement("button");
    apple.type = "button";
    apple.className = "qbk-badge";
    apple.innerHTML = APPLE_SVG +
      '<span class="qbk-badge-text"><small></small><strong></strong></span>';
    row.appendChild(apple);

    var play = document.createElement("a");
    play.className = "qbk-badge";
    play.href = "follow.html#androidApp";
    play.innerHTML = PLAY_SVG +
      '<span class="qbk-badge-text"><small></small><strong></strong></span>';
    row.appendChild(play);

    var hint = document.createElement("p");
    hint.className = "qbk-store-hint";
    hint.hidden = true;
    box.appendChild(hint);

    apple.addEventListener("click", function () {
      hint.hidden = !hint.hidden;
      apple.setAttribute("aria-expanded", String(!hint.hidden));
    });

    function render() {
      title.textContent = t("title");
      apple.setAttribute("aria-label", t("appleAria"));
      apple.querySelector("small").textContent = t("appleSmall");
      apple.querySelector("strong").textContent = t("appleBig");
      play.setAttribute("aria-label", t("playAria"));
      play.querySelector("small").textContent = t("playSmall");
      play.querySelector("strong").textContent = t("playBig");
      hint.textContent = t("iosHint");
    }
    render();
    new MutationObserver(render).observe(document.documentElement, {
      attributes: true, attributeFilter: ["lang"]
    });

    var bottom = footer.querySelector(".foot-bottom");
    if (bottom) footer.insertBefore(box, bottom);
    else footer.appendChild(box);

    /* التحميل الخارجي: لا رابط مكسور — يتحول للملف فور توفره */
    /* أيقونة أندرويد تفتح قسم التطبيقين للاختيار بين الكامل والخفيف */
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildBadges);
  } else {
    buildBadges();
  }

  /* تسجيل عامل الخدمة (دون أي شريط عائم) */
  if (!("serviceWorker" in navigator)) return;
  if (location.protocol !== "https:" &&
      location.hostname !== "localhost" && location.hostname !== "127.0.0.1") return;
  var scriptUrl = (document.currentScript && document.currentScript.src) || location.href;
  var swUrl = new URL("../sw.js", scriptUrl).href;
  var hadController = !!navigator.serviceWorker.controller;
  var registration = null;
  function checkUpdate() {
    if (registration && registration.update) registration.update().catch(function () {});
  }
  navigator.serviceWorker.register(swUrl, { updateViaCache: "none" }).then(function (reg) {
    registration = reg;
    checkUpdate();
    /* نسخة منتظرة من قبل: فعّلها فورًا */
    if (reg.waiting && hadController) reg.waiting.postMessage({ type: "SKIP_WAITING" });
    reg.addEventListener("updatefound", function () {
      var nw = reg.installing;
      if (!nw) return;
      nw.addEventListener("statechange", function () {
        if (nw.state === "installed" && hadController) nw.postMessage({ type: "SKIP_WAITING" });
      });
    });
  }).catch(function () {});
  /* التطبيق المثبت على آيفون يبقى مفتوحًا في الخلفية: افحص التحديث
     عند كل عودة إليه، لا عند أول تحميل فقط */
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") checkUpdate();
  });
  window.addEventListener("focus", checkUpdate);
  window.addEventListener("pageshow", checkUpdate);
  setInterval(checkUpdate, 5 * 60 * 1000);
  /* عند تفعيل نسخة جديدة إعادة تحميل واحدة لكل تحديث حتى تظهر
     آخر نسخة فورًا؛ الحارس زمني قصير لا يمنع تحديثات لاحقة */
  navigator.serviceWorker.addEventListener("controllerchange", function () {
    if (!hadController) { hadController = true; return; }
    try {
      var last = +(sessionStorage.getItem("qbk-sw-reloaded-at") || 0);
      if (Date.now() - last < 15000) return;
      sessionStorage.setItem("qbk-sw-reloaded-at", String(Date.now()));
    } catch (e) {}
    location.reload();
  });
})();
