/* Protocols — offline cache (app shell) */
const CACHE = 'protocols-os-v107';
const ASSETS = ['./', './index.html', './styles.css', './locale.js', './data.js', './fa-content.js', './fa-steps-long.js', './fa-book-ch1.js', './book-full-ch2.js', './book-full-fa-ch2.js', './fa-book-ch2.js', './fa-book-ch3.js', './fa-book-ch4.js', './fa-book-ch5.js', './fa-book-ch6.js', './fa-book-ch7.js', './app.js', './community-config.js', './community-local.js', './community.js', './community.css',
  './fonts/yekanbakh/YekanBakh-Regular.woff2', './fonts/yekanbakh/YekanBakh-SemiBold.woff2', './fonts/yekanbakh/YekanBakh-Bold.woff2', './fonts/yekanbakh/YekanBakh-ExtraBold.woff2', './fonts/yekanbakh/YekanBakh-Black.woff2', './icon.svg', './manifest.webmanifest',
  './assets/art/a01-neural-ambient.webp', './assets/art/a02-neural-brain.webp', './assets/art/a03-focus-introduction.webp',
  './assets/art/a04-sunrise-quote.webp', './assets/art/a05-daily-hero.webp', './assets/art/a06-session-sunrise.webp',
  './assets/art/a07-sleep.webp', './assets/art/a08-exercise.webp', './assets/art/a09-stress.webp',
  './assets/art/a10-nutrition.webp', './assets/art/a11-light.webp',
  './assets/art/a12-focus.webp', './assets/art/a13-growth.webp', './assets/art/a14-community.webp',
  './assets/art/a16-all-protocols.webp', './assets/art/a18-experiments.webp',
  './assets/art/protocols/sleep-1.webp', './assets/art/protocols/sleep-2.webp', './assets/art/protocols/sleep-3.webp', './assets/art/protocols/sleep-4.webp', './assets/art/protocols/sleep-5.webp', './assets/art/protocols/sleep-6.webp', './assets/art/protocols/sleep-7.webp', './assets/art/protocols/sleep-8.webp', './assets/art/protocols/sleep-9.webp', './assets/art/protocols/sleep-11.webp',
  './assets/art/protocols/sleep-10.webp', './assets/art/protocols/sleep-12.webp', './assets/art/protocols/sleep-13.webp', './assets/art/protocols/sleep-14.webp', './assets/art/protocols/ex-1.webp', './assets/art/protocols/ex-2.webp', './assets/art/protocols/ex-3.webp', './assets/art/protocols/ex-4.webp', './assets/art/protocols/stress-1.webp',
  './assets/art/protocols/stress-2.webp', './assets/art/protocols/stress-3.webp', './assets/art/protocols/stress-4.webp', './assets/art/protocols/stress-5.webp', './assets/art/protocols/stress-6.webp', './assets/art/protocols/nut-1.webp', './assets/art/protocols/nut-2.webp', './assets/art/protocols/nut-3.webp', './assets/art/protocols/nut-4.webp', './assets/art/protocols/nut-5.webp',
  './assets/art/protocols/nut-6.webp', './assets/art/protocols/nut-7.webp', './assets/art/protocols/light-1.webp', './assets/art/protocols/light-2.webp', './assets/art/protocols/light-3.webp', './assets/art/protocols/light-4.webp', './assets/art/protocols/light-5.webp', './assets/art/protocols/focus-1.webp', './assets/art/protocols/focus-2.webp', './assets/art/protocols/focus-3.webp',
  './assets/art/protocols/focus-4.webp', './assets/art/protocols/focus-5.webp', './assets/art/protocols/focus-6.webp', './assets/art/protocols/growth-1.webp', './assets/art/protocols/growth-2.webp', './assets/art/protocols/growth-3.webp', './assets/art/protocols/growth-4.webp',
];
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
