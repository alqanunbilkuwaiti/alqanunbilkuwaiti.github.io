/* القانون بالكويتي — خريطة المحاكم والجهات
   المواقع والعناوين العامة من وزارة العدل والجهات الرسمية،
   والخريطة توضيحية لمواضع الجهات، والاتجاهات الدقيقة من زر الاتجاهات. */
(function () {
  "use strict";
  var root = document.getElementById("courtsMap");
  if (!root) return;
  var lang = (document.documentElement.lang === "en" ||
    localStorage.getItem("qbk-lang") === "en") ? "en" : "ar";
  function L(pair) { return pair[lang === "en" ? 1 : 0]; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var GOVS = {
    all: ["كل المحافظات", "All governorates"],
    capital: ["العاصمة", "Capital"],
    hawalli: ["حولي", "Hawalli"],
    farwaniya: ["الفروانية", "Farwaniya"],
    jahra: ["الجهراء", "Jahra"],
    ahmadi: ["الأحمدي", "Ahmadi"],
    mubarak: ["مبارك الكبير", "Mubarak Al-Kabeer"]
  };
  var TYPES = {
    all: ["الكل", "All"],
    court: ["المحاكم", "Courts"],
    entity: ["الجهات", "Authorities"]
  };
  var T = {
    ar: {
      search: "ابحث باسم المحكمة أو الجهة أو المنطقة…",
      nearest: "الأقرب لي",
      locating: "جارٍ تحديد موقعك…",
      geoFail: "تعذّر تحديد موقعك، فعّل إذن الموقع في متصفحك وحاول مرة ثانية.",
      directions: "الاتجاهات",
      official: "الموقع الرسمي",
      services: "شنو تخلّص هناك؟",
      count: function (n) { return "المعروض الآن: " + n + " من المحاكم والجهات"; },
      empty: "ما لقينا نتيجة مطابقة، جرّب كلمة ثانية أو أعد ضبط المرشحات.",
      mapNote: "خريطة توضيحية لمواضع المحاكم والجهات داخل الكويت، اضغط أي علامة مرقّمة لتظهر بطاقتها، وزر «الاتجاهات» يوصلك للموقع الدقيق. قبل ما تروح تأكد من العنوان ومواعيد العمل من الموقع الرسمي للجهة، فبعض الخدمات تُنجز إلكترونيًا أو بموعد.",
      km: function (d) { return "يبعد عنك تقريبًا " + d + " كم"; },
      sorted: "رتّبنا البطاقات من الأقرب إليك."
    },
    en: {
      search: "Search by court, authority or area…",
      nearest: "Nearest to me",
      locating: "Locating you…",
      geoFail: "We could not locate you. Allow location in your browser and try again.",
      directions: "Directions",
      official: "Official website",
      services: "What can you do there?",
      count: function (n) { return "Showing " + n + " courts and authorities"; },
      empty: "No matching result. Try another word or reset the filters.",
      mapNote: "A schematic map of court and authority locations in Kuwait. Tap any numbered marker to open its card; the Directions button takes you to the exact location. Before you go, confirm the address and working hours on the authority's official website, as some services are online or by appointment.",
      km: function (d) { return "About " + d + " km from you"; },
      sorted: "Cards are sorted from nearest to you."
    }
  }[lang];

  function place(id, type, gov, name, area, services, lat, lon, url) {
    return { id: id, type: type, gov: gov, name: name, area: area,
             services: services, lat: lat, lon: lon, url: url || "" };
  }
  var PLACES = [
    place("palace", "court", "capital",
      ["قصر العدل — محاكم العاصمة", "Palace of Justice — Capital courts"],
      ["مدينة الكويت، القبلة، شارع أبو بكر الصديق", "Kuwait City, Qibla, Abu Bakr Al-Siddiq Street"],
      ["محكمة التمييز والاستئناف والكلية وإدارة التنفيذ بمحافظة العاصمة، ورفع الدعاوى ومتابعتها بحسب الاختصاص.",
       "Court of Cassation, Court of Appeal, Court of First Instance and the Capital Execution Department; filing and following claims by jurisdiction."],
      29.369, 47.967, "https://www.moj.gov.kw"),
    place("hawalli-court", "court", "hawalli",
      ["مجمع محاكم حولي", "Hawalli Courts Complex"],
      ["منطقة حولي، مبنى خدمات التقاضي", "Hawalli area, Litigation Services Building"],
      ["محاكم محافظة حولي وإدارة تنفيذ حولي والاستشارات الأسرية بحسب الاختصاص.",
       "Hawalli governorate courts, Hawalli Execution Department and family counselling, by jurisdiction."],
      29.332, 48.028, "https://www.moj.gov.kw"),
    place("farwaniya-court", "court", "farwaniya",
      ["مجمع محاكم الفروانية — الرقعي", "Farwaniya Courts Complex — Riggae"],
      ["الرقعي، قطعة 2، شارع مطلق عيد البغيلي", "Riggae, Block 2, Mutlaq Eid Al-Bughaili Street"],
      ["محاكم محافظة الفروانية وإدارة تنفيذ الفروانية والاستشارات الأسرية والتسجيل العقاري بالمحافظة.",
       "Farwaniya governorate courts, Farwaniya Execution Department, family counselling and governorate real-estate registration."],
      29.302, 47.914, "https://www.moj.gov.kw"),
    place("jahra-court", "court", "jahra",
      ["مجمع محاكم الجهراء", "Jahra Courts Complex"],
      ["منطقة الجهراء، المجمع الجديد بين مركز سلطان ومنتجع سليل الجهراء", "Jahra area, the new complex between Sultan Center and Saleel Al-Jahra Resort"],
      ["محاكم محافظة الجهراء وإدارة تنفيذ الجهراء والاستشارات الأسرية والتسجيل العقاري بالمحافظة.",
       "Jahra governorate courts, Jahra Execution Department, family counselling and governorate real-estate registration."],
      29.353, 47.661, "https://www.moj.gov.kw"),
    place("ahmadi-court", "court", "ahmadi",
      ["مجمع محاكم الأحمدي — الصباحية", "Ahmadi Courts Complex — Sabahiya"],
      ["منطقة الصباحية بمحافظة الأحمدي", "Sabahiya area, Ahmadi Governorate"],
      ["محاكم محافظتي الأحمدي ومبارك الكبير وإدارة التنفيذ لهما والتسجيل العقاري بالأحمدي.",
       "Courts for Ahmadi and Mubarak Al-Kabeer governorates, their Execution Department and Ahmadi real-estate registration."],
      29.118, 48.099, "https://www.moj.gov.kw"),
    place("family-court", "court", "mubarak",
      ["محكمة الأسرة — المهبولة", "Family Court — Mahboula"],
      ["منطقة المهبولة، مبنى E", "Mahboula area, Building E"],
      ["دعاوى الأحوال الشخصية والأسرة بحسب الاختصاص المكاني، ومنها الزواج والطلاق والحضانة والنفقات.",
       "Personal-status and family claims by territorial jurisdiction, including marriage, divorce, custody and maintenance."],
      29.145, 48.115, "https://www.moj.gov.kw"),
    place("reconciliation", "court", "mubarak",
      ["مركز إصلاح ذات البين — أبو فطيرة", "Family Reconciliation Centre — Abu Fatira"],
      ["منطقة أبو فطيرة بمحافظة مبارك الكبير", "Abu Fatira area, Mubarak Al-Kabeer Governorate"],
      ["محاولة الصلح في المنازعات الأسرية قبل نظر الدعوى، بحسب ما يقرره القانون وإحالة المحكمة.",
       "Attempting settlement of family disputes before the claim is heard, as the law and court referral provide."],
      29.235, 48.085, "https://www.moj.gov.kw"),
    place("ministries", "entity", "capital",
      ["مجمع الوزارات — وزارة العدل والتسجيل العقاري", "Ministries Complex — Ministry of Justice & Real Estate Registration"],
      ["مدينة الكويت، مجمع الوزارات، بلوك 15 للتسجيل العقاري بالعاصمة", "Kuwait City, Ministries Complex, Block 15 for Capital real-estate registration"],
      ["إدارة التسجيل العقاري بمحافظة العاصمة وخدمات وزارة العدل الإدارية، وباقي فروع التسجيل العقاري في مجمعات محاكم الفروانية والجهراء والأحمدي.",
       "Capital Real Estate Registration Department and Ministry of Justice administrative services; other registration branches sit in the Farwaniya, Jahra and Ahmadi courts complexes."],
      29.376, 47.978, "https://www.moj.gov.kw"),
    place("prosecution", "entity", "capital",
      ["النيابة العامة", "Public Prosecution"],
      ["مقار النيابة بمجمعات المحاكم، والعنوان التفصيلي بحسب النيابة المختصة في الموقع الرسمي", "Prosecution offices in the courts complexes; exact address by competent prosecution office on the official website"],
      ["الشكاوى الجزائية والتحقيق فيها، ومنها شكوى الشيك بدون رصيد خلال 4 أشهر من تاريخ الشيك.",
       "Criminal complaints and their investigation, including a bounced-cheque complaint within 4 months of the cheque date."],
      29.365, 47.960, "https://www.moj.gov.kw"),
    place("manpower", "entity", "farwaniya",
      ["الهيئة العامة للقوى العاملة", "Public Authority for Manpower"],
      ["المقر الرئيسي بالرقعي، ووحدات علاقات العمل في المحافظات الست", "Head office in Riggae, with labour-relations units in all six governorates"],
      ["شكاوى ومنازعات العمل في القطاع الأهلي قبل رفع الدعوى العمالية، والتظلم من بلاغ التغيب خلال 60 يومًا من تسجيله، وكشوف تحويل الرواتب.",
       "Private-sector labour complaints and disputes before a labour claim, objecting to an absence report within 60 days, and salary-transfer statements."],
      29.300, 47.900, "https://www.manpower.gov.kw"),
    place("moi", "entity", "mubarak",
      ["وزارة الداخلية والمخافر", "Ministry of Interior & police stations"],
      ["المخافر والإدارات موزعة على المحافظات، والعنوان التفصيلي في الموقع الرسمي", "Police stations and departments across the governorates; exact addresses on the official website"],
      ["البلاغات الجزائية وشؤون الإقامة والكفيل وبلاغات التغيب من جهة التسجيل والمتابعة الأمنية.",
       "Criminal reports, residency and sponsor matters, and absence reports on the registration and security side."],
      29.240, 48.060, "https://www.moi.gov.kw"),
    place("pifss", "entity", "capital",
      ["المؤسسة العامة للتأمينات الاجتماعية", "Public Institution for Social Security"],
      ["مدينة الكويت، وفروعها بالمحافظات، والعنوان التفصيلي في الموقع الرسمي", "Kuwait City, with governorate branches; exact addresses on the official website"],
      ["المعاشات والتأمينات الاجتماعية وحسابها وتصحيح أخطائها للمشتركين والمتقاعدين.",
       "Pensions and social insurance, their calculation and correction of errors, for subscribers and pensioners."],
      29.380, 47.985, "https://www.pifss.gov.kw"),
    place("notary", "entity", "capital",
      ["إدارة التوثيق", "Notarisation Department"],
      ["قصر العدل وفروع التوثيق بمجمعات المحاكم", "Palace of Justice and notarisation branches in the courts complexes"],
      ["توثيق الوكالات والمحررات والإقرارات الرسمية، وراجع نطاق الوكالة بندًا بندًا قبل التوقيع.",
       "Notarising powers of attorney, deeds and official acknowledgments; review a power's scope clause by clause before signing."],
      29.372, 47.970, "https://www.moj.gov.kw"),
    place("consumer", "entity", "capital",
      ["حماية المستهلك — وزارة التجارة والصناعة", "Consumer Protection — Ministry of Commerce & Industry"],
      ["مدينة الكويت ومراكز الخدمة بالمحافظات، والعنوان التفصيلي في الموقع الرسمي", "Kuwait City and governorate service centres; exact addresses on the official website"],
      ["السلعة المعيبة والفاتورة والتخفيضات والإعلانات المضللة، واحتفظ بالفاتورة دائمًا.",
       "Defective goods, invoices, sales and misleading adverts; always keep the invoice."],
      29.384, 47.992, ""),
    place("municipality", "entity", "capital",
      ["بلدية الكويت", "Kuwait Municipality"],
      ["مدينة الكويت وفروع البلدية بالمحافظات، والعنوان التفصيلي في الموقع الرسمي", "Kuwait City and municipality branches in the governorates; exact addresses on the official website"],
      ["تراخيص البناء والمخالفات الإنشائية وإشغالات الطرق والأرصفة والنظافة العامة.",
       "Building licences, construction violations, road and pavement occupancy, and public cleanliness."],
      29.366, 47.982, ""),
    place("disability", "entity", "hawalli",
      ["الهيئة العامة لشؤون ذوي الإعاقة", "Public Authority for Disability Affairs"],
      ["محافظة حولي، والعنوان التفصيلي في الموقع الرسمي", "Hawalli Governorate; exact address on the official website"],
      ["شؤون ذوي الإعاقة وخدماتهم وحقوقهم، ومنها ما يتصل بمواقف ذوي الإعاقة وحمايتها.",
       "Affairs, services and rights of persons with disabilities, including protection of disability parking spaces."],
      29.325, 48.020, "")
  ];

  var state = { q: "", gov: "all", type: "all", active: "", user: null, sorted: false };

  function project(lat, lon) {
    var x = (lon - 47.35) / (48.35 - 47.35) * 520;
    var y = (29.68 - lat) / (29.68 - 28.82) * 560;
    return [Math.max(18, Math.min(502, x)), Math.max(18, Math.min(542, y))];
  }
  function distKm(a, b, c, d) {
    var R = 6371, p = Math.PI / 180;
    var h = Math.sin((c - a) * p / 2) * Math.sin((c - a) * p / 2) +
      Math.cos(a * p) * Math.cos(c * p) *
      Math.sin((d - b) * p / 2) * Math.sin((d - b) * p / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function visible() {
    var q = state.q.trim().toLowerCase();
    var list = PLACES.filter(function (p) {
      return (state.gov === "all" || p.gov === state.gov) &&
        (state.type === "all" || p.type === state.type) &&
        (!q || (p.name[0] + " " + p.name[1] + " " + p.area[0] + " " + p.area[1] +
          " " + p.services[0] + " " + p.services[1]).toLowerCase().indexOf(q) !== -1);
    });
    if (state.sorted && state.user) {
      list = list.slice().sort(function (a, b) {
        return distKm(state.user[0], state.user[1], a.lat, a.lon) -
               distKm(state.user[0], state.user[1], b.lat, b.lon);
      });
    }
    return list;
  }
  function chips(map, key) {
    return Object.keys(map).map(function (k) {
      return '<button type="button" class="cm-chip" data-' + key + '="' + k +
        '" aria-pressed="' + (state[key] === k) + '">' + esc(L(map[k])) + "</button>";
    }).join("");
  }
  function render() {
    var list = visible();
    var ids = {};
    list.forEach(function (p) { ids[p.id] = true; });
    var pins = PLACES.map(function (p, i) {
      var xy = project(p.lat, p.lon);
      return '<g class="cm-pin' + (state.active === p.id ? " is-active" : "") +
        (ids[p.id] ? "" : " is-dim") + '" data-pin="' + p.id + '" tabindex="0" role="button" aria-label="' +
        esc(L(p.name)) + '"><circle cx="' + xy[0].toFixed(0) + '" cy="' + xy[1].toFixed(0) +
        '" r="15"></circle><text x="' + xy[0].toFixed(0) + '" y="' + (xy[1] + 5).toFixed(0) +
        '">' + (i + 1) + "</text></g>";
    }).join("");
    var govLabels = [
      ["capital", 29.48, 47.82], ["hawalli", 29.34, 48.22], ["farwaniya", 29.18, 47.78],
      ["jahra", 29.48, 47.52], ["ahmadi", 28.94, 47.92], ["mubarak", 29.20, 48.24]
    ].map(function (g) {
      var xy = project(g[1], g[2]);
      return '<text class="cm-gov-label" x="' + xy[0].toFixed(0) + '" y="' +
        xy[1].toFixed(0) + '" text-anchor="middle">' + esc(L(GOVS[g[0]])) + "</text>";
    }).join("");
    var cards = list.length ? list.map(function (p) {
      var n = PLACES.indexOf(p) + 1;
      var dir = "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(p.name[0] + " الكويت");
      var d = (state.user) ? '<p class="cm-dist">' +
        esc(T.km(distKm(state.user[0], state.user[1], p.lat, p.lon).toFixed(1))) + "</p>" : "";
      return '<article class="cm-card' + (state.active === p.id ? " is-active" : "") +
        '" id="cm-' + p.id + '"><span class="cm-badge">' + esc(L(GOVS[p.gov])) +
        " — " + esc(L(TYPES[p.type])) + '</span><h3><span class="cm-num">' + n + "</span>" +
        esc(L(p.name)) + "</h3><p>" + esc(L(p.area)) + "</p><p><strong>" + esc(T.services) +
        "</strong> " + esc(L(p.services)) + "</p>" + d +
        '<div class="cm-links"><a href="' + dir + '" target="_blank" rel="noopener">' +
        esc(T.directions) + "</a>" +
        (p.url ? '<a href="' + p.url + '" target="_blank" rel="noopener">' +
          esc(T.official) + "</a>" : "") + "</div></article>";
    }).join("") : '<div class="cm-empty">' + esc(T.empty) + "</div>";

    root.innerHTML =
      '<div class="cm-tools"><input type="search" class="cm-search" id="cmSearch" placeholder="' +
      esc(T.search) + '" value="' + esc(state.q) + '" aria-label="' + esc(T.search) +
      '"><button type="button" class="cm-btn cm-btn-gold" id="cmNearest">' +
      esc(T.nearest) + '</button></div>' +
      '<div class="cm-chips" role="group">' + chips(TYPES, "type") + "</div>" +
      '<div class="cm-chips" role="group">' + chips(GOVS, "gov") + "</div>" +
      '<p class="cm-count">' + esc(T.count(list.length)) +
      (state.sorted ? " — " + esc(T.sorted) : "") + "</p>" +
      '<div class="cm-layout"><div class="cm-mapbox">' +
      '<svg viewBox="0 0 520 560" role="img" aria-label="' + esc(T.mapNote) + '">' +
      '<rect class="cm-sea" x="0" y="0" width="520" height="560" rx="14"></rect>' +
      '<path class="cm-land" d="M55 40 L250 25 L420 70 L455 130 L420 185 L455 235 L435 320 L470 440 L410 530 L260 550 L150 505 L80 420 L45 300 L35 160 Z"></path>' +
      govLabels + pins + "</svg>" +
      '<p class="cm-map-note">' + esc(T.mapNote) + "</p></div>" +
      '<div class="cm-grid">' + cards + "</div></div>";
    bind();
  }
  function activate(id) {
    state.active = id;
    render();
    var el = document.getElementById("cm-" + id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  function bind() {
    var s = document.getElementById("cmSearch");
    if (s) s.addEventListener("input", function () {
      state.q = s.value;
      var pos = s.selectionStart;
      render();
      var n = document.getElementById("cmSearch");
      if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} }
    });
    root.querySelectorAll("[data-type]").forEach(function (b) {
      b.addEventListener("click", function () { state.type = b.getAttribute("data-type"); render(); });
    });
    root.querySelectorAll("[data-gov]").forEach(function (b) {
      b.addEventListener("click", function () { state.gov = b.getAttribute("data-gov"); render(); });
    });
    root.querySelectorAll("[data-pin]").forEach(function (g) {
      g.addEventListener("click", function () { activate(g.getAttribute("data-pin")); });
      g.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(g.getAttribute("data-pin")); }
      });
    });
    var near = document.getElementById("cmNearest");
    if (near) near.addEventListener("click", function () {
      if (!navigator.geolocation) { alert(T.geoFail); return; }
      near.disabled = true; near.textContent = T.locating;
      navigator.geolocation.getCurrentPosition(function (pos) {
        state.user = [pos.coords.latitude, pos.coords.longitude];
        state.sorted = true;
        render();
      }, function () { alert(T.geoFail); render(); }, { timeout: 10000 });
    });
  }
  render();
})();
