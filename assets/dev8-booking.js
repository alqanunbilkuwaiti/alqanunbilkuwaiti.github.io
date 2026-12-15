/* ============================================================
   القانون بالكويتي — حجز استشارة (dev8)
   وحدة مستقلة تُحقن في صفحة الاستشارة، وتُربط مع
   dev8-booking.css. لا تعدّل site.js ولا أي صفحة قائمة.

   طريقة الربط (يضيفها المسؤول عن الدمج):
     <link rel="stylesheet" href="assets/dev8-booking.css?v=20261215a" />
     ... في الموضع المطلوب داخل صفحة الاستشارة (اختياري):
     <div id="dev8Booking"></div>
     ... وقبل إغلاق </body> بعد site.js:
     <script src="assets/dev8-booking.js?v=20261215a" defer></script>
   إن لم يوجد #dev8Booking تُحقن الوحدة تلقائيًا قبل تنبيه
   أسفل قسم الاستشارة، أو في نهاية <main> عند غيابه.

   اللغة: تتبع آلية الموقع الحالية — localStorage مفتاح
   "qbk-lang" وزر #langToggle الذي يبدّل lang/dir على <html>،
   وتُعاد كتابة نصوص الوحدة عند التبديل دون فقدان ما كتبه الزائر.
   الإرسال: يفتح واتساب برسالة جاهزة؛ لا دفع ولا تأكيد موعد
   داخل الموقع، والتأكيد يتم بالتواصل بعد استلام الطلب.
   ============================================================ */
