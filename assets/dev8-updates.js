/* ============================================================
   القانون بالكويتي — صفحة «جديد التشريعات» (dev8)
   تُربط مع dev8-updates.css في updates.html بعد site.js.
   البيانات: أحدث القوانين والتعديلات المتاحة في مكتبتنا
   القانونية، منقولة حرفيًا من بيانات المكتبة الموثقة في
   site.js (العنوان والمرجع والوصف بالعربية والإنجليزية)،
   ومرتبة من الأحدث سنةً ثم رقمًا. روابط «عارض المواد»
   تستخدم معرّفات assets/laws-data.js (law.html?law=...).
   اللغة: تتبع آلية الموقع — localStorage مفتاح "qbk-lang"
   وزر #langToggle الذي يبدّل lang/dir على <html>.
   ============================================================ */
(function () {
  "use strict";

  var ITEMS = [
    {
      "year": 2026,
      "num": 87,
      "cat": "laws",
      "title": "قانون تنظيم العمل الخيري والإنساني — ترخيص جمع التبرعات (المادة 21)",
      "titleEn": "Charitable and Humanitarian Work Law — Donation Collection Licence (Article 21)",
      "ref": "المرسوم بقانون رقم 87 لسنة 2026",
      "refEn": "Decree-Law No. 87 of 2026",
      "desc": "حظر إقامة حملات جمع التبرعات قبل الحصول على ترخيص، واستثناء الجهات الحكومية، واشتراط موافقة وزارة الخارجية لحملات الخارج.",
      "descEn": "The ban on running donation-collection campaigns before obtaining a licence, the exemption for government entities, and the Foreign Ministry approval required for campaigns abroad.",
      "pdf": "assets/library/charity-article-21.pdf",
      "viewer": "charity-article-21"
    },
    {
      "year": 2026,
      "num": 80,
      "cat": "laws",
      "title": "قانون تنظيم القضاء — المرسوم بقانون رقم 80 لسنة 2026",
      "titleEn": "Judiciary Organisation Law — Decree-Law No. 80 of 2026",
      "ref": "المرسوم بقانون رقم 80 لسنة 2026 — المواد 1 إلى 75",
      "refEn": "Decree-Law No. 80 of 2026 — Articles 1 to 75",
      "desc": "النص الكامل لقانون تنظيم القضاء الصادر بالمرسوم بقانون رقم 80 لسنة 2026 (مواد الإصدار 1 إلى 11، والقانون المرافق المواد 1 إلى 75): تشكيل المحاكم واختصاصاتها، والمجلس الأعلى للقضاء، وأعضاء السلطة القضائية. نُشر في ملحق الجريدة الرسمية «الكويت اليوم» (العدد 1805، 26 أغسطس 2026)، ويلغي المرسوم بقانون رقم 23 لسنة 1990.",
      "descEn": "The full text of the Judiciary Organisation Law issued by Decree-Law No. 80 of 2026 (issuing articles 1 to 11, and the attached law Articles 1 to 75): the formation and jurisdiction of the courts, the Supreme Judicial Council, and members of the judiciary. Published in the supplement to the Official Gazette «Kuwait Al-Youm» (Issue 1805, 26 August 2026); it repeals Decree-Law No. 23 of 1990.",
      "pdf": "assets/library/judiciary-80-2026.pdf",
      "viewer": "judiciary-80-2026"
    },
    {
      "year": 2025,
      "num": 72,
      "cat": "amendments",
      "title": "مرسوم بقانون رقم 72 لسنة 2025 بشأن الدعاوى قليلة القيمة",
      "titleEn": "Decree-Law No. 72 of 2025 on Small-Value Claims",
      "ref": "مرسوم بقانون — الدعاوى قليلة القيمة",
      "refEn": "Decree-Law — small-value claims",
      "desc": "النص الكامل للمرسوم بقانون بشأن الدعاوى قليلة القيمة وإجراءات نظرها والفصل فيها.",
      "descEn": "The full text of the Decree-Law on small-value claims and the procedures for hearing and deciding them.",
      "pdf": "assets/library/small-claims-72-2025.pdf",
      "viewer": "small-claims-72-2025"
    },
    {
      "year": 2025,
      "num": 65,
      "cat": "amendments",
      "title": "مرسوم بقانون رقم 65 لسنة 2025 بتعديل قانون الجزاء",
      "titleEn": "Decree-Law No. 65 of 2025 Amending the Penal Code",
      "ref": "يعدّل قانون الجزاء رقم 16 لسنة 1960",
      "refEn": "Amending Penal Code No. 16 of 1960",
      "desc": "النص الكامل للمرسوم بقانون الصادر سنة 2025 بتعديل أحكام من قانون الجزاء رقم 16 لسنة 1960.",
      "descEn": "The full text of the Decree-Law issued in 2025 amending provisions of the Penal Code No. 16 of 1960.",
      "pdf": "assets/library/amend-penal-65-2025.pdf",
      "viewer": "amend-penal-65-2025"
    },
    {
      "year": 2025,
      "num": 59,
      "cat": "amendments",
      "title": "قانون رقم 59 لسنة 2025 بتعديل المرافعات",
      "titleEn": "Law No. 59 of 2025 Amending the Civil and Commercial Procedures Law",
      "ref": "يعدّل قانون المرافعات المدنية والتجارية رقم 38 لسنة 1980",
      "refEn": "Amending the Civil and Commercial Procedures Law No. 38 of 1980",
      "desc": "النص الكامل للقانون الصادر سنة 2025 بتعديل أحكام من قانون المرافعات المدنية والتجارية رقم 38 لسنة 1980.",
      "descEn": "The full text of the law issued in 2025 amending provisions of the Civil and Commercial Procedures Law No. 38 of 1980.",
      "pdf": "assets/library/amend-procedures-59-2025.pdf",
      "viewer": "amend-procedures-59-2025"
    },
    {
      "year": 2025,
      "num": 58,
      "cat": "amendments",
      "title": "قانون رقم 58 لسنة 2025 بتعديل المادة 5 من قانون الإفلاس",
      "titleEn": "Law No. 58 of 2025 Amending Article 5 of the Bankruptcy Law",
      "ref": "يعدّل المادة 5 من قانون الإفلاس رقم 71 لسنة 2020",
      "refEn": "Amending Article 5 of Bankruptcy Law No. 71 of 2020",
      "desc": "النص الكامل للقانون القاضي بتعديل المادة 5 من قانون الإفلاس رقم 71 لسنة 2020.",
      "descEn": "The full text of the law amending Article 5 of the Bankruptcy Law No. 71 of 2020.",
      "pdf": "assets/library/amend-bankruptcy-58-2025.pdf",
      "viewer": "amend-bankruptcy-58-2025"
    },
    {
      "year": 2025,
      "num": 10,
      "cat": "amendments",
      "title": "قانون رقم 10 لسنة 2025 بتعديل المادة 26 من الأحوال الشخصية",
      "titleEn": "Law No. 10 of 2025 Amending Article 26 of the Personal Status Law",
      "ref": "يعدّل المادة 26 من قانون الأحوال الشخصية رقم 51 لسنة 1984",
      "refEn": "Amending Article 26 of Personal Status Law No. 51 of 1984",
      "desc": "النص الكامل للقانون القاضي بتعديل المادة 26 من قانون الأحوال الشخصية رقم 51 لسنة 1984.",
      "descEn": "The full text of the law amending Article 26 of the Personal Status Law No. 51 of 1984.",
      "pdf": "assets/library/amend-personal-status-10-2025.pdf",
      "viewer": "amend-personal-status-10-2025"
    },
    {
      "year": 2025,
      "num": 9,
      "cat": "amendments",
      "title": "مرسوم بقانون رقم 9 لسنة 2025 بشأن إلغاء المادة 153 من قانون الجزاء",
      "titleEn": "Decree-Law No. 9 of 2025 Repealing Article 153 of the Penal Code",
      "ref": "يلغي المادة 153 من قانون الجزاء رقم 16 لسنة 1960",
      "refEn": "Repealing Article 153 of Penal Code No. 16 of 1960",
      "desc": "النص الكامل للمرسوم بقانون القاضي بإلغاء المادة 153 من قانون الجزاء رقم 16 لسنة 1960.",
      "descEn": "The full text of the Decree-Law repealing Article 153 of the Penal Code No. 16 of 1960.",
      "pdf": "assets/library/decree-9-2025-penal-153.pdf",
      "viewer": "decree-9-2025-penal-153"
    },
    {
      "year": 2025,
      "num": 5,
      "cat": "amendments",
      "title": "تعديلات قانون المرور الصادرة سنة 2025",
      "titleEn": "Traffic Law Amendments Issued in 2025",
      "ref": "المرسوم بقانون رقم 5 لسنة 2025 — يعدّل قانون المرور رقم 67 لسنة 1976",
      "refEn": "Decree-Law No. 5 of 2025 — amending Traffic Law No. 67 of 1976",
      "desc": "أبرز تعديلات المخالفات المرورية بعد صدور المرسوم بقانون رقم 5 لسنة 2025 (من وزارة الداخلية): جدول المخالفات المعدّلة، وقيمة أمر الصلح، والعقوبة بعد إحالة المخالفة إلى المحكمة.",
      "descEn": "The key traffic-violation amendments following Decree-Law No. 5 of 2025 (from the Ministry of Interior): the amended violations table, the settlement (Amr Al-Sulh) amounts, and the penalty once a violation is referred to court.",
      "pdf": "assets/library/traffic-amendments-5-2025.pdf",
      "viewer": "traffic-amendments-5-2025"
    },
    {
      "year": 2024,
      "num": 116,
      "cat": "amendments",
      "title": "مرسوم بقانون رقم 116 لسنة 2024 بتعديل قانون الجنسية الكويتية",
      "titleEn": "Decree-Law No. 116 of 2024 Amending the Kuwaiti Nationality Law",
      "ref": "يعدّل قانون الجنسية الكويتية رقم 15 لسنة 1959",
      "refEn": "Amending Kuwaiti Nationality Law No. 15 of 1959",
      "desc": "النص الكامل للمرسوم بقانون رقم 116 لسنة 2024 بتعديل بعض أحكام قانون الجنسية الكويتية — تعديل المواد 7 و8 و13، وإضافة المادة 7 مكررًا (أ)، وإلغاء بعض أحكام المادتين 5 و9. وملف قانون الجنسية المتاح في المكتبة حاليًا هو نسخة سنة 2013، أي قبل هذا التعديل.",
      "descEn": "The full text of Decree-Law No. 116 of 2024 amending certain provisions of the Kuwaiti Nationality Law — amending Articles 7, 8 and 13, adding Article 7 bis (a), and repealing certain provisions of Articles 5 and 9. The Nationality Law file currently in the library is the 2013 edition, i.e. before this amendment.",
      "pdf": "assets/library/amend-nationality-116-2024.pdf",
      "viewer": "amend-nationality-116-2024"
    },
    {
      "year": 2024,
      "num": 114,
      "cat": "laws",
      "title": "قانون إقامة الأجانب رقم 114 لسنة 2024",
      "titleEn": "Foreigners' Residence Law No. 114 of 2024",
      "ref": "النص الرسمي الكامل",
      "refEn": "Complete official text",
      "desc": "النص الكامل لقانون إقامة الأجانب الجديد الصادر بالمرسوم بقانون رقم 114 لسنة 2024: سمات الدخول والإقامة، والتزامات المستقدِم، وحالات الإبعاد، والعقوبات، ومرفقة به المذكرة الإيضاحية للمرسوم بقانون من ملف وزارة العدل الرسمي.",
      "descEn": "The full text of the new Foreigners' Residence Law issued by Decree-Law No. 114 of 2024: entry visas and residence, the sponsor's obligations, deportation cases, and penalties, with the Decree-Law's explanatory memorandum from the official Ministry of Justice file attached.",
      "pdf": "assets/library/residence-114-2024.pdf",
      "viewer": "residence-114-2024"
    },
    {
      "year": 2023,
      "num": 354,
      "cat": "laws",
      "title": "لائحة إدارة النفايات البلدية والنظافة العامة — المركبات المهملة (المادة 12)",
      "titleEn": "Municipal Waste Management and Public Cleanliness Regulation — Neglected Vehicles (Article 12)",
      "ref": "القرار الوزاري رقم 354 لسنة 2023",
      "refEn": "Ministerial Decision No. 354 of 2023",
      "desc": "حظر ترك المركبات المهملة والمعطوبة والقوارب البحرية والبيوت والشاليهات الجاهزة والمتنقلة في الشوارع وعلى الأرصفة وفي الساحات والميادين العامة المفتوحة.",
      "descEn": "The ban on leaving neglected or broken-down vehicles, boats, and ready-made or mobile houses and chalets in streets, on pavements, or in open public squares and plazas.",
      "pdf": "assets/library/waste-regulation-article-12.pdf",
      "viewer": "waste-regulation-article-12"
    },
    {
      "year": 2023,
      "num": 121,
      "cat": "amendments",
      "title": "قانون رقم 121 لسنة 2023 بتعديل قانون التأمينات الاجتماعية",
      "titleEn": "Law No. 121 of 2023 Amending the Social Insurance Law",
      "ref": "يعدّل قانون التأمينات الاجتماعية رقم 61 لسنة 1976",
      "refEn": "Amending Social Insurance Law No. 61 of 1976",
      "desc": "النص الكامل للقانون رقم 121 لسنة 2023 بتعديل قانون التأمينات الاجتماعية وقانون معاشات ومكافآت تقاعد العسكريين — رفع الحد الأدنى للمعاش التقاعدي إلى 1615 دينارًا شهريًا لمن يعول سبعة أولاد فأكثر.",
      "descEn": "The full text of Law No. 121 of 2023 amending the Social Insurance Law and the Military Pensions Law — raising the minimum retirement pension to 1,615 dinars per month for those supporting seven or more children.",
      "pdf": "assets/library/amend-insurance-121-2023.pdf",
      "viewer": "amend-insurance-121-2023"
    }
  ];

  var STR = {
    ar: {
      docTitle: "جديد التشريعات — القانون بالكويتي",
      metaDesc: "أحدث القوانين والتعديلات المتاحة في المكتبة القانونية لموقع القانون بالكويتي، مرتبة من الأحدث، مع روابط لعارض المواد وملفات النصوص الكاملة.",
      navLabel: "جديد التشريعات",
      title: "جديد التشريعات",
      lead: "أحدث القوانين والتعديلات المتاحة في مكتبتنا القانونية، مرتبة من الأحدث إلى الأقدم. اضغط «عارض المواد» لقراءة النص مادةً مادة، أو «النص الكامل (PDF)» للاطلاع على الملف كاملًا.",
      searchPh: "ابحث برقم القانون أو موضوعه…",
      searchLabel: "بحث في جديد التشريعات",
      yearLabel: "السنة", allYears: "كل السنوات",
      all: "الكل", laws: "قوانين", amendments: "تعديلات",
      kindLaw: "قانون", kindAmendment: "تعديل",
      count: function (n) { return "عدد النتائج: " + n; },
      empty: "لا توجد نتائج مطابقة لبحثك. جرّب كلمة أخرى أو أعد ضبط المرشحات.",
      viewer: "عارض المواد", pdf: "النص الكامل (PDF)", library: "المكتبة القانونية",
      footNote: "النصوص المعروضة هي المتاحة في مكتبتنا القانونية من المصادر الرسمية، ويُرجع دائمًا إلى الجريدة الرسمية «الكويت اليوم» والجهة المصدرة للتحقق من النص النهائي وتاريخ النفاذ. المحتوى توعية قانونية عامة وليس استشارة قانونية."
    },
    en: {
      docTitle: "Latest Legislation — Alqanun Balkuwaiti",
      metaDesc: "The latest laws and amendments available in the legal library of Alqanun Balkuwaiti, newest first, with links to the article viewer and the full-text files.",
      navLabel: "Latest Legislation",
      title: "Latest Legislation",
      lead: "The latest laws and amendments available in our legal library, ordered from newest to oldest. Open the article viewer to read the text article by article, or the full text (PDF) to see the complete file.",
      searchPh: "Search by law number or subject…",
      searchLabel: "Search latest legislation",
      yearLabel: "Year", allYears: "All years",
      all: "All", laws: "Laws", amendments: "Amendments",
      kindLaw: "Law", kindAmendment: "Amendment",
      count: function (n) { return n + (n === 1 ? " result" : " results"); },
      empty: "No results match your search. Try another word or reset the filters.",
      viewer: "Article viewer", pdf: "Full text (PDF)", library: "Legal library",
      footNote: "The texts shown are those available in our legal library from official sources; always refer to the Official Gazette «Kuwait Al-Youm» and the issuing authority to verify the final text and its entry into force. The content is general legal awareness, not legal advice."
    }
  };

  function lang() {
    var saved = null;
    try { saved = window.localStorage.getItem("qbk-lang"); } catch (e) {}
    if (saved === "en" || saved === "ar") return saved;
    return (document.documentElement.getAttribute("lang") || "ar").indexOf("en") === 0 ? "en" : "ar";
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function normalize(s) {
    return String(s || "").toLowerCase()
      .replace(/[ً-ٰٟ]/g, "").replace(/[إأآ]/g, "ا").replace(/ة/g, "ه")
      .replace(/ى/g, "ي").replace(/\s+/g, " ").trim();
  }

  var state = { kind: "all", year: "all", q: "" };
  var root, els = {};

  function years() {
    var seen = {}, out = [];
    ITEMS.forEach(function (it) { if (!seen[it.year]) { seen[it.year] = 1; out.push(it.year); } });
    return out.sort(function (a, b) { return b - a; });
  }

  function filtered() {
    var q = normalize(state.q);
    return ITEMS.filter(function (it) {
      if (state.kind !== "all" && it.cat !== state.kind) return false;
      if (state.year !== "all" && String(it.year) !== state.year) return false;
      if (!q) return true;
      var hay = normalize(it.title + " " + it.titleEn + " " + it.ref + " " + it.refEn +
        " " + it.year + " " + it.num);
      return q.split(" ").every(function (w) { return hay.indexOf(w) !== -1; });
    });
  }

  function renderChrome() {
    var lng = lang(), t = STR[lng];
    document.title = t.docTitle;
    ["description", "og:description", "twitter:description"].forEach(function (name) {
      var sel = name.indexOf("og:") === 0 ? 'meta[property="' + name + '"]'
        : 'meta[name="' + name + '"]';
      var m = document.querySelector(sel);
      if (m) m.setAttribute("content", t.metaDesc);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-dev8-updates-label]"),
      function (el) { el.textContent = t.navLabel; });
    if (!root) return;
    root.dir = lng === "en" ? "ltr" : "rtl";
    els.title.textContent = t.title;
    els.lead.textContent = t.lead;
    els.search.placeholder = t.searchPh;
    els.search.setAttribute("aria-label", t.searchLabel);
    els.yearLabel.textContent = t.yearLabel;
    var cur = els.year.value || "all";
    els.year.innerHTML = "";
    var all = document.createElement("option");
    all.value = "all"; all.textContent = t.allYears;
    els.year.appendChild(all);
    years().forEach(function (y) {
      var o = document.createElement("option");
      o.value = String(y); o.textContent = String(y);
      els.year.appendChild(o);
    });
    els.year.value = cur;
    els.filters.forEach(function (b) {
      b.textContent = t[b.getAttribute("data-kind") === "all" ? "all"
        : b.getAttribute("data-kind")];
      b.setAttribute("aria-pressed", state.kind === b.getAttribute("data-kind") ? "true" : "false");
    });
    els.footNote.textContent = t.footNote;
  }

  function renderList() {
    var lng = lang(), t = STR[lng], list = filtered();
    els.count.textContent = t.count(list.length);
    if (!list.length) {
      els.grid.innerHTML = '<div class="d8u-empty">' + esc(t.empty) + "</div>";
      return;
    }
    els.grid.innerHTML = list.map(function (it) {
      var title = lng === "en" ? it.titleEn : it.title;
      var ref = lng === "en" ? it.refEn : it.ref;
      var desc = lng === "en" ? it.descEn : it.desc;
      var kind = it.cat === "amendments" ? t.kindAmendment : t.kindLaw;
      var links = "";
      if (it.viewer) {
        links += '<a class="d8u-primary" href="law.html?law=' +
          encodeURIComponent(it.viewer) + '">' + esc(t.viewer) + "</a>";
      }
      if (it.pdf) {
        links += '<a class="d8u-ghost" href="' + esc(it.pdf) +
          '" target="_blank" rel="noopener">' + esc(t.pdf) + "</a>";
      }
      links += '<a class="d8u-ghost" href="library.html">' + esc(t.library) + "</a>";
      return '<article class="d8u-card">' +
        '<div class="d8u-badges"><span class="d8u-year-badge">' + esc(it.year) + "</span>" +
        '<span class="d8u-kind">' + esc(kind) + "</span></div>" +
        "<h3>" + esc(title) + "</h3>" +
        '<p class="d8u-ref">' + esc(ref) + "</p>" +
        '<p class="d8u-desc">' + esc(desc) + "</p>" +
        '<div class="d8u-links">' + links + "</div></article>";
    }).join("");
  }

  function render() { renderChrome(); if (root) renderList(); }

  function init() {
    root = document.getElementById("dev8Updates");
    if (root) {
      root.classList.add("dev8-updates");
      root.innerHTML =
        '<div class="sec-head"><h2 id="dev8UpdatesTitle"></h2><p class="d8u-lead"></p></div>' +
        '<div class="d8u-tools">' +
          '<div class="d8u-search"><input type="search" id="d8uSearch" autocomplete="off" /></div>' +
          '<div class="d8u-year"><label id="d8uYearLabel" for="d8uYear" class="d8u-sr"></label>' +
          '<select id="d8uYear"></select></div>' +
          '<div class="d8u-filters" role="group">' +
            '<button type="button" class="d8u-filter" data-kind="all"></button>' +
            '<button type="button" class="d8u-filter" data-kind="laws"></button>' +
            '<button type="button" class="d8u-filter" data-kind="amendments"></button>' +
          "</div></div>" +
        '<p class="d8u-count" role="status"></p>' +
        '<div class="d8u-grid"></div>' +
        '<p class="d8u-foot-note"></p>';
      els = {
        title: root.querySelector("#dev8UpdatesTitle"),
        lead: root.querySelector(".d8u-lead"),
        search: root.querySelector("#d8uSearch"),
        year: root.querySelector("#d8uYear"),
        yearLabel: root.querySelector("#d8uYearLabel"),
        filters: Array.prototype.slice.call(root.querySelectorAll(".d8u-filter")),
        count: root.querySelector(".d8u-count"),
        grid: root.querySelector(".d8u-grid"),
        footNote: root.querySelector(".d8u-foot-note")
      };
      els.yearLabel.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)";
      els.search.addEventListener("input", function () {
        state.q = els.search.value; renderList();
      });
      els.year.addEventListener("change", function () {
        state.year = els.year.value; renderList();
      });
      els.filters.forEach(function (b) {
        b.addEventListener("click", function () {
          state.kind = b.getAttribute("data-kind");
          renderChrome(); renderList();
        });
      });
    }
    render();
    var toggle = document.getElementById("langToggle");
    if (toggle) toggle.addEventListener("click", function () { setTimeout(render, 0); });
  }

  window.QBKUpdates = { items: ITEMS, render: render };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else { init(); }
})();
