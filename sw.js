// ============================================================================
// KINA 2027 – OFFLINE-PWA SERVICE WORKER
// Cachar hela reseappen lokalt så den laddar på 0,1 sek utan nät i Kina.
// Ändra CACHE_NAME (t.ex. v2 -> v3) när du pushar större uppdateringar.
// ============================================================================

const CACHE_NAME = 'kina2027-pwa-v5';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './data.js',
  './manifest.json',
  './icon.svg',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Skip caching heavy Esri map tiles (let browser/network handle them when online)
  if (url.hostname.includes('arcgisonline.com')) {
    return;
  }

  // Network-first for data.js & HTML so updates from GitHub Pages arrive immediately when online,
  // with instant offline fallback from cache!
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then(hit => hit || caches.match('./index.html')))
    );
    return;
  }

  // Cache-first for static CDN libraries (Leaflet CSS/JS) so they survive offline in China
  if (url.hostname.includes('unpkg.com')) {
    event.respondWith(
      caches.match(req).then(hit => {
        if (hit) return hit;
        return fetch(req).then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(req, copy));
          }
          return res;
        });
      })
    );
  }
});