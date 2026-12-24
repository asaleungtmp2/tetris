const CACHE_NAME = 'candy-deluxe-v2.2.1';
const urlsToCache = [
  '/tetris/candy',
  '/tetris/candy/candy.html',
  '/tetris/candy/win.mp3',
  '/tetris/candy/bgm.mp3',
  '/tetris/candy/bgm02.mp3',
  '/tetris/candy/bgm03.mp3',
  '/tetris/candy/bgm04.mp3',
  '/tetris/candy/bgm05.mp3',
  '/tetris/candy/bgm06.mp3',
  '/tetris/candy/bgm07.mp3',
  '/tetris/candy/bgm08.mp3',
  '/tetris/candy/bgm09.mp3',
  '/tetris/candy/manifest.json'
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

