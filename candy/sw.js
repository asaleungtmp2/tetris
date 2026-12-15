const CACHE_NAME = 'candy-deluxe-v2.1.1';
const urlsToCache = [
  '/tetris/candy',
  '/tetris/candy/candy.html',
  '/tetris/candy/manifest.json',
  '/tetris/candy/bgm.mp3',
  '/tetris/candy/win.mp3'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});

