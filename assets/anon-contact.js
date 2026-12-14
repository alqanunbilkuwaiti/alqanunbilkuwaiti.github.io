/* ============================================================
   التواصل المجهول برمز متابعة — القانون بالكويتي
   الزائر يكتب بلا اسم ولا رقم ولا إيميل، ويُولّد له رمز سري.
   معرّف المستند في Firestore هو بصمة SHA-256 للرمز، فلا يُقرأ
   ولا يُعدَّل إلا بمعرفة الرمز نفسه، ولا يمكن تعداد المحادثات.
   ============================================================ */
(function () {
  "use strict";
  var root = document.getElementById("anonContact");
  if (!root || !window.firebase || !window.QBK_FIREBASE_CONFIG) return;
  if (!firebase.apps.length) firebase.initializeApp(window.QBK_FIREBASE_CONFIG);
  var db = firebase.firestore();
  var MAX_LEN = 2000, MAX_MSGS = 50;
  var lang = function () { return document.documentElement.lang === "en" ? "en" : "ar"; };
  var T = {
    ar: { empty: "اكتب استفسارك أولًا.", short: "الاستفسار قصير جدًا، وضّح موضوعك أكثر.", long: "الاستفسار طويل، اختصره في حدود 2000 حرف.",
      sending: "جارٍ الإرسال…", sent: "وصل استفسارك. احفظ رمز المتابعة هذا، به ترى الرد وتكمل المحادثة:",
      copy: "نسخ الرمز", copied: "تم النسخ", warn: "لا تشارك الرمز مع أحد، ومن يفقده لا يمكن استرجاعه لأننا لا نعرف هويتك.",
      codePh: "أدخل رمز المتابعة", open: "فتح المحادثة", notFound: "الرمز غير صحيح أو لا توجد محادثة به.",
      you: "أنت", admin: "القانون بالكويتي", replyPh: "اكتب رسالة إضافية…", send: "إرسال",
      err: "تعذّر الاتصال الآن، حاول بعد قليل.", full: "بلغت المحادثة حدّها الأقصى من الرسائل.",
      waiting: "بانتظار الرد… عد لاحقًا بنفس الرمز." },
    en: { empty: "Write your inquiry first.", short: "Your inquiry is too short; please add more detail.", long: "Your inquiry is too long; keep it under 2000 characters.",
      sending: "Sending…", sent: "Your inquiry was received. Save this follow-up code to see the reply and continue:",
      copy: "Copy code", copied: "Copied", warn: "Do not share the code. If you lose it, it cannot be recovered because we do not know who you are.",
      codePh: "Enter your follow-up code", open: "Open conversation", notFound: "Invalid code, or no conversation with this code.",
      you: "You", admin: "Alqanun Balkuwaiti", replyPh: "Write another message…", send: "Send",
      err: "Connection failed; please try again shortly.", full: "This conversation has reached its message limit.",
      waiting: "Awaiting reply… come back later with the same code." }
  };
  function t(k) { return T[lang()][k]; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function genCode() {
    var chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", a = new Uint8Array(16);
    crypto.getRandomValues(a);
    var s = ""; for (var i = 0; i < 16; i++) s += chars[a[i] % chars.length];
    return s.slice(0, 4) + "-" + s.slice(4, 8) + "-" + s.slice(8, 12) + "-" + s.slice(12, 16);
  }
  function hashCode(code) {
    var norm = code.toUpperCase().replace(/[^A-Z0-9]/g, "");
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode("qbk-anon:" + norm)).then(function (buf) {
      return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
    });
  }
  function validText(s) {
    s = (s || "").trim();
    if (!s) return t("empty");
    if (s.length < 10) return t("short");
    if (s.length > MAX_LEN) return t("long");
    if (/(https?:\/\/|www\.)/i.test(s) && (s.match(/https?:\/\/|www\./gi) || []).length > 2) return t("err");
    return null;
  }
  var msgBox = root.querySelector("[data-anon-msg]"), codeBox = root.querySelector("[data-anon-code]");
  var statusEl = root.querySelector("[data-anon-status]"), threadEl = root.querySelector("[data-anon-thread]");
  var currentId = null, currentMsgs = [];
  function setStatus(s) { statusEl.textContent = s || ""; }
  function renderThread() {
    threadEl.innerHTML = currentMsgs.map(function (m) {
      var who = m.from === "admin" ? t("admin") : t("you");
      var when = m.at ? new Date(m.at).toLocaleString(lang() === "en" ? "en-GB" : "ar-KW") : "";
      return '<div class="anon-bubble ' + (m.from === "admin" ? "from-admin" : "from-visitor") + '"><b>' + esc(who) +
        '</b><p>' + esc(m.text) + '</p><small>' + esc(when) + "</small></div>";
    }).join("") + (currentMsgs.length && currentMsgs[currentMsgs.length - 1].from === "visitor"
      ? '<p class="anon-waiting">' + esc(t("waiting")) + "</p>" : "");
    threadEl.hidden = !currentMsgs.length;
  }
  root.querySelector("[data-anon-send]").addEventListener("click", function () {
    var text = msgBox.value.trim(), bad = validText(text);
    if (bad) { setStatus(bad); return; }
    var last = +localStorage.getItem("qbkAnonLast") || 0;
    if (Date.now() - last < 60000) { setStatus(t("err")); return; }
    setStatus(t("sending"));
    var code = genCode();
    hashCode(code).then(function (id) {
      var now = Date.now();
      return db.collection("anon_chats").doc(id).set({
        createdAt: now, updatedAt: now, status: "open",
        messages: [{ from: "visitor", text: text, at: now }]
      }).then(function () {
        localStorage.setItem("qbkAnonLast", String(now));
        currentId = id; currentMsgs = [{ from: "visitor", text: text, at: now }];
        msgBox.value = ""; renderThread();
        statusEl.innerHTML = esc(t("sent")) + ' <b dir="ltr" class="anon-code">' + esc(code) + "</b> " +
          '<button type="button" class="btn btn-navy anon-copy">' + esc(t("copy")) + "</button><br>" + esc(t("warn"));
        statusEl.querySelector(".anon-copy").addEventListener("click", function () {
          navigator.clipboard && navigator.clipboard.writeText(code); this.textContent = t("copied");
        });
      });
    }).catch(function () { setStatus(t("err")); });
  });
  root.querySelector("[data-anon-open]").addEventListener("click", function () {
    var code = codeBox.value.trim();
    if (!code) { setStatus(t("notFound")); return; }
    setStatus(t("sending"));
    hashCode(code).then(function (id) {
      return db.collection("anon_chats").doc(id).get().then(function (snap) {
        if (!snap.exists) { setStatus(t("notFound")); return; }
        currentId = id; currentMsgs = snap.data().messages || [];
        setStatus(""); renderThread();
        root.querySelector("[data-anon-reply-wrap]").hidden = false;
      });
    }).catch(function () { setStatus(t("err")); });
  });
  root.querySelector("[data-anon-reply]").addEventListener("click", function () {
    var box = root.querySelector("[data-anon-reply-text]"), text = box.value.trim(), bad = validText(text);
    if (!currentId) return;
    if (bad) { setStatus(bad); return; }
    if (currentMsgs.length >= MAX_MSGS) { setStatus(t("full")); return; }
    var now = Date.now(), msgs = currentMsgs.concat([{ from: "visitor", text: text, at: now }]);
    db.collection("anon_chats").doc(currentId).update({ messages: msgs, updatedAt: now, status: "open" })
      .then(function () { currentMsgs = msgs; box.value = ""; setStatus(""); renderThread(); })
      .catch(function () { setStatus(t("err")); });
  });
})();
