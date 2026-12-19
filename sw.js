// Offline support for 數蘋果 Count the Apples. Bump CACHE (and APP_VERSION in index.html) on every release.
var CACHE = 'count-the-apples-v1.2';
var FILES = ['./', './index.html', './manifest.json', './icon.svg', './icon-180.png', './icon-192.png', './icon-512.png',
  './audio/n1.mp3', './audio/n2.mp3', './audio/n3.mp3', './audio/n4.mp3', './audio/n5.mp3',
  './audio/houlek.mp3', './audio/well-done.mp3', './audio/bye.mp3',
  './audio/notes-1.mp3', './audio/notes-2.mp3', './audio/notes-3.mp3', './audio/notes-4.mp3', './audio/notes-5.mp3',
  './audio/sfx-applause.mp3', './audio/sfx-cheer.mp3', './audio/sfx-whistle.mp3'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(FILES.map(function (f) { return new Request(f, { cache: 'reload' }); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (r) {
    return r || fetch(e.request);
  }));
});
