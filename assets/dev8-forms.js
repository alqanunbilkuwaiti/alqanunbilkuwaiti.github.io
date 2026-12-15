/* ============================================================
   القانون بالكويتي — مولّد الصيغ العامة (dev8)
   ------------------------------------------------------------
   وحدة مستقلة لصفحة الأدوات: يكفي ربط هذا الملف وملف
   assets/dev8-forms.css في tools.html، وستُحقن الوحدة داخل
   شبكة الأدوات (.tools) كبطاقة عريضة، أو داخل عنصر جاهز
   بمعرّف dev8Forms إن وُجد.
   صيغ عامة: إنذار / مطالبة / إقرار. البيانات التي يدخلها
   الزائر تبقى في متصفحه فقط: لا تُرسل لأي خادم ولا تُحفظ.
   واجهة عربي/إنجليزي حسب لغة الموقع، والصيغة بالعربية.
   النماذج عامة ولا تغني عن مراجعة محامٍ.
   ============================================================ */
(function () {
  "use strict";
  if (document.querySelector(".dev8-forms")) return;

  var T = {
    ar: {
      title: "مولّد الصيغ القانونية العامة",
      desc: "اختر نوع الصيغة وعبّئ البيانات، وستظهر لك معاينة جاهزة للنسخ أو الطباعة: إنذار، أو مطالبة بسداد مبلغ، أو إقرار.",
      privacy: "بياناتك تبقى على جهازك ولا تُرسل إلينا ولا تُحفظ؛ تُمسح بمجرد مغادرة الصفحة.",
      disclaimer: "تنبيه: هذه نماذج عامة للتوعية والمساعدة على الصياغة، ولا تغني عن مراجعة محامٍ قبل استخدامها، لأن لكل حالة ظروفها وشروطها الخاصة.",
      previewTitle: "المعاينة",
      copy: "نسخ الصيغة",
      copied: "تم نسخ الصيغة.",
      copyFail: "تعذّر النسخ التلقائي — حدّد نص المعاينة وانسخه يدويًا.",
      print: "طباعة",
      clear: "مسح البيانات",
      cleared: "تم مسح البيانات المدخلة.",
      missing: "أكمل الحقول المعلّمة بـ * لتظهر الصيغة كاملة؛ الفراغات تظهر في المعاينة كنقاط.",
      optional: "(اختياري)",
      printNote: "نموذج عام من «القانون بالكويتي» — يُنصح بمراجعة محامٍ قبل الاستخدام.",
      trialEnd: "شكرًا لاستخدامك مولّد الصيغ. توليد صيغ إضافية متاح للمشتركين، ويمكنك مراسلتنا واتساب لطلب صياغة مطابقة لحالتك وأوراقك.",
      wa: "راسلنا واتساب",
      waMsg: "مرحبًا، أرغب في طلب صياغة قانونية مطابقة لحالتي."
    },
    en: {
      title: "General Legal Forms Generator",
      desc: "Choose a form type and fill in the details to get a preview ready to copy or print: a formal notice, a payment demand, or an acknowledgment. The generated form itself is in Arabic.",
      privacy: "Your details stay on your device; they are not sent to us or stored, and are cleared when you leave the page.",
      disclaimer: "Note: these are general templates for awareness and drafting help; they do not replace review by a lawyer before use, as every case has its own circumstances and conditions.",
      previewTitle: "Preview",
      copy: "Copy the form",
      copied: "The form has been copied.",
      copyFail: "Automatic copying failed — select the preview text and copy it manually.",
      print: "Print",
      clear: "Clear details",
      cleared: "The entered details have been cleared.",
      missing: "Complete the fields marked * for the full form; blanks appear as dotted lines in the preview.",
      optional: "(optional)",
      printNote: "نموذج عام من «القانون بالكويتي» — يُنصح بمراجعة محامٍ قبل الاستخدام.",
      trialEnd: "Thank you for using the forms generator. Generating additional forms is available to subscribers; you can also message us on WhatsApp to request drafting tailored to your case and documents.",
      wa: "Message us on WhatsApp",
      waMsg: "Hello, I would like to request legal drafting tailored to my case."
    }
  };

  /* تعريف الحقول لكل صيغة */
  function F(id, ar, en, opts) {
    opts = opts || {};
    return { id: id, label: { ar: ar, en: en }, type: opts.type || "text",
             required: !!opts.required, full: !!opts.full,
             ph: { ar: opts.phAr || "", en: opts.phEn || "" } };
  }
  var TYPES = {
    notice: {
      label: { ar: "إنذار", en: "Formal notice" },
      fields: [
        F("from", "اسم المنذِر", "Sender's name (the one giving notice)", { required: true, phAr: "الاسم الكامل", phEn: "Full name" }),
        F("fromAddr", "عنوان المنذِر", "Sender's address", { phAr: "المنطقة / العنوان", phEn: "Area / address" }),
        F("to", "اسم المنذَر إليه", "Recipient's name", { required: true, phAr: "الاسم الكامل", phEn: "Full name" }),
        F("toAddr", "عنوان المنذَر إليه", "Recipient's address", { phAr: "المنطقة / العنوان", phEn: "Area / address" }),
        F("subject", "المطلوب تنفيذه", "What must be done", { required: true, full: true, type: "textarea",
          phAr: "مثال: سداد الأجرة المتأخرة عن الشقة المؤجرة، أو تنفيذ ما تم الاتفاق عليه في العقد المؤرخ…",
          phEn: "e.g. pay the overdue rent for the leased flat, or perform what was agreed in the contract dated…" }),
        F("amount", "المبلغ المطلوب (دينار كويتي)", "Amount demanded (Kuwaiti dinars)", { phAr: "مثال: 500", phEn: "e.g. 500" }),
        F("deadline", "مهلة التنفيذ (بالأيام من الاستلام)", "Deadline to comply (days from receipt)", { type: "number", phAr: "مثال: 15", phEn: "e.g. 15" }),
        F("date", "تاريخ الإنذار", "Date of the notice", { type: "date" }),
        F("city", "مكان التحرير", "Place of drafting", { phAr: "مثال: مدينة الكويت", phEn: "e.g. Kuwait City" })
      ]
    },
    claim: {
      label: { ar: "مطالبة بسداد مبلغ", en: "Payment demand" },
      fields: [
        F("from", "اسم المطالِب (الدائن)", "Claimant's name (creditor)", { required: true, phAr: "الاسم الكامل", phEn: "Full name" }),
        F("fromAddr", "عنوان المطالِب", "Claimant's address", { phAr: "المنطقة / العنوان", phEn: "Area / address" }),
        F("to", "اسم المطالَب (المدين)", "Debtor's name", { required: true, phAr: "الاسم الكامل", phEn: "Full name" }),
        F("toAddr", "عنوان المطالَب", "Debtor's address", { phAr: "المنطقة / العنوان", phEn: "Area / address" }),
        F("amount", "المبلغ المستحق (دينار كويتي)", "Amount due (Kuwaiti dinars)", { required: true, phAr: "مثال: 500", phEn: "e.g. 500" }),
        F("amountWords", "المبلغ كتابةً", "Amount in words", { phAr: "مثال: خمسمائة", phEn: "e.g. five hundred (in Arabic for the form)" }),
        F("reason", "سبب الاستحقاق", "Reason the amount is due", { required: true, full: true, type: "textarea",
          phAr: "مثال: قيمة بضاعة تم استلامها بتاريخ… ولم يُسدد ثمنها، أو أجرة متأخرة عن أشهر…",
          phEn: "e.g. the price of goods received on … and not yet paid, or overdue rent for the months of…" }),
        F("dueDate", "تاريخ حلول الاستحقاق", "Date the amount fell due", { type: "date" }),
        F("deadline", "مهلة السداد (بالأيام من الاستلام)", "Payment deadline (days from receipt)", { type: "number", phAr: "مثال: 15", phEn: "e.g. 15" }),
        F("payMethod", "وسيلة السداد المطلوبة", "Requested payment method", { phAr: "مثال: تحويل بنكي أو نقدًا مقابل إيصال", phEn: "e.g. bank transfer, or cash against a receipt" }),
        F("date", "تاريخ المطالبة", "Date of the demand", { type: "date" }),
        F("city", "مكان التحرير", "Place of drafting", { phAr: "مثال: مدينة الكويت", phEn: "e.g. Kuwait City" })
      ]
    },
    ack: {
      label: { ar: "إقرار", en: "Acknowledgment" },
      fields: [
        F("from", "اسم المقرّ", "Name of the person acknowledging", { required: true, phAr: "الاسم الكامل", phEn: "Full name" }),
        F("fromAddr", "عنوان المقرّ", "Address of the person acknowledging", { phAr: "المنطقة / العنوان", phEn: "Area / address" }),
        F("to", "اسم المقرّ له", "Name of the person in whose favour it is made", { phAr: "الاسم الكامل", phEn: "Full name" }),
        F("subject", "موضوع الإقرار", "Subject of the acknowledgment", { required: true, full: true, type: "textarea",
          phAr: "مثال: استلمت كامل مستحقاتي عن فترة عملي، أو استلمت المبلغ المذكور أدناه على سبيل…",
          phEn: "e.g. I have received all my entitlements for my period of work, or I received the amount stated below as…" }),
        F("amount", "المبلغ موضوع الإقرار (دينار كويتي)", "Amount covered by the acknowledgment (Kuwaiti dinars)", { phAr: "مثال: 500", phEn: "e.g. 500" }),
        F("amountWords", "المبلغ كتابةً", "Amount in words", { phAr: "مثال: خمسمائة", phEn: "e.g. five hundred (in Arabic for the form)" }),
        F("reason", "سبب الإقرار", "Reason for the acknowledgment", { full: true, type: "textarea",
          phAr: "مثال: وذلك مقابل إنهاء العلاقة التعاقدية بين الطرفين بالتراضي",
          phEn: "e.g. in return for ending the contractual relationship between the parties by mutual agreement" }),
        F("date", "تاريخ الإقرار", "Date of the acknowledgment", { type: "date" }),
        F("city", "مكان التحرير", "Place of drafting", { phAr: "مثال: مدينة الكويت", phEn: "e.g. Kuwait City" })
      ]
    }
  };
  var ORDER = ["notice", "claim", "ack"];

  function todayISO() {
    var d = new Date();
    var m = String(d.getMonth() + 1), day = String(d.getDate());
    if (m.length < 2) m = "0" + m;
    if (day.length < 2) day = "0" + day;
    return d.getFullYear() + "-" + m + "-" + day;
  }
  function blankValues(type) {
    var v = {};
    TYPES[type].fields.forEach(function (f) { v[f.id] = f.id === "date" ? todayISO() : ""; });
    return v;
  }
  var values = { notice: blankValues("notice"), claim: blankValues("claim"), ack: blankValues("ack") };
  var active = "notice";

  function currentLang() {
    if (document.documentElement.lang === "en") return "en";
    try {
      var s = window.localStorage.getItem("qbk-lang");
      if (s === "en" || s === "ar") return s;
    } catch (e) {}
    return "ar";
  }
  var lang = currentLang();

  var DOTS = "........................";
  function val(type, id) {
    var v = (values[type][id] || "").trim();
    return v;
  }
  function req(type, id) { return val(type, id) || DOTS; }
  function fmtDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
    return m ? m[3] + "/" + m[2] + "/" + m[1] : DOTS;
  }
  function amountText(type) {
    var a = val(type, "amount"), w = val(type, "amountWords");
    if (!a) return "";
    return a + " دينار كويتي" + (w ? " (" + w + " دينار كويتي)" : "");
  }

  /* بناء الصيغة العربية: أسطر {kind, text} للمعاينة والنسخ معًا */
  function buildLines(type) {
    var L = [];
    function title(t) { L.push({ kind: "title", text: t }); }
    function p(t) { L.push({ kind: "p", text: t }); }
    function sig(t) { L.push({ kind: "sig", text: t }); }
    function party(role, name, addr) {
      return role + ": " + name + (addr ? "، المقيم في: " + addr : "");
    }
    var date = fmtDate(val(type, "date")), city = val(type, "city");

    if (type === "notice") {
      title("إنذار رسمي");
      p(party("من السيد/السيدة", req(type, "from"), val(type, "fromAddr")));
      p(party("إلى السيد/السيدة", req(type, "to"), val(type, "toAddr")));
      p("الموضوع: إنذار بتنفيذ التزام");
      p("تحية طيبة وبعد،");
      var body = "أنذركم بموجب هذا الإنذار بضرورة " + req(type, "subject");
      var amt = amountText(type);
      if (amt) body += "، وسداد مبلغ قدره " + amt;
      var dl = val(type, "deadline");
      if (dl) body += "، وذلك خلال مهلة " + dl + " يومًا من تاريخ استلامكم هذا الإنذار";
      p(body + ".");
      p("وفي حال عدم التنفيذ خلال المهلة المذكورة، سأضطر لاتخاذ الإجراءات القانونية اللازمة لحفظ حقوقي، مع تحميلكم ما يترتب على ذلك من مصروفات وفقًا للقانون.");
      p("وقد أُعذر من أُنذر.");
      sig("المنذِر: " + req(type, "from"));
      sig("التوقيع: " + DOTS);
      sig("التاريخ: " + date + (city ? " — مكان التحرير: " + city : ""));
    } else if (type === "claim") {
      title("مطالبة بسداد مبلغ");
      p(party("من السيد/السيدة", req(type, "from"), val(type, "fromAddr")));
      p(party("إلى السيد/السيدة", req(type, "to"), val(type, "toAddr")));
      p("تحية طيبة وبعد،");
      var amt2 = amountText(type) || (DOTS + " دينار كويتي");
      var body2 = "أطالبكم بموجب هذه المطالبة بسداد مبلغ قدره " + amt2 +
        "، المستحق لي بذمتكم بسبب: " + req(type, "reason");
      var due = val(type, "dueDate");
      if (due) body2 += "، والذي حلّ أجل استحقاقه بتاريخ " + fmtDate(due);
      p(body2 + ".");
      var dl2 = val(type, "deadline"), pm = val(type, "payMethod");
      if (dl2 || pm) {
        var line = "وأمهلكم لسداد المبلغ";
        if (dl2) line += " خلال " + dl2 + " يومًا من تاريخ استلامكم هذه المطالبة";
        if (pm) line += "، وذلك عن طريق: " + pm;
        p(line + ".");
      }
      p("وفي حال عدم السداد خلال المهلة المذكورة، سأضطر لاتخاذ الإجراءات القانونية اللازمة لتحصيل حقي، مع تحميلكم ما يترتب على ذلك من مصروفات وفقًا للقانون.");
      sig("المطالِب: " + req(type, "from"));
      sig("التوقيع: " + DOTS);
      sig("التاريخ: " + date + (city ? " — مكان التحرير: " + city : ""));
    } else {
      title("إقرار");
      p("أقر أنا الموقّع أدناه: " + req(type, "from") +
        (val(type, "fromAddr") ? "، المقيم في: " + val(type, "fromAddr") : "") + "، بما يلي:");
      p(req(type, "subject") + (val(type, "subject").slice(-1) === "." ? "" : "."));
      var amt3 = amountText(type);
      if (amt3) p("وقيمة المبلغ موضوع هذا الإقرار: " + amt3 + ".");
      if (val(type, "to")) p("وذلك لصالح السيد/السيدة: " + val(type, "to") + ".");
      if (val(type, "reason")) p("وسبب هذا الإقرار: " + val(type, "reason") + ".");
      p("وهذا إقرار مني بذلك، أوقّعه وأنا بكامل أهليتي القانونية، دون إكراه أو ضغط من أحد.");
      sig("المقرّ: " + req(type, "from"));
      sig("التوقيع: " + DOTS);
      sig("التاريخ: " + date + (city ? " — مكان التحرير: " + city : ""));
    }
    return L;
  }
  function plainText(type) {
    return buildLines(type).map(function (l) { return l.text; }).join("\n\n");
  }
  function missingRequired(type) {
    return TYPES[type].fields.some(function (f) { return f.required && !val(type, f.id); });
  }

  /* توليدان مجانيان ثم الاشتراك، مثل المساعد الذكي */
  var TRIAL_MAX = 2;
  function triesUsed() {
    try { return parseInt(window.localStorage.getItem("qbk-forms-tries") || "0", 10) || 0; } catch (e) { return 0; }
  }
  function unlimited(){try{var s=JSON.parse(window.localStorage.getItem("qbk-auth-nav")||"null");return !!(s&&(s.isAdmin||s.status==="active"));}catch(e){return false;}}
  function trialDone() { return !unlimited() && triesUsed() >= TRIAL_MAX; }
  function countGeneration() {
    if (unlimited() || missingRequired(active)) return false;
    try { window.localStorage.setItem("qbk-forms-tries", String(triesUsed() + 1)); } catch (e) {}
    return trialDone();
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  var host = null, previewEl = null, statusEl = null, missingEl = null;

  function renderPreview() {
    if (!previewEl) return;
    previewEl.innerHTML = "";
    buildLines(active).forEach(function (l) {
      previewEl.appendChild(el(l.kind === "title" ? "h4" : "p", "dev8f-line dev8f-" + l.kind, l.text));
    });
    var note = el("p", "dev8f-print-note", T[lang].printNote);
    previewEl.appendChild(note);
    if (missingEl) missingEl.hidden = !missingRequired(active);
  }
  function setStatus(msg) { if (statusEl) statusEl.textContent = msg || ""; }

  function render() {
    var t = T[lang];
    host.innerHTML = "";
    host.appendChild(el("h3", "dev8f-h", t.title));
    host.appendChild(el("p", "dev8f-desc", t.desc));
    host.appendChild(el("p", "dev8f-privacy", t.privacy));

    if (trialDone()) {
      var locked = el("div", "dev8f-locked");
      locked.appendChild(el("p", "dev8f-locked-msg", t.trialEnd));
      var wa = el("a", "btn btn-wa", t.wa);
      wa.href = "https://wa.me/96551795131?text=" + encodeURIComponent(t.waMsg);
      wa.target = "_blank";
      wa.rel = "noopener";
      locked.appendChild(wa);
      host.appendChild(locked);
      host.appendChild(el("p", "dev8f-disclaimer", t.disclaimer));
      return;
    }

    var tabs = el("div", "dev8f-tabs");
    tabs.setAttribute("role", "tablist");
    tabs.setAttribute("aria-label", t.title);
    ORDER.forEach(function (type) {
      var b = el("button", "dev8f-tab" + (type === active ? " is-active" : ""), TYPES[type].label[lang]);
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", type === active ? "true" : "false");
      b.addEventListener("click", function () {
        active = type;
        setStatus("");
        render();
      });
      tabs.appendChild(b);
    });
    host.appendChild(tabs);

    var grid = el("div", "dev8f-grid");
    var form = el("div", "dev8f-fields");
    TYPES[active].fields.forEach(function (f) {
      var wrap = el("div", "dev8f-field" + (f.full ? " is-full" : ""));
      var id = "dev8f-" + active + "-" + f.id;
      var label = el("label", null, f.label[lang] + (f.required ? " *" : " " + t.optional));
      label.htmlFor = id;
      wrap.appendChild(label);
      var input;
      if (f.type === "textarea") {
        input = el("textarea");
        input.rows = 3;
      } else {
        input = el("input");
        input.type = f.type;
        if (f.type === "number") { input.min = "1"; input.inputMode = "numeric"; }
      }
      input.id = id;
      input.value = values[active][f.id] || "";
      if (f.ph[lang]) input.placeholder = f.ph[lang];
      input.setAttribute("autocomplete", "off");
      input.addEventListener("input", function () {
        values[active][f.id] = input.value;
        renderPreview();
      });
      wrap.appendChild(input);
      form.appendChild(wrap);
    });
    grid.appendChild(form);

    var side = el("div", "dev8f-side");
    side.appendChild(el("h4", "dev8f-preview-h", t.previewTitle));
    previewEl = el("div", "dev8f-preview");
    previewEl.setAttribute("dir", "rtl");
    previewEl.setAttribute("lang", "ar");
    side.appendChild(previewEl);
    missingEl = el("p", "dev8f-missing", t.missing);
    side.appendChild(missingEl);

    var actions = el("div", "dev8f-actions");
    var copyBtn = el("button", "btn btn-gold", t.copy);
    copyBtn.type = "button";
    copyBtn.addEventListener("click", function () {
      var text = plainText(active);
      function done(ok) {
        if (ok && countGeneration()) { render(); return; }
        setStatus(ok ? t.copied : t.copyFail);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallback(); });
      } else fallback();
      function fallback() {
        var ta = el("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta);
        done(ok);
      }
    });
    actions.appendChild(copyBtn);

    var printBtn = el("button", "btn btn-navy", t.print);
    printBtn.type = "button";
    printBtn.addEventListener("click", function () {
      var lockAfter = countGeneration();
      document.body.classList.add("dev8f-printing");
      function cleanup() {
        document.body.classList.remove("dev8f-printing");
        if (lockAfter) render();
      }
      window.addEventListener("afterprint", cleanup, { once: true });
      window.print();
      setTimeout(cleanup, 1000);
    });
    actions.appendChild(printBtn);

    var clearBtn = el("button", "btn btn-outline-navy", t.clear);
    clearBtn.type = "button";
    clearBtn.addEventListener("click", function () {
      values[active] = blankValues(active);
      render();
      setStatus(t.cleared);
    });
    actions.appendChild(clearBtn);
    side.appendChild(actions);

    statusEl = el("p", "dev8f-status");
    statusEl.setAttribute("role", "status");
    statusEl.setAttribute("aria-live", "polite");
    side.appendChild(statusEl);
    grid.appendChild(side);
    host.appendChild(grid);

    host.appendChild(el("p", "dev8f-disclaimer", t.disclaimer));
    renderPreview();
  }

  function mount(target) {
    if (host) return host;
    host = target;
    host.classList.add("dev8-forms");
    render();
    return host;
  }

  var ready = document.getElementById("dev8Forms");
  if (ready) {
    mount(ready);
  } else {
    var toolsGrid = document.querySelector(".tools");
    var card = el("article", "tool-card tools-wide");
    card.id = "dev8Forms";
    if (toolsGrid) toolsGrid.appendChild(card);
    else {
      var wrapEl = document.querySelector("#tools .wrap") || document.querySelector("main .wrap") || document.querySelector("main");
      if (wrapEl) wrapEl.appendChild(card);
    }
    if (card.parentNode) mount(card);
  }

  document.addEventListener("qbk-auth-changed", function () { if (host) render(); });
  window.QBKForms = { mount: mount };

  if (window.MutationObserver) {
    new MutationObserver(function () {
      var l = document.documentElement.lang === "en" ? "en" : "ar";
      if (l !== lang && host) {
        lang = l;
        render();
      }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }
})();
