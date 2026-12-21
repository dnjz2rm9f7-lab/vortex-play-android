// Vortex Play service worker — simple and safe.
// Cache-first for the app shell (index.html + icons), network-first
// for everything else (songs stream from YouTube / Apple, so they
// are never cached here).
const CACHE_NAME = 'vortex-play-v1';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL))
      .catch(() => undefined) // never fail install if one file is missing
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  // Only handle same-origin GET requests. YouTube / Apple audio and
  // API calls always go to the network.
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) {
    return;
  }
  const isShell =
    url.pathname === '/' ||
    url.pathname.endsWith('/index.html') ||
    url.pathname.endsWith('manifest.webmanifest') ||
    url.pathname.includes('/icons/');
  if (isShell) {
    // Cache-first for the shell, fall back to network.
    event.respondWith(
      caches.match(event.request).then(
        (cached) =>
          cached ||
          fetch(event.request).then((response) => {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
            return response;
          }),
      ),
    );
  }
  // Everything else same-origin: network-first, no caching.
});
