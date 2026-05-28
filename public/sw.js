// Bulletproof Vanguard Citadel offline service worker
const CACHE_NAME = 'vanguard-citadel-pwa-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// A lightweight fetch handler to trigger the browser's PWA install criteria
self.addEventListener('fetch', (event) => {
  // Let the browser resolve requests natively
});
