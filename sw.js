const PREFIX = 'ffsu-';
const CACHE = PREFIX + 'v3-redesign';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // cache: 'reload' skips the HTTP cache; one missing file won't abort the install
    await Promise.allSettled(ASSETS.map(u => cache.add(new Request(u, { cache: 'reload' }))));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

async function save(request, response) {
  if (response.ok || response.type === 'opaque') {
    const cache = await caches.open(CACHE);
    await cache.put(request, response.clone());
  }
  return response;
}

self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const isFont = /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !isFont) return;

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // Fonts: cache first
    if (isFont) return (await cache.match(request)) || save(request, await fetch(request));
    // App files: network first, so future updates show without renaming the cache
    try {
      return await save(request, await fetch(request, { cache: 'no-cache' }));
    } catch {
      return (await cache.match(request, { ignoreSearch: true })) ||
             (request.mode === 'navigate' && await cache.match('./index.html')) ||
             Response.error();
    }
  })());
});
