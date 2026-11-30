'use strict';

// Incrementare la versione quando cambiano i file distribuiti.
const CACHE_PREFIX = `volley-offline:${self.registration.scope}:`;
const CACHE_NAME = `${CACHE_PREFIX}v2`;
const ASSETS = [
  './index.html', './offline.js', './manifest.webmanifest',
  './volleyball-180.png', './volleyball-192.png', './volleyball-512.png'
].map(path => new URL(path, self.registration.scope).href);
const HOME = ASSETS[0];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(ASSETS.map(url => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const scope = new URL(self.registration.scope);
  if (url.origin !== scope.origin) return;
  const isHome = request.mode === 'navigate' &&
    (url.pathname === scope.pathname || url.pathname === new URL(HOME).pathname);
  const asset = ASSETS.find(item => new URL(item).pathname === url.pathname);
  if (!isHome && !asset) return;

  // L'app installata parte direttamente dai file sul dispositivo.
  // Gli aggiornamenti arrivano con una nuova versione del service worker.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(isHome ? HOME : asset);
    return cached || fetch(request);
  })());
});
