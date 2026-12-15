const CACHE='candy-deluxe-v2.2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['/tetris/candy/','/tetris/candy/candy.html','/tetris/candy/bgm.mp3','/tetris/candy/win.mp3'])));});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
