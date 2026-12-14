/* ============================================================
   تسجيل PWA وزر التثبيت — القانون بالكويتي
   ------------------------------------------------------------
   يُدمج في كل صفحة قبل </body>:
     <script src="assets/pwa-register.js" defer></script>
   ومعه في <head>:
     <link rel="manifest" href="manifest.webmanifest" />
     <meta name="theme-color" content="#0B2C4A" />
     <link rel="apple-touch-icon" href="assets/icons/apple-touch-icon.png" />
   يعمل فقط على https أو localhost (شرط المتصفحات)، ويتجاهل
   نفسه بصمت على file://. زر التثبيت يظهر فقط عندما يتيح
   المتصفح التثبيت فعلًا (beforeinstallprompt)، وعلى iOS يعرض
   إرشاد «إضافة إلى الشاشة الرئيسية». إغلاق الزر يخفيه 14 يومًا.
   ============================================================ */
(function () {
  "use strict";
  if (!("serviceWorker" in navigator)) return;
  if (location.protocol !== "https:" &&
      location.hostname !== "localhost" && location.hostname !== "127.0.0.1") return;

  var T = {
    ar: {
      install: "ثبّت تطبيق القانون بالكويتي",
      dismiss: "إغلاق",
      iosHint: "للتثبيت على آيفون: اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».",
      updated: "توجد نسخة محدّثة من الموقع — حدّث الصفحة."
    },
    en: {
      install: "Install the Alqanun Balkuwaiti app",
      dismiss: "Dismiss",
      iosHint: "To install on iPhone: tap Share, then “Add to Home Screen”.",
      updated: "An updated version of the site is available — please refresh."
    }
  };
  function lang() { return document.documentElement.lang === "en" ? "en" : "ar"; }
  function t(k) { return T[lang()][k]; }
  function standalone() {
    return window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;
  }
  function dismissedRecently() {
    try {
      var at = +localStorage.getItem("qbkPwaDismissedAt") || 0;
      return Date.now() - at < 14 * 24 * 60 * 60 * 1000;
    } catch (e) { return false; }
  }

  /* مسار sw.js نسبةً إلى هذا الملف (assets/) أي في جذر الموقع */
  var scriptUrl = (document.currentScript && document.currentScript.src) || location.href;
  var swUrl = new URL("../sw.js", scriptUrl).href;

  window.addEventListener("load", function () {
    navigator.serviceWorker.register(swUrl).then(function (reg) {
      reg.addEventListener("updatefound", function () {
        var worker = reg.installing;
        if (!worker) return;
        worker.addEventListener("statechange", function () {
          if (worker.state === "installed" && navigator.serviceWorker.controller) {
            showBar(t("updated"), null);
          }
        });
      });
    }).catch(function () { /* التثبيت تحسين إضافي، فشله لا يكسر الموقع */ });
  });

  var deferredPrompt = null;
  var bar = null;

  function hideBar() { if (bar) { bar.remove(); bar = null; } }

  function showBar(text, onAction) {
    hideBar();
    bar = document.createElement("div");
    bar.className = "qbk-pwa-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", text);
    bar.style.cssText =
      "position:fixed;inset-inline:12px;bottom:calc(96px + env(safe-area-inset-bottom, 0px));z-index:90;max-width:520px;" +
      "margin-inline:auto;display:flex;gap:10px;align-items:center;" +
      "background:#0B2C4A;color:#fff;border:1px solid #C9A227;border-radius:14px;" +
      "padding:12px 14px;box-shadow:0 10px 30px rgba(11,44,74,.35);" +
      "font-family:Cairo,Tajawal,system-ui,sans-serif";
    var label = document.createElement("span");
    label.textContent = text;
    label.style.cssText = "flex:1;font-weight:700;line-height:1.5";
    bar.appendChild(label);
    if (onAction) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = t("install");
      btn.style.cssText =
        "background:#C9A227;color:#23190A;border:0;border-radius:10px;" +
        "padding:10px 16px;font:inherit;font-weight:800;cursor:pointer;min-height:48px";
      btn.addEventListener("click", onAction);
      bar.appendChild(btn);
    }
    var close = document.createElement("button");
    close.type = "button";
    close.textContent = "×";
    close.setAttribute("aria-label", t("dismiss"));
    close.style.cssText =
      "background:transparent;color:#E3C766;border:0;font-size:1.4rem;" +
      "cursor:pointer;min-width:44px;min-height:48px;line-height:1";
    close.addEventListener("click", function () {
      try { localStorage.setItem("qbkPwaDismissedAt", String(Date.now())); } catch (e) {}
      hideBar();
    });
    bar.appendChild(close);
    document.body.appendChild(bar);
  }

  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    deferredPrompt = event;
    if (standalone() || dismissedRecently()) return;
    showBar(t("install"), function () {
      hideBar();
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function () { deferredPrompt = null; });
    });
  });

  window.addEventListener("appinstalled", function () {
    deferredPrompt = null;
    hideBar();
  });

  /* iOS Safari لا يطلق beforeinstallprompt: إرشاد يدوي مرة واحدة */
  var isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (isIos && !standalone() && !dismissedRecently()) {
    window.addEventListener("load", function () {
      setTimeout(function () { if (!bar) showBar(t("iosHint"), null); }, 4000);
    });
  }
})();
