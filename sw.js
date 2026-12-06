// Mera Defteri Ankara – çevrimdışı çalışma için service worker
const V = 'mera-v5';
const SHELL = ['./', 'index.html', 'rehber.html', 'art.js', 'gizlilik.html', 'manifest.webmanifest', 'firebase-config.js',
  'lib/leaflet.js', 'lib/leaflet.css',
  'lib/firebase/firebase-app-compat.js', 'lib/firebase/firebase-auth-compat.js', 'lib/firebase/firebase-firestore-compat.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-180.png'];
const TILES = 'mera-tiles';
const MAX_TILES = 1500;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== TILES).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function trimTiles() {
  const c = await caches.open(TILES), ks = await c.keys();
  for (let i = 0; i < ks.length - MAX_TILES; i++) await c.delete(ks[i]);
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  // Harita karoları: önce önbellek, yoksa ağ; gezilen bölgeler çevrimdışı da görünür
  if (u.hostname === 'tile.openstreetmap.org' || u.hostname === 'server.arcgisonline.com') {
    e.respondWith(caches.open(TILES).then(async c => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      const r = await fetch(e.request);
      if (r.ok) { c.put(e.request, r.clone()); trimTiles(); }
      return r;
    }).catch(() => new Response('', { status: 504 })));
    return;
  }
  // Uygulama dosyaları ve yazı tipleri: önbellekten hemen ver, arkada yenile.
  // Firebase giriş ve veritabanı istekleri, Open-Meteo ve Windy hiç önbelleğe alınmaz.
  const sameOrigin = u.origin === location.origin && !u.pathname.startsWith('/__/');
  const fonts = u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';
  if (sameOrigin || fonts) {
    e.respondWith(caches.open(V).then(async c => {
      const hit = await c.match(e.request, { ignoreSearch: sameOrigin });
      const net = fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
  }
});
