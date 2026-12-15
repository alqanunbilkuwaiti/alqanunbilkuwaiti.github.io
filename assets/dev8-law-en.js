/* ============================================================
   القانون بالكويتي — وحدة مستقلة: اكتمال الإنجليزية في عارض القوانين
   dev8-law-en.js — تُربط في law.html فقط، بعد سكربت العارض المضمّن.
   ------------------------------------------------------------
   العارض المضمّن في law.html يترجم أصلًا: العنوان والوصف وحقلي
   الاختيار والبحث وزر PDF وفهرس المواد وأزرار النسخ وسطر العدد
   والملاحظة الختامية، وعناوين القوانين من titleEn في laws-data.js
   (48 قانونًا، كلها بعنوان إنجليزي). هذه الوحدة تسدّ الباقي دون
   لمس site.js أو laws-data.js أو نصوص المواد:
   1) تنبيه واضح في الوضع الإنجليزي: نصوص المواد بالعربية كما
      صدرت، والنص العربي هو المعتمد.
   2) عنوان تبويب المتصفح ووصف الصفحة (meta/OG/Twitter) بالإنجليزية
      — site.js لا يعرف صفحة law فيضع عنوانًا عامًا.
   3) رابط «الأدوات القانونية» في القائمة (بلا data-i18n) -> Legal Tools.
   4) رأس كل مادة: «المادة 70» -> "Article 70"، و«مكررًا» -> "(bis)"
      في الرأس والفهرس. عناوين الأبواب/الفصول العربية تبقى كما هي
      لأنها جزء من النص الرسمي، موسومة dir=rtl lang=ar.
   5) بحث يعمل بالإنجليزية: رقم المادة ("70" أو "Article 70")،
      ومصطلحات إنجليزية شائعة تُقابَل بمرادفاتها العربية في نص
      المادة (leave -> إجازة...)، واقتراح فتح قانون آخر عند مطابقة
      عنوانه الإنجليزي/العربي. لا ترجمة آلية لنصوص المواد إطلاقًا:
      المقابلة للبحث فقط، والنص المعروض عربي رسمي دائمًا.
   ============================================================ */
