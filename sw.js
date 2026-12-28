const CACHE_NAME = "mizan-al-salah-v10";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./salah.html",
  "./juz-amma.html",
  "./nawawi-40.html",
  "./duas-of-the-prophets.html",
  "./duas-life-milestones.html",
  "./heart-companion.html",
  "./99-names-of-allah.html",
  "./25-prophets.html",
  "./quranic-parables.html",
  "./topical-verse-index.html",
  "./about.html",
  "./404.html",
  "./styles.css",
  "./library.css",
  "./shared-shell.js",
  "./home.js",
  "./app.js",
  "./juz-amma.js",
  "./quran-verses.js",
  "./prophets-duas.js",
  "./prayer-times.js",
  "./share-card.js",
  "./hifz-names.js",
  "./heart-companion.js",
  "./nawawi-40.js",
  "./salah-guide.js",
  "./data/salahData.js",
  "./data/portalData.js",
  "./data/i18n.js",
  "./data/sharhEn.js",
  "./favicon.svg",
  "./apple-touch-icon.png",
  "./icon-512.png",
  "./manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first with cache fallback so online users always see fresh updates and offline readers stay covered
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match("./index.html")))
  );
});
