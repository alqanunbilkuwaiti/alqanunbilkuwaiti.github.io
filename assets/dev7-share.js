/* ============================================================
   القانون بالكويتي — مشاركة لكل موضوع (dev7)
   ------------------------------------------------------------
   وحدة مستقلة لا تعدّل أي ملف قائم. الدمج في topics.html:
     <link rel="stylesheet" href="assets/dev7-share.css?v=..." />
     <script src="assets/dev7-share.js?v=..." defer></script>
   (يُفضّل بعد assets/site.js؛ تعمل أيضًا قبله لأنها تقرأ النص
   الحي من البطاقة لحظة الضغط، لا عند التحميل.)

   ماذا تفعل؟
   • تضيف أسفل صف المشاركة القائم (.share-row[data-share-anchor])
     في كل بطاقة موضوع (article.daily) ثلاثة أزرار:
     نسخ الرابط المباشر، مشاركة الرابط، وبطاقة صورة للنشر.
     الصف الجديد أخٌ لصف المشاركة لا داخله، فلا يمسحه تبديل
     اللغة الذي يعيد بناء .share-row.
   • الرابط المباشر: <canonical topics.html>#<id عنوان الموضوع>
     ويُقبل أيضًا ?topic=<id>. عند الوصول يُمرَّر للبطاقة
     وتُبرَز بحلقة ذهبية نابضة وتأخذ التركيز.
   • بطاقة الصورة تُرسم في متصفح الزائر على canvas بمقاس
     1080×1350 بهوية الموقع (كحلي #0B2C4A / ذهبي #C9A227):
     العنوان، خلاصة «ببساطة»، المرجع، ورابط الموضوع، مع
     تنبيه التوعية العامة. قابلة للتنزيل PNG أو المشاركة
     كملف حيث يدعم الجهاز ذلك.
   • عربي RTL وإنجليزي: تتبع لغة الصفحة الحالية وتتحدث
     فورًا عند تبديلها، وتقرأ العنوان والخلاصة باللغة المعروضة.
   ============================================================ */
