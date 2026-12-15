/* ============================================================
   القانون بالكويتي — وحدة مستقلة: البحث الصوتي والقراءة الصوتية
   dev9-voice.js
   ------------------------------------------------------------
   1) بحث صوتي: زر ميكروفون بجانب #siteSearch (إن وجد، كما في
      index.html) — SpeechRecognition بلغة الموقع (ar-KW / en)،
      يملأ حقل البحث ويطلق حدث input ليعمل البحث القائم.
   2) قراءة صوتية: زر «استمع» لكل بطاقة موضوع article.daily
      (كما في topics.html) — speechSynthesis يقرأ العنوان والشرح
      بلغة الموقع، وإعادة الضغط توقف القراءة.
   إن لم يدعم المتصفح أيًا منهما يُعطَّل الزر بلطف مع تلميح.
   لا أيقونات إيموجي (SVG فقط)، وألوان من متغيرات الموقع
   فتسلم في الوضع الداكن وعلى الهاتف.
   التضمين (من مسؤول الصفحات): <script src="assets/dev9-voice.js" defer></script>
   في الصفحات ذات #siteSearch و/أو article.daily.
   ============================================================ */
(function () {
  "use strict";

  var T = {
    ar: {
      mic: "بحث صوتي", micStop: "إيقاف الاستماع",
      micNo: "البحث الصوتي غير مدعوم في هذا المتصفح",
      listening: "جارٍ الاستماع… تكلّم الآن",
      micErr: "تعذّر الاستماع، حاول مرة أخرى أو اكتب بحثك",
      listen: "استمع", stop: "إيقاف",
      listenNo: "القراءة الصوتية غير مدعومة في هذا المتصفح",
      listenAria: "استمع إلى هذا الموضوع", stopAria: "إيقاف القراءة الصوتية"
    },
    en: {
      mic: "Voice search", micStop: "Stop listening",
      micNo: "Voice search is not supported in this browser",
      listening: "Listening… speak now",
      micErr: "Could not listen; try again or type your search",
      listen: "Listen", stop: "Stop",
      listenNo: "Read-aloud is not supported in this browser",
      listenAria: "Listen to this topic", stopAria: "Stop reading aloud"
    }
  };

  function lang() {
    if (document.documentElement.lang === "en") return "en";
    try { if (localStorage.getItem("qbk-lang") === "en") return "en"; } catch (e) {}
    return "ar";
  }
  function speechLang() { return lang() === "en" ? "en-US" : "ar-KW"; }

  var MIC_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>' +
    '<path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>';
  var SPEAKER_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M11 5 6 9H2v6h4l5 4V5Z"/>' +
    '<path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
  var STOP_SVG =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
    '<rect x="6" y="6" width="12" height="12" rx="2"/></svg>';

  var style = document.createElement("style");
  style.textContent =
    ".qbk-voice-btn{display:inline-flex;align-items:center;gap:7px;border:1.5px solid var(--gold,#C9A227);" +
    "background:transparent;color:inherit;border-radius:999px;padding:7px 14px;font:inherit;" +
    "font-weight:700;cursor:pointer;line-height:1.2;flex:0 0 auto}" +
    ".qbk-voice-btn svg{width:18px;height:18px;flex:0 0 auto}" +
    ".qbk-voice-btn:hover:not(:disabled){background:var(--gold-soft,rgba(201,162,39,.16))}" +
    ".qbk-voice-btn:disabled{opacity:.45;cursor:not-allowed}" +
    ".qbk-voice-btn.qbk-voice-on{background:var(--navy,#0B2C4A);color:#fff;border-color:var(--navy,#0B2C4A)}" +
    ".qbk-voice-mic{padding:8px 11px}" +
    ".search-field:has(>.qbk-voice-mic){display:flex;gap:8px;align-items:stretch}" +
    ".search-field:has(>.qbk-voice-mic)>input{flex:1 1 auto;min-width:0}" +
    ".search-field .qbk-voice-btn svg{position:static;transform:none;color:inherit;pointer-events:none}" +
    ".search-box>.qbk-voice-status{flex-basis:100%;margin-top:0}" +
    ".qbk-voice-status{display:block;margin-top:6px;font-size:.9rem;color:var(--muted,#5a6472);min-height:1.2em}" +
    ".qbk-voice-listen{margin:8px 0 2px}" +
    "@media (prefers-reduced-motion:no-preference){" +
    ".qbk-voice-btn.qbk-voice-on svg{animation:qbkVoicePulse 1.1s ease-in-out infinite}" +
    "@keyframes qbkVoicePulse{50%{opacity:.35}}}";
  document.head.appendChild(style);

  /* ---------- 1) البحث الصوتي بجانب #siteSearch ---------- */
  var micBtn = null, micStatus = null, recog = null, listening = false;

  function setMicState() {
    if (!micBtn) return;
    var t = T[lang()];
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      micBtn.disabled = true;
      micBtn.title = t.micNo;
      micBtn.setAttribute("aria-label", t.micNo);
      return;
    }
    micBtn.disabled = false;
    micBtn.title = listening ? t.micStop : t.mic;
    micBtn.setAttribute("aria-label", listening ? t.micStop : t.mic);
    micBtn.setAttribute("aria-pressed", listening ? "true" : "false");
    micBtn.classList.toggle("qbk-voice-on", listening);
    if (micStatus && listening) micStatus.textContent = t.listening;
    else if (micStatus && micStatus.getAttribute("data-keep") !== "1") micStatus.textContent = "";
  }

  function initMic() {
    var input = document.getElementById("siteSearch");
    if (!input || input.getAttribute("data-qbk-voice") === "1") return;
    input.setAttribute("data-qbk-voice", "1");
    micBtn = document.createElement("button");
    micBtn.type = "button";
    micBtn.className = "qbk-voice-btn qbk-voice-mic";
    micBtn.innerHTML = MIC_SVG;
    input.parentNode.insertBefore(micBtn, input.nextSibling);
    micStatus = document.createElement("span");
    micStatus.className = "qbk-voice-status";
    micStatus.setAttribute("role", "status");
    micStatus.setAttribute("aria-live", "polite");
    var field = input.closest(".search-field") || input.parentNode;
    field.parentNode.insertBefore(micStatus, field.nextSibling);
    setMicState();

    micBtn.addEventListener("click", function () {
      var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) return;
      if (listening && recog) { try { recog.stop(); } catch (e) {} return; }
      recog = new SR();
      recog.lang = speechLang();
      recog.interimResults = false;
      recog.maxAlternatives = 1;
      recog.onstart = function () { listening = true; setMicState(); };
      recog.onresult = function (ev) {
        var text = "";
        try { text = ev.results[0][0].transcript || ""; } catch (e) {}
        text = text.trim();
        if (text) {
          input.value = text;
          input.dispatchEvent(new Event("input", { bubbles: true }));
          input.focus();
        }
      };
      recog.onerror = function (ev) {
        if (ev && ev.error === "aborted") return;
        if (micStatus) {
          micStatus.setAttribute("data-keep", "1");
          micStatus.textContent = T[lang()].micErr;
          setTimeout(function () {
            micStatus.removeAttribute("data-keep");
            if (!listening) micStatus.textContent = "";
          }, 4000);
        }
      };
      recog.onend = function () { listening = false; recog = null; setMicState(); };
      try { recog.start(); } catch (e) { listening = false; setMicState(); }
    });
  }

  /* ---------- 2) القراءة الصوتية لبطاقات المواضيع ---------- */
  var listenBtns = [], speakingBtn = null;

  function setListenState() {
    var t = T[lang()];
    var ok = "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
    listenBtns.forEach(function (btn) {
      var on = btn === speakingBtn;
      btn.disabled = !ok;
      btn.title = ok ? "" : t.listenNo;
      btn.setAttribute("aria-label", ok ? (on ? t.stopAria : t.listenAria) : t.listenNo);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.classList.toggle("qbk-voice-on", on);
      btn.innerHTML = (on ? STOP_SVG : SPEAKER_SVG) +
        "<span>" + (on ? t.stop : t.listen) + "</span>";
    });
  }

  function stopSpeaking() {
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    speakingBtn = null;
    setListenState();
  }

  function cardText(card) {
    var parts = [];
    var title = card.querySelector("h3");
    if (title) parts.push(title.textContent.trim());
    card.querySelectorAll("blockquote, p").forEach(function (el) {
      if (el.closest(".refs, .share-row")) return;
      var txt = el.textContent.replace(/\s+/g, " ").trim();
      if (txt) parts.push(txt);
    });
    return parts.join(". ");
  }

  function chunks(text) {
    var out = [], cur = "";
    text.replace(/([.!؟?؛])\s+/g, "$1\n").split("\n").forEach(function (piece) {
      while (piece.length > 220) {
        var cut = piece.lastIndexOf(" ", 220);
        if (cut < 60) cut = 220;
        if (cur) { out.push(cur); cur = ""; }
        out.push(piece.slice(0, cut).trim());
        piece = piece.slice(cut).trim();
      }
      if ((cur + " " + piece).length > 220 && cur) { out.push(cur); cur = piece; }
      else cur = cur ? cur + " " + piece : piece;
    });
    if (cur) out.push(cur);
    return out.filter(Boolean);
  }

  function speak(card, btn) {
    var text = cardText(card);
    if (!text) return;
    var synth = window.speechSynthesis;
    synth.cancel();
    speakingBtn = btn;
    setListenState();
    var voiceLang = speechLang();
    var voice = null;
    try {
      var voices = synth.getVoices() || [];
      voice = voices.filter(function (v) {
        return v.lang && v.lang.toLowerCase().indexOf(voiceLang.slice(0, 2)) === 0;
      })[0] || null;
    } catch (e) {}
    var parts = chunks(text);
    parts.forEach(function (part, i) {
      var u = new SpeechSynthesisUtterance(part);
      u.lang = voiceLang;
      if (voice) u.voice = voice;
      if (i === parts.length - 1) {
        u.onend = u.onerror = function () {
          if (speakingBtn === btn) { speakingBtn = null; setListenState(); }
        };
      }
      synth.speak(u);
    });
  }

  function initListen() {
    document.querySelectorAll("article.daily").forEach(function (card) {
      if (card.getAttribute("data-qbk-voice") === "1") return;
      card.setAttribute("data-qbk-voice", "1");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "qbk-voice-btn qbk-voice-listen";
      var host = card.querySelector("h3");
      if (host && host.parentNode) host.parentNode.insertBefore(btn, host.nextSibling);
      else card.appendChild(btn);
      listenBtns.push(btn);
      btn.addEventListener("click", function () {
        if (speakingBtn === btn) { stopSpeaking(); return; }
        speak(card, btn);
      });
    });
    setListenState();
  }

  /* ---------- تهيئة + متابعة تبديل اللغة ---------- */
  function init() { initMic(); initListen(); }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else init();

  var lastLang = lang();
  function onLangMaybeChanged() {
    setTimeout(function () {
      if (lang() === lastLang) return;
      lastLang = lang();
      if (listening && recog) { try { recog.stop(); } catch (e) {} }
      stopSpeaking();
      setMicState();
      setListenState();
    }, 60);
  }
  var lt = document.getElementById("langToggle");
  if (lt) lt.addEventListener("click", onLangMaybeChanged);
  if (window.MutationObserver) {
    new MutationObserver(onLangMaybeChanged).observe(document.documentElement, {
      attributes: true, attributeFilter: ["lang"]
    });
  }
  window.addEventListener("pagehide", function () {
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
  });
})();
