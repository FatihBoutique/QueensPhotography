const CACHE_NAME = "the-queens-card-v6";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./assets/anthony_hero.jpg",
  "./assets/g_portrait_smile.jpg",
  "./assets/g_couple_black.jpg",
  "./assets/g_couple_white.jpg",
  "./assets/g_mariage_kiss.jpg",
  "./assets/g_mariage_veil.jpg",
  "./assets/g_mariage_bride1.jpg",
  "./assets/g_mariage_bride2.jpg",
  "./assets/g_mariage_walk1.jpg",
  "./assets/g_mariage_walk2.jpg",
  "./assets/g_event.jpg",
  "./assets/g_reportage.jpg",
  "./assets/logo_full.png",
  "./assets/q_mark.png",
  "./assets/pages/p01.jpg",
  "./assets/pages/p02.jpg",
  "./assets/pages/p03.jpg",
  "./assets/pages/p04.jpg",
  "./assets/pages/p05.jpg",
  "./assets/pages/p06.jpg",
  "./assets/pages/p07.jpg",
  "./assets/pages/p08.jpg",
  "./assets/pages/p09.jpg",
  "./assets/pages/p10.jpg",
  "./assets/pages/p11.jpg",
  "./assets/pages/p12.jpg",
  "./assets/pages/p13.jpg",
  "./assets/pages/p14.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(CORE_ASSETS.map((url) => cache.add(url)))
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (response && (response.status === 200 || response.type === "opaque")) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match("./") || caches.match("./index.html"));
    })
  );
});
