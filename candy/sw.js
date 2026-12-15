const CACHE = 'candy-deluxe-v2.1.1';
const ASSETS = [
  '/tetris/candy/candy.html',
  '/tetris/candy/manifest.json',
  '/tetris/candy/bgm.mp3',
  '/tetris/candy/win.mp3'
];

// 安裝並快取資源，同時強制跳過等待進入啟用狀態
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS))
  );
});

// 啟用時自動清除舊版本的快取
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.map(key => {
        if (key !== CACHE) return caches.delete(key);
      })
    ))
  );
  self.clients.claim();
});

// 攔截請求：快取優先，找不到才走網路
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
