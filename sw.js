const C = 'absensi-v1', L = 'https://cdnjs.cloudflare.com/ajax/libs/';
const FILES = ['./', 'index.html', L+'html5-qrcode/2.3.8/html5-qrcode.min.js', L+'qrcodejs/1.0.0/qrcode.min.js',
  L+'xlsx/0.18.5/xlsx.full.min.js', L+'jspdf/2.5.1/jspdf.umd.min.js', L+'jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request)));
});