(function () {
  "use strict";

  var WA_NUMBER = "96551795131";

  var TOPICS = [
    { v: "labour",    ar: "قانون العمل",            en: "Labour law" },
    { v: "personal",  ar: "الأحوال الشخصية والأسرة", en: "Personal status & family" },
    { v: "criminal",  ar: "القانون الجزائي",        en: "Criminal law" },
    { v: "civil",     ar: "القانون المدني والعقود",  en: "Civil law & contracts" },
    { v: "rent",      ar: "الإيجارات",              en: "Rentals" },
    { v: "commercial",ar: "القانون التجاري والشركات",en: "Commercial law & companies" },
    { v: "traffic",   ar: "قانون المرور",           en: "Traffic law" },
    { v: "consumer",  ar: "حماية المستهلك",         en: "Consumer protection" },
    { v: "other",     ar: "موضوع آخر / غير متأكد",  en: "Another topic / not sure" }
  ];

  var PERIODS = [
    { v: "morning",   ar: "صباحًا", en: "Morning" },
    { v: "afternoon", ar: "ظهرًا / عصرًا", en: "Afternoon" },
    { v: "evening",   ar: "مساءً", en: "Evening" },
    { v: "any",       ar: "أي وقت يناسبكم", en: "Any time that suits you" }
  ];

  var STR = {
    ar: {
      title: "احجز موعد استشارتك",
      lead: "عبّئ بياناتك واختر اليوم والوقت المفضلين لديك، وسيُجهَّز طلبك في رسالة واتساب جاهزة تراجعها ثم ترسلها بنفسك.",
      name: "الاسم الكامل", namePh: "اكتب اسمك الكامل",
      phone: "رقم الهاتف (واتساب)", phonePh: "5xxxxxxx",
      topic: "موضوع الاستشارة", topicPh: "— اختر الموضوع —",
      day: "اليوم المفضل", dayHint: "اختر يومًا يناسبك، وسنؤكد الموعد معك بعد استلام الطلب.",
      period: "الوقت المفضل", periodPh: "— اختر الوقت —",
      summary: "ملخص الموضوع",
      summaryPh: "اشرح موضوعك باختصار: شنو صار؟ ومتى؟ وشنو تبي تعرف بالضبط؟",
      submit: "إرسال طلب الحجز عبر واتساب",
      note: "إرسال الطلب لا يؤكد الموعد؛ سنراجع طلبك ونتواصل معك لتأكيد اليوم والوقت. لا تشارك بيانات حساسة لا لزوم لها في الرسالة الأولى.",
      errHead: "فضلًا أكمل الحقول التالية:",
      errName: "الاسم الكامل", errPhone: "رقم هاتف صحيح", errTopic: "موضوع الاستشارة",
      errDay: "اليوم المفضل (اليوم أو بعده)", errPeriod: "الوقت المفضل", errSummary: "ملخص الموضوع",
      msgHead: "مرحبًا، أرغب بحجز موعد استشارة قانونية.",
      msgName: "الاسم", msgPhone: "رقم الهاتف", msgTopic: "الموضوع",
      msgDay: "اليوم المفضل", msgPeriod: "الوقت المفضل", msgSummary: "ملخص الموضوع"
    },
    en: {
      title: "Book your consultation",
      lead: "Fill in your details and choose your preferred day and time. Your request will be prepared as a ready WhatsApp message for you to review and send yourself.",
      name: "Full name", namePh: "Write your full name",
      phone: "Phone number (WhatsApp)", phonePh: "e.g. 5xxxxxxx",
      topic: "Consultation topic", topicPh: "— Choose a topic —",
      day: "Preferred day", dayHint: "Pick a day that suits you; we will confirm the appointment with you after receiving your request.",
      period: "Preferred time", periodPh: "— Choose a time —",
      summary: "Summary of your matter",
      summaryPh: "Briefly explain your matter: what happened? When? And what exactly do you want to know?",
      submit: "Send the booking request via WhatsApp",
      note: "Sending the request does not confirm the appointment; we will review it and contact you to confirm the day and time. Do not share sensitive details that are not needed in the first message.",
      errHead: "Please complete the following fields:",
      errName: "Full name", errPhone: "A valid phone number", errTopic: "Consultation topic",
      errDay: "Preferred day (today or later)", errPeriod: "Preferred time", errSummary: "Summary of your matter",
      msgHead: "Hello, I would like to book a legal consultation.",
      msgName: "Name", msgPhone: "Phone number", msgTopic: "Topic",
      msgDay: "Preferred day", msgPeriod: "Preferred time", msgSummary: "Summary of the matter"
    }
  };

  var WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>';

  function lang() {
    var saved = null;
    try { saved = window.localStorage.getItem("qbk-lang"); } catch (e) {}
    if (saved === "en" || saved === "ar") return saved;
    return (document.documentElement.getAttribute("lang") || "ar").indexOf("en") === 0 ? "en" : "ar";
  }
  function todayISO() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }
  function prettyDay(iso, lng) {
    var p = iso.split("-");
    if (p.length !== 3) return iso;
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    try {
      return d.toLocaleDateString(lng === "en" ? "en-GB" : "ar-KW",
        { weekday: "long", day: "numeric", month: "long", year: "numeric" }) + " (" + iso + ")";
    } catch (e) { return iso; }
  }

  function mount(host) {
    if (!host || host.querySelector(".dev8-booking")) return null;
    var root = document.createElement("section");
    root.className = "dev8-booking";
    root.setAttribute("aria-labelledby", "dev8BookingTitle");
    root.innerHTML =
      '<h2 id="dev8BookingTitle"></h2>' +
      '<p class="d8-lead"></p>' +
      '<form novalidate>' +
        '<div class="d8-grid">' +
          '<div class="d8-field"><label for="d8Name"></label>' +
            '<input id="d8Name" name="name" type="text" autocomplete="name" required /></div>' +
          '<div class="d8-field"><label for="d8Phone"></label>' +
            '<input id="d8Phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" dir="ltr" required /></div>' +
          '<div class="d8-field d8-full"><label for="d8Topic"></label>' +
            '<select id="d8Topic" name="topic" required></select></div>' +
          '<div class="d8-field"><label for="d8Day"></label>' +
            '<input id="d8Day" name="day" type="date" required />' +
            '<span class="d8-hint" id="d8DayHint"></span></div>' +
          '<div class="d8-field"><label for="d8Period"></label>' +
            '<select id="d8Period" name="period" required></select></div>' +
          '<div class="d8-field d8-full"><label for="d8Summary"></label>' +
            '<textarea id="d8Summary" name="summary" maxlength="1500" required></textarea></div>' +
        '</div>' +
        '<div class="d8-error" role="alert"></div>' +
        '<div class="d8-actions"><button type="submit" class="d8-submit">' + WA_ICON + '<span></span></button></div>' +
        '<p class="d8-note"></p>' +
      '</form>';
    host.appendChild(root);

    var els = {
      title: root.querySelector("h2"), lead: root.querySelector(".d8-lead"),
      form: root.querySelector("form"), error: root.querySelector(".d8-error"),
      name: root.querySelector("#d8Name"), phone: root.querySelector("#d8Phone"),
      topic: root.querySelector("#d8Topic"), day: root.querySelector("#d8Day"),
      dayHint: root.querySelector("#d8DayHint"), period: root.querySelector("#d8Period"),
      summary: root.querySelector("#d8Summary"),
      submitLabel: root.querySelector(".d8-submit span"), note: root.querySelector(".d8-note"),
      labels: root.querySelectorAll("label")
    };
    els.day.min = todayISO();
    els.day.setAttribute("aria-describedby", "d8DayHint");

    function fillSelect(sel, items, placeholder, lng) {
      var current = sel.value;
      sel.innerHTML = "";
      var ph = document.createElement("option");
      ph.value = ""; ph.textContent = placeholder;
      sel.appendChild(ph);
      items.forEach(function (it) {
        var o = document.createElement("option");
        o.value = it.v; o.textContent = it[lng];
        sel.appendChild(o);
      });
      sel.value = current;
    }

    function render() {
      var lng = lang(), t = STR[lng];
      root.dir = lng === "en" ? "ltr" : "rtl";
      els.title.textContent = t.title;
      els.lead.textContent = t.lead;
      var keys = ["name", "phone", "topic", "day", "period", "summary"];
      keys.forEach(function (k, i) {
        els.labels[i].innerHTML = "";
        els.labels[i].appendChild(document.createTextNode(t[k] + " "));
        var req = document.createElement("span");
        req.className = "d8-req"; req.setAttribute("aria-hidden", "true"); req.textContent = "*";
        els.labels[i].appendChild(req);
      });
      els.name.placeholder = t.namePh;
      els.phone.placeholder = t.phonePh;
      els.phone.style.textAlign = lng === "en" ? "left" : "right";
      els.summary.placeholder = t.summaryPh;
      els.dayHint.textContent = t.dayHint;
      fillSelect(els.topic, TOPICS, t.topicPh, lng);
      fillSelect(els.period, PERIODS, t.periodPh, lng);
      els.submitLabel.textContent = t.submit;
      els.note.textContent = t.note;
      if (els.error.classList.contains("d8-show")) validate(false);
    }

    function validate(focus) {
      var t = STR[lang()], bad = [], first = null;
      function check(el, ok, label) {
        el.setAttribute("aria-invalid", ok ? "false" : "true");
        if (!ok) { bad.push(label); if (!first) first = el; }
      }
      check(els.name, els.name.value.trim().length >= 2, t.errName);
      check(els.phone, /^[+\d][\d\s-]{6,17}$/.test(els.phone.value.trim()), t.errPhone);
      check(els.topic, !!els.topic.value, t.errTopic);
      check(els.day, !!els.day.value && els.day.value >= todayISO(), t.errDay);
      check(els.period, !!els.period.value, t.errPeriod);
      check(els.summary, els.summary.value.trim().length >= 10, t.errSummary);
      if (bad.length) {
        els.error.textContent = t.errHead + " " + bad.join("، ");
        els.error.classList.add("d8-show");
        if (focus && first) first.focus();
        return false;
      }
      els.error.textContent = "";
      els.error.classList.remove("d8-show");
      return true;
    }

    els.form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!validate(true)) return;
      var lng = lang(), t = STR[lng];
      var topic = TOPICS.filter(function (x) { return x.v === els.topic.value; })[0];
      var period = PERIODS.filter(function (x) { return x.v === els.period.value; })[0];
      var lines = [
        t.msgHead, "",
        t.msgName + ": " + els.name.value.trim(),
        t.msgPhone + ": " + els.phone.value.trim(),
        t.msgTopic + ": " + (topic ? topic[lng] : els.topic.value),
        t.msgDay + ": " + prettyDay(els.day.value, lng),
        t.msgPeriod + ": " + (period ? period[lng] : els.period.value),
        t.msgSummary + ": " + els.summary.value.trim()
      ];
      window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lines.join("\n")),
        "_blank", "noopener");
    });
    ["input", "change"].forEach(function (evt) {
      els.form.addEventListener(evt, function () {
        if (els.error.classList.contains("d8-show")) validate(false);
      });
    });

    render();
    var toggle = document.getElementById("langToggle");
    if (toggle) toggle.addEventListener("click", function () { setTimeout(render, 0); });
    return root;
  }

  function autoMount() {
    var host = document.getElementById("dev8Booking") ||
      document.querySelector("[data-dev8-booking]");
    if (host) { mount(host); return; }
    var disclaimer = document.querySelector("#consult .disclaimer");
    if (disclaimer && disclaimer.parentNode) {
      host = document.createElement("div");
      disclaimer.parentNode.insertBefore(host, disclaimer);
      mount(host);
      return;
    }
    var main = document.querySelector("main");
    if (main) { host = document.createElement("div"); main.appendChild(host); mount(host); }
  }

  window.QBKBooking = { mount: mount };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", autoMount);
  } else { autoMount(); }
})();