(function () {
  "use strict";
  if (typeof window !== "undefined" && window.Dev7Share) return;

  var NAVY = "#0B2C4A", NAVY_DARK = "#071E33", GOLD = "#C9A227", GOLD_LIGHT = "#E3C766";
  var CARD_W = 1080, CARD_H = 1350;

  var STR = {
    copy:    { ar: "نسخ الرابط المباشر", en: "Copy direct link" },
    share:   { ar: "مشاركة الرابط", en: "Share link" },
    image:   { ar: "بطاقة صورة للنشر", en: "Shareable image card" },
    copied:  { ar: "تم نسخ رابط الموضوع ✓", en: "Topic link copied ✓" },
    copyFail:{ ar: "تعذّر النسخ التلقائي — انسخ الرابط من شريط العنوان", en: "Automatic copy failed — copy the link from the address bar" },
    modalTitle: { ar: "بطاقة صورة جاهزة للنشر", en: "Ready-to-post image card" },
    modalText:  { ar: "صورة بهوية القانون بالكويتي تحمل عنوان الموضوع وخلاصته ورابطه المباشر. نزّلها أو شاركها مباشرة.", en: "An image in the Alqanun Balkuwaiti identity with the topic title, its summary and its direct link. Download it or share it directly." },
    download:{ ar: "تنزيل الصورة", en: "Download image" },
    shareImg:{ ar: "مشاركة الصورة", en: "Share image" },
    close:   { ar: "إغلاق", en: "Close" },
    making:  { ar: "جارٍ تجهيز البطاقة…", en: "Preparing the card…" },
    imgFail: { ar: "تعذّر تجهيز الصورة على هذا الجهاز", en: "Could not prepare the image on this device" },
    brand:   { ar: "القانون بالكويتي", en: "Alqanun Balkuwaiti" },
    slogan:  { ar: "معلومة قانونية يومية… بنص المادة… ورقم حكم التمييز", en: "Daily legal information… with the article text… and the cassation judgment number" },
    simply:  { ar: "ببساطة", en: "In simple terms" },
    disclaimer: { ar: "توعية قانونية عامة، وليست استشارة قانونية", en: "General legal awareness, not legal advice" },
    site:    { ar: "alqanunbilkuwaiti.github.io", en: "alqanunbilkuwaiti.github.io" }
  };
  var ICONS = {
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg>'
  };

  function lang() {
    return (typeof document !== "undefined" &&
      (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0) ? "en" : "ar";
  }
  function t(key) { return STR[key][lang()]; }
  function clean(s) { return (s || "").replace(/\s+/g, " ").trim(); }

  /* ---------- بيانات الموضوع من البطاقة الحية ---------- */
  function topicsBaseUrl() {
    var canon = document.querySelector('link[rel="canonical"]');
    if (canon && canon.href && /topics\.html/.test(canon.href)) return canon.href.split("#")[0];
    return "https://alqanunbilkuwaiti.github.io/topics.html";
  }
  function topicUrl(anchor) { return topicsBaseUrl() + "#" + encodeURIComponent(anchor); }

  function cardData(anchor) {
    var h = document.getElementById(anchor);
    if (!h) return null;
    var card = h.closest ? h.closest("article.daily, article, section, div") : null;
    var summary = "";
    if (card) {
      var simple = card.querySelector(".art61-simple");
      var para = card.querySelector("p:not(.refs)");
      var quote = card.querySelector("blockquote");
      summary = clean((simple || para || quote || {}).textContent || "");
    }
    summary = summary.replace(/^(ببساطة|In simple terms)\s*[:：]?\s*/i, "");
    if (summary.length > 620) {
      var cut = summary.slice(0, 620);
      var lastStop = Math.max(cut.lastIndexOf("."), cut.lastIndexOf("؟"), cut.lastIndexOf("!"));
      summary = (lastStop > 380 ? cut.slice(0, lastStop + 1) : cut.replace(/\s+\S*$/, "")) + " …";
    }
    var refs = [];
    if (card) {
      Array.prototype.forEach.call(card.querySelectorAll(".refs span"), function (s) {
        var v = clean(s.textContent);
        if (v) refs.push(v);
      });
    }
    return {
      anchor: anchor,
      title: clean(h.textContent),
      summary: summary,
      refs: refs,
      url: topicUrl(anchor),
      lang: lang()
    };
  }

  /* ---------- رسم بطاقة الصورة ---------- */
  function wrapLines(ctx, text, maxWidth, maxLines) {
    var words = clean(text).split(" ").filter(Boolean);
    var lines = [], line = "";
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + " " + words[i] : words[i];
      if (ctx.measureText(test).width <= maxWidth || !line) { line = test; }
      else { lines.push(line); line = words[i]; if (lines.length === maxLines) break; }
    }
    if (lines.length < maxLines && line) lines.push(line);
    else if (lines.length === maxLines && line) {
      /* نص أطول من المساحة: ختم آخر سطر بنقاط حذف */
      var last = lines[maxLines - 1];
      while (last && ctx.measureText(last + " …").width > maxWidth) last = last.replace(/\s+\S*$/, "");
      lines[maxLines - 1] = last + " …";
    }
    return lines;
  }
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function drawScales(ctx, cx, cy, s, color) {
    /* ميزان بسيط بخطوط ذهبية — نفس روح شعار الموقع */
    ctx.save();
    ctx.strokeStyle = color; ctx.lineWidth = 7; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(cx, cy - s); ctx.lineTo(cx, cy + s * 0.72);               /* العمود */
    ctx.moveTo(cx - s * 0.92, cy - s * 0.62); ctx.lineTo(cx + s * 0.92, cy - s * 0.62); /* العارضة */
    ctx.moveTo(cx - s * 0.42, cy + s); ctx.lineTo(cx + s * 0.42, cy + s); /* القاعدة */
    [-0.92, 0.92].forEach(function (k) {
      var px = cx + k * s, py = cy - s * 0.62;
      ctx.moveTo(px, py); ctx.lineTo(px - s * 0.34, py + s * 0.62);
      ctx.moveTo(px, py); ctx.lineTo(px + s * 0.34, py + s * 0.62);
      ctx.moveTo(px - s * 0.4, py + s * 0.62);
      ctx.quadraticCurveTo(px, py + s * 0.98, px + s * 0.4, py + s * 0.62);
    });
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(cx, cy - s, 9, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawCard(data, canvas) {
    canvas = canvas || document.createElement("canvas");
    canvas.width = CARD_W; canvas.height = CARD_H;
    canvas.setAttribute("dir", "ltr"); /* اتجاه الرسم يُضبط صراحة لكل نص */
    var ctx = canvas.getContext("2d");
    var rtl = data.lang !== "en";
    var M = 84, W = CARD_W - M * 2;
    var xStart = rtl ? CARD_W - M : M;
    ctx.direction = rtl ? "rtl" : "ltr";
    ctx.textAlign = rtl ? "right" : "left";
    ctx.textBaseline = "alphabetic";

    /* الخلفية والإطار */
    ctx.fillStyle = NAVY; ctx.fillRect(0, 0, CARD_W, CARD_H);
    ctx.strokeStyle = GOLD; ctx.lineWidth = 4;
    roundRect(ctx, 36, 36, CARD_W - 72, CARD_H - 72, 34); ctx.stroke();
    ctx.strokeStyle = "rgba(201,162,39,.4)"; ctx.lineWidth = 1.5;
    roundRect(ctx, 52, 52, CARD_W - 104, CARD_H - 104, 26); ctx.stroke();

    /* الترويسة: الميزان + اسم الموقع + الشعار */
    var headCx = CARD_W / 2;
    ctx.strokeStyle = "rgba(201,162,39,.75)"; ctx.lineWidth = 2;
    ctx.setLineDash([7, 7]);
    ctx.beginPath(); ctx.arc(headCx, 168, 74, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    drawScales(ctx, headCx, 168, 46, GOLD_LIGHT);
    ctx.textAlign = "center";
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 58px Cairo, Tajawal, sans-serif";
    ctx.fillText(STR.brand[data.lang], headCx, 316);
    ctx.fillStyle = GOLD_LIGHT;
    ctx.font = "700 30px Cairo, Tajawal, sans-serif";
    wrapLines(ctx, STR.slogan[data.lang], W, 2).forEach(function (ln, i) {
      ctx.fillText(ln, headCx, 362 + i * 42);
    });
    ctx.fillStyle = GOLD; ctx.fillRect(headCx - 90, 448, 180, 5);

    /* العنوان: يُصغَّر الخط حتى يتسع في 4 أسطر كحد أقصى */
    ctx.textAlign = rtl ? "right" : "left";
    var titleSize = 56, titleLines = [];
    while (titleSize >= 38) {
      ctx.font = "800 " + titleSize + "px Cairo, Tajawal, sans-serif";
      titleLines = wrapLines(ctx, data.title, W, 5);
      if (titleLines.length <= 4) break;
      titleSize -= 4;
    }
    ctx.fillStyle = "#FFFFFF";
    var y = 448 + 78;
    titleLines.slice(0, 4).forEach(function (ln) {
      ctx.fillText(ln, xStart, y);
      y += titleSize * 1.42;
    });

    /* الخلاصة */
    y += 22;
    ctx.fillStyle = GOLD_LIGHT;
    ctx.font = "800 32px Cairo, Tajawal, sans-serif";
    ctx.fillText(STR.simply[data.lang] + (rtl ? ":" : ":"), xStart, y);
    y += 52;
    ctx.fillStyle = "#E8EDF2";
    ctx.font = "400 36px Tajawal, Cairo, sans-serif";
    /* نحجز أسفل الخلاصة سطرَي المرجع وفاصلًا قبل خط التذييل */
    var maxSummaryLines = Math.max(3, Math.floor((CARD_H - 196 - 118 - y) / 56));
    wrapLines(ctx, data.summary, W, maxSummaryLines).forEach(function (ln) {
      ctx.fillText(ln, xStart, y);
      y += 56;
    });

    /* المرجع */
    if (data.refs.length) {
      ctx.fillStyle = GOLD_LIGHT;
      ctx.font = "700 29px Cairo, Tajawal, sans-serif";
      var refText = data.refs.join(rtl ? "  •  " : "  •  ");
      y += 18;
      wrapLines(ctx, refText, W, 2).forEach(function (ln) {
        ctx.fillText(ln, xStart, y);
        y += 42;
      });
    }

    /* التذييل: الرابط المباشر + تنبيه التوعية */
    ctx.strokeStyle = "rgba(201,162,39,.55)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(M, CARD_H - 196); ctx.lineTo(CARD_W - M, CARD_H - 196); ctx.stroke();
    ctx.textAlign = "center";
    ctx.direction = "ltr";
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 31px Cairo, Tajawal, sans-serif";
    var shownUrl = data.url.replace(/^https?:\/\//, "");
    if (ctx.measureText(shownUrl).width > W) {
      ctx.font = "700 26px Cairo, Tajawal, sans-serif";
    }
    ctx.fillText(shownUrl, headCx, CARD_H - 140);
    ctx.direction = rtl ? "rtl" : "ltr";
    ctx.fillStyle = "#C8D4E0";
    ctx.font = "500 27px Tajawal, Cairo, sans-serif";
    ctx.fillText(STR.disclaimer[data.lang], headCx, CARD_H - 92);
    return canvas;
  }

  function makeCardBlob(data) {
    var ready = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    return ready.then(function () {
      return new Promise(function (resolve, reject) {
        var canvas = drawCard(data);
        if (canvas.toBlob) {
          canvas.toBlob(function (b) { b ? resolve({ blob: b, canvas: canvas }) : reject(new Error("toBlob")); }, "image/png");
        } else {
          reject(new Error("canvas unsupported"));
        }
      });
    });
  }

  /* ---------- واجهة: تنبيه ونافذة الصورة ---------- */
  var toastTimer = null;
  function toast(msg) {
    var old = document.querySelector(".dev7-toast");
    if (old) old.remove();
    var el = document.createElement("div");
    el.className = "dev7-toast";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    var span = document.createElement("span");
    span.textContent = msg;
    el.appendChild(span);
    document.body.appendChild(el);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.remove(); }, 3200);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy") ? resolve() : reject(new Error("copy")); }
      catch (e) { reject(e); }
      ta.remove();
    });
  }

  function openImageModal(data, triggerBtn) {
    triggerBtn.disabled = true;
    var original = triggerBtn.innerHTML;
    triggerBtn.innerHTML = ICONS.image + "<span>" + t("making") + "</span>";
    makeCardBlob(data).then(function (res) {
      var url = URL.createObjectURL(res.blob);
      var fileName = "alqanun-" + data.anchor.replace(/Title$/, "") + ".png";
      var backdrop = document.createElement("div");
      backdrop.className = "dev7-modal-backdrop";
      var modal = document.createElement("div");
      modal.className = "dev7-modal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", t("modalTitle"));
      modal.dir = lang() === "en" ? "ltr" : "rtl";

      var h = document.createElement("h3"); h.textContent = t("modalTitle");
      var p = document.createElement("p"); p.textContent = t("modalText");
      var img = document.createElement("img");
      img.className = "dev7-preview"; img.src = url; img.alt = data.title;
      var actions = document.createElement("div");
      actions.className = "dev7-modal-actions";

      var dl = document.createElement("a");
      dl.className = "dev7-btn dev7-btn-primary";
      dl.href = url; dl.download = fileName;
      dl.innerHTML = ICONS.download + "<span>" + t("download") + "</span>";

      var sh = document.createElement("button");
      sh.type = "button"; sh.className = "dev7-btn";
      sh.innerHTML = ICONS.share + "<span>" + t("shareImg") + "</span>";
      sh.addEventListener("click", function () {
        var file = null;
        try { file = new File([res.blob], fileName, { type: "image/png" }); } catch (e) {}
        if (file && navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
          navigator.share({ files: [file], title: data.title, text: data.title + "\n" + data.url, url: data.url })
            .catch(function () { /* ألغى الزائر المشاركة */ });
        } else if (navigator.share) {
          navigator.share({ title: data.title, text: data.title, url: data.url }).catch(function () {});
        } else {
          copyText(data.url).then(function () { toast(t("copied")); }, function () { toast(t("copyFail")); });
        }
      });

      var cp = document.createElement("button");
      cp.type = "button"; cp.className = "dev7-btn";
      cp.innerHTML = ICONS.link + "<span>" + t("copy") + "</span>";
      cp.addEventListener("click", function () {
        copyText(data.url).then(function () { toast(t("copied")); }, function () { toast(t("copyFail")); });
      });

      var close = document.createElement("button");
      close.type = "button"; close.className = "dev7-btn dev7-modal-close";
      close.textContent = t("close");

      actions.appendChild(dl); actions.appendChild(sh); actions.appendChild(cp); actions.appendChild(close);
      modal.appendChild(h); modal.appendChild(p); modal.appendChild(img); modal.appendChild(actions);
      backdrop.appendChild(modal);
      document.body.appendChild(backdrop);

      function dismiss() {
        backdrop.remove();
        URL.revokeObjectURL(url);
        document.removeEventListener("keydown", onKey, true);
        if (triggerBtn && triggerBtn.focus) triggerBtn.focus();
      }
      function onKey(ev) {
        if (ev.key === "Escape") { ev.preventDefault(); dismiss(); }
        if (ev.key === "Tab") {
          var focusables = modal.querySelectorAll("a[href],button:not([disabled])");
          if (!focusables.length) return;
          var first = focusables[0], last = focusables[focusables.length - 1];
          if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
          else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
        }
      }
      close.addEventListener("click", dismiss);
      backdrop.addEventListener("click", function (ev) { if (ev.target === backdrop) dismiss(); });
      document.addEventListener("keydown", onKey, true);
      dl.focus();
    }).catch(function () {
      toast(t("imgFail"));
    }).then(function () {
      triggerBtn.disabled = false;
      triggerBtn.innerHTML = original;
      renderLabels();
    });
  }

  /* ---------- أزرار كل بطاقة ---------- */
  function makeButton(kind, anchor) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "dev7-btn";
    b.setAttribute("data-dev7-kind", kind);
    b.setAttribute("data-dev7-anchor", anchor);
    b.innerHTML = ICONS[kind === "copy" ? "link" : kind] + "<span></span>";
    b.addEventListener("click", function () {
      var data = cardData(anchor);
      if (!data) return;
      if (kind === "copy") {
        copyText(data.url).then(function () { toast(t("copied")); }, function () { toast(t("copyFail")); });
      } else if (kind === "share") {
        if (navigator.share) {
          navigator.share({ title: data.title, text: data.title, url: data.url }).catch(function () {});
        } else {
          copyText(data.url).then(function () { toast(t("copied")); }, function () { toast(t("copyFail")); });
        }
      } else if (kind === "image") {
        openImageModal(data, b);
      }
    });
    return b;
  }

  function renderLabels() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-dev7-kind]"), function (b) {
      var kind = b.getAttribute("data-dev7-kind");
      var label = t(kind);
      var span = b.querySelector("span");
      if (span) span.textContent = label;
      var h = document.getElementById(b.getAttribute("data-dev7-anchor"));
      b.setAttribute("aria-label", label + (h ? " — " + clean(h.textContent) : ""));
    });
  }

  function mount() {
    var rows = document.querySelectorAll(".share-row[data-share-anchor]");
    Array.prototype.forEach.call(rows, function (row) {
      var anchor = row.getAttribute("data-share-anchor");
      if (!anchor || !document.getElementById(anchor)) return;
      if (row.parentNode.querySelector('.dev7-share-row[data-dev7-for="' + anchor + '"]')) return;
      var bar = document.createElement("div");
      bar.className = "dev7-share-row";
      bar.setAttribute("data-dev7-for", anchor);
      bar.appendChild(makeButton("copy", anchor));
      bar.appendChild(makeButton("share", anchor));
      bar.appendChild(makeButton("image", anchor));
      row.parentNode.insertBefore(bar, row.nextSibling);
    });
    renderLabels();
  }

  /* ---------- الإبراز عند الوصول برابط مباشر ---------- */
  var highlightTimer = null;
  function highlightFromUrl() {
    var anchor = "";
    try {
      anchor = new URLSearchParams(window.location.search).get("topic") || "";
    } catch (e) {}
    if (!anchor && window.location.hash.length > 1) {
      try { anchor = decodeURIComponent(window.location.hash.slice(1)); } catch (e) { anchor = window.location.hash.slice(1); }
    }
    if (!anchor) return;
    var h = document.getElementById(anchor);
    if (!h) return;
    var card = h.closest ? (h.closest("article.daily") || h) : h;
    Array.prototype.forEach.call(document.querySelectorAll(".dev7-highlight"), function (el) {
      el.classList.remove("dev7-highlight");
    });
    card.classList.add("dev7-highlight");
    /* تأخير قصير حتى تستقر الخطوط والتخطيط، ثم تمرير وتركيز */
    setTimeout(function () {
      card.scrollIntoView({ behavior: "smooth", block: "start" });
      if (!card.hasAttribute("tabindex")) card.setAttribute("tabindex", "-1");
      try { card.focus({ preventScroll: true }); } catch (e) { card.focus(); }
    }, 350);
    clearTimeout(highlightTimer);
    highlightTimer = setTimeout(function () { card.classList.remove("dev7-highlight"); }, 9000);
  }

  function init() {
    mount();
    highlightFromUrl();
    window.addEventListener("hashchange", highlightFromUrl);
    /* تبديل اللغة يغيّر lang/dir على <html> ويعيد بناء صفوف المشاركة
       القائمة؛ أزرارنا خارجها، فنحدّث عناوينها فقط. */
    if (window.MutationObserver) {
      new MutationObserver(function () { renderLabels(); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "dir"] });
    }
  }

  var api = {
    version: "dev7-1",
    mount: mount,
    cardData: cardData,
    topicUrl: topicUrl,
    drawCard: drawCard,
    makeCardBlob: makeCardBlob,
    highlightFromUrl: highlightFromUrl
  };
  if (typeof window !== "undefined") window.Dev7Share = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }
})();
