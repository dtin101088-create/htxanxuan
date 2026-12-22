// Service worker: lưu khung ứng dụng để mở nhanh; dữ liệu luôn lấy từ máy chủ (không lưu API).
const V = 'htx-v14';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => {
    const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); return res;
  }).catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
});
