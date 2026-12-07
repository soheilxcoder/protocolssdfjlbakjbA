/* Protocols OS — offline cache (app shell) */
const CACHE = 'protocols-os-v18';
const ASSETS = ['./', './index.html', './styles.css', './data.js', './app.js', './icon.svg', './manifest.webmanifest',
  './assets/art/a01-neural-ambient.jpg', './assets/art/a02-neural-brain.jpg', './assets/art/a03-focus-introduction.jpg',
  './assets/art/a04-sunrise-quote.jpg', './assets/art/a05-daily-hero.jpg', './assets/art/a06-session-sunrise.jpg',
  './assets/art/a07-sleep.jpg', './assets/art/a08-exercise.jpg', './assets/art/a09-stress.jpg',
  './assets/art/a10-nutrition.jpg', './assets/art/a11-light.jpg',
  './assets/art/a12-focus.jpg', './assets/art/a13-growth.jpg', './assets/art/a14-community.jpg', './assets/art/a15-premium.jpg',
  './assets/art/a16-all-protocols.jpg', './assets/art/a17-collections.jpg', './assets/art/a18-experiments.jpg',
  './assets/art/protocols/sleep-1.jpg', './assets/art/protocols/sleep-2.jpg', './assets/art/protocols/sleep-3.jpg', './assets/art/protocols/sleep-4.jpg', './assets/art/protocols/sleep-5.jpg', './assets/art/protocols/sleep-6.jpg', './assets/art/protocols/sleep-7.jpg', './assets/art/protocols/sleep-8.jpg', './assets/art/protocols/sleep-9.jpg', './assets/art/protocols/sleep-11.jpg',
  './assets/art/protocols/sleep-10.jpg', './assets/art/protocols/sleep-12.jpg', './assets/art/protocols/sleep-13.jpg', './assets/art/protocols/sleep-14.jpg', './assets/art/protocols/sleep-15.jpg', './assets/art/protocols/ex-1.jpg', './assets/art/protocols/ex-2.jpg', './assets/art/protocols/ex-3.jpg', './assets/art/protocols/ex-4.jpg', './assets/art/protocols/stress-1.jpg',
  './assets/art/protocols/stress-2.jpg', './assets/art/protocols/stress-3.jpg', './assets/art/protocols/stress-4.jpg', './assets/art/protocols/stress-5.jpg', './assets/art/protocols/stress-6.jpg', './assets/art/protocols/nut-1.jpg', './assets/art/protocols/nut-2.jpg', './assets/art/protocols/nut-3.jpg', './assets/art/protocols/nut-4.jpg', './assets/art/protocols/nut-5.jpg',
  './assets/art/protocols/nut-6.jpg', './assets/art/protocols/nut-7.jpg', './assets/art/protocols/light-1.jpg', './assets/art/protocols/light-2.jpg', './assets/art/protocols/light-3.jpg', './assets/art/protocols/light-4.jpg', './assets/art/protocols/light-5.jpg', './assets/art/protocols/focus-1.jpg', './assets/art/protocols/focus-2.jpg', './assets/art/protocols/focus-3.jpg',
  './assets/art/protocols/focus-4.jpg', './assets/art/protocols/focus-5.jpg', './assets/art/protocols/focus-6.jpg', './assets/art/protocols/growth-1.jpg', './assets/art/protocols/growth-2.jpg', './assets/art/protocols/growth-3.jpg', './assets/art/protocols/growth-4.jpg',
  './assets/art/collections/better-sleep.jpg', './assets/art/collections/morning-routine.jpg', './assets/art/collections/deep-focus.jpg', './assets/art/collections/stress-reset.jpg', './assets/art/collections/travel.jpg', './assets/art/collections/foundation.jpg'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
