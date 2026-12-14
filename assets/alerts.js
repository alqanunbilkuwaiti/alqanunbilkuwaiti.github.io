/* ============================================================
   تنبيهات تشريعية — اشتراك بريدي | Legislative alerts signup
   القانون بالكويتي
   ------------------------------------------------------------
   يحفظ البريد في Firestore مجموعة alerts_subscribers عبر
   assets/firebase-config.js الموجود (مشروع qanun-bilkuwaiti).
   معرّف المستند = بصمة SHA-256 للبريد المُطبَّع، فلا يتكرر
   الاشتراك لنفس البريد، ولا يُكشف البريد في المعرّف.
   يتطلب قبل التشغيل:
   1) نشر قواعد alerts-rules.md في Firestore (إنشاء للزائر فقط).
   2) خدمة إرسال فعلية — هذا الملف يسجّل الاشتراك فقط ولا يرسل
      أي بريد. راجع alerts-rules.md لحدود الإرسال وآليته.
   يعتمد على Firebase compat SDK (app + firestore) مثل portal.html.
   ============================================================ */
(function () {
  "use strict";
  var root = document.getElementById("legislativeAlerts");
  if (!root) return;

  var T = {
    ar: {
      title: "تنبيهات التعديلات التشريعية",
      desc: "اشترك ببريدك ليصلك تنبيه عند صدور تعديل تشريعي مهم في القانون الكويتي — بلا إزعاج، وبلا مشاركة بريدك مع أي طرف ثالث.",
      topicsLabel: "مجالات تهمّك (اختياري):",
      topicGeneral: "كل التعديلات المهمة",
      topicLabour: "قانون العمل",
      topicPersonal: "الأحوال الشخصية",
      topicCriminal: "القانون الجزائي",
      topicCivil: "المدني والعقود",
      topicRent: "الإيجارات",
      topicTraffic: "المرور",
      topicConsumer: "حماية المستهلك",
      emailLabel: "البريد الإلكتروني",
      emailPh: "name@example.com",
      subscribe: "اشترك في التنبيهات",
      note: "باشتراكك توافق على حفظ بريدك لغرض التنبيهات فقط. يمكنك طلب إلغاء الاشتراك في أي وقت بالتواصل معنا. المحتوى توعية عامة وليس استشارة قانونية.",
      invalid: "اكتب بريدًا إلكترونيًا صحيحًا.",
      sending: "جارٍ تسجيل اشتراكك…",
      done: "تم تسجيل اشتراكك بنجاح. شكرًا لثقتك بـ«القانون بالكويتي».",
      already: "هذا البريد مسجّل من قبل في التنبيهات — اشتراكك قائم ولا حاجة لإعادة التسجيل.",
      unavailable: "خدمة الاشتراك غير متاحة الآن، حاول بعد قليل.",
      tooFast: "انتظر قليلًا ثم حاول مرة أخرى."
    },
    en: {
      title: "Legislative Amendment Alerts",
      desc: "Subscribe with your email to be notified when an important amendment to Kuwaiti law is issued — no spam, and your email is never shared with third parties.",
      topicsLabel: "Areas of interest (optional):",
      topicGeneral: "All important amendments",
      topicLabour: "Labour Law",
      topicPersonal: "Personal Status",
      topicCriminal: "Criminal Law",
      topicCivil: "Civil & Contracts",
      topicRent: "Rentals",
      topicTraffic: "Traffic",
      topicConsumer: "Consumer Protection",
      emailLabel: "Email address",
      emailPh: "name@example.com",
      subscribe: "Subscribe to alerts",
      note: "By subscribing you agree to your email being stored for alerts only. You may ask to unsubscribe at any time by contacting us. Content is general awareness, not legal advice.",
      invalid: "Please enter a valid email address.",
      sending: "Registering your subscription…",
      done: "You are subscribed successfully. Thank you for trusting Alqanun Balkuwaiti.",
      already: "This email is already subscribed to alerts — no need to register again.",
      unavailable: "The subscription service is unavailable right now; please try again shortly.",
      tooFast: "Please wait a moment and try again."
    }
  };
  function lang() { return document.documentElement.lang === "en" ? "en" : "ar"; }
  function t(k) { return T[lang()][k]; }

  var form = root.querySelector("[data-alerts-form]");
  var emailInput = root.querySelector("[data-alerts-email]");
  var statusEl = root.querySelector("[data-alerts-status]");
  var submitBtn = root.querySelector("[data-alerts-submit]");
  var honeypot = root.querySelector("[data-alerts-hp]");
  if (!form || !emailInput || !statusEl) return;

  function applyTexts() {
    Array.prototype.forEach.call(root.querySelectorAll("[data-alerts-i18n]"), function (el) {
      var k = el.getAttribute("data-alerts-i18n");
      if (T[lang()][k] != null) el.textContent = T[lang()][k];
    });
    emailInput.setAttribute("placeholder", t("emailPh"));
    emailInput.setAttribute("aria-label", t("emailLabel"));
  }
  applyTexts();
  /* يتبع تبديل لغة الموقع (site.js يغيّر lang على <html>) */
  if (window.MutationObserver) {
    new MutationObserver(applyTexts).observe(document.documentElement, {
      attributes: true, attributeFilter: ["lang"]
    });
  }

  function setStatus(msg, ok) {
    statusEl.textContent = msg || "";
    statusEl.className = "alerts-status" + (msg ? (ok ? " is-ok" : " is-err") : "");
  }

  function normalizeEmail(s) { return String(s || "").trim().toLowerCase(); }
  function validEmail(s) {
    return s.length >= 5 && s.length <= 254 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
  }
  function hashEmail(email) {
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode("qbk-alerts:" + email))
      .then(function (buf) {
        return Array.from(new Uint8Array(buf))
          .map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
      });
  }
  function selectedTopics() {
    var out = [];
    Array.prototype.forEach.call(
      root.querySelectorAll("[data-alerts-topic]:checked"),
      function (c) { out.push(c.value); }
    );
    return out.length ? out.slice(0, 8) : ["general"];
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    /* حقل مصيدة للروبوتات: إن مُلئ نتظاهر بالنجاح دون حفظ */
    if (honeypot && honeypot.value) { setStatus(t("done"), true); return; }

    var email = normalizeEmail(emailInput.value);
    if (!validEmail(email)) { setStatus(t("invalid"), false); emailInput.focus(); return; }

    var last = 0;
    try { last = +localStorage.getItem("qbkAlertsLast") || 0; } catch (e) {}
    if (Date.now() - last < 60000) { setStatus(t("tooFast"), false); return; }

    if (!window.firebase || !window.QBK_FIREBASE_CONFIG) {
      setStatus(t("unavailable"), false); return;
    }
    if (!firebase.apps.length) firebase.initializeApp(window.QBK_FIREBASE_CONFIG);
    var db = firebase.firestore();

    submitBtn.disabled = true;
    setStatus(t("sending"), true);

    hashEmail(email).then(function (id) {
      return db.collection("alerts_subscribers").doc(id).set({
        email: email,
        lang: lang(),
        topics: selectedTopics(),
        status: "subscribed",
        consent: true,
        source: "website-alerts",
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
    }).then(function () {
      try { localStorage.setItem("qbkAlertsLast", String(Date.now())); } catch (e) {}
      emailInput.value = "";
      setStatus(t("done"), true);
    }).catch(function (err) {
      /* القواعد تسمح بالإنشاء فقط: إعادة اشتراك نفس البريد = محاولة
         تعديل مستند قائم فتُرفض. ملحوظة صادقة: الرفض نفسه يحدث إن
         لم تُنشر القواعد بعد — لذلك لا يُفعَّل القسم قبل نشرها
         واختبار اشتراك تجريبي (راجع alerts-rules.md). */
      if (err && err.code === "permission-denied") setStatus(t("already"), true);
      else setStatus(t("unavailable"), false);
    }).then(function () { submitBtn.disabled = false; });
  });
})();
