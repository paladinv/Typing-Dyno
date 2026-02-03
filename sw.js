// Typing Dyno Service Worker
// Licensed under GNU GPL v3.0

const CACHE_NAME = 'typing-dyno-v2.0.0';
const SCOPE = self.registration.scope;
const urlsToCache = [
  new URL('./', SCOPE).toString(),
  new URL('index.html', SCOPE).toString(),
  new URL('manifest.json', SCOPE).toString(),
  new URL('icon.svg', SCOPE).toString(),
  new URL('icon-192.png', SCOPE).toString(),
  new URL('icon-512.png', SCOPE).toString(),
  new URL('icon-apple.png', SCOPE).toString()
];

// Install event - cache resources
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
      .then(() => self.skipWaiting())
  );
});

// Activate event - cleanup old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames
            .filter(name => name !== CACHE_NAME)
            .map(name => caches.delete(name))
        );
      })
      .then(() => self.clients.claim())
  );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', event => {
  // Skip cross-origin requests
  if (!event.request.url.startsWith(self.location.origin)) {
    // Let fonts and external resources go through network
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }

        return fetch(event.request).then(response => {
          // Don't cache if not a success response
          if (!response || response.status !== 200 || response.type === 'error') {
            return response;
          }

          // Clone the response
          const responseToCache = response.clone();

          caches.open(CACHE_NAME)
            .then(cache => {
              cache.put(event.request, responseToCache);
            });

          return response;
        }).catch(() => {
          // If both cache and network fail, return offline page if available
          return caches.match(new URL('index.html', self.registration.scope).toString());
        });
      })
  );
});
