/* Jamana Lakana – mode hors-ligne : garde l'application en cache, jamais les données Supabase */
const CACHE = 'jamana-lakana-v4';
const SHELL = ['index.html', 'signaler.html', 'pilotage.html', 'app.js', 'style.css', 'manifest.webmanifest', 'manifest-admin.webmanifest', 'icon-192.png', 'icon-512.png', 'logo-jamana.svg', 'loader-jamana.svg', 'telecharger.html'];
const CDN = ['unpkg.com', 'cdn.jsdelivr.net'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  const own = u.origin === location.origin, cdn = CDN.includes(u.hostname);
  if (!own && !cdn) return; // Supabase, tuiles de carte, etc. : toujours le réseau
  e.respondWith(
    fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(ca => ca.put(r, c)); } return res; })
      .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});
