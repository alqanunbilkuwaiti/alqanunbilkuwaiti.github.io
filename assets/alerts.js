/* تنبيهات تشريعية — نصوص القسم عربي/إنجليزي | القانون بالكويتي */
(function () {
  "use strict";
  var root = document.getElementById("legislativeAlerts");
  if (!root) return;
  var FORM_URLS = {
    ar: "https://8d848d67.sibforms.com/serve/MUIFAGnnt-tgnZDB_qB8AB6sEyrO1ZGeueJktTDNjG1CBN15aWFqKs1FRUpLyPmNVFf4yaWAYsRPeDmYAvy7m0ohZu-a09s3dMVa_Xdw8XdVHqB7qFxrFpPPEMAU_NrsH56-34rdL3TgrTrXFEDPwb6_0rSinxPoDuWprKMQUQ0sFvcwh6z-Yz29HS9l0k_I9FKyCSBp45KOuMfsWw==",
    en: "https://8d848d67.sibforms.com/serve/MUIFAG90gkbyn14EK_nO5dUsNQlH9xX7GLcXSDn3kW8pc3Qq-8UgxBdFJpJmn6eZew5sRjGnCYvSr7jC8MkAXQlQpDPGzRXCzPkYdzY6UlDOX-zdJkEYuCYL7xS9eyi_eSlI6f0PgtRjjgB35W_ZHYBrX4lSkV-m29HyYS3TfzFu2YGY6KzTIPjFwgGXEVB5A3XOhQV5iyosdHxAuA=="
  };
  var T = {
    ar: {
      title: "تنبيهات التعديلات التشريعية",
      subscribe: "اشترك في التنبيهات",
      desc: "اشترك ببريدك ليصلك تنبيه عند صدور تعديل تشريعي مهم في القانون الكويتي — بلا إزعاج، وبلا مشاركة بريدك مع أي طرف ثالث.",
      note: "بعد الاشتراك سيصلك بريد لتأكيد اشتراكك. يمكنك إلغاء الاشتراك في أي وقت من رابط الإلغاء في رسائلنا. المحتوى توعية عامة وليس استشارة قانونية."
    },
    en: {
      title: "Legislative Amendment Alerts",
      subscribe: "Subscribe to alerts",
      desc: "Subscribe with your email to be notified when an important amendment to Kuwaiti law is issued — no spam, and your email is never shared with third parties.",
      note: "After subscribing you will receive an email to confirm your subscription. You may unsubscribe at any time from the link in our messages. Content is general awareness, not legal advice."
    }
  };
  function applyTexts() {
    var lang = document.documentElement.lang === "en" ? "en" : "ar";
    Array.prototype.forEach.call(root.querySelectorAll("[data-alerts-i18n]"), function (el) {
      var k = el.getAttribute("data-alerts-i18n");
      if (T[lang][k] != null) el.textContent = T[lang][k];
    });
    var cta = root.querySelector(".alerts-cta");
    if (cta) cta.href = FORM_URLS[lang];
  }
  applyTexts();
  if (window.MutationObserver) {
    new MutationObserver(applyTexts).observe(document.documentElement, {
      attributes: true, attributeFilter: ["lang"]
    });
  }
})();
