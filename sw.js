const CACHE_NAME = 'kulemagram-v3';
const urlsToCache = [
  '/kulemagram/',
  '/kulemagram/index.html',
  '/kulemagram/manifest.json',
  '/kulemagram/icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(urlsToCache)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(names => Promise.all(
      names.filter(n => n !== CACHE_NAME).map(n => caches.delete(n))
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  // HTML — сначала сеть (всегда свежий), кэш только если нет интернета
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request).catch(() => caches.match('/kulemagram/index.html'))
    );
    return;
  }
  // Картинки/манифест — сначала кэш, потом сеть
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
