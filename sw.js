// ============================================================================
// KINA 2027 – OFFLINE SERVICE WORKER (v19)
// ============================================================================

const CACHE_NAME = 'kina2027-pwa-v19b';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './data.js',
  './manifest.json',
  './icon.svg',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
  './vendor/leaflet/leaflet.css',
  './vendor/leaflet/leaflet.js',
  './vendor/leaflet/images/layers.png',
  './vendor/leaflet/images/layers-2x.png',
  './images/hero.jpg',
  './images/beijing.jpg',
  './images/beijing-2.jpg',
  './images/beijing-3.jpg',
  './images/xian.jpg',
  './images/xian-terracotta.jpg',
  './images/xian-wall.jpg',
  './images/chengdu.jpg',
  './images/chengdu-panda.jpg',
  './images/chengdu-leshan.jpg',
  './images/sanxingdui.jpg',
  './images/dujiangyan.jpg',
  './images/chongqing.jpg',
  './images/chongqing-hongyadong.jpg',
  './images/chongqing-liziba.jpg',
  './images/dazu.jpg',
  './images/dali.jpg',
  './images/dali-erhai.jpg',
  './images/dali-oldtown.jpg',
  './images/lijiang.jpg',
  './images/lijiang-blackdragon.jpg',
  './images/lijiang-oldtown.jpg',
  './images/shangrila.jpg',
  './images/shangrila-dukezong.jpg',
  './images/shangrila-pudacuo.jpg',
  './images/kunming.jpg',
  './images/kunming-2.jpg',
  './images/kunming-night.jpg',
  './images/banner-train.jpg',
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
  if (url.hostname.includes('arcgisonline.com')) return;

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
  }
});
