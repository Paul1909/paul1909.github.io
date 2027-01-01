// This game moved to ../../library-of-seastar/macchina-della-felicita/. Phones that installed the old address still run the old
// service worker; this version replaces it, deletes the old offline copy and unregisters itself,
// so the redirect in index.html takes over. No GoatCounter tag here, so moved visits aren't counted twice.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('macchina-della-felicita-')).map(k => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then(cs => cs.forEach(c => c.navigate(c.url).catch(() => {})))
  );
});
