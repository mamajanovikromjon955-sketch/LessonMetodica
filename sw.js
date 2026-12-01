const CACHE_NAME = "lesson-metodica-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./privacy-policy.html",
  "./css/style.css",
  "./js/i18n.js",
  "./js/methods-data.js",
  "./js/questions-data.js",
  "./js/app.js",
  "./manifest.json"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});
