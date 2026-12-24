/* ============================================================
   حالة الحساب في قائمة الموقع — القانون بالكويتي
   ------------------------------------------------------------
   - الزائر: يظهر «تسجيل الدخول» و«مشترك جديد» كما هما.
   - المسجّل دخوله: تختفي أزرار الدخول والاشتراك ويظهر اسمه
     وحالة اشتراكه وقائمة حسابه (بياناته ومزايا الحساب وخروج).
   - المدير: تضاف روابط الإدارة (الرسائل المجهولة وتفعيل
     المشتركين) في قائمة حسابه وفي بطاقة حسابه بالبوابة.
   - آخر حالة معروفة تُحفظ محليًا لتظهر فورًا بلا وميض، ثم
     تُتحقق من Firebase في كل صفحة وتُصحَّح إن تغيّرت.
   - لا أسعار ولا تفاصيل داخلية في أي نص هنا.
   ============================================================ */
(function () {
  "use strict";
  var loginA = document.querySelector("header.site nav.main a.nav-login");
  var registerA = document.querySelector("header.site nav.main a.nav-register");
  if (!loginA || !registerA) return;

  var T = {
    ar: {
      account: "حسابي ومزايا الحساب",
      admin: "مدير الموقع — مزايا كاملة",
      active: "مشترك حتى",
      expired: "انتهى الاشتراك",
      none: "حساب مسجّل — غير مشترك",
      anon: "الرسائل المجهولة",
      dashboard: "لوحة المدير",
      activate: "تفعيل المشتركين",
      logout: "تسجيل الخروج",
      myAccount: "حسابي"
    },
    en: {
      account: "My account & benefits",
      admin: "Site administrator — full benefits",
      active: "Subscribed until",
      expired: "Subscription expired",
      none: "Registered account — not subscribed",
      anon: "Anonymous messages",
      dashboard: "Admin dashboard",
      activate: "Activate subscribers",
      logout: "Log out",
      myAccount: "My account"
    }
  };
  function lang() { return document.documentElement.lang === "en" ? "en" : "ar"; }
  function t(k) { return T[lang()][k]; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>\"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmtDate(iso) {
    if (!iso) return "";
    var d = new Date(iso);
    if (isNaN(d)) return "";
    try { return d.toLocaleDateString(lang() === "en" ? "en-GB" : "ar-KW"); }
    catch (e) { return iso.slice(0, 10); }
  }
  function statusText(st) {
    if (st.isAdmin) return t("admin");
    if (st.status === "active") return t("active") + " " + fmtDate(st.expires);
    if (st.status === "expired") return t("expired");
    return t("none");
  }

  var CACHE_KEY = "qbk-auth-nav";
  var state = null;
  try { state = JSON.parse(localStorage.getItem(CACHE_KEY) || "null"); } catch (e) { state = null; }

  var box = null;
  function render() {
    if (!state) {
      loginA.style.display = "";
      registerA.style.display = "";
      if (box) { box.remove(); box = null; }
      syncPortalCard();
      return;
    }
    loginA.style.display = "none";
    registerA.style.display = "none";
    if (!box) {
      box = document.createElement("div");
      box.className = "nav-account";
      registerA.parentNode.insertBefore(box, registerA.nextSibling);
    }
    var name = state.name || state.email || t("myAccount");
    box.innerHTML =
      '<button type="button" class="nav-account-btn" aria-haspopup="true" aria-expanded="false">' +
        '<span class="nav-account-name">' + esc(name) + "</span>" +
        '<span class="nav-account-caret" aria-hidden="true">▾</span>' +
      "</button>" +
      '<div class="nav-account-menu" hidden>' +
        '<div class="nav-account-head"><strong>' + esc(name) + "</strong>" +
          (state.email && state.name ? '<span dir="ltr">' + esc(state.email) + "</span>" : "") +
          '<span class="nav-account-status">' + esc(statusText(state)) + "</span></div>" +
        '<a href="portal.html#account">' + esc(t("account")) + "</a>" +
        (state.isAdmin
          ? '<a href="admin-dashboard.html">' + esc(t("dashboard")) + "</a>" +
            '<a href="admin.html">' + esc(t("anon")) + "</a>" +
            '<a href="admin-dashboard.html#subscribers">' + esc(t("activate")) + "</a>"
          : "") +
        '<button type="button" class="nav-account-logout">' + esc(t("logout")) + "</button>" +
      "</div>";
    var btn = box.querySelector(".nav-account-btn");
    var menu = box.querySelector(".nav-account-menu");
    btn.addEventListener("click", function (ev) {
      ev.stopPropagation();
      var open = menu.hidden;
      menu.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (ev) {
      if (box && !box.contains(ev.target)) { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); }
    });
    box.querySelector(".nav-account-logout").addEventListener("click", function () {
      clearState();
      if (window.firebase && firebase.apps && firebase.apps.length) {
        firebase.auth().signOut().catch(function () {});
      }
      render();
    });
    syncPortalCard();
  }

  /* بطاقة الحساب في البوابة: روابط الإدارة للمدير فقط */
  function syncPortalLabel() {
    var en = lang() === "en";
    var label = (state && state.isAdmin)
      ? (en ? "Al-Qanun Portal" : "بوابة القانون بالكويتي")
      : (en ? "Al-Qanun Portal — Coming soon" : "بوابة القانون بالكويتي — قريبًا");
    Array.prototype.forEach.call(document.querySelectorAll('a[data-i18n="navPortal"]'), function (a) {
      a.textContent = label;
    });
  }
  function syncPortalCard() {
    syncPortalLabel();
    var adminBox = document.getElementById("acctAdminLinks");
    if (adminBox) adminBox.hidden = !(state && state.isAdmin);
    var badge = document.getElementById("acctAdminBadge");
    if (badge) badge.hidden = !(state && state.isAdmin);
  }

  function saveState(st) {
    state = st;
    try { document.dispatchEvent(new CustomEvent("qbk-auth-changed")); } catch (e) {}
    try {
      if (st) localStorage.setItem(CACHE_KEY, JSON.stringify(st));
      else localStorage.removeItem(CACHE_KEY);
    } catch (e) {}
  }
  function clearState() { saveState(null); }

  render();
  new MutationObserver(function () { if (state) render(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  /* ---------- التحقق الفعلي من Firebase ---------- */
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src; s.onload = resolve; s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  function ensureFirebase() {
    if (window.firebase && window.QBK_FIREBASE_CONFIG) return Promise.resolve();
    var base = "https://www.gstatic.com/firebasejs/10.12.2/";
    var chain = Promise.resolve();
    if (!window.firebase) {
      chain = chain
        .then(function () { return loadScript(base + "firebase-app-compat.js"); })
        .then(function () { return loadScript(base + "firebase-auth-compat.js"); })
        .then(function () { return loadScript(base + "firebase-firestore-compat.js"); });
    }
    if (!window.QBK_FIREBASE_CONFIG) {
      chain = chain.then(function () { return loadScript("assets/firebase-config.js"); });
    }
    return chain;
  }
  ensureFirebase().then(function () {
    if (!window.firebase || !window.QBK_FIREBASE_CONFIG) return;
    if (!firebase.apps.length) firebase.initializeApp(window.QBK_FIREBASE_CONFIG);
    var auth = firebase.auth();
    var db = firebase.firestore();
    auth.onAuthStateChanged(function (user) {
      if (!user) { clearState(); render(); return; }
      var st = {
        name: user.displayName || "",
        email: user.email || "",
        status: "none",
        expires: null,
        isAdmin: false
      };
      var jobs = [
        db.collection("users").doc(user.uid).get().then(function (snap) {
          if (!snap.exists) return;
          var d = snap.data() || {};
          if (d.displayName) st.name = d.displayName;
          var exp = null;
          if (d.subscriptionExpires) {
            exp = typeof d.subscriptionExpires.toDate === "function"
              ? d.subscriptionExpires.toDate() : new Date(d.subscriptionExpires);
          }
          if (d.subscriptionStatus === "active" && exp && exp > new Date()) {
            st.status = "active"; st.expires = exp.toISOString();
          } else if (d.subscriptionStatus === "active") {
            st.status = "expired"; st.expires = exp ? exp.toISOString() : null;
          }
        }).catch(function () {}),
        db.collection("admins").doc(user.uid).get().then(function (snap) {
          st.isAdmin = snap.exists;
        }).catch(function () {})
      ];
      Promise.all(jobs).then(function () { saveState(st); render(); });
    });
  }).catch(function () { /* بلا اتصال تبقى آخر حالة معروفة */ });
})();
