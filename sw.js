/* Adhikaar service worker — offline app shell (cache-first, versioned). */
const CACHE_NAME = "adhikaar-v8";
const APP_SHELL = [
  "./",
  "./index.html",
  "./rights.html",
  "./documents.html",
  "./tools.html",
  "./helplines.html",
  "./about.html",
  "./style.css",
  "./manifest.webmanifest",
  "./vendor/gsap.min.js",
  "./vendor/three.min.js",
  "./js/kb.js",
  "./js/matcher.js",
  "./js/generators.js",
  "./js/tools.js",
  "./js/glossary.js",
  "./js/guide-actions.js",
  "./js/statue-data.js",
  "./js/hero.js",
  "./js/app.js",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(response => {
          // Only keep clean page URLs in the cache; query variants (?guide=, ?deadline=)
          // are resolved offline from the cached page via ignoreSearch below.
          if (response && response.ok && !url.search) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() =>
          caches.match(request, { ignoreSearch: true })
            .then(hit => hit || caches.match("./index.html"))
        )
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response && response.ok && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy)).catch(() => {});
        }
        return response;
      });
    })
  );
});
