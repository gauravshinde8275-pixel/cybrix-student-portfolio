/* CYBRIX Minimal Offline-First Service Worker */
const CACHE_NAME = 'cybrix-portfolio-v13';
const CORE_ASSETS = [
  './',
  './index.html',
  './404.html',
  './favicon.svg',
  './manifest.webmanifest',
  './css/tokens.css',
  './css/styles.css',
  './css/animations.css',
  './css/effects3d.css',
  './css/worldclass.css',
  './js/data.js',
  './js/canvas.js',
  './js/scene3d.js',
  './js/assistant.js',
  './js/command.js',
  './js/main.js',
  './assets/images/profile.jpg',
  './assets/images/project-tours.jpg',
  './assets/images/project-cafe.jpg',
  './assets/images/project-study.jpg',
  './assets/images/project-video.jpg',
  './assets/Gaurav-Shinde-Resume.pdf'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML/CSS/JS so updates reflect immediately when online
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match('./404.html')))
  );
});
