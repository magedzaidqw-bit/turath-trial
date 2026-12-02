const CACHE_NAME = 'turath-v2';
const urlsToCache = [
  '/turath-trial/',
  '/turath-trial/index.html',
  '/turath-trial/manifest.json',
  '/turath-trial/turath-center-logo.png',
  '/turath-trial/turath-center-logo-192.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
