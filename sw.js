/* ============================================================
   Service Worker — القانون بالكويتي (PWA)
   ------------------------------------------------------------
   - يخزّن الصفحات والأصول الأساسية للعمل دون اتصال.
   - لا يخزّن ملفات PDF الكبيرة كلها مسبقًا (المكتبة ~52MB):
     يُخزَّن ملف PDF فقط عند طلبه فعليًا، وبحد أقصى لعدد
     الملفات وحجم الملف الواحد، والأقدم يُحذف أولًا.
   - لا يتدخل في طلبات Firebase أو أي طلب غير GET أو صفحة
     الإدارة admin.html.
   - عند تحديث الموقع: ارفع رقم VERSION ليتجدد التخزين.
   يجب أن يكون هذا الملف في جذر الموقع (بجانب index.html)
   حتى يشمل نطاقه كل الصفحات.
   ============================================================ */
"use strict";

var VERSION = "qbk-v3-20261221qawaed1";
var CORE_CACHE = VERSION + "-core";
var RUNTIME_CACHE = VERSION + "-runtime";
var PDF_CACHE = VERSION + "-pdf";
var PDF_MAX_FILES = 10;
var PDF_MAX_BYTES = 8 * 1024 * 1024; /* لا نخزّن PDF أكبر من 8MB */

var CORE_URLS = [
  "./",
  "./index.html",
  "./about.html",
  "./departments.html",
  "./topics.html",
  "./faq.html",
  "./library.html",
  "./portal.html",
  "./follow.html",
  "./consult.html",
  "./judgments.html",
  "./law.html",
  "./tools.html",
  "./offline.html",
  "./assets/tools.js",
  "./assets/dev9-voice.js",
  "./assets/dev9-guide.css",
  "./assets/dev9-guide.js",
  "./updates.html",
  "./quiz.html",
  "./guide.html",
  "./courts.html",
  "./assets/courts-map.css",
  "./assets/courts-map.js",
  "./dictionary.html",
  "./official-links.html",
  "./assets/dictionary-links.css",
  "./assets/dictionary-links.js",
  "./manifest.webmanifest",
  "./assets/site.css",
  "./assets/site.js",
  "./assets/firebase-config.js",
  "./assets/portal.js",
  "./assets/portal.css",
  "./assets/portal-config.json",
  "./assets/portal-catalog/manifest.json",
  "./assets/portal-catalog/featured.json",
  "./assets/anon-contact.js",
  "./assets/alerts.css",
  "./assets/alerts.js",
  "./assets/pwa-register.js",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-maskable-512.png",
  "./assets/icons/apple-touch-icon.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CORE_CACHE).then(function (cache) {
      /* كل ملف على حدة: غياب ملف (مثل judgments قبل نشره)
         لا يُفشل تثبيت الـService Worker كله */
      return Promise.allSettled(
        CORE_URLS.map(function (url) { return cache.add(new Request(url, { cache: "reload" })); })
      );
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key.indexOf(VERSION) !== 0) return caches.delete(key);
        return null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

function trimCache(cacheName, maxItems) {
  return caches.open(cacheName).then(function (cache) {
    return cache.keys().then(function (keys) {
      if (keys.length <= maxItems) return null;
      return Promise.all(
        keys.slice(0, keys.length - maxItems).map(function (k) { return cache.delete(k); })
      );
    });
  });
}

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;

  var url;
  try { url = new URL(req.url); } catch (e) { return; }

  /* خطوط Google: تخزين عند الطلب لتظهر دون اتصال بعد أول زيارة */
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    event.respondWith(
      caches.open(RUNTIME_CACHE).then(function (cache) {
        return cache.match(req).then(function (hit) {
          var network = fetch(req).then(function (res) {
            if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone());
            return res;
          }).catch(function () { return hit; });
          return hit || network;
        });
      })
    );
    return;
  }

  /* كل ما هو خارج نطاق الموقع (Firebase وغيره) يمر كما هو */
  if (url.origin !== self.location.origin) return;

  /* صفحة الإدارة لا تُخزَّن أبدًا */
  if (/\/admin(-dashboard)?\.html$/.test(url.pathname)) return;

  /* ملفات PDF: عند الطلب فقط، لا مسبقًا، وبحدود حجم وعدد */
  if (/\.pdf$/i.test(url.pathname)) {
    if (req.headers.has("range")) return; /* طلبات جزئية تمر للشبكة */
    event.respondWith(
      caches.open(PDF_CACHE).then(function (cache) {
        return cache.match(req, { ignoreSearch: true }).then(function (hit) {
          if (hit) return hit;
          return fetch(req).then(function (res) {
            var len = +(res.headers.get("content-length") || 0);
            if (res.ok && (!len || len <= PDF_MAX_BYTES)) {
              var copy = res.clone();
              cache.put(req, copy).then(function () {
                return trimCache(PDF_CACHE, PDF_MAX_FILES);
              });
            }
            return res;
          });
        });
      })
    );
    return;
  }

  /* التنقل بين الصفحات: الشبكة أولًا (محتوى محدّث)، ثم النسخة
     المخزنة، ثم صفحة عدم الاتصال */
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req, { cache: "no-store" }).then(function (res) {
        var copy = res.clone();
        caches.open(RUNTIME_CACHE).then(function (cache) { cache.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req, { ignoreSearch: true }).then(function (hit) {
          return hit || caches.match("./offline.html",
  "./assets/tools.js",
  "./assets/dev9-voice.js",
  "./assets/dev9-guide.css",
  "./assets/dev9-guide.js",
  "./updates.html",
  "./quiz.html",
  "./guide.html", { ignoreSearch: true });
        });
      })
    );
    return;
  }

  /* ملفات JS/CSS: الشبكة أولًا دائمًا حتى لا يعلق الهاتف على نسخة
     قديمة من الكاش (كان ignoreSearch يقدّم النسخة المخزنة رغم
     تغيير ?v= في الصفحات)، والكاش احتياطي دون اتصال فقط */
  if (/\.(?:js|css|json)$/i.test(url.pathname)) {
    event.respondWith(
      fetch(req, { cache: "no-store" }).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(RUNTIME_CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () {
        return caches.match(req, { ignoreSearch: true });
      })
    );
    return;
  }

  /* بقية أصول الموقع (صور وغيرها): المخزن أولًا مع تحديث خلفي */
  event.respondWith(
    caches.open(RUNTIME_CACHE).then(function (cache) {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) {
        var network = fetch(req).then(function (res) {
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        }).catch(function () { return hit; });
        return hit || network;
      });
    })
  );
});
