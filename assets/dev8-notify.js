/* ============================================================
   القانون بالكويتي — وحدة مستقلة: إشعارات المواضيع الجديدة
   dev8-notify.js + dev8-notify.css — بلا خادم دفع وبلا لمس
   site.js / site.css.
   ------------------------------------------------------------
   كيف تعمل (داخليًا — لا يُذكر للعامة):
   - اختيارية تمامًا: لا طلب إذن ولا فحص إلا بعد ضغط الزائر
     زر التفعيل وموافقته في نافذة المتصفح (Notification API).
   - عند التفعيل تُحفظ محليًا (localStorage) معرّفات المواضيع
     الحالية في topics.html كخط أساس، فلا إشعار عن القديم.
   - عند كل زيارة لاحقة لصفحة مربوطة بها الوحدة، وبشرط بقاء
     التفعيل والإذن، تُجلب topics.html وتُقارن معرّفات
     article.daily h3[id] بالمحفوظة؛ أي معرّف جديد = موضوع
     جديد، فيظهر إشعار بعنوانه ويُحدَّث المحفوظ.
   - الإيقاف من الزر نفسه يوقف الفحص والإشعارات من جهتنا؛
     إذن المتصفح نفسه لا يُلغى برمجيًا.
   حدود صادقة (للتقرير الداخلي فقط):
   - لا دفع فوري: الإشعار يظهر عند زيارة الزائر للموقع بعد
     النشر، لا لحظة النشر والمتصفح مغلق (لا Push server).
   - آيفون: الإشعارات متاحة فقط للموقع المثبّت على الشاشة
     الرئيسية (iOS 16.4+)، لا داخل سفاري العادي.
   - عنوان الموضوع في الإشعار كما هو منشور في topics.html
     (بالعربية) حتى في الوضع الإنجليزي؛ عنوان الإشعار نفسه
     يتبع لغة الموقع.
   ============================================================ */
