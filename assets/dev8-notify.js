/* ============================================================
   القانون بالكويتي — وحدة مستقلة: إشعارات المواضيع الجديدة
   dev8-notify.js + dev8-notify.css — بلا خادم دفع وبلا لمس
   site.js / site.css.
   الواجهة: علامة جرس بجانب علامتي تكبير الخط والإضاءة أقصى
   يسار الترويسة بتلميح صغير عند الوقوف عليها، وشريط بمنظره
   المعتاد ثابت بنهاية الصفحة داخل التذييل — لا شيء عائم يمشي
   مع الصفحة أو يغطي الكلام.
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

  /* آيفون داخل المتصفح (غير المثبّت) لا يوفّر Notification أصلًا:
     لا نختفي بسببه — الجرس والشريط يظهران دائمًا، والضغط يشرح
     طريقة التثبيت على الشاشة الرئيسية لتفعيل الإشعارات. */
  var supported = ("Notification" in window);

  var KEY_OPT = "qbk-notify-optin";
  var KEY_KNOWN = "qbk-notify-known";
  var KEY_BAR_HIDDEN = "qbk-notify-bar-hidden-v2";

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
      unsupported: "إشعارات المواضيع الجديدة",
      unsupportedState: "ثبّت الموقع على الشاشة الرئيسية لتفعيلها",
      unsupportedTip: "إشعارات المواضيع الجديدة — ثبّت الموقع على الشاشة الرئيسية لتفعيلها",
      close: "إخفاء الشريط",
      tip: "إشعارات المواضيع الجديدة — اضغط للتفعيل",
      tipOn: "إشعارات المواضيع الجديدة مفعّلة — اضغط للإيقاف",
      tipDenied: "إشعارات المواضيع الجديدة محظورة من إعدادات متصفحك",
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
      unsupported: "New-topic notifications",
      unsupportedState: "Install the site on your home screen to turn them on",
      unsupportedTip: "New-topic notifications — install the site on your home screen to turn them on",
      close: "Hide this bar",
      tip: "New-topic notifications — tap to turn on",
      tipOn: "New-topic notifications are on — tap to turn off",
      tipDenied: "New-topic notifications are blocked in your browser settings",
      bell: "New-topic notifications",
      newTopic: "New topic — Alqanun Balkuwaiti",
      newTopics: function (n) { return n + " new topics — Alqanun Balkuwaiti"; },
      tapToRead: "Tap to read the topic"
    }
  };
  function t() { return T[lang()]; }

  function optedIn() { return store(KEY_OPT) === "1"; }

  /* ---------- واجهة الجرس بجانب علامتي الخط والإضاءة ---------- */
  var wrap = document.createElement("span");
  wrap.className = "qbk-bell-wrap";
  wrap.innerHTML =
    '<button type="button" class="qbk-bell-btn">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>' +
      '<path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>' +
    "</button>" +
    '<span class="qbk-bell-tip" role="tooltip"></span>';

  var mainBtn = wrap.querySelector(".qbk-bell-btn");
  var tipEl = wrap.querySelector(".qbk-bell-tip");

  /* ---------- الشريط الثابت بنهاية الصفحة (داخل التذييل) ---------- */
  var bar = document.createElement("div");
  bar.className = "qbk-notify-bar";
  bar.id = "notifyBar";
  bar.innerHTML =
    '<button type="button" class="qbk-notify-bar-main">' +
      '<span class="qbk-notify-bar-bell" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
        'stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>' +
        '<path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>' +
      "</span>" +
      '<span class="qbk-notify-bar-text"><span class="qbk-notify-bar-title"></span>' +
      '<span class="qbk-notify-bar-state"></span></span>' +
    "</button>" +
    '<button type="button" class="qbk-notify-bar-close">×</button>';
  var barBtn = bar.querySelector(".qbk-notify-bar-main");
  var barClose = bar.querySelector(".qbk-notify-bar-close");
  var barTitle = bar.querySelector(".qbk-notify-bar-title");
  var barState = bar.querySelector(".qbk-notify-bar-state");
  barBtn.addEventListener("click", function () { toggleNotify(); });
  barClose.addEventListener("click", function () {
    store(KEY_BAR_HIDDEN, "1"); /* إخفاء الشريط فقط؛ الجرس يبقى في الترويسة */
    render();
  });
  (function mountBar() {
    var foot = document.querySelector("footer.site");
    if (foot) foot.appendChild(bar);
    else document.body.appendChild(bar);
  })();

  function render() {
    var denied = supported && Notification.permission === "denied";
    var on = supported && optedIn() && Notification.permission === "granted";
    wrap.classList.toggle("is-on", on);
    var tip = !supported ? t().unsupportedTip : denied ? t().tipDenied : on ? t().tipOn : t().tip;
    tipEl.textContent = tip;
    mainBtn.setAttribute("aria-label", tip);
    mainBtn.setAttribute("aria-pressed", on ? "true" : "false");
    /* الشريط الثابت بنهاية الصفحة يعكس الحالة نفسها */
    bar.classList.toggle("is-on", on);
    bar.hidden = store(KEY_BAR_HIDDEN) === "1";
    barTitle.textContent = !supported ? t().unsupported : denied ? t().denied : t().enable;
    barState.textContent = !supported ? t().unsupportedState : denied ? t().deniedState
      : on ? t().onState
      : (store(KEY_OPT) === "0" ? t().offState : t().enableState);
    barBtn.setAttribute("aria-label", t().bell + " — " + barState.textContent);
    barBtn.setAttribute("aria-pressed", on ? "true" : "false");
    barClose.setAttribute("aria-label", t().close);
  }

  function toggleNotify() {
    if (!supported) { render(); return; }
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
  }
  mainBtn.addEventListener("click", toggleNotify);

  /* الجرس داخل أدوات الترويسة بجانب الخط والإضاءة؛ إن لم تُبنَ بعد
     (ترتيب سكربتات مختلف) ننتظرها قليلًا ثم نلحق بالتنقل نفسه */
  function mount() {
    var tools = document.querySelector("header.site .qbk-theme-tools");
    if (tools) { tools.appendChild(wrap); render(); return true; }
    return false;
  }
  function mountFallback() {
    var nav = document.querySelector("header.site .nav");
    if (nav && !wrap.parentNode) { nav.appendChild(wrap); render(); }
  }
  if (!mount()) {
    var tries = 0;
    var iv = window.setInterval(function () {
      if (mount() || ++tries >= 20) {
        window.clearInterval(iv);
        if (!wrap.parentNode) mountFallback();
      }
    }, 100);
  }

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
    if (!supported || !optedIn() || Notification.permission !== "granted") return;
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
