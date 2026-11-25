/* OPA HR Admin Corp Tools: service worker tahap 1 (PWA).
   Tujuan: aplikasi tetap terbuka bila sinyal putus sesaat, tanpa membuat versi lama "menempel".
   Aturan:
   - Berkas aplikasi (satu origin): jaringan dulu, cadangan dari cache bila offline.
   - Library CDN (jsDelivr, cdnjs, Google Fonts): pakai cache lalu segarkan di belakang layar.
   - Supabase (data, login, berkas) TIDAK PERNAH disentuh/di-cache. Data selalu langsung ke cloud.
   Naikkan VERSI bila daftar PRECACHE berubah. */
const VERSI = 'opa-pwa-v1';
const PRECACHE = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
const CDN = ['cdn.jsdelivr.net', 'cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => Promise.all(PRECACHE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSI).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  let u; try { u = new URL(r.url); } catch (_) { return; }
  if (u.hostname.endsWith('supabase.co') || u.hostname.endsWith('supabase.in')) return;
  if (u.origin === self.location.origin) {
    e.respondWith(fetch(r).then(res => {
      if (res && res.ok) { const cp = res.clone(); caches.open(VERSI).then(c => c.put(r, cp)).catch(() => {}); }
      return res;
    }).catch(() => caches.match(r).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : undefined))));
    return;
  }
  if (CDN.includes(u.hostname)) {
    e.respondWith(caches.open(VERSI).then(c => c.match(r).then(m => {
      const net = fetch(r).then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(r, res.clone()); return res; }).catch(() => m);
      return m || net;
    })));
  }
});