(function () {
  "use strict";

  if (!("Notification" in window) || !window.fetch || !window.DOMParser) return;

  var KEY_OPT = "qbk-notify-optin";
  var KEY_KNOWN = "qbk-notify-known";
  var KEY_MINI = "qbk-notify-mini";

  function store(k, v) {
    try {
      if (v === undefined) return window.localStorage.getItem(k);
      if (v === null) window.localStorage.removeItem(k);
      else window.localStorage.setItem(k, v);
    } catch (e) { /* وضع خاص/حظر تخزين: الوحدة تتوقف بهدوء */ }
    return null;
  }
  function lang() { return document.documentElement.lang === "en" ? "en" : "ar"; }

  var T = {
    ar: {
      enable: "إشعارات المواضيع الجديدة",
      enableState: "اضغط للتفعيل",
      onState: "مفعّلة — اضغط للإيقاف",
      offState: "موقوفة — اضغط للتفعيل",
      denied: "الإشعارات محظورة من إعدادات متصفحك",
      deniedState: "اسمح بها من إعدادات المتصفح ثم أعد المحاولة",
      close: "تصغير",
      bell: "إشعارات المواضيع الجديدة",
      newTopic: "موضوع جديد — القانون بالكويتي",
      newTopics: function (n) { return n + " مواضيع جديدة — القانون بالكويتي"; },
      tapToRead: "اضغط لقراءة الموضوع"
    },
    en: {
      enable: "New-topic notifications",
      enableState: "Tap to turn on",
      onState: "On — tap to turn off",
      offState: "Off — tap to turn on",
      denied: "Notifications are blocked in your browser settings",
      deniedState: "Allow them in your browser settings, then try again",
      close: "Minimise",
      bell: "New-topic notifications",
      newTopic: "New topic — Alqanun Balkuwaiti",
      newTopics: function (n) { return n + " new topics — Alqanun Balkuwaiti"; },
      tapToRead: "Tap to read the topic"
    }
  };
  function t() { return T[lang()]; }

  function optedIn() { return store(KEY_OPT) === "1"; }

  /* ---------- واجهة الزر ---------- */
  var wrap = document.createElement("div");
  wrap.className = "qbk-notify";
  wrap.innerHTML =
    '<button type="button" class="qbk-notify-main">' +
      '<span class="qbk-notify-bell" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
        'stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>' +
        '<path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>' +
      "</span>" +
      '<span class="qbk-notify-text"><span class="qbk-notify-title"></span>' +
      '<span class="qbk-notify-state"></span></span>' +
    "</button>" +
    '<button type="button" class="qbk-notify-close" aria-label="">×</button>';
  document.body.appendChild(wrap);

  var mainBtn = wrap.querySelector(".qbk-notify-main");
  var closeBtn = wrap.querySelector(".qbk-notify-close");
  var titleEl = wrap.querySelector(".qbk-notify-title");
  var stateEl = wrap.querySelector(".qbk-notify-state");

  function render() {
    var denied = Notification.permission === "denied";
    var on = optedIn() && Notification.permission === "granted";
    wrap.classList.toggle("is-on", on);
    wrap.classList.toggle("is-mini", store(KEY_MINI) === "1");
    titleEl.textContent = denied ? t().denied : t().enable;
    stateEl.textContent = denied ? t().deniedState
      : on ? t().onState
      : optedIn() ? t().enableState
      : (store(KEY_OPT) === "0" ? t().offState : t().enableState);
    mainBtn.setAttribute("aria-label", t().bell + " — " + stateEl.textContent);
    mainBtn.setAttribute("aria-pressed", on ? "true" : "false");
    closeBtn.setAttribute("aria-label", t().close);
  }

  closeBtn.addEventListener("click", function () {
    store(KEY_MINI, "1");
    render();
  });

  mainBtn.addEventListener("click", function () {
    if (store(KEY_MINI) === "1") { /* الجرس المصغّر يعيد فتح البطاقة أولًا */
      store(KEY_MINI, null);
      render();
      return;
    }
    if (optedIn() && Notification.permission === "granted") {
      store(KEY_OPT, "0"); /* إيقاف من جهتنا: لا فحص ولا إشعارات بعد الآن */
      render();
      return;
    }
    if (Notification.permission === "denied") { render(); return; }
    /* طلب الإذن لا يحدث إلا هنا، بضغطة الزائر */
    var ask = Notification.requestPermission();
    if (ask && ask.then) ask.then(onPermission, render);
    else onPermission(Notification.permission);
  });

  function onPermission(permission) {
    if (permission === "granted") {
      store(KEY_OPT, "1");
      /* خط أساس: المواضيع الحالية معروفة، فلا إشعار عنها */
      fetchTopics().then(function (topics) {
        if (topics) saveKnown(topics);
        render();
      });
    } else {
      store(KEY_OPT, "0");
    }
    render();
  }

  /* ---------- جلب المواضيع ومقارنتها ---------- */
  function topicsUrl() {
    /* topics.html بجانب الصفحة الحالية أيًّا كانت */
    return new URL("topics.html", window.location.href).href;
  }

  function fetchTopics() {
    return fetch(topicsUrl(), { cache: "no-cache", credentials: "same-origin" })
      .then(function (r) { return r.ok ? r.text() : null; })
      .then(function (html) {
        if (!html) return null;
        var doc = new DOMParser().parseFromString(html, "text/html");
        var out = [];
        Array.prototype.forEach.call(
          doc.querySelectorAll("article.daily h3[id]"),
          function (h) {
            out.push({ id: h.id, title: (h.textContent || "").replace(/\s+/g, " ").trim() });
          });
        return out.length ? out : null;
      })
      .catch(function () { return null; });
  }

  function saveKnown(topics) {
    store(KEY_KNOWN, JSON.stringify(topics.map(function (x) { return x.id; })));
  }
  function loadKnown() {
    try {
      var v = JSON.parse(store(KEY_KNOWN) || "null");
      return Array.isArray(v) ? v : null;
    } catch (e) { return null; }
  }

  function showNotification(topics) {
    /* آخر جديد في ترتيب الصفحة هو الأحدث نشرًا عمليًا (تُضاف المواضيع آخر القائمة) */
    var latest = topics[topics.length - 1];
    var url = topicsUrl() + "#" + latest.id;
    var title = topics.length > 1 ? t().newTopics(topics.length) : t().newTopic;
    var opts = {
      body: latest.title || t().tapToRead,
      icon: new URL("assets/icons/icon-192.png", window.location.href).href,
      tag: "qbk-new-topic-" + latest.id,
      data: { url: url }
    };
    function viaServiceWorker() {
      if (!("serviceWorker" in navigator)) return;
      navigator.serviceWorker.getRegistration().then(function (reg) {
        if (reg && reg.showNotification) reg.showNotification(title, opts);
      }).catch(function () {});
    }
    try {
      /* سطح المكتب: نقرة الإشعار تفتح الموضوع مباشرة */
      var n = new Notification(title, opts);
      n.onclick = function () {
        window.focus();
        window.open(url, "_blank");
        n.close();
      };
    } catch (e) {
      /* أندرويد كروم يرفض المنشئ المباشر: عبر عامل الخدمة */
      viaServiceWorker();
    }
  }

  function checkForNew() {
    if (!optedIn() || Notification.permission !== "granted") return;
    fetchTopics().then(function (topics) {
      if (!topics) return;
      var known = loadKnown();
      if (!known) { saveKnown(topics); return; } /* أول مرة: خط أساس فقط */
      var knownSet = {};
      known.forEach(function (id) { knownSet[id] = true; });
      var fresh = topics.filter(function (x) { return !knownSet[x.id]; });
      saveKnown(topics);
      if (fresh.length) showNotification(fresh);
    });
  }

  /* اللغة تتبدل من زر الموقع: حدّث نص الزر معها */
  new MutationObserver(render).observe(document.documentElement,
    { attributes: true, attributeFilter: ["lang"] });

  render();
  checkForNew();
})();
