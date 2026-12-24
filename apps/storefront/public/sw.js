/* Crown Perfume & Attar — static-export compatible, privacy-safe offline service worker. */
const CACHE_PREFIX = 'crown-pwa-';
const CACHE_VERSION = 'v2';
const APP_CACHE = CACHE_PREFIX + CACHE_VERSION;
const OFFLINE_URL = '/offline';
const PRIVATE_PREFIXES = ['/admin', '/api', '/orders', '/auth', '/account', '/checkout'];

function isPrivatePath(pathname) {
  return PRIVATE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(prefix + '/'));
}

function isPublicNavigation(url) {
  return !url.search && (url.pathname === '/' || url.pathname.startsWith('/products/'));
}

function isCacheableResponse(response) {
  if (!response || !response.ok || response.type !== 'basic') return false;
  const cacheControl = (response.headers.get('Cache-Control') || '').toLowerCase();
  if (/(?:private|no-store|no-cache)/.test(cacheControl)) return false;
  if (response.headers.get('Vary') === '*') return false;
  if (response.headers.has('Set-Cookie')) return false;
  return true;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(APP_CACHE)
      .then((cache) => cache.add(OFFLINE_URL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== APP_CACHE)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin || isPrivatePath(url.pathname)) return;

  if (request.mode === 'navigate') {
    if (!isPublicNavigation(url)) return;

    event.respondWith(
      fetch(request)
        .then((response) => {
          if (!isCacheableResponse(response)) return response;
          return caches.open(APP_CACHE)
            .then((cache) => cache.put(request, response.clone()))
            .then(() => response);
        })
        .catch(async () => {
          const cached = await caches.match(request);
          if (cached) return cached;
          const home = await caches.match('/');
          if (home) return home;
          return (await caches.match(OFFLINE_URL)) || Response.error();
        })
    );
    return;
  }

  const isStaticAsset =
    url.pathname.startsWith('/_next/static/') ||
    /\.(?:avif|webp|png|jpe?g|svg|woff2?)$/i.test(url.pathname);

  if (!isStaticAsset) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (!isCacheableResponse(response)) return response;
        return caches.open(APP_CACHE)
          .then((cache) => cache.put(request, response.clone()))
          .then(() => response);
      });
    })
  );
});
