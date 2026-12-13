// De app is verhuisd naar culturelogd.nl. Deze service worker ruimt de oude offline-opslag op
// en meldt zich af, zodat telefoons met de oude app de doorverwijzing ophalen.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((c) => c.navigate(c.url));
  })());
});
