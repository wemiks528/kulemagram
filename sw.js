const CACHE_NAME = 'kulemagram-v2';
const urlsToCache = [
  '/kulemagram/',
  '/kulemagram/index.html',
  '/kulemagram/manifest.json',
  '/kulemagram/qwen_image_1798623271937.jpg'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(urlsToCache)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(n => Promise.all(n.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
