/* ============================================================
   بوابة القانون بالكويتي — منطق الحسابات والاشتراك والملفات
   ------------------------------------------------------------
   - التسجيل مجاني: بريد + كلمة مرور، أو عبر Google.
   - الدفع عبر واتساب، والتفعيل يدوي من لوحة تحكم Firebase.
   - الملف الكامل يظهر فقط للمشترك الفعّال غير المنتهي؛
     المعاينة (الصفحة الأولى) ظاهرة للجميع.
   - السعر والمدة يُحدَّدان لاحقًا بقرار المستخدم — لا يوجد
     أي سعر أو مدة أو حصة في هذا الملف.
   - إن لم تُضبط إعدادات Firebase بعد (assets/firebase-config.js)،
     تعمل البوابة في وضع «قريبًا» دون أي خطأ للزائر.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- نصوص ديناميكية (عربي / English) ---------- */
  var PORTAL_I18N = {
    ar: {
      authLoginTab: "تسجيل الدخول",
      authRegisterTab: "إنشاء حساب",
      authTitle: "حسابك في البوابة",
      authTitleSub: "سجّل مجانًا — الاشتراك يُفعَّل بعد الدفع عبر واتساب.",
      authNameLabel: "الاسم الكامل",
      authNamePh: "اكتب اسمك الكامل",
      authEmailLabel: "البريد الإلكتروني",
      authEmailPh: "example@mail.com",
      authPassLabel: "كلمة المرور",
      authPassPh: "6 أحرف على الأقل",
      authLoginBtn: "دخول",
      authRegisterBtn: "إنشاء الحساب",
      authGoogleBtn: "المتابعة عبر Google",
      authOr: "أو",
      authReset: "نسيت كلمة المرور؟",
      authResetSent: "أرسلنا رابط إعادة التعيين إلى بريدك — تفقد صندوق الوارد.",
      authComingSoon: "التسجيل يفتح قريبًا — جارٍ تجهيز الحسابات، ويمكنك حجز مكانك بالاشتراك عبر واتساب.",
      authErrorDefault: "حدث خطأ — حاول مرة أخرى.",
      errEmailInUse: "هذا البريد مسجَّل من قبل — جرّب تسجيل الدخول.",
      errWeakPass: "كلمة المرور ضعيفة — 6 أحرف على الأقل.",
      errInvalidEmail: "البريد الإلكتروني غير صحيح.",
      errWrongPass: "كلمة المرور غير صحيحة.",
      errUserNotFound: "لا يوجد حساب بهذا البريد — أنشئ حسابًا جديدًا.",
      errPopupClosed: "أُغلقت نافذة Google قبل إكمال التسجيل.",
      errTooMany: "محاولات كثيرة — انتظر قليلًا ثم حاول.",
      acctTitle: "حسابي",
      acctEmailLabel: "البريد الإلكتروني",
      acctNameLabel: "الاسم",
      acctSubLabel: "حالة الاشتراك",
      subNone: "غير مشترك",
      subAdmin: "مدير الموقع — مزايا كاملة",
      subActive: "مشترك حتى",
      subExpired: "انتهى الاشتراك",
      subUnknown: "—",
      acctLogout: "تسجيل الخروج",
      subPriceTbd: "الاشتراك: السعر والمدة يُحدَّدان لاحقًا — سجّل حسابك الآن وسيصلك الخبر فور تحديدهما.",
      subWaBtn: "اشترك عبر واتساب",
      subWaNote: "ادفع عبر واتساب، وسيُفعَّل اشتراكك على حسابك بعد تأكيد الدفع.",
      previewShow: "معاينة",
      previewHide: "إخفاء المعاينة",
      fullBtn: "الملف الكامل",
      lockedNote: "الملف الكامل للمشتركين فقط — اشترك عبر واتساب وسيُفعَّل حسابك بعد الدفع.",
      latestEmpty: "لا توجد إضافات بعد — أول دفعة من الملفات قيد التجهيز والمراجعة.",
      gridEmpty: "لا توجد ملفات مطابقة لبحثك في هذا التصنيف.",
      comingSoonFiles: "قريبًا — الملفات قيد التجهيز والمراجعة",
      comingSoonFilesText: "نجهّز الآن أول دفعة من المذكرات والصيغ — منسقة ومتحققة — وستظهر هنا فور اعتمادها. سجّل حسابك الآن ليصلك الخبر.",
      portalTitle: "بوابة القانون بالكويتي",
      portalSub: "مكتبة المذكرات والصيغ القانونية",
      portalDesc: "مذكرات وصحف وحافظات وأحكام من واقع العمل القانوني في الكويت — منسقة وجاهزة للاستخدام، مع معاينة مجانية للصفحة الأولى والملف الكامل للمشتركين.",
      portalVerifyBadge: "منسقة ومتحققة",
      portalSearchPh: "ابحث: موضوع المذكرة أو المحكمة…",
      portalSearchAria: "بحث في ملفات البوابة",
      portalFiltersAria: "تصنيفات ملفات البوابة",
      portalAll: "الكل",
      portalBranchLabel: "الفرع:",
      portalTypeLabel: "النوع:",
      portalTypeAll: "كل الأنواع",
      latestTitle: "أحدث الإضافات",
      latestDesc: "أحدث الملفات التي أُضيفت إلى البوابة.",
      portalFilesTitle: "ملفات البوابة",
      portalNoteTitle: "كيف تعمل البوابة؟",
      portalNote1: "سجّل حسابًا مجانيًا، وتصفّح الملفات ومعاينة الصفحة الأولى مجانًا.",
      portalNote2: "للملف الكامل: اشترك عبر واتساب، وسيُفعَّل اشتراكك على حسابك بعد تأكيد الدفع.",
      portalNote3: "الملفات بصيغة Word قابلة للتعديل وجاهزة للاستخدام.",
      portalNote4: "المحتوى توعية عامة وليس استشارة قانونية.",
      waMsgSub: "مرحبًا، أرغب في الاشتراك في بوابة القانون بالكويتي.",
      waMsgSubEmail: "مرحبًا، أرغب في الاشتراك في بوابة القانون بالكويتي. بريد حسابي: ",
      waMsgFile: "مرحبًا، أرغب في الحصول على الملف الكامل: ",
      noAccount: "سجّل الدخول أولًا لعرض حالة اشتراكك."
    },
    en: {
      authLoginTab: "Log in",
      authRegisterTab: "Create account",
      authTitle: "Your portal account",
      authTitleSub: "Register for free — your subscription is activated after payment via WhatsApp.",
      authNameLabel: "Full name",
      authNamePh: "Type your full name",
      authEmailLabel: "Email address",
      authEmailPh: "example@mail.com",
      authPassLabel: "Password",
      authPassPh: "At least 6 characters",
      authLoginBtn: "Log in",
      authRegisterBtn: "Create account",
      authGoogleBtn: "Continue with Google",
      authOr: "or",
      authReset: "Forgot your password?",
      authResetSent: "We sent a password-reset link to your email — check your inbox.",
      authComingSoon: "Registration opens soon — accounts are being prepared; you can reserve your place by subscribing via WhatsApp.",
      authErrorDefault: "Something went wrong — please try again.",
      errEmailInUse: "This email is already registered — try logging in.",
      errWeakPass: "Password is too weak — at least 6 characters.",
      errInvalidEmail: "The email address is not valid.",
      errWrongPass: "The password is incorrect.",
      errUserNotFound: "No account with this email — create a new account.",
      errPopupClosed: "The Google window was closed before sign-in finished.",
      errTooMany: "Too many attempts — wait a little and try again.",
      acctTitle: "My account",
      acctEmailLabel: "Email address",
      acctNameLabel: "Name",
      acctSubLabel: "Subscription status",
      subNone: "Not subscribed",
      subAdmin: "Site administrator — full benefits",
      subActive: "Subscribed until",
      subExpired: "Subscription expired",
      subUnknown: "—",
      acctLogout: "Log out",
      subPriceTbd: "Subscription: price and duration will be set later — register your account now and you will be notified as soon as they are set.",
      subWaBtn: "Subscribe via WhatsApp",
      subWaNote: "Pay via WhatsApp, and your subscription will be activated on your account after payment is confirmed.",
      previewShow: "Preview",
      previewHide: "Hide preview",
      fullBtn: "Full file",
      lockedNote: "The full file is for subscribers only — subscribe via WhatsApp and your account will be activated after payment.",
      latestEmpty: "No additions yet — the first batch of files is being prepared and reviewed.",
      gridEmpty: "No files match your search in this category.",
      comingSoonFiles: "Coming soon — files are being prepared and reviewed",
      comingSoonFilesText: "We are preparing the first batch of memos and forms — formatted and verified — and they will appear here as soon as they are approved. Register your account now to be notified.",
      portalTitle: "Al-Qanun Bil-Kuwaiti Portal",
      portalSub: "Library of Legal Memos and Forms",
      portalDesc: "Memos, petitions, bundles and judgments from real legal practice in Kuwait — formatted and ready to use, with a free preview of the first page and the full file for subscribers.",
      portalVerifyBadge: "Formatted and verified",
      portalSearchPh: "Search: memo subject or court…",
      portalSearchAria: "Search the portal files",
      portalFiltersAria: "Portal file categories",
      portalAll: "All",
      portalBranchLabel: "Branch:",
      portalTypeLabel: "Type:",
      portalTypeAll: "All types",
      latestTitle: "Latest additions",
      latestDesc: "The newest files added to the portal.",
      portalFilesTitle: "Portal files",
      portalNoteTitle: "How does the portal work?",
      portalNote1: "Register a free account, browse the files and preview the first page for free.",
      portalNote2: "For the full file: subscribe via WhatsApp, and your subscription will be activated on your account after payment is confirmed.",
      portalNote3: "Files are editable Word documents, ready to use.",
      portalNote4: "Content is general legal awareness, not legal advice.",
      waMsgSub: "Hello, I would like to subscribe to the Al-Qanun Bil-Kuwaiti Portal.",
      waMsgSubEmail: "Hello, I would like to subscribe to the Al-Qanun Bil-Kuwaiti Portal. My account email is: ",
      waMsgFile: "Hello, I would like to obtain the full file: ",
      noAccount: "Log in first to view your subscription status."
    }
  };

  var PORTAL_BRANCHES = [
    { id: "all", ar: "الكل", en: "All" },
    { id: "civil", ar: "مدني", en: "Civil" },
    { id: "family", ar: "أحوال شخصية", en: "Personal Status" },
    { id: "commercial", ar: "تجاري", en: "Commercial" },
    { id: "criminal", ar: "جنائي", en: "Criminal" },
    { id: "labor", ar: "عمالي", en: "Labour" },
    { id: "admin", ar: "إداري", en: "Administrative" },
    { id: "realestate", ar: "عقاري", en: "Real Estate" },
    { id: "unclassified", ar: "غير مصنف", en: "Unclassified" }
  ];
  var PORTAL_TYPES = [
    { id: "all", ar: "كل الأنواع", en: "All types" },
    { id: "memo", ar: "مذكرة", en: "Memo" },
    { id: "petition", ar: "صحيفة دعوى", en: "Statement of Claim" },
    { id: "bundle", ar: "حافظة مستندات", en: "Bundle of Documents" },
    { id: "judgment", ar: "حكم", en: "Judgment" },
    { id: "request", ar: "طلب", en: "Request" },
    { id: "notice", ar: "إنذار", en: "Notice" },
    { id: "contract", ar: "عقد", en: "Contract" }
  ];

  /* ملفات البوابة: تُحمَّل من مجموعة portalFiles في Firestore عند ضبط
     Firebase؛ والقائمة المحلية فارغة حتى تُنشر أول دفعة معتمدة. */
  var LOCAL_PORTAL_FILES = [];

  var WA_INTL = "96551795131";
  var portalUser = null;
  var portalSub = null;
  var portalIsAdmin = false;
  var portalFiles = [];
  var fBranch = "all";
  var fType = "all";
  var fQuery = "";
  var fbReady = false;
  var auth = null;
  var db = null;
  var storage = null;
  var authMode = "login";
  var subUnsub = null;

  function el(id) { return document.getElementById(id); }
  function plang() { return document.documentElement.lang === "en" ? "en" : "ar"; }
  function pt(key) {
    var d = PORTAL_I18N[plang()] || PORTAL_I18N.ar;
    return (d[key] != null ? d[key] : PORTAL_I18N.ar[key] || key);
  }
  function branchName(id) {
    for (var i = 0; i < PORTAL_BRANCHES.length; i++) {
      if (PORTAL_BRANCHES[i].id === id) return plang() === "en" ? PORTAL_BRANCHES[i].en : PORTAL_BRANCHES[i].ar;
    }
    return id;
  }
  function typeName(id) {
    for (var i = 0; i < PORTAL_TYPES.length; i++) {
      if (PORTAL_TYPES[i].id === id) return plang() === "en" ? PORTAL_TYPES[i].en : PORTAL_TYPES[i].ar;
    }
    return id;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fmtDate(d) {
    try {
      return d.toLocaleDateString(plang() === "en" ? "en-GB" : "ar-KW", { year: "numeric", month: "long", day: "numeric" });
    } catch (e) { return ""; }
  }
  function expiryDate(sub) {
    if (!sub || !sub.subscriptionExpires) return null;
    var e = sub.subscriptionExpires;
    if (e && typeof e.toDate === "function") return e.toDate();
    var d = new Date(e);
    return isNaN(d.getTime()) ? null : d;
  }
  function isSubscribed() {
    if (portalUser && portalIsAdmin) return true;
    if (!portalUser || !portalSub) return false;
    if (portalSub.subscriptionStatus !== "active") return false;
    var d = expiryDate(portalSub);
    return !!(d && d.getTime() > Date.now());
  }
  function subStatusText() {
    if (!portalUser) return pt("noAccount");
    if (portalIsAdmin) return pt("subAdmin");
    if (!portalSub) return pt("subUnknown");
    if (isSubscribed()) {
      var d = expiryDate(portalSub);
      return pt("subActive") + " " + (d ? fmtDate(d) : "");
    }
    if (portalSub.subscriptionStatus === "active") return pt("subExpired");
    return pt("subNone");
  }
  function waSubscribeUrl() {
    var msg = portalUser && portalUser.email ? pt("waMsgSubEmail") + portalUser.email : pt("waMsgSub");
    return "https://wa.me/" + WA_INTL + "?text=" + encodeURIComponent(msg);
  }

  /* ---------- تطبيق النصوص الثابتة في الصفحة ---------- */
  function applyPortalI18n() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-pi]"), function (node) {
      var k = node.getAttribute("data-pi");
      var v = pt(k);
      if (v != null) node.textContent = v;
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-pi-ph]"), function (node) {
      var k = node.getAttribute("data-pi-ph");
      var v = pt(k);
      if (v != null) node.setAttribute("placeholder", v);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-pi-aria]"), function (node) {
      var k = node.getAttribute("data-pi-aria");
      var v = pt(k);
      if (v != null) node.setAttribute("aria-label", v);
    });
  }

  /* ---------- عرض الحساب / الدخول ---------- */
  function renderAuth() {
    var configured = !!(window.QBK_FIREBASE_CONFIGURED && typeof firebase !== "undefined" && fbReady);
    var soon = el("authSoon");
    if (soon) soon.hidden = configured;
    var form = el("authForm");
    if (form) {
      Array.prototype.forEach.call(form.querySelectorAll("input,button,select"), function (n) {
        n.disabled = !configured;
      });
    }
    var gbtn = el("authGoogle");
    if (gbtn) gbtn.disabled = !configured;
    var authCard = el("authCard");
    var acctCard = el("acctCard");
    if (authCard) authCard.hidden = !!portalUser;
    if (acctCard) acctCard.hidden = !portalUser;
    if (portalUser) {
      var em = el("acctEmail"); if (em) em.textContent = portalUser.email || "";
      var nm = el("acctName"); if (nm) nm.textContent = portalUser.displayName || portalUser.email || "";
      var st = el("acctSub"); if (st) st.textContent = subStatusText();
      var badge = el("acctSubBadge");
      if (badge) {
        badge.className = "sub-badge " + (isSubscribed() ? "on" : "off");
        badge.textContent = portalIsAdmin ? pt("subAdmin") : (isSubscribed() ? pt("subActive") : (portalSub && portalSub.subscriptionStatus === "active" ? pt("subExpired") : pt("subNone")));
      }
    }
    var wa = el("subWaBtn");
    if (wa) wa.href = waSubscribeUrl();
    var wa2 = el("subWaBtn2");
    if (wa2) wa2.href = waSubscribeUrl();
    var fullAccess = isSubscribed();
    ["subWaBtn", "subWaBtn2"].forEach(function (id) { var b = el(id); if (b) b.hidden = fullAccess; });
    Array.prototype.forEach.call(document.querySelectorAll("[data-pi='subWaNote'], [data-pi='subPriceTbd']"), function (n) { n.hidden = fullAccess; });
  }

  /* ---------- عرض الملفات ---------- */
  function fileMatches(f) {
    if (fBranch !== "all" && f.branch !== fBranch) return false;
    if (fType !== "all" && f.type !== fType) return false;
    if (fQuery) {
      var hay = [f.title, f.titleEn, f.subject, f.subjectEn, f.court, f.courtEn].join(" ");
      if (hay.toLowerCase().indexOf(fQuery.toLowerCase()) === -1) return false;
    }
    return true;
  }
  function fileTitle(f) { return plang() === "en" ? (f.titleEn || f.title) : f.title; }
  function fileSubject(f) { return plang() === "en" ? (f.subjectEn || f.subject) : f.subject; }
  function fileCourt(f) { return plang() === "en" ? (f.courtEn || f.court) : f.court; }
  function filePreview(f) { return plang() === "en" ? (f.previewEn || f.preview) : f.preview; }

  function cardHtml(f) {
    var subscribed = isSubscribed();
    var title = esc(fileTitle(f));
    var meta = esc(fileSubject(f)) + (f.court ? " — " + esc(fileCourt(f)) : "");
    var preview = filePreview(f);
    var previewBtn = preview
      ? '<button type="button" class="btn btn-outline-navy" data-portal-preview="' + esc(f.id) + '">' + esc(pt("previewShow")) + "</button>"
      : "";
    var fullBtn = subscribed
      ? '<button type="button" class="btn btn-navy" data-portal-full="' + esc(f.id) + '">' + esc(pt("fullBtn")) + "</button>"
      : '<button type="button" class="btn btn-outline-navy" data-portal-locked="' + esc(f.id) + '">' + esc(pt("fullBtn")) + "</button>";
    return '<article class="lib-card" data-portal-file="' + esc(f.id) + '">' +
      '<div class="lib-top">' +
        '<span class="lib-badge cat">' + esc(branchName(f.branch)) + "</span>" +
        '<span class="lib-badge free">' + esc(typeName(f.type)) + "</span>" +
      "</div>" +
      "<h3>" + title + "</h3>" +
      '<div class="lib-meta">' + meta + "</div>" +
      (preview ? '<div class="portal-preview" data-portal-preview-text="' + esc(f.id) + '" hidden><p>' + esc(preview) + "</p></div>" : "") +
      '<div class="lib-actions">' + previewBtn + fullBtn + "</div>" +
      "</article>";
  }

  function renderFiles() {
    var grid = el("portalGrid");
    var empty = el("portalEmpty");
    var latest = el("latestGrid");
    var latestEmpty = el("latestEmpty");
    if (!grid) return;
    var list = portalFiles.filter(fileMatches);
    grid.innerHTML = "";
    list.forEach(function (f) {
      var tmp = document.createElement("div");
      tmp.innerHTML = cardHtml(f);
      grid.appendChild(tmp.firstChild);
    });
    if (empty) {
      empty.classList.toggle("show", portalFiles.length === 0 || list.length === 0);
      var et = empty.querySelector("[data-pi='comingSoonFiles']");
      if (et) et.textContent = pt(portalFiles.length === 0 ? "comingSoonFiles" : "gridEmpty");
      var ex = empty.querySelector("[data-pi='comingSoonFilesText']");
      if (ex) ex.textContent = pt(portalFiles.length === 0 ? "comingSoonFilesText" : "gridEmpty");
    }
    if (latest) {
      latest.innerHTML = "";
      var top = portalFiles.slice(0, 3);
      top.forEach(function (f) {
        var tmp = document.createElement("div");
        tmp.innerHTML = cardHtml(f);
        latest.appendChild(tmp.firstChild);
      });
      if (latestEmpty) latestEmpty.classList.toggle("show", top.length === 0);
    }
    bindCardButtons();
  }

  function bindCardButtons() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-portal-preview]"), function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-portal-preview");
        var card = btn.closest("article");
        var box = card ? card.querySelector('[data-portal-preview-text="' + id + '"]') : null;
        if (!box) return;
        var open = box.hidden;
        box.hidden = !open;
        btn.textContent = open ? pt("previewHide") : pt("previewShow");
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-portal-locked]"), function (btn) {
      btn.addEventListener("click", function () {
        var note = el("portalLocked");
        if (note) {
          note.hidden = false;
          note.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        var acct = el("acctCard");
        if (acct && !portalUser) {
          var auth = el("authCard");
          if (auth) auth.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-portal-full]"), function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-portal-full");
        var f = null;
        for (var i = 0; i < portalFiles.length; i++) if (portalFiles[i].id === id) f = portalFiles[i];
        if (!f || !f.storagePath) return;
        if (!storage) return;
        btn.disabled = true;
        storage.ref(f.storagePath).getDownloadURL().then(function (url) {
          window.open(url, "_blank", "noopener");
        }).catch(function () {
          var note = el("portalLocked");
          if (note) { note.hidden = false; note.textContent = pt("authErrorDefault"); }
        }).finally(function () { btn.disabled = false; });
      });
    });
  }

  function renderBranchChips() {
    var wrap = el("portalBranchChips");
    if (!wrap) return;
    wrap.innerHTML = "";
    PORTAL_BRANCHES.forEach(function (b) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.setAttribute("aria-pressed", fBranch === b.id ? "true" : "false");
      btn.textContent = plang() === "en" ? b.en : b.ar;
      btn.addEventListener("click", function () {
        fBranch = b.id;
        renderBranchChips();
        renderFiles();
      });
      wrap.appendChild(btn);
    });
  }
  function renderTypeOptions() {
    var sel = el("portalTypeSel");
    if (!sel) return;
    var cur = sel.value || "all";
    sel.innerHTML = "";
    PORTAL_TYPES.forEach(function (t) {
      var opt = document.createElement("option");
      opt.value = t.id;
      opt.textContent = plang() === "en" ? t.en : t.ar;
      sel.appendChild(opt);
    });
    sel.value = cur;
  }

  /* ---------- تحميل الملفات ---------- */
  function loadFiles() {
    portalFiles = LOCAL_PORTAL_FILES.slice();
    if (!fbReady || !db) { renderFiles(); return; }
    db.collection("portalFiles").orderBy("createdAt", "desc").limit(100).get()
      .then(function (snap) {
        var list = [];
        snap.forEach(function (doc) {
          var d = doc.data() || {};
          list.push({
            id: doc.id,
            title: d.title || "", titleEn: d.titleEn || "",
            branch: d.branch || "unclassified", type: d.type || "memo",
            subject: d.subject || "", subjectEn: d.subjectEn || "",
            court: d.court || "", courtEn: d.courtEn || "",
            preview: d.preview || "", previewEn: d.previewEn || "",
            storagePath: d.storagePath || ""
          });
        });
        portalFiles = list;
        renderFiles();
      })
      .catch(function () { renderFiles(); });
  }

  /* ---------- Firebase ---------- */
  function authErrMessage(code) {
    var map = {
      "auth/email-already-in-use": "errEmailInUse",
      "auth/weak-password": "errWeakPass",
      "auth/invalid-email": "errInvalidEmail",
      "auth/wrong-password": "errWrongPass",
      "auth/user-not-found": "errUserNotFound",
      "auth/popup-closed-by-user": "errPopupClosed",
      "auth/too-many-requests": "errTooMany"
    };
    return pt(map[code] || "authErrorDefault");
  }
  function showAuthError(msg) {
    var box = el("authError");
    if (!box) return;
    box.textContent = msg;
    box.hidden = !msg;
  }
  function ensureUserDoc(user) {
    if (!db || !user) return;
    var ref = db.collection("users").doc(user.uid);
    ref.set({
      email: user.email || "",
      displayName: user.displayName || "",
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true }).catch(function () {});
    db.collection("admins").doc(user.uid).get().then(function (snap) {
      portalIsAdmin = snap.exists;
      renderAuth(); renderFiles();
    }).catch(function () {});
    if (subUnsub) subUnsub();
    subUnsub = ref.onSnapshot(function (snap) {
      portalSub = snap.exists ? snap.data() : null;
      renderAuth();
      renderFiles();
    }, function () {});
  }
  function initFirebase() {
    if (!window.QBK_FIREBASE_CONFIGURED) return;
    if (typeof firebase === "undefined" || !window.QBK_FIREBASE_CONFIG) return;
    try {
      if (!firebase.apps.length) firebase.initializeApp(window.QBK_FIREBASE_CONFIG);
      auth = firebase.auth();
      db = firebase.firestore();
      if (firebase.storage) storage = firebase.storage();
      fbReady = true;
      auth.onAuthStateChanged(function (user) {
        portalUser = user;
        if (user) ensureUserDoc(user);
        else { portalSub = null; portalIsAdmin = false; if (subUnsub) { subUnsub(); subUnsub = null; } }
        renderAuth();
        renderFiles();
      });
    } catch (e) { fbReady = false; }
  }

  /* ---------- ربط النماذج والأزرار ---------- */
  function setMode(mode) {
    authMode = mode;
    var login = el("authModeLogin");
    var reg = el("authModeRegister");
    if (login) login.setAttribute("aria-pressed", mode === "login" ? "true" : "false");
    if (reg) reg.setAttribute("aria-pressed", mode === "register" ? "true" : "false");
    var nameWrap = el("authNameWrap");
    if (nameWrap) nameWrap.style.display = mode === "register" ? "" : "none";
    var submit = el("authSubmit");
    if (submit) submit.textContent = pt(mode === "register" ? "authRegisterBtn" : "authLoginBtn");
  }
  function bindAuth() {
    var login = el("authModeLogin");
    var reg = el("authModeRegister");
    if (login) login.addEventListener("click", function () { setMode("login"); showAuthError(""); });
    if (reg) reg.addEventListener("click", function () { setMode("register"); showAuthError(""); });
    var form = el("authForm");
    if (form) form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!auth) return;
      showAuthError("");
      var email = (el("authEmail") || {}).value || "";
      var pass = (el("authPass") || {}).value || "";
      email = email.trim();
      if (!email || !pass) { showAuthError(pt("authErrorDefault")); return; }
      var submit = el("authSubmit");
      if (submit) submit.disabled = true;
      var done = function () { if (submit) submit.disabled = false; };
      if (authMode === "register") {
        var name = ((el("authName") || {}).value || "").trim();
        auth.createUserWithEmailAndPassword(email, pass)
          .then(function (cred) {
            if (name && cred.user) return cred.user.updateProfile({ displayName: name });
            return null;
          })
          .then(done)
          .catch(function (err) { done(); showAuthError(authErrMessage(err && err.code)); });
      } else {
        auth.signInWithEmailAndPassword(email, pass)
          .then(done)
          .catch(function (err) { done(); showAuthError(authErrMessage(err && err.code)); });
      }
    });
    var gbtn = el("authGoogle");
    if (gbtn) gbtn.addEventListener("click", function () {
      if (!auth) return;
      showAuthError("");
      var provider = new firebase.auth.GoogleAuthProvider();
      auth.signInWithPopup(provider).catch(function (err) {
        showAuthError(authErrMessage(err && err.code));
      });
    });
    var reset = el("authReset");
    if (reset) reset.addEventListener("click", function (ev) {
      ev.preventDefault();
      if (!auth) return;
      var email = ((el("authEmail") || {}).value || "").trim();
      if (!email) { showAuthError(pt("errInvalidEmail")); return; }
      auth.sendPasswordResetEmail(email)
        .then(function () { showAuthError(""); var ok = el("authResetOk"); if (ok) ok.hidden = false; })
        .catch(function (err) { showAuthError(authErrMessage(err && err.code)); });
    });
    var logout = el("acctLogout");
    if (logout) logout.addEventListener("click", function () {
      if (auth) auth.signOut();
    });
  }
  function bindTools() {
    var search = el("portalSearch");
    if (search) search.addEventListener("input", function () {
      fQuery = search.value.trim();
      renderFiles();
    });
    var sel = el("portalTypeSel");
    if (sel) sel.addEventListener("change", function () {
      fType = sel.value;
      renderFiles();
    });
  }

  function renderPortal() {
    applyPortalI18n();
    renderBranchChips();
    renderTypeOptions();
    renderAuth();
    renderFiles();
  }
  window.renderPortal = renderPortal;

  bindAuth();
  bindTools();
  setMode(window.location.hash === "#register" ? "register" : "login");
  if (window.location.hash === "#register" || window.location.hash === "#login") {
    var authCardEl = el("authCard");
    if (authCardEl) setTimeout(function () { authCardEl.scrollIntoView({ behavior: "smooth", block: "center" }); }, 60);
  }
  initFirebase();
  loadFiles();
  renderPortal();
})();