(function () {
  "use strict";

  var sel = document.getElementById("lvLaw");
  var q = document.getElementById("lvSearch");
  var idx = document.getElementById("lvIndex");
  var box = document.getElementById("lvArticles");
  var meta = document.getElementById("lvMeta");
  var note = document.getElementById("lvNote");
  var tools = document.querySelector(".lv-tools");
  if (!sel || !q || !idx || !box || !tools) return;

  var laws = window.LAWS_DATA || [];

  function lang() {
    return document.documentElement.lang === "en" ? "en" : "ar";
  }
  function norm(s) {
    return (s || "")
      .replace(/[\u064B-\u0652\u0640]/g, "")
      .replace(/[إأآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
      .replace(/ؤ/g, "و").replace(/ئ/g, "ي")
      .replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); })
      .toLowerCase();
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------- أنماط الوحدة (هوية كحلي/ذهبي، هاتف وحاسوب) ---------- */
  var style = document.createElement("style");
  style.textContent =
    ".lv-en-note{margin:14px 0 4px;padding:13px 16px;border:1.5px solid var(--gold,#C9A227);" +
    "border-inline-start:5px solid var(--gold,#C9A227);border-radius:12px;" +
    "background:var(--gold-soft,#F6ECD2);color:var(--ink,#16283C);line-height:1.75}" +
    ".lv-en-note strong{color:var(--navy,#0B2C4A)}" +
    "@media (prefers-color-scheme:dark){.lv-en-note strong{color:var(--gold-2,#E3C766)}}" +
    "html[data-qbk-theme=\"dark\"] .lv-en-note strong{color:var(--gold-2,#E3C766)}" +
    "html[data-qbk-theme=\"light\"] .lv-en-note strong{color:var(--navy,#0B2C4A)}" +
    ".lv-search-hint{font-size:.86rem;color:var(--muted,#5a6472);line-height:1.6}" +
    ".lv-law-suggest{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0 2px}" +
    ".lv-law-suggest[hidden]{display:none}" +
    ".lv-law-suggest .lv-sg-label{font-weight:800;color:var(--navy,#0B2C4A)}" +
    "@media (prefers-color-scheme:dark){.lv-law-suggest .lv-sg-label{color:var(--gold-2,#E3C766)}}" +
    "html[data-qbk-theme=\"dark\"] .lv-law-suggest .lv-sg-label{color:var(--gold-2,#E3C766)}" +
    "html[data-qbk-theme=\"light\"] .lv-law-suggest .lv-sg-label{color:var(--navy,#0B2C4A)}" +
    ".lv-law-suggest button{border:1.5px solid var(--gold,#C9A227);background:transparent;" +
    "color:inherit;border-radius:999px;padding:6px 14px;font:inherit;font-weight:700;cursor:pointer}" +
    ".lv-law-suggest button:hover{background:var(--gold-soft,#F6ECD2)}" +
    "@media (max-width:560px){.lv-en-note{padding:11px 13px}}";
  document.head.appendChild(style);

  /* ---------- 1) تنبيه النص العربي المعتمد (إنجليزي فقط) ---------- */
  var banner = document.createElement("div");
  banner.className = "lv-en-note";
  banner.setAttribute("role", "note");
  banner.setAttribute("dir", "ltr");
  banner.setAttribute("lang", "en");
  banner.innerHTML =
    "<strong>Please note:</strong> the interface, search and law titles are in English, " +
    "but the text of every article is shown in the original Arabic as enacted. " +
    "<strong>The Arabic text is the authoritative text</strong> — in case of any " +
    "difference, the Arabic official text prevails.";
  tools.parentNode.insertBefore(banner, tools);

  /* ---------- تلميح البحث ---------- */
  var hint = document.createElement("small");
  hint.className = "lv-search-hint";
  q.parentNode.appendChild(hint);
  var HINT = {
    ar: "ابحث برقم المادة أو بكلمة من نصها، أو اكتب اسم قانون آخر لفتحه.",
    en: "Search by article number (e.g. 70 or “Article 70”), by an Arabic word from " +
        "the text, or by a common English term (e.g. leave, salary, divorce). " +
        "You can also type another law’s name to open it."
  };

  /* ---------- اقتراح فتح قانون آخر ---------- */
  var suggest = document.createElement("div");
  suggest.className = "lv-law-suggest";
  suggest.hidden = true;
  tools.parentNode.insertBefore(suggest, tools.nextSibling);

  function updateSuggest() {
    var needle = norm(q.value.trim());
    if (needle.length < 3) { suggest.hidden = true; suggest.innerHTML = ""; return; }
    var hits = laws.filter(function (l) {
      return l.id !== sel.value &&
        (norm(l.titleEn).indexOf(needle) > -1 ||
         norm(l.titleAr).indexOf(needle) > -1 ||
         norm(l.id.replace(/-/g, " ")).indexOf(needle) > -1);
    }).slice(0, 4);
    if (!hits.length) { suggest.hidden = true; suggest.innerHTML = ""; return; }
    var en = lang() === "en";
    suggest.innerHTML =
      '<span class="lv-sg-label">' + (en ? "Open law:" : "افتح القانون:") + "</span>" +
      hits.map(function (l) {
        return '<button type="button" data-open-law="' + esc(l.id) + '">' +
          esc(en ? l.titleEn : l.titleAr) + "</button>";
      }).join("");
    suggest.hidden = false;
  }
  suggest.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-open-law]");
    if (!btn) return;
    sel.value = btn.getAttribute("data-open-law");
    sel.dispatchEvent(new Event("change", { bubbles: true }));
    q.focus();
  });

  /* ---------- 5) بحث إنجليزي: مصطلحات شائعة -> مرادفات عربية ---------- */
  /* مقابلة للبحث فقط؛ لا تُعرض ترجمة لأي نص مادة. */
  var TERMS = {
    "leave": ["إجازة"], "annual leave": ["إجازة سنوية"], "sick leave": ["إجازة مرضية", "مرضية"],
    "maternity": ["وضع", "أمومة"], "salary": ["راتب", "أجر"], "wage": ["أجر"], "wages": ["أجور", "أجر"],
    "overtime": ["إضافية", "إضافي"], "termination": ["إنهاء"], "dismissal": ["فصل"],
    "resignation": ["استقالة"], "notice": ["إخطار"], "contract": ["عقد"], "employer": ["صاحب العمل"],
    "worker": ["عامل"], "employee": ["عامل", "موظف"], "probation": ["تجربة", "اختبار"],
    "indemnity": ["مكافأة نهاية الخدمة", "تعويض"], "end of service": ["نهاية الخدمة"],
    "working hours": ["ساعات العمل"], "rest day": ["راحة أسبوعية"], "holiday": ["عطلة", "عيد"],
    "divorce": ["طلاق"], "marriage": ["زواج"], "custody": ["حضانة"], "alimony": ["نفقة"],
    "maintenance": ["نفقة"], "dowry": ["مهر", "صداق"], "inheritance": ["ميراث", "إرث"],
    "will": ["وصية"], "guardianship": ["ولاية", "وصاية"], "child": ["طفل"], "children": ["أطفال", "أولاد"],
    "rent": ["إيجار", "أجرة"], "tenant": ["مستأجر"], "landlord": ["مؤجر"],
    "cheque": ["شيك"], "check": ["شيك"], "debt": ["دين"], "loan": ["قرض"],
    "penalty": ["عقوبة", "جزاء"], "punishment": ["عقوبة"], "imprisonment": ["حبس", "سجن"],
    "prison": ["سجن", "حبس"], "fine": ["غرامة"], "theft": ["سرقة"], "fraud": ["نصب", "احتيال"],
    "assault": ["ضرب", "اعتداء"], "murder": ["قتل"], "drugs": ["مخدرات"], "alcohol": ["خمر", "مسكر"],
    "bribery": ["رشوة"], "forgery": ["تزوير"], "kidnapping": ["خطف"], "defamation": ["سب", "قذف"],
    "traffic": ["مرور"], "driving licence": ["رخصة قيادة", "إجازة سوق"], "driving license": ["رخصة قيادة", "إجازة سوق"],
    "licence": ["رخصة", "ترخيص"], "license": ["رخصة", "ترخيص"], "vehicle": ["مركبة", "سيارة"],
    "residence": ["إقامة"], "deportation": ["إبعاد"], "nationality": ["جنسية"], "passport": ["جواز"],
    "visa": ["تأشيرة", "سمة"], "company": ["شركة"], "bankruptcy": ["إفلاس"], "court": ["محكمة"],
    "appeal": ["استئناف", "طعن"], "cassation": ["تمييز"], "judgment": ["حكم"], "judgement": ["حكم"],
    "evidence": ["إثبات", "بينة"], "witness": ["شاهد", "شهادة"], "compensation": ["تعويض"],
    "injury": ["إصابة"], "disability": ["إعاقة"], "pension": ["معاش", "تقاعد"],
    "insurance": ["تأمين"], "consumer": ["مستهلك"], "price": ["سعر", "ثمن"], "refund": ["رد", "استرداد"],
    "donation": ["تبرع"], "charity": ["خيري"], "domestic worker": ["عمالة منزلية", "عامل منزلي"],
    "privacy": ["خصوصية"], "cybercrime": ["تقنية المعلومات", "معلوماتية"],
    "environment": ["بيئة"], "pollution": ["تلوث"], "constitution": ["دستور"],
    "property": ["ملكية", "عقار"], "ownership": ["ملكية"], "sale": ["بيع"], "purchase": ["شراء"],
    "signature": ["توقيع"], "power of attorney": ["وكالة", "توكيل"], "notarization": ["توثيق"],
    "human trafficking": ["اتجار بالأشخاص"], "money laundering": ["غسل الأموال"],
    "electronic": ["إلكتروني", "إلكترونية"], "age": ["سن", "عمر"], "death": ["وفاة", "موت"],
    "birth": ["ولادة", "ميلاد"], "name": ["اسم"], "address": ["عنوان"], "fee": ["رسم", "رسوم"],
    "tax": ["ضريبة"], "customs": ["جمرك", "جمارك"], "police": ["شرطة"], "prosecution": ["نيابة"],
    "investigation": ["تحقيق"], "arrest": ["قبض", "توقيف"], "bail": ["كفالة", "إفراج"]
  };
  var TERM_KEYS = Object.keys(TERMS).sort(function (a, b) { return b.length - a.length; });

  function currentLaw() {
    return laws.filter(function (l) { return l.id === sel.value; })[0] || null;
  }

  /* يعمل بعد مرشّح العارض المضمّن (سُجّل بعده) فيتجاوزه عند بحث إنجليزي */
  function englishFilter() {
    updateSuggest();
    if (lang() !== "en") return;
    var raw = q.value.trim().toLowerCase();
    if (!raw || !/[a-z]/.test(raw)) return;
    var cur = currentLaw();
    if (!cur) return;

    var groups = null; /* كل مجموعة: بدائل عربية، ويُشترط تحقق كل مجموعة */
    var artMatch = /^(?:article|art\.?)?\s*(\d+)\s*(bis)?$/.exec(raw);
    if (artMatch) {
      var num = artMatch[1], bis = !!artMatch[2];
      groups = null;
      applyFilter(cur, function (a) {
        var n = norm(a.n);
        if (bis) return n.indexOf(num) === 0 && n.indexOf("مكرر") > -1;
        return n === num || n.indexOf(num + " ") === 0 || n.indexOf(num + "(") === 0;
      });
      return;
    }
    var rest = " " + raw.replace(/[^a-z ]+/g, " ").replace(/\s+/g, " ") + " ";
    groups = [];
    TERM_KEYS.forEach(function (k) {
      if (rest.indexOf(" " + k + " ") > -1) {
        groups.push(TERMS[k].map(norm));
        rest = rest.replace(" " + k + " ", " ");
      }
    });
    if (!groups.length) return; /* كلمة إنجليزية غير معروفة: تبقى نتيجة العارض */
    applyFilter(cur, function (a) {
      var hay = norm(a.n + " " + (a.heading || "") + " " + a.text);
      return groups.every(function (alts) {
        return alts.some(function (alt) { return hay.indexOf(alt) > -1; });
      });
    });
  }

  function applyFilter(cur, hitFn) {
    var shown = 0;
    cur.articles.forEach(function (a) {
      var hit = hitFn(a);
      var el = document.getElementById("art-" + a.slug);
      if (el) el.hidden = !hit;
      var link = idx.querySelector('a[data-slug="' + a.slug + '"]');
      if (link) link.hidden = !hit;
      if (hit) shown++;
    });
    var empty = document.getElementById("lvEmpty");
    if (empty) empty.hidden = shown > 0;
    if (meta) {
      meta.textContent = cur.titleEn + " — " + cur.articles.length +
        " articles · " + shown + " shown";
    }
  }

  q.addEventListener("input", function () {
    englishFilter();
    transformHeads(lang() === "en");
  });
  sel.addEventListener("change", function () {
    /* مستمع العارض سُجّل قبلنا، فإعادة البناء تمّت عند وصولنا هنا */
    apply();
  });

  /* ---------- 2+3+4) عنوان التبويب والوصف ورابط الأدوات ورؤوس المواد ---------- */
  var PAGE = {
    ar: {
      title: "عارض القوانين — القانون بالكويتي",
      desc: "عارض القوانين: نصوص مواد القوانين الكويتية مادةً مادة، مع فهرس وبحث ونسخ لكل مادة ورابط ملف PDF الأصلي.",
      tools: "الأدوات القانونية"
    },
    en: {
      title: "Law Viewer — Alqanun Balkuwaiti",
      desc: "Law Viewer: Kuwaiti laws article by article, with an index, search, " +
            "one-tap copy for every article and a link to the original PDF. " +
            "Article texts are in Arabic as enacted; the Arabic text is authoritative.",
      tools: "Legal Tools"
    }
  };

  function setMeta(selector, value) {
    var m = document.querySelector(selector);
    if (m) m.setAttribute("content", value);
  }

  function articleNoEn(n) {
    return String(n)
      .replace(/\s*مكررًا\s*/g, " (bis) ")
      .replace(/\(\s*أ\s*\)/g, "(a)").replace(/\(\s*ب\s*\)/g, "(b)")
      .replace(/\(\s*ج\s*\)/g, "(c)").replace(/\(\s*د\s*\)/g, "(d)")
      .replace(/\s+/g, " ").trim();
  }

  function apply() {
    var en = lang() === "en";
    var p = PAGE[en ? "en" : "ar"];

    banner.hidden = !en;
    hint.textContent = HINT[en ? "en" : "ar"];
    hint.setAttribute("dir", en ? "ltr" : "rtl");

    document.title = p.title;
    setMeta('meta[name="description"]', p.desc);
    setMeta('meta[property="og:title"]', p.title);
    setMeta('meta[property="og:description"]', p.desc);
    setMeta('meta[name="twitter:title"]', p.title);
    setMeta('meta[name="twitter:description"]', p.desc);

    var toolsLink = document.querySelector('nav.main a[href="tools.html"]');
    if (toolsLink) toolsLink.textContent = p.tools;

    transformHeads(en);

    /* تأكيد الاعتماد في الملاحظة الختامية الإنجليزية */
    if (en && note && note.textContent &&
        note.textContent.indexOf("Arabic text is the authoritative") === -1) {
      note.textContent += " The Arabic text is the authoritative text.";
    }

    updateSuggest();
    if (en && q.value.trim()) englishFilter();
  }

  /* رؤوس المواد: الرقم بالإنجليزية، وعنوان الباب العربي كما هو رسميًا */
  function transformHeads(en) {
    Array.prototype.forEach.call(box.querySelectorAll(".lv-art-head h3"), function (h3) {
      var first = h3.firstChild;
      if (!first || first.nodeType !== 3) return;
      var m = /^\s*المادة\s+(.+?)\s*$/.exec(first.nodeValue);
      if (en && m) {
        h3.setAttribute("dir", "ltr");
        h3.setAttribute("lang", "en");
        first.nodeValue = "Article " + articleNoEn(m[1]) + " ";
        var sec = h3.querySelector(".lv-sec");
        if (sec) { sec.setAttribute("dir", "rtl"); sec.setAttribute("lang", "ar"); }
      } else if (!en && /^\s*Article\s+/.test(first.nodeValue)) {
        /* العارض يعيد البناء بالعربية عند التبديل؛ هذا احتياط فقط */
        h3.setAttribute("dir", "rtl");
        h3.setAttribute("lang", "ar");
      }
    });

    /* فهرس المواد: «مكررًا» -> (bis) */
    if (en) {
      Array.prototype.forEach.call(idx.querySelectorAll("a[data-slug]"), function (a) {
        var m = /^Article\s+(.+)$/.exec(a.textContent.trim());
        if (m && /[\u0600-\u06FF]/.test(m[1])) {
          a.textContent = "Article " + articleNoEn(m[1]);
        }
      });
    }

  }

  /* العارض يعيد بناء المواد عند تبديل اللغة/القانون: نعيد التطبيق بعده */
  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    setTimeout(function () { scheduled = false; apply(); }, 0);
  }
  new MutationObserver(schedule).observe(document.documentElement,
    { attributes: true, attributeFilter: ["lang", "dir"] });
  new MutationObserver(schedule).observe(box, { childList: true });
  new MutationObserver(schedule).observe(idx, { childList: true });

  apply();
  /* site.js والعارض قد يبدّلان اللغة بعدنا عند التحميل */
  setTimeout(apply, 120);
})();
