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
      var last = document.getElementById("acctLastLogin");
      if (last && user.metadata && user.metadata.lastSignInTime) {
        var ld = new Date(user.metadata.lastSignInTime);
        last.textContent = isNaN(ld) ? "—" : ld.toLocaleString(en() ? "en-GB" : "ar-KW");
      }
      var prov = document.getElementById("acctProvider");
      if (prov) {
        var ids = (user.providerData || []).map(function (x) { return x.providerId; });
        prov.textContent = ids.indexOf("google.com") > -1 ? "Google"
          : (en() ? "Email and password" : "البريد وكلمة المرور");
      }
      var ver = document.getElementById("acctVerified");
      if (ver) ver.textContent = user.emailVerified
        ? (en() ? "Verified" : "موثّق")
        : (en() ? "Not verified yet" : "غير موثّق بعد");
      var vb = document.getElementById("verifyBtn");
      if (vb) vb.hidden = !!user.emailVerified;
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

    function reauth(user, pass) {
      var cred = firebase.auth.EmailAuthProvider.credential(user.email, pass);
      return user.reauthenticateWithCredential(cred);
    }
    var verifyBtn = document.getElementById("verifyBtn");
    if (verifyBtn) verifyBtn.addEventListener("click", function () {
      var user = auth.currentUser; if (!user) return;
      verifyBtn.disabled = true;
      user.sendEmailVerification()
        .then(function () { msg("أرسلنا رابط توثيق البريد.", "Verification link sent."); })
        .catch(function () { msg("تعذّر الإرسال — حاول لاحقًا.", "Could not send — try later."); })
        .then(function () { verifyBtn.disabled = false; });
    });
    var changePassBtn = document.getElementById("changePassBtn");
    if (changePassBtn) changePassBtn.addEventListener("click", function () {
      var user = auth.currentUser; if (!user) return;
      var cur = (document.getElementById("curPass") || {}).value || "";
      var next = (document.getElementById("newPass") || {}).value || "";
      if (!cur || next.length < 6) {
        msg("اكتب كلمة المرور الحالية والجديدة (6 أحرف على الأقل).",
            "Enter your current password and a new one (at least 6 characters).");
        return;
      }
      changePassBtn.disabled = true;
      reauth(user, cur)
        .then(function () { return user.updatePassword(next); })
        .then(function () {
          document.getElementById("curPass").value = "";
          document.getElementById("newPass").value = "";
          msg("تم تغيير كلمة المرور.", "Password changed.");
        })
        .catch(function (e) {
          msg(e && e.code === "auth/wrong-password" || e && e.code === "auth/invalid-credential"
            ? "كلمة المرور الحالية غير صحيحة." : "تعذّر التغيير — حاول مرة أخرى.",
            "Could not change it — check your current password and try again.");
        })
        .then(function () { changePassBtn.disabled = false; });
    });
    var changeEmailBtn = document.getElementById("changeEmailBtn");
    if (changeEmailBtn) changeEmailBtn.addEventListener("click", function () {
      var user = auth.currentUser; if (!user) return;
      var next = ((document.getElementById("newEmail") || {}).value || "").trim();
      if (!next || next.indexOf("@") < 0) {
        msg("اكتب البريد الجديد صحيحًا.", "Enter a valid new email.");
        return;
      }
      changeEmailBtn.disabled = true;
      user.verifyBeforeUpdateEmail(next)
        .then(function () {
          msg("أرسلنا رابط التأكيد إلى البريد الجديد — يتبدّل بريدك بعد الضغط عليه.",
              "Confirmation link sent to the new email — it changes once you open it.");
        })
        .catch(function (e) {
          msg(e && e.code === "auth/requires-recent-login"
            ? "سجّل خروجك ودخولك من جديد ثم أعد المحاولة." : "تعذّر الإرسال — حاول مرة أخرى.",
            "Could not send — sign out and back in, then try again.");
        })
        .then(function () { changeEmailBtn.disabled = false; });
    });
    var deleteBtn = document.getElementById("deleteAcctBtn");
    if (deleteBtn) deleteBtn.addEventListener("click", function () {
      var user = auth.currentUser; if (!user) return;
      var ok = confirm(en()
        ? "Delete your account permanently? This cannot be undone."
        : "حذف حسابك نهائيًا؟ لا يمكن التراجع.");
      if (!ok) return;
      var ids = (user.providerData || []).map(function (x) { return x.providerId; });
      var step = Promise.resolve();
      if (ids.indexOf("password") > -1) {
        var pass = prompt(en() ? "Enter your password to confirm deletion"
                               : "اكتب كلمة المرور لتأكيد الحذف");
        if (!pass) return;
        step = reauth(user, pass);
      }
      deleteBtn.disabled = true;
      step.then(function () { return user.delete(); })
        .then(function () {
          try { localStorage.removeItem("qbk-auth-nav"); } catch (e) {}
          msg("تم حذف الحساب.", "Account deleted.");
          setTimeout(function () { location.reload(); }, 800);
        })
        .catch(function () {
          deleteBtn.disabled = false;
          msg("تعذّر الحذف — تأكد من كلمة المرور أو سجّل دخولك من جديد.",
              "Could not delete — check your password or sign in again.");
        });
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
