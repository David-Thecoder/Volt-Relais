/* Volt-Relais: cache public page assets only. Requests and API responses stay live. */
const VERSION = 'volt-relais-v6';
const PAGE_CACHE = `${VERSION}-pages`;
const ASSET_CACHE = `${VERSION}-assets`;
const HOME = '/';
const OFFLINE_ASSETS = [
  HOME,
  '/manifest.webmanifest',
  '/icons/volt-relais-192.png',
  '/icons/volt-relais-512.png',
  '/images/kemage-studio.webp', '/images/kemage-small.webp', '/favicon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const pages = await caches.open(PAGE_CACHE);
    await pages.addAll(OFFLINE_ASSETS);
    const home = await pages.match(HOME);
    const html = await home.text();
    const bundles = [...html.matchAll(/(?:src|href)="(\/_astro\/[^"?]+(?:\?[^\"]*)?)"/g)]
      .map((match) => match[1]);
    if (bundles.length) {
      const assets = await caches.open(ASSET_CACHE);
      await Promise.allSettled([...new Set(bundles)].map((url) => assets.add(url)));
    }
  })());
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    Promise.all([
      caches.keys().then((keys) => Promise.all(
        keys.filter((key) => key.startsWith('volt-relais-') && !key.startsWith(VERSION)).map((key) => caches.delete(key))
      )),
      self.clients.claim()
    ])
  );
});

function isPrivateOrLiveRequest(request, url) {
  return request.method !== 'GET'
    || url.origin !== self.location.origin
    || url.pathname.startsWith('/api/')
    || url.pathname.startsWith('/backend/')
    || url.pathname.startsWith('/admin/')
    || request.headers.has('Authorization')
    || request.headers.has('Cookie');
}

function isPublicPage(pathname) {
  return pathname === '/' || pathname === '/index.html'
    || /^\/groupes\/?$/.test(pathname)
    || /^\/services\/?$/.test(pathname)
    || /^\/groupes\/[^/]+\/?$/.test(pathname);
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (isPrivateOrLiveRequest(request, url)) return;

  if (request.mode === 'navigate' && isPublicPage(url.pathname)) {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok && response.type === 'basic' && response.headers.get('Content-Type')?.includes('text/html')) {
          const cache = await caches.open(PAGE_CACHE);
          await cache.put(url.pathname, response.clone());
        }
        return response;
      } catch {
        return (await caches.match(url.pathname)) || Response.error();
      }
    })());
    return;
  }

  // Astro's versioned bundles and public visuals are stable. Refresh them in
  // the background; API and form traffic never enter this branch.
  if (url.pathname.startsWith('/_astro/') || url.pathname.startsWith('/images/') || url.pathname.startsWith('/icons/')) {
    event.respondWith((async () => {
      const cache = await caches.open(ASSET_CACHE);
      const cached = await cache.match(request);
      const refresh = fetch(request).then((response) => {
        if (response.ok && response.type === 'basic') event.waitUntil(cache.put(request, response.clone()));
        return response;
      }).catch(() => null);
      if (cached) event.waitUntil(refresh);
      return cached || (await refresh) || Response.error();
    })());
  }
});

