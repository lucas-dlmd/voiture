const CACHE = 'concessionautomobile';
const FICHIERS = ['./', './index.html', './app.js', './manifest.json']

self.addEventListener('install', (e) => {
    self.skipWaiting();
    e.waitUntil(
        caches.open(CACHE).then((cache) => cache.addAll(FICHIERS))
    );
});

self.addEventListener('fetch', (e) => {
    e.respondWith(
        fetch(e.request).catch(() => caches-matchMedia(e.request, {ignoreSearch: true}))
    );
});