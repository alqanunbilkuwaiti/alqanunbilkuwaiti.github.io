/* ============================================================
   القانون بالكويتي — الأسئلة الأكثر اهتمامًا (dev7)
   ------------------------------------------------------------
   وحدة مستقلة تُدرج بعد assets/site.js في faq.html.
   تُبرز أهم الأسئلة بشارة «الأكثر اهتمامًا» وتقدّمها في أول
   القائمة، وتبقي بقية الأسئلة بترتيبها الأصلي كما هي.
   لا تُعرض أي أرقام للزائر.

   معيار الترتيب (موثّق داخليًا في hidden_files/dev7/faq-ranking.md):
   درجة مركّبة من بيانات الموقع نفسه فقط، دون أي أرقام بحث خارجية:
     ١) تكرار موضوع السؤال في موضوعات الموقع (topics.html) — ٤٥٪
     ٢) تكرار موضوعه بين الأسئلة الشائعة نفسها — ٣٥٪
     ٣) حداثة إضافته (موضعه في قائمة الأسئلة؛ الإضافات الأحدث
        تُلحق بآخر القائمة) — ١٠٪
     ٤) حجم قسمه بين الأسئلة — ١٠٪
   إن تعذّر جلب الموضوعات يُحتسب الترتيب من بقية العناصر فقط.
   ============================================================ */
