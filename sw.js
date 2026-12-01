// Lexicon home-screen app worker.
// Own files: cache first, refreshed in the background, so the app opens offline and instantly.
// Everything else (Wiktionary, translation lookups): straight to the network, never cached.
const SHELL = 'lexicon-shell-v2';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(['./', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './favicon.svg'])).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== SHELL) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  if (new URL(r.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(SHELL);
    const hit = await cache.match(r, { ignoreSearch: true });
    const net = fetch(r).then(res => {
      if (res.ok) cache.put(r, res.clone());
      return res;
    }).catch(() => hit || cache.match('./'));
    return hit || net;
  })());
});
