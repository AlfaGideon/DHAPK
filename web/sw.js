/* DHAPK service worker. scripts/build-web.mjs replaces __CACHE_VERSION__. */

const CACHE_VERSION = '__CACHE_VERSION__' || 'dev';
const CACHE_NAME = `dhapk-${CACHE_VERSION}`;
const CACHE_PREFIX = 'dhapk-';
const SCOPE = self.registration.scope;
const asset = (path) => new URL(path, SCOPE).href;
const INDEX_URL = asset('./index.html');

const CORE_ASSETS = [
  asset('./'),
  INDEX_URL,
  asset('./styles.css'),
  asset('./app.js'),
  asset('./config.js'),
  asset('./manifest.webmanifest'),
  asset('./offline.html'),
  asset('./icons/favicon.svg'),
  asset('./icons/icon-192.png'),
  asset('./icons/icon-512.png'),
  asset('./icons/icon-maskable-512.png'),
  asset('./icons/apple-touch-icon.png'),
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

async function networkFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const response = await fetch(request);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch {
    return (
      (await cache.match(request)) ||
      (await cache.match(INDEX_URL)) ||
      new Response('Offline', { status: 503, statusText: 'Offline' })
    );
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok && response.type === 'basic') cache.put(request, response.clone());
  return response;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const path = url.pathname;
  if (
    path.endsWith('/DHAPK.apk') ||
    path.endsWith('/apk-meta.json') ||
    path.includes('/.well-known/')
  ) {
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request));
    return;
  }

  event.respondWith(cacheFirst(request));
});