(function () {
  "use strict";

  function normalize(s) {
    return String(s || "")
      .replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); })
      .replace(/[ً-ٰٟـ]/g, "")
      .replace(/[إأآ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  var STOP = {};
  ("ما ماذا هل كيف متى اين وين لماذا ليش من في على الى عن ان او و يا لا لم لن هو هي كان كانت يكون عند بعد قبل مع هذا هذه ذلك التي الذي شنو شو كم ابي اريد عندي عليه فيه فيها منه منها به بها له لها لي لك اقدر يمكن يجوز نص ماده قانون عقوبه حق حقوق شنو لازم دون غير اكثر اقصى " +
   "the a an is are was what how when where why can could do does i my me to of in on for and or if it this that with from at be am have has article law")
    .split(" ").forEach(function (w) { STOP[normalize(w)] = 1; });

  /* جذع خفيف: حذف «ال» ولواحق الضمائر الشائعة حتى تتقابل الصيغ */
  function stem(w) {
    w = normalize(w).replace(/[^a-z0-9ء-ي]/g, "");
    if (w.length > 4 && w.indexOf("ال") === 0) w = w.slice(2);
    if (w.length > 4) w = w.replace(/(وني|تي|ها|هم|هن|نا|ني|ي|ه)$/, "");
    return w;
  }
  function keyTerms(text) {
    var seen = {}, out = [];
    normalize(text).split(/[^a-z0-9ء-ي]+/).forEach(function (w) {
      var t = stem(w);
      if (t.length >= 3 && !STOP[w] && !STOP[t] && !seen[t]) {
        seen[t] = 1; out.push(t);
      }
    });
    return out;
  }
  function hayOf(text) { return " " + normalize(text).replace(/[^a-z0-9ء-ي]+/g, " ") + " "; }
  function countDocsWithTerm(docsHay, term) {
    var n = 0;
    for (var i = 0; i < docsHay.length; i++) {
      if (docsHay[i].indexOf(term) !== -1) n++;
    }
    return n;
  }

  /* ============================================================
     حساب الدرجات (دالة نقية قابلة للاختبار):
     items: [{q, cat, index}] بترتيب القائمة الأصلي
     topicTexts: نصوص موضوعات الموقع (عنوان + متن)
     يعيد نسخة مرتبة تنازليًا مع مكوّنات الدرجة لكل سؤال.
     ============================================================ */
  var WEIGHTS = { topics: 0.45, faqs: 0.35, recency: 0.10, dept: 0.10 };
  function scoreFaqs(items, topicTexts) {
    var total = items.length || 1;
    var faqHays = items.map(function (it) { return hayOf(it.q); });
    var topicHays = (topicTexts || []).map(hayOf);
    var deptCounts = {};
    items.forEach(function (it) { deptCounts[it.cat] = (deptCounts[it.cat] || 0) + 1; });

    var allHays = faqHays.concat(topicHays);
    function idf(term) {
      var df = countDocsWithTerm(allHays, term);
      return Math.log((allHays.length + 1) / (df + 1)) + 0.25;
    }
    var rows = items.map(function (it, i) {
      var terms = keyTerms(it.q);
      var topicHits = 0, faqHits = 0;
      terms.forEach(function (term) {
        var w = idf(term);
        if (topicHays.length) topicHits += w * Math.min(countDocsWithTerm(topicHays, term), 3) / 3;
        faqHits += w * Math.min(Math.max(countDocsWithTerm(faqHays, term) - 1, 0), 5) / 5;
      });
      var lenNorm = Math.sqrt(Math.max(terms.length, 1));
      topicHits /= lenNorm; faqHits /= lenNorm;
      return {
        item: it, index: (typeof it.index === "number" ? it.index : i),
        terms: terms, topicHits: topicHits, faqHits: faqHits,
        deptShare: (deptCounts[it.cat] || 0) / total,
        recency: total > 1 ? ((typeof it.index === "number" ? it.index : i) / (total - 1)) : 0
      };
    });
    var maxTopic = Math.max.apply(null, rows.map(function (r) { return r.topicHits; }).concat([1]));
    var maxFaq = Math.max.apply(null, rows.map(function (r) { return r.faqHits; }).concat([1]));
    var maxDept = Math.max.apply(null, rows.map(function (r) { return r.deptShare; }).concat([0.0001]));
    rows.forEach(function (r) {
      r.parts = {
        topics: topicHays.length ? (r.topicHits / maxTopic) : 0,
        faqs: r.faqHits / maxFaq,
        recency: r.recency,
        dept: r.deptShare / maxDept
      };
      r.score = WEIGHTS.topics * r.parts.topics +
                WEIGHTS.faqs * r.parts.faqs +
                WEIGHTS.recency * r.parts.recency +
                WEIGHTS.dept * r.parts.dept;
    });
    return rows.sort(function (a, b) {
      return (b.score - a.score) || (b.index - a.index);
    });
  }

  var api = { normalize: normalize, keyTerms: keyTerms, scoreFaqs: scoreFaqs, WEIGHTS: WEIGHTS };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.__dev7Faq = api;
  if (typeof document === "undefined") return;

  /* ============================================================
     الربط بقائمة الأسئلة القائمة (#faqList في faq.html)
     ============================================================ */
  var list = document.getElementById("faqList");
  if (!list) return;
  var TOP_N = 10;
  var STR = {
    ar: { badge: "الأكثر اهتمامًا" },
    en: { badge: "Most asked about" }
  };
  function lang() { return document.documentElement.lang === "en" ? "en" : "ar"; }

  /* تنسيق الشارة بهوية الموقع (كحلي/ذهبي) دون ملف إضافي */
  if (!document.getElementById("dev7FaqStyle")) {
    var style = document.createElement("style");
    style.id = "dev7FaqStyle";
    style.textContent =
      ".dev7-faq-badge{display:inline-flex;align-items:center;flex:none;" +
      "min-height:1.9rem;padding:2px 10px;border-radius:999px;" +
      "font-size:.8rem;font-weight:800;line-height:1.4;" +
      "background:#0B2C4A;color:#E3C766;border:1px solid #C9A227}" +
      "@media (max-width:640px){.dev7-faq-badge{font-size:.75rem;padding:2px 8px}}";
    document.head.appendChild(style);
  }

  var topicTextsPromise = null, topicTextsCache = null;
  function loadTopicTexts() {
    if (topicTextsCache) return Promise.resolve(topicTextsCache);
    if (!topicTextsPromise) {
      if (!window.fetch) { topicTextsCache = []; return Promise.resolve(topicTextsCache); }
      topicTextsPromise = fetch("topics.html", { credentials: "same-origin" })
        .then(function (r) { if (!r.ok) throw new Error("topics " + r.status); return r.text(); })
        .then(function (html) {
          var doc = new DOMParser().parseFromString(html, "text/html");
          topicTextsCache = Array.prototype.map.call(
            doc.querySelectorAll("article.daily"),
            function (art) { return (art.textContent || "").replace(/\s+/g, " "); }
          );
          return topicTextsCache;
        })
        .catch(function () { topicTextsCache = []; return topicTextsCache; });
    }
    return topicTextsPromise;
  }

  var applying = false, listObserver = null;
  function apply(topicTexts) {
    var nodes = Array.prototype.slice.call(list.children)
      .filter(function (el) { return el.classList && el.classList.contains("faq"); });
    if (nodes.length < 2) return;
    /* إزالة شارات سابقة (عند تبديل اللغة تُبنى القائمة من جديد أصلًا) */
    nodes.forEach(function (el) {
      Array.prototype.forEach.call(el.querySelectorAll(".dev7-faq-badge"),
        function (b) { b.parentNode.removeChild(b); });
    });
    var items = nodes.map(function (el, i) {
      var summary = el.querySelector("summary");
      var qSpan = summary ? summary.querySelector("span:not(.q-ic)") : null;
      var cat = el.querySelector(".a-body .cat");
      return {
        el: el, index: i,
        q: qSpan ? qSpan.textContent : (summary ? summary.textContent : ""),
        cat: cat ? cat.textContent.trim() : ""
      };
    });
    var ranked = scoreFaqs(items, topicTexts);
    var top = ranked.slice(0, Math.min(TOP_N, ranked.length));
    var topSet = {};
    top.forEach(function (r) { topSet[r.index] = 1; });

    applying = true;
    /* فصل المراقب أثناء إعادة الترتيب حتى لا نعيد تطبيق أنفسنا في حلقة */
    if (listObserver) listObserver.disconnect();
    /* الأهم أولًا بترتيب درجته، ثم البقية بترتيبها الأصلي دون تغيير */
    var ordered = top.map(function (r) { return items[r.index].el; })
      .concat(items.filter(function (it) { return !topSet[it.index]; })
                   .map(function (it) { return it.el; }));
    ordered.forEach(function (el) { list.appendChild(el); });

    top.forEach(function (r) {
      var el = items[r.index].el;
      var summary = el.querySelector("summary");
      if (!summary) return;
      var badge = document.createElement("span");
      badge.className = "dev7-faq-badge";
      badge.textContent = STR[lang()].badge;
      var chev = summary.querySelector(".chev");
      if (chev) summary.insertBefore(badge, chev);
      else summary.appendChild(badge);
    });
    applying = false;
    if (listObserver) listObserver.observe(list, { childList: true });
  }

  function refresh() {
    loadTopicTexts().then(apply).catch(function () { apply([]); });
  }

  /* site.js يعيد بناء القائمة عند تبديل اللغة؛ نعيد الإبراز بعدها */
  if (window.MutationObserver) {
    var pending = null;
    listObserver = new MutationObserver(function () {
      if (applying) return;
      clearTimeout(pending);
      pending = setTimeout(refresh, 80);
    });
    listObserver.observe(list, { childList: true });
    new MutationObserver(function () { refresh(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }
  refresh();
})();
