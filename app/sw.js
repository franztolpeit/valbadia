/* Service Worker: Offline-Modus, Push, Erinnerungen */
const V = 'vb-v30';
const SHELL = ['./', 'index.html', 'style.css?v=30', 'app.js?v=30', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png'];
const TILE_MAX = 1500;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => (k.startsWith('vb-v') && k !== V) || k === 'vb-tiles').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

async function networkFirst(req, cacheName, max) {
  const c = await caches.open(cacheName);
  try {
    const r = await fetch(req);
    if (r.ok || r.type === 'opaque') {
      c.put(req, r.clone());
      if (max) c.keys().then(ks => { if (ks.length > max) for (const k of ks.slice(0, ks.length - max)) c.delete(k); });
    }
    return r;
  } catch (e) {
    const hit = await c.match(req, {ignoreSearch: false});
    if (hit) return hit;
    throw e;
  }
}
async function cacheFirst(req, cacheName, max) {
  const c = await caches.open(cacheName);
  const hit = await c.match(req);
  if (hit) return hit;
  const r = await fetch(req);
  if (r.ok || r.type === 'opaque') {
    c.put(req, r.clone());
    if (max) c.keys().then(ks => { if (ks.length > max) for (const k of ks.slice(0, ks.length - max)) c.delete(k); });
  }
  return r;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin === location.origin) {
    if (/\/api\/(daten|orte)(\.json)?$/.test(u.pathname)) return e.respondWith(networkFirst(req, 'vb-daten'));
    if (u.pathname.endsWith('/api/gpx')) return e.respondWith(caches.match(req).then(h => h || networkFirst(req, 'vb-gpx')));
    if (u.pathname.includes('/api/') || u.pathname.endsWith('/admin') || u.pathname.endsWith('.ics')) return;
    // App-Hülle: zuerst Netz (für Updates), sonst Cache
    return e.respondWith(networkFirst(req, V).catch(() => caches.match('index.html')));
  }
  // Kartenkacheln von OpenStreetMap werden nicht gespeichert (Nutzungsregeln: keine Offline-Nutzung)
  if (u.hostname.endsWith('tile.openstreetmap.org')) return;
  if (u.hostname === 'unpkg.com' || u.hostname.includes('fonts.g')) return e.respondWith(cacheFirst(req, 'vb-lib'));
  if (req.destination === 'image') return e.respondWith(networkFirst(req, 'vb-img', 300).catch(() => Response.error()));
});

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch (x) { d = {title: 'Val Badia', body: e.data ? e.data.text() : ''}; }
  e.waitUntil(self.registration.showNotification(d.title || 'Val Badia', {
    body: d.body || '', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', data: {url: d.url || './'},
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(self.clients.matchAll({type: 'window'}).then(cs => {
    for (const c of cs) { if ('focus' in c) { c.navigate(url); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
