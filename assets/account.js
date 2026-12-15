/* لوحة المشترك بالبوابة: بيانات الحساب وإعداداته وتفضيلات الموقع */
(function () {
  "use strict";
  if (!document.getElementById("acctCard")) return;
  function en() { return document.documentElement.lang === "en"; }
  function msg(ar, enText) {
    var m = document.getElementById("setMsg");
    if (m) m.textContent = en() ? enText : ar;
  }
  function ready(fn) {
    var tries = 0;
    (function check() {
      if (window.firebase && firebase.apps && firebase.apps.length) return fn();
      if (++tries > 60) return;
      setTimeout(check, 250);
    })();
  }
  ready(function () {
    var auth = firebase.auth(), db = firebase.firestore();
    auth.onAuthStateChanged(function (user) {
      if (!user) return;
      var created = document.getElementById("acctCreated");
      if (created && user.metadata && user.metadata.creationTime) {
        var d = new Date(user.metadata.creationTime);
        created.textContent = isNaN(d) ? "—" : d.toLocaleDateString(en() ? "en-GB" : "ar-KW");
      }
      var nameInput = document.getElementById("setName");
      if (nameInput && !nameInput.value) nameInput.value = user.displayName || "";
    });
    var saveBtn = document.getElementById("setNameBtn");
    if (saveBtn) saveBtn.addEventListener("click", function () {
      var user = auth.currentUser;
      var name = (document.getElementById("setName") || {}).value || "";
      name = name.trim();
      if (!user || !name) { msg("اكتب الاسم أولًا.", "Type the name first."); return; }
      saveBtn.disabled = true;
      user.updateProfile({ displayName: name })
        .then(function () {
          return db.collection("users").doc(user.uid)
            .set({ displayName: name }, { merge: true }).catch(function () {});
        })
        .then(function () {
          var nm = document.getElementById("acctName");
          if (nm) nm.textContent = name;
          try {
            var c = JSON.parse(localStorage.getItem("qbk-auth-nav") || "null");
            if (c) { c.name = name; localStorage.setItem("qbk-auth-nav", JSON.stringify(c)); }
          } catch (e) {}
          msg("تم حفظ الاسم.", "Name saved.");
        })
        .catch(function () { msg("تعذّر الحفظ — حاول مرة أخرى.", "Could not save — try again."); })
        .then(function () { saveBtn.disabled = false; });
    });
    var passBtn = document.getElementById("setPassBtn");
    if (passBtn) passBtn.addEventListener("click", function () {
      var user = auth.currentUser;
      if (!user || !user.email) return;
      passBtn.disabled = true;
      auth.sendPasswordResetEmail(user.email)
        .then(function () { msg("أرسلنا رابط تغيير كلمة المرور إلى بريدك.", "We emailed you a password-change link."); })
        .catch(function () { msg("تعذّر الإرسال — حاول مرة أخرى.", "Could not send — try again."); })
        .then(function () { passBtn.disabled = false; });
    });
    document.querySelectorAll("[data-pref]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var kind = btn.getAttribute("data-pref");
        var sel = kind === "lang" ? ".lang-toggle"
          : kind === "theme" ? ".qbk-theme-btn" : ".qbk-font-btn";
        var target = document.querySelector("header.site " + sel);
        if (target) { target.click(); return; }
        try {
          if (kind === "lang") localStorage.setItem("qbk-lang", en() ? "ar" : "en");
          if (kind === "theme") localStorage.setItem("qbk-theme",
            document.documentElement.getAttribute("data-qbk-theme") === "dark" ? "light" : "dark");
          if (kind === "font") {
            var f = parseInt(localStorage.getItem("qbk-font") || "0", 10);
            localStorage.setItem("qbk-font", String((f + 1) % 3));
          }
        } catch (e) {}
        location.reload();
      });
    });
  });
})();
