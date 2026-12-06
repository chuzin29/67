/* Service worker: precarga todo el sitio y lo sirve sin conexión. Sube VERSION al publicar cambios. */
var VERSION = 'p67-v2';
var CORE = ['./', './index.html', './manifest.webmanifest'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
/* Al pedirlo, descarga todos los scripts/estilos/imágenes que usa index.html. */
self.addEventListener('message', function (e) {
  if (e.data !== 'precache') return;
  e.waitUntil(fetch('./index.html').then(function (r) { return r.text(); }).then(function (h) {
    var urls = ['cheuscita.webp'], re = /(?:src|href)="(assets\/[^"]+)"/g, m;
    while ((m = re.exec(h))) urls.push(m[1]);
    return caches.open(VERSION).then(function (c) { return Promise.all(urls.map(function (u) { return c.add(u).catch(function () {}); })); });
  }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request; if (r.method !== 'GET') return;
  var u = new URL(r.url);
  if (u.origin !== location.origin) {           /* fuentes: red primero, caché si falla */
    e.respondWith(fetch(r).then(function (x) { var cp = x.clone(); caches.open(VERSION).then(function (c) { c.put(r, cp); }); return x; }).catch(function () { return caches.match(r); }));
    return;
  }
  if (r.mode === 'navigate') {                    /* páginas: red primero (siempre lo último), caché sin conexión */
    e.respondWith(fetch(r).then(function (x) { var cp = x.clone(); caches.open(VERSION).then(function (c) { c.put('./index.html', cp); }); return x; }).catch(function () { return caches.match('./index.html'); }));
    return;
  }
  e.respondWith(caches.match(r).then(function (hit) {   /* recursos: caché primero y se refresca en segundo plano */
    var net = fetch(r).then(function (x) { if (x.ok) { var cp = x.clone(); caches.open(VERSION).then(function (c) { c.put(r, cp); }); } return x; }).catch(function () { return hit; });
    return hit || net;
  }));
});
