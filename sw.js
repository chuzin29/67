/* Service worker: precarga todo el sitio y lo sirve sin conexión. Sube VERSION al publicar cambios. */
var VERSION = 'p67-v27';
var CORE = ['./', './index.html', './manifest.webmanifest'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VERSION && k !== 'p67-cfg'; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
/* Al pedirlo, descarga todos los scripts/estilos/imágenes que usa index.html. */
self.addEventListener('message', function (e) {
  if (e.data !== 'precache') return;
  e.waitUntil(fetch('./index.html').then(function (r) { return r.text(); }).then(function (h) {
    var urls = ['assets/js/clips-9-a.js?v=1', 'assets/js/clips-9-b.js?v=1', 'assets/js/clips-1a-a.js?v=1', 'assets/js/clips-1a-b.js?v=1', 'assets/js/clips-1a-c.js?v=1', 'assets/js/clips-2a-a.js?v=1', 'assets/js/clips-2a-b.js?v=1', 'assets/js/clips-2a-c.js?v=1', 'assets/js/clips-2a-d.js?v=1', 'assets/js/clips-2a-e.js?v=1', 'assets/js/clips-3a-a.js?v=1', 'assets/js/clips-3a-b.js?v=1', 'assets/js/clips-3a-c.js?v=1', 'cheuscita.webp', 'assets/img/mascotas/mamoi.webp?v=2','assets/img/mascotas/manchita-rovin.webp?v=2','assets/img/mascotas/manchita.webp?v=2','assets/img/mascotas/pugsito.webp?v=2','assets/img/mascotas/rockytos.webp?v=2','assets/img/mascotas/rovin.webp?v=2'], re = /(?:src|href)="(assets\/[^"]+)"/g, m;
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

/* ---- Recordatorio diario (Periodic Background Sync, si el navegador lo permite) ---- */
function dia() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
function avisar() {
  return caches.open('p67-cfg').then(function (c) {
    return c.match('./__cfg.json').then(function (r) { return r ? r.json() : null; }).then(function (g) {
      if (!g || !g.on) return;
      var h = (g.hora || '19:00').split(':'), d = new Date();
      if (d.getHours() * 60 + d.getMinutes() < +h[0] * 60 + +h[1] || g.hecho === dia() || g.ult === dia()) return;
      g.ult = dia();
      return c.put('./__cfg.json', new Response(JSON.stringify(g), { headers: { 'Content-Type': 'application/json' } })).then(function () {
        return self.registration.showNotification(g.titulo || 'Hora de tu lección de hoy', { body: g.cuerpo || '', icon: 'assets/img/app/icon-192.png', badge: 'assets/img/app/icon-192.png', tag: 'p67-dia', data: { url: 'index.html?app=1&kit=prog' } });
      });
    });
  });
}
self.addEventListener('periodicsync', function (e) { if (e.tag === 'p67-recordar') e.waitUntil(avisar()); });
self.addEventListener('notificationclick', function (e) {
  e.notification.close(); var url = (e.notification.data && e.notification.data.url) || 'index.html?app=1';
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (l) { for (var i = 0; i < l.length; i++) if ('focus' in l[i]) return l[i].focus(); return clients.openWindow(url); }));
});
