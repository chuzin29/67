/* Kit de la app: buscador, favoritos, progreso y racha, fórmulas, tarjetas, reto del día,
   calculadora científica, pomodoro, notas y ajustes (instalar, copia de seguridad). */
(function () {
  'use strict';
  var KEY = 'app67.v1';
  var AÑOS = [
    { k: 'noveno', c: 'CURSO_9', n: '9.º grado' },
    { k: 'primero', c: 'CURSO_1A', n: '1.er año' },
    { k: 'segundo', c: 'CURSO_2A', n: '2.º año' },
    { k: 'tercero', c: 'CURSO_3A', n: '3.er año' }
  ];
  var S = { fav: [], vistos: {}, dias: {}, tarjetas: {}, notas: '', reto: {}, pomos: {}, meta: 5 };
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
  function guardar() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function hoy() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function txt(h) { var d = document.createElement('div'); d.innerHTML = h || ''; return d.textContent.replace(/\s+/g, ' ').trim(); }
  function norm(t) { return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function marcarDia(min) { S.dias[hoy()] = (S.dias[hoy()] || 0) + (min || 0.1); guardar(); try { llama(); } catch (e) {} }

  /* ---------- índice de temas ---------- */
  var IDX = null;
  function indice() {
    if (IDX) return IDX;
    IDX = [];
    AÑOS.forEach(function (a) {
      var T = window[a.c] && window[a.c].temas; if (!T) return;
      Object.keys(T).forEach(function (id) {
        var t = T[id];
        var f = (t.formulas || []).map(function (x) { return txt(x.html); }).join(' ');
        var te = (t.teoria || []).map(function (x) { return x.titulo + ' ' + txt(x.html); }).join(' ');
        IDX.push({ ref: a.k + '|' + id, año: a, id: id, t: t,
          hay: norm(id + ' ' + t.titulo + ' ' + (t.unidad || '') + ' ' + (t.resumen || '') + ' ' + f + ' ' + te) });
      });
    });
    return IDX;
  }
  function abrir(ref) {
    var p = ref.split('|'); close();
    if (typeof window.showSection === 'function') window.showSection(p[0]);
    setTimeout(function () {
      var b = document.querySelector('#' + p[0] + ' [data-open="' + p[1] + '"]');
      if (b) { b.click(); var s = document.getElementById(p[0]); if (s) s.scrollIntoView(); }
    }, 120);
  }


  /* ---------- recordatorio diario ---------- */
  var CFG = './__cfg.json', nativo = null;
  function plugNat() { try { var C = window.Capacitor; return C && C.isNativePlatform && C.isNativePlatform() && C.Plugins && C.Plugins.LocalNotifications || null; } catch (e) { return null; } }
  function sugerencia() {
    var ix = indice(), ult = Object.keys(S.vistos).sort(function (a, b) { return S.vistos[b] - S.vistos[a]; })[0], r = null;
    if (ult) { var p = ult.split('|'), mis = ix.filter(function (x) { return x.año.k === p[0]; }), i = -1; mis.forEach(function (x, k) { if (x.ref === ult) i = k; });
      r = mis[i + 1] || null; }
    if (!r) r = ix.filter(function (x) { return !S.vistos[x.ref]; })[0] || ix[0];
    return r;
  }
  function textoAviso() {
    var rc = calcRacha(), sg = sugerencia();
    return { titulo: rc.n ? 'Tu racha de ' + rc.n + ' día' + (rc.n === 1 ? '' : 's') + ' te espera' : 'Hora de tu lección de hoy', cuerpo: sg ? 'Hoy toca: ' + sg.id + ' ' + sg.t.titulo + '. Con ' + (S.meta || 5) + ' minutos cumples tu meta.' : 'Con ' + (S.meta || 5) + ' minutos cumples tu meta de hoy.' };
  }
  function cfgSync() {
    if (!window.caches) return;
    var r = S.rec || {}, t = textoAviso();
    var o = { on: !!r.on, hora: r.hora || '19:00', ult: r.ult || '', hecho: calcRacha().hoy ? hoy() : '', titulo: t.titulo, cuerpo: t.cuerpo };
    caches.open('p67-cfg').then(function (c) { return c.put(CFG, new Response(JSON.stringify(o), { headers: { 'Content-Type': 'application/json' } })); }).catch(function () {});
  }
  function mostrarAviso() {
    var t = textoAviso(), op = { body: t.cuerpo, icon: 'assets/img/app/icon-192.png', badge: 'assets/img/app/icon-192.png', tag: 'p67-dia', data: { url: 'index.html?app=1&kit=prog' } };
    if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) navigator.serviceWorker.getRegistration().then(function (rg) { if (rg && rg.showNotification) rg.showNotification(t.titulo, op); else new Notification(t.titulo, op); }).catch(function () { try { new Notification(t.titulo, op); } catch (e) {} });
    else try { new Notification(t.titulo, op); } catch (e) {}
  }
  function chequearAviso() {
    var r = S.rec; if (!r || !r.on || !('Notification' in window) || Notification.permission !== 'granted') return;
    var h = (r.hora || '19:00').split(':'), d = new Date();
    if (d.getHours() * 60 + d.getMinutes() < +h[0] * 60 + +h[1] || r.ult === hoy() || calcRacha().hoy) return;
    r.ult = hoy(); guardar(); cfgSync(); mostrarAviso();
  }
  function programarNativo() {
    var N = plugNat(); if (!N) return Promise.resolve(false);
    var r = S.rec || {}, h = (r.hora || '19:00').split(':');
    return N.cancel({ notifications: [{ id: 1 }] }).catch(function () {}).then(function () {
      if (!r.on) return true;
      return N.requestPermissions().then(function (p) {
        if (p.display !== 'granted') return false;
        return N.schedule({ notifications: [{ id: 1, title: 'Hora de tu lección de hoy', body: 'Con ' + (S.meta || 5) + ' minutos mantienes tu racha en Precálculo 67.', schedule: { on: { hour: +h[0], minute: +h[1] }, repeats: true, allowWhileIdle: true } }] }).then(function () { return true; });
      });
    }).catch(function () { return false; });
  }
  function activarAviso(on, hora) {
    S.rec = S.rec || {}; var nota = $('#recNota', root);
    function msg(t) { if (nota) nota.textContent = t; }
    S.rec.hora = hora || S.rec.hora || '19:00';
    if (!on) { S.rec.on = false; guardar(); cfgSync(); programarNativo(); return msg('Recordatorio desactivado.'); }
    var fin = function (ok) {
      S.rec.on = ok; guardar(); cfgSync();
      if (ok && navigator.serviceWorker && navigator.serviceWorker.ready) navigator.serviceWorker.ready.then(function (rg) { if (rg.periodicSync) rg.periodicSync.register('p67-recordar', { minInterval: 12 * 36e5 }).catch(function () {}); });
      var ck = $('#recOn', root); if (ck) ck.checked = ok;
      msg(ok ? 'Listo: te avisaré a las ' + S.rec.hora + (plugNat() ? ' todos los días.' : ' si no has cumplido tu meta. Funciona con la app abierta o instalada; con la app cerrada depende del sistema (Android/Chrome sí suele avisar; iPhone no).') : 'No tengo permiso para enviar avisos. Actívalo en los ajustes del navegador o del teléfono.');
    };
    if (plugNat()) { S.rec.on = true; return programarNativo().then(fin); }
    if (!('Notification' in window)) return fin(false);
    (Notification.permission === 'granted' ? Promise.resolve('granted') : Promise.resolve(Notification.requestPermission())).then(function (p) { fin(p === 'granted'); });
  }

  /* ---------- racha ---------- */
  function kdate(d) { return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function activo(k) { return (S.dias[k] || 0) >= (S.meta || 5); }
  /* Un día cuenta si llegas a la meta diaria (5/10/20 min). Cada 7 días seguidos ganas un escudo (máx. 2)
     que perdona un día sin estudiar. */
  function calcRacha() {
    var ks = Object.keys(S.dias).filter(activo), hoyK = hoy();
    if (!ks.length) return { n: 0, mejor: 0, esc: 0, total: 0, hoy: false };
    var first = null;
    ks.forEach(function (k) { var p = k.split('-'), d = new Date(+p[0], +p[1] - 1, +p[2]); if (!first || d < first) first = d; });
    var d = new Date(first), end = new Date(); end.setHours(0, 0, 0, 0); d.setHours(0, 0, 0, 0);
    var n = 0, mejor = 0, esc = 0;
    for (; d <= end; d.setDate(d.getDate() + 1)) {
      var k = kdate(d), esHoy = d.getTime() === end.getTime();
      if (activo(k)) { n++; if (n % 7 === 0) esc = Math.min(2, esc + 1); if (n > mejor) mejor = n; }
      else if (!esHoy) { if (esc > 0) esc--; else n = 0; }
    }
    return { n: n, mejor: mejor, esc: esc, total: ks.length, hoy: activo(hoyK) };
  }
  function racha() { return calcRacha().n; }
  /* botón de la llama en el encabezado */
  function llama() {
    var b = document.getElementById('kitFlame'); if (!b) return;
    var r = calcRacha(); b.querySelector('b').textContent = r.n; b.classList.toggle('hoy', r.hoy);
    cfgSync();
    b.title = r.hoy ? 'Racha de ' + r.n + ' días · meta de hoy cumplida' : 'Racha de ' + r.n + ' días · te falta estudiar hoy';
  }
  /* totales de los 4 años (progreso guardado por cada uno) */
  function totales() {
    var KS = { noveno: 'c9.v1', primero: 'c1.v1', segundo: 's2.v1', tercero: 'c3.v1' }, t = { vistos: 0, hechos: 0, examenes: 0, dominados: 0, diez: 0 };
    Object.keys(KS).forEach(function (y) {
      var st; try { st = JSON.parse(localStorage.getItem(KS[y])) || {}; } catch (e) { st = {}; }
      t.vistos += Object.keys(st.seen || {}).length; t.hechos += Object.keys(st.done || {}).length;
      Object.keys(st.best || {}).forEach(function (k) { if (k.indexOf('t:') === 0) { t.examenes++; if (st.best[k] >= 8) t.dominados++; if (st.best[k] >= 10) t.diez++; } });
    });
    return t;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-open]');
    if (b && !e.target.closest('#kit67')) {
      var sec = b.closest('section.view'); if (sec) { S.vistos[sec.id + '|' + b.getAttribute('data-open')] = Date.now(); marcarDia(0.5); }
    }
  }, true);
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('#kit67')) return;
    if (e.target.closest && e.target.closest('[data-done],[data-exam-start],[data-check],.s2-opt')) marcarDia(1);
  }, true);
  setInterval(function () { if (!document.hidden) marcarDia(0.5); }, 30000);

  /* ---------- UI base ---------- */
  var root, body, tabActual = 'buscar';
  var TABS = [
    ['buscar', '', 'Buscar'], ['fav', '', 'Favoritos'], ['prog', '', 'Mi panel'], ['form', '', 'Fórmulas'],
    ['tarj', '', 'Tarjetas'], ['reto', '', 'Reto del día'], ['sim', '', 'Simulacro'], ['calc', '', 'Calculadora'], ['pomo', '', 'Pomodoro'],
    ['notas', '', 'Notas'], ['ajus', '', 'App']
  ];
  function construir() {
    root = document.createElement('div'); root.id = 'kit67';
    root.innerHTML = '""' +
      '<div class="kit-sheet" hidden role="dialog" aria-label="Herramientas de estudio"><div class="kit-head"><b>Herramientas</b><button class="kit-x" aria-label="Cerrar">✕</button></div>' +
      '<nav class="kit-tabs">' + TABS.map(function (t) { return '<button data-kt="' + t[0] + '">' + t[2] + '</button>'; }).join('') + '</nav>' +
      '<div class="kit-body"></div></div>';
    document.body.appendChild(root);
    body = $('.kit-body', root);
    var tg = document.getElementById('themeToggle'), hb = document.createElement('button');
    hb.className = 'icon-btn kit-hbtn'; hb.id = 'kitBtn'; hb.type = 'button'; hb.title = 'Herramientas (Ctrl+K)'; hb.setAttribute('aria-label', 'Abrir herramientas');
    hb.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18"/></svg>';
    if (tg && tg.parentNode) tg.parentNode.insertBefore(hb, tg); else { hb.className += ' kit-fab'; root.appendChild(hb); }
    hb.onclick = function () { abrirKit(); };
    var fl = document.createElement('button'); fl.type = 'button'; fl.id = 'kitFlame'; fl.className = 'icon-btn kit-flame'; fl.setAttribute('aria-label', 'Mi panel y racha');
    fl.innerHTML = '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M12 2c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z" fill="currentColor"/></svg><b>0</b>';
    hb.parentNode.insertBefore(fl, hb); fl.onclick = function () { abrirKit('prog'); }; llama();
    barraApp(); try { estiloIOS(); guiaIOS(); } catch (e) {}
    $('.kit-x', root).onclick = close;
    var bd = document.createElement('div'); bd.className = 'kit-bd'; bd.hidden = true; root.insertBefore(bd, root.firstChild); bd.onclick = close;
    $('.kit-tabs', root).onclick = function (e) { var b = e.target.closest('[data-kt]'); if (b) ir(b.getAttribute('data-kt')); };
    body.addEventListener('click', clics);
    body.addEventListener('input', entradas);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); abrirKit('buscar'); }
    });
  }
  function abrirKit(t) { $('.kit-sheet', root).hidden = false; $('.kit-bd', root).hidden = false; document.documentElement.classList.add('kit-open'); ir(t || tabActual); }
  function close() { if (root) { $('.kit-sheet', root).hidden = true; $('.kit-bd', root).hidden = true; document.documentElement.classList.remove('kit-open'); } }
  function ir(t) {
    tabActual = t;
    [].forEach.call(root.querySelectorAll('[data-kt]'), function (b) { b.classList.toggle('on', b.getAttribute('data-kt') === t); });
    var on = root.querySelector('[data-kt="' + t + '"]'); if (on && on.scrollIntoView) { try { on.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) {} }
    var f = V[t]; body.innerHTML = f ? f() : '';
    if (VI[t]) VI[t]();
    body.scrollTop = 0;
  }

  /* ---------- vistas ---------- */
  var V = {}, VI = {};
  function fila(r) {
    var fav = S.fav.indexOf(r.ref) >= 0;
    return '<div class="kit-row"><button class="kit-go" data-abrir="' + r.ref + '"><span class="kit-id">' + r.id + '</span><span><b>' + esc(r.t.titulo) +
      '</b><small>' + r.año.n + (r.t.unidad ? ' · ' + esc(String(r.t.unidad).slice(0, 48)) : '') + '</small></span></button>' +
      '<button class="kit-star' + (fav ? ' on' : '') + '" data-fav="' + r.ref + '" aria-label="Favorito">' + (fav ? '★' : '☆') + '</button></div>';
  }
  V.buscar = function () {
    return '<input class="kit-in" id="kitQ" type="search" placeholder="Busca un tema, fórmula o palabra (Ctrl+K)…" autocomplete="off"><div id="kitRes"></div>';
  };
  VI.buscar = function () { buscar(''); var q = $('#kitQ', root); q.focus(); };
  function buscar(q) {
    var n = norm(q).trim(), ps = n.split(/\s+/).filter(Boolean), out;
    var res = indice();
    if (ps.length) {
      out = res.map(function (r) {
        var sc = 0, cab = norm(r.id + ' ' + r.t.titulo + ' ' + (r.t.unidad || '') + ' ' + (r.t.resumen || ''));
        for (var i = 0; i < ps.length; i++) { if (r.hay.indexOf(ps[i]) < 0) return null; sc += norm(r.t.titulo).indexOf(ps[i]) >= 0 ? 10 : cab.indexOf(ps[i]) >= 0 ? 4 : 1; }
        return { r: r, sc: sc };
      }).filter(Boolean).sort(function (a, b) { return b.sc - a.sc; });
      var fuertes = out.filter(function (x) { return x.sc >= ps.length * 4; }), debiles = out.filter(function (x) { return x.sc < ps.length * 4; }).slice(0, 5);
      out = fuertes.concat(debiles).slice(0, 40).map(function (x) { return x.r; });
    } else {
      var rec = Object.keys(S.vistos).sort(function (a, b) { return S.vistos[b] - S.vistos[a]; }).slice(0, 6);
      out = rec.map(function (k) { return res.filter(function (r) { return r.ref === k; })[0]; }).filter(Boolean);
      $('#kitRes', root).innerHTML = (out.length ? '<h4>Vistos hace poco</h4>' + out.map(fila).join('') : '<p class="kit-vacio">Escribe arriba para buscar entre los ' + res.length + ' temas.</p>');
      return;
    }
    $('#kitRes', root).innerHTML = out.length ? out.map(fila).join('') : '<p class="kit-vacio">Sin resultados para «' + esc(q) + '».</p>';
  }
  V.fav = function () {
    var r = indice().filter(function (x) { return S.fav.indexOf(x.ref) >= 0; });
    return r.length ? r.map(fila).join('') : '<p class="kit-vacio">Toca ☆ en un resultado del buscador para guardar tus temas favoritos aquí.</p>';
  };


  function imprimir(k) {
    var a = AÑOS.filter(function (x) { return x.k === k; })[0], rs = indice().filter(function (r) { return r.año === a; });
    var h = '<!doctype html><meta charset="utf-8"><title>Fórmulas · ' + a.n + '</title><style>body{font:13px/1.45 Georgia,serif;margin:18mm;color:#111}h1{font:700 20px sans-serif;margin:0 0 4px}p.s{margin:0 0 14px;color:#555;font:12px sans-serif}h2{font:700 13px sans-serif;margin:14px 0 4px;border-bottom:1px solid #999}.f{break-inside:avoid;margin:3px 0}.f b{font:600 11px sans-serif;color:#444;margin-right:6px}.math{font-style:italic}.c{columns:2;column-gap:10mm}</style><h1>Hoja de fórmulas · ' + a.n + '</h1><p class="s">Precálculo 67 · basado en el programa de estudio del MINED</p><div class="c">';
    rs.forEach(function (r) { var f = r.t.formulas || []; if (!f.length) return; h += '<h2>' + r.id + ' ' + esc(r.t.titulo) + '</h2>' + f.map(function (x) { return '<div class="f"><b>' + esc(x.label) + '</b>' + x.html + '</div>'; }).join(''); });
    h += '</div>';
    var w = window.open('', '_blank'); if (!w) { alert('El navegador bloqueó la ventana. Permite ventanas emergentes para imprimir.'); return; }
    w.document.open(); w.document.write(h); w.document.close(); setTimeout(function () { try { w.focus(); w.print(); } catch (e) {} }, 400);
  }

  /* temas para repasar: examen del tema con menos de 6/10 (progreso guardado por cada año) */
  function repasar() {
    var KS = { noveno: 'c9.v1', primero: 'c1.v1', segundo: 's2.v1', tercero: 'c3.v1' }, out = [];
    indice().forEach(function (r) {
      var st; try { st = JSON.parse(localStorage.getItem(KS[r.año.k])) || {}; } catch (e) { st = {}; }
      var b = st.best && st.best['t:' + r.id];
      if (b != null && b < 6) out.push({ r: r, b: b });
    });
    out.sort(function (a, b) { return a.b - b.b; });
    return out.slice(0, 6);
  }
  V.prog = function () {
    var r = calcRacha(), t = totales(), tot = indice().length, h = '', meta = S.meta || 5, min = Math.round(S.dias[hoy()] || 0);
    var pct = Math.min(100, Math.round(min / meta * 100));
    h += '<div class="pn-hero' + (r.hoy ? ' ok' : '') + '"><div class="pn-flame"><svg viewBox="0 0 24 24" width="44" height="44" aria-hidden="true"><path d="M12 2c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z" fill="currentColor"/></svg></div>' +
      '<div class="pn-txt"><h3>' + (r.n === 1 ? '1 día de racha' : r.n + ' días de racha') + '</h3><p>' + (r.hoy ? 'Meta de hoy cumplida. ¡Vuelve mañana!' : 'Estudia ' + Math.max(1, meta - min) + ' min más hoy para ' + (r.n ? 'mantener tu racha' : 'empezarla') + '.') + '</p>' +
      '<div class="pn-bar"><i style="width:' + pct + '%"></i></div><small>' + min + ' / ' + meta + ' min hoy</small></div></div>';
    h += '<div class="kit-cards pn-4"><div><b>' + r.mejor + '</b><small>mejor racha</small></div><div><b>' + r.esc + '/2</b><small>escudos</small></div><div><b>' + r.total + '</b><small>días activos</small></div></div>';
    h += '<p class="kit-hint pn-ayuda">Cada 7 días seguidos ganas un escudo que perdona un día sin estudiar. Meta diaria: ' +
      [5, 10, 20].map(function (m) { return '<button class="kit-mini' + (m === meta ? ' on' : '') + '" data-meta="' + m + '">' + m + ' min</button>'; }).join(' ') + '</p>';
    /* calendario de actividad: 15 semanas, lunes a domingo */
    var hoyD = new Date(); hoyD.setHours(0, 0, 0, 0);
    var lun = new Date(hoyD); lun.setDate(hoyD.getDate() - ((hoyD.getDay() + 6) % 7) - 14 * 7); var cel = '';
    for (var i = 0; i < 105; i++) {
      var d = new Date(lun); d.setDate(lun.getDate() + i); var m = S.dias[kdate(d)] || 0, fut = d > hoyD;
      var lv = fut ? 'f' : m <= 0 ? 0 : m < meta ? 1 : m < 2 * meta ? 2 : m < 4 * meta ? 3 : 4;
      cel += '<i class="pn-c l' + lv + '" title="' + d.getDate() + '/' + (d.getMonth() + 1) + ' · ' + Math.round(m) + ' min"></i>';
    }
    h += '<h4>Actividad de las últimas 15 semanas</h4><div class="pn-cal" role="img" aria-label="Calendario de actividad">' + cel + '</div>';
    h += '<div class="kit-cards pn-4"><div><b>' + t.vistos + '/' + tot + '</b><small>temas vistos</small></div><div><b>' + t.dominados + '</b><small>temas dominados</small></div><div><b>' + t.hechos + '</b><small>ejercicios hechos</small></div></div>';
    var min_t = Math.round(Object.keys(S.dias).reduce(function (a, k) { return a + S.dias[k]; }, 0));
    h += '<p class="kit-hint">Tiempo total de estudio: ' + (min_t >= 60 ? Math.floor(min_t / 60) + ' h ' + (min_t % 60) + ' min' : min_t + ' min') + ' · exámenes de tema hechos: ' + t.examenes + '</p>';
    var L = [['Primer tema', t.vistos >= 1], ['10 temas vistos', t.vistos >= 10], ['40 temas vistos', t.vistos >= 40], ['3 días seguidos', r.mejor >= 3], ['Una semana', r.mejor >= 7], ['Dos semanas', r.mejor >= 14], ['Un mes', r.mejor >= 30],
      ['25 ejercicios', t.hechos >= 25], ['100 ejercicios', t.hechos >= 100], ['5 temas dominados', t.dominados >= 5], ['Examen perfecto 10/10', t.diez >= 1], ['Reto del día cumplido', Object.keys(S.reto).length >= 1]];
    h += '<h4>Logros (' + L.filter(function (x) { return x[1]; }).length + '/' + L.length + ')</h4><div class="pn-logros">' + L.map(function (x) { return '<span class="' + (x[1] ? 'on' : '') + '">' + x[0] + '</span>'; }).join('') + '</div>';
    var rp = repasar();
    if (rp.length) h += '<h4>Te conviene repasar</h4>' + rp.map(function (x) { return '<div class="kit-row"><button class="kit-go" data-abrir="' + x.r.ref + '"><span class="kit-id">' + x.r.id + '</span><span><b>' + esc(x.r.t.titulo) + '</b><small>' + x.r.año.n + ' · último examen ' + x.b + '/10</small></span></button></div>'; }).join('');
    h += '<h4>Por año</h4>' + AÑOS.map(function (a) {
      var n = indice().filter(function (r) { return r.año === a; }).length, m = Object.keys(S.vistos).filter(function (k) { return k.indexOf(a.k + '|') === 0; }).length;
      return '<div class="kit-pb"><span>' + a.n + '</span><div><i style="width:' + (n ? Math.round(m / n * 100) : 0) + '%"></i></div><small>' + m + '/' + n + '</small></div>';
    }).join('');
    var rc = S.rec || {};
    h += '<h4>Recordatorio diario</h4><div class="pn-rec"><label><input type="checkbox" id="recOn"' + (rc.on ? ' checked' : '') + '> Avisarme para tomar la lección del día</label>' +
      '<div><input type="time" id="recHora" class="kit-in" value="' + (rc.hora || '19:00') + '"><button class="kit-mini" data-rec="probar">Probar aviso</button></div><small id="recNota" class="kit-hint"></small></div>';
    h += '<p class="kit-hint">Tu progreso se guarda en este dispositivo. Para pasarlo a otro, usa «Guardar copia de mi progreso» en la pestaña App.</p>';
    return h;
  };
  V.form = function () { return '<input class="kit-in" id="kitF" type="search" placeholder="Filtra fórmulas (ej. pendiente, seno, derivada)…"><p class="kit-hint pn-ayuda">Imprimir o guardar en PDF la hoja de fórmulas: ' + AÑOS.map(function (a) { return '<button class="kit-mini" data-print="' + a.k + '">' + a.n + '</button>'; }).join(' ') + '</p><div id="kitFR"></div>'; };
  VI.form = function () { fórmulas(''); };
  function fórmulas(q) {
    var ps = norm(q).split(/\s+/).filter(Boolean), h = '', n = 0;
    indice().forEach(function (r) {
      (r.t.formulas || []).forEach(function (f) {
        var s = norm(r.t.titulo + ' ' + f.label + ' ' + txt(f.html));
        if (ps.every(function (p) { return s.indexOf(p) >= 0; }) && n < 60) {
          n++; h += '<div class="kit-fo"><small>' + r.id + ' · ' + esc(r.t.titulo) + '</small><b>' + f.label + '</b><div class="kit-fm">' + f.html + '</div>' +
            '<button class="kit-mini" data-abrir="' + r.ref + '">Ir al tema</button> <button class="kit-mini" data-copy="' + esc(txt(f.html)) + '">Copiar</button></div>';
        }
      });
    });
    $('#kitFR', root).innerHTML = h || '<p class="kit-vacio">Sin fórmulas con ese filtro.</p>';
  }

  /* tarjetas con repetición espaciada (cajas de Leitner) */
  var tj = null;
  function siguienteTarjeta() {
    var todas = [], ahora = Date.now();
    indice().forEach(function (r) { (r.t.teoricas || []).forEach(function (c, i) { todas.push({ id: r.ref + '#' + i, r: r, c: c }); }); });
    var venc = todas.filter(function (x) { var s = S.tarjetas[x.id]; return !s || s.t <= ahora; });
    if (!venc.length) return null;
    venc.sort(function (a, b) { return ((S.tarjetas[a.id] || {}).b || 0) - ((S.tarjetas[b.id] || {}).b || 0) || Math.random() - 0.5; });
    return venc[Math.floor(Math.random() * Math.min(8, venc.length))];
  }
  V.tarj = function () {
    tj = siguienteTarjeta();
    if (!tj) return '<p class="kit-vacio">No tienes tarjetas pendientes por hoy. ¡Vuelve mañana!</p>';
    return '<small class="kit-sub">' + tj.r.año.n + ' · ' + tj.r.id + ' ' + esc(tj.r.t.titulo) + '</small><div class="kit-card" data-flip><div class="kit-q">' + tj.c.q + '</div><div class="kit-a" hidden>' + tj.c.a + '</div></div>' +
      '<p class="kit-hint">Toca la tarjeta para ver la respuesta</p><div class="kit-btns" id="kitBt" hidden><button data-tk="0">No la sabía</button><button data-tk="1">Más o menos</button><button data-tk="2">¡Fácil!</button></div>';
  };
  /* reto del día */
  function retoDelDia() {
    var d = new Date(), sem = d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate(), l = [];
    indice().forEach(function (r) { (r.t.ejercicios || []).forEach(function (e, i) { if (e.nivel !== 'facil') l.push({ r: r, e: e, i: i }); }); });
    return l.length ? l[(sem * 7919) % l.length] : null;
  }
  V.reto = function () {
    var x = retoDelDia(); if (!x) return '<p class="kit-vacio">Cargando…</p>';
    var hecho = S.reto[hoy()];
    return '<small class="kit-sub">' + x.r.año.n + ' · ' + x.r.id + ' ' + esc(x.r.t.titulo) + ' · nivel ' + x.e.nivel + '</small><div class="kit-card static"><div class="kit-q">' + x.e.enunciado + '</div></div>' +
      '<div id="kitSol" hidden>' + (window.Pizarra && Pizarra.auto ? Pizarra.auto({ titulo: 'Solución paso a paso', enunciado: x.e.enunciado, pasos: x.e.pasos, respuesta: x.e.respuesta }) : '<ol>' + x.e.pasos.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ol><p><b>Respuesta:</b> ' + x.e.respuesta + '</p>') + '</div>' +
      '<div class="kit-btns"><button data-reto="ver">Ver solución</button><button data-reto="ok"' + (hecho ? ' disabled' : '') + '>' + (hecho ? 'Reto cumplido' : 'Lo resolví') + '</button></div>';
  };


  /* ---------- Simulacro: examen mixto con cronómetro ---------- */
  var sim = null;
  function num(t) {
    t = String(t).replace(/−/g, '-').replace(/,/g, '.').replace(/\s+/g, '').replace(/√\(?([\d.]+)\)?/g, function (m, a) { return Math.sqrt(+a); });
    var f = /^(-?[\d.]+)\/(-?[\d.]+)$/.exec(t); if (f) return +f[1] / +f[2];
    return parseFloat(t);
  }
  function lista(t) { t = String(t).replace(/[a-zA-Z]+\s*=/g, '').replace(/[()\[\]{}]/g, ''); return (t.indexOf(';') >= 0 ? t.split(';') : t.split(/,|\s+/)).map(function (x) { return x.trim(); }).filter(Boolean).map(num).filter(function (x) { return !isNaN(x); }); }
  function esOk(q, raw) {
    var tol = q.tol || 0.01, a;
    if (q.tipo === 'opt') return +raw === q.correcta;
    if (q.tipo === 'num') { a = num(raw); return isFinite(a) && Math.abs(a - q.r) <= tol; }
    a = lista(raw); if (a.length !== q.r.length) return false;
    if (q.tipo === 'par') return Math.abs(a[0] - q.r[0]) <= tol && Math.abs(a[1] - q.r[1]) <= tol;
    var x = a.slice().sort(function (m, n) { return m - n; }), y = q.r.slice().sort(function (m, n) { return m - n; });
    return y.every(function (v, i) { return Math.abs(x[i] - v) <= tol; });
  }
  function rf(n) { return (Math.round(n * 1000) / 1000).toString().replace('-', '−').replace('.', ','); }
  function respCorrecta(q) { return q.tipo === 'opt' ? q.opciones[q.correcta] : q.tipo === 'num' ? rf(q.r) : q.tipo === 'par' ? '(' + rf(q.r[0]) + ' ; ' + rf(q.r[1]) + ')' : q.r.map(rf).join(' ; '); }
  V.sim = function () {
    if (sim && !sim.fin) return simPregunta();
    if (sim && sim.fin) return simResultado();
    return '<p class="kit-sub">Un examen mixto con preguntas de los temas que elijas, cronometrado, para practicar como en un parcial.</p>' +
      '<h4>Años</h4><div class="sim-opts">' + AÑOS.map(function (a) { return '<label><input type="checkbox" class="simY" value="' + a.k + '" checked> ' + a.n + '</label>'; }).join('') + '</div>' +
      '<h4>Preguntas</h4><div class="sim-opts">' + [10, 15, 20].map(function (n) { return '<label><input type="radio" name="simN" value="' + n + '"' + (n === 10 ? ' checked' : '') + '> ' + n + '</label>'; }).join('') + '</div>' +
      '<div class="kit-btns"><button data-sim="start">Empezar simulacro</button></div>';
  };
  function simPregunta() {
    var q = sim.qs[sim.i], h = '<div class="sim-top"><span>Pregunta ' + (sim.i + 1) + ' de ' + sim.qs.length + '</span><span id="simT"></span></div><div class="pn-bar"><i style="width:' + Math.round(sim.i / sim.qs.length * 100) + '%"></i></div>';
    h += '<small class="kit-sub">' + q._r.año.n + ' · ' + q._r.id + ' ' + esc(q._r.t.titulo) + '</small><div class="kit-card static"><div class="kit-q">' + q.q + '</div></div>';
    if (sim.resp) {
      h += '<div class="sim-fb ' + (sim.resp.ok ? 'ok' : 'no') + '"><b>' + (sim.resp.ok ? 'Correcto' : 'Incorrecto') + '</b>' + (sim.resp.ok ? '' : '<p>Respuesta: ' + respCorrecta(q) + '</p>') + '</div>' +
        '<details class="sim-pasos"><summary>Ver los pasos</summary><ol>' + (q.pasos || []).map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ol></details>' +
        '<div class="kit-btns"><button data-sim="next">' + (sim.i + 1 >= sim.qs.length ? 'Ver resultado' : 'Siguiente') + '</button></div>';
    } else if (q.tipo === 'opt') {
      h += '<div class="sim-ops">' + q.opciones.map(function (o, i) { return '<button data-sim="ans" data-v="' + i + '">' + o + '</button>'; }).join('') + '</div>';
    } else {
      h += '<input class="kit-in" id="simIn" placeholder="' + (q.tipo === 'num' ? 'Tu respuesta (número o fracción a/b)' : 'Separa con ; (ej. 2 ; −3)') + '" autocomplete="off"><div class="kit-btns"><button data-sim="ans">Comprobar</button></div>';
    }
    return h;
  }
  function simResultado() {
    var ok = sim.res.filter(Boolean).length, n = sim.qs.length, seg = Math.round((sim.t1 - sim.t0) / 1000), por = {};
    sim.qs.forEach(function (q, i) { var k = q._r.ref; por[k] = por[k] || { r: q._r, ok: 0, n: 0 }; por[k].n++; if (sim.res[i]) por[k].ok++; });
    var flojos = Object.keys(por).map(function (k) { return por[k]; }).filter(function (x) { return x.ok < x.n; }).sort(function (a, b) { return a.ok / a.n - b.ok / b.n; });
    marcarDia(Math.max(3, seg / 60));
    return '<div class="pn-hero ok"><div class="txt"><h3>' + ok + ' de ' + n + ' · ' + Math.round(ok / n * 100) + '%</h3><p>Tiempo: ' + Math.floor(seg / 60) + ':' + ('0' + seg % 60).slice(-2) + '</p></div></div>' +
      (flojos.length ? '<h4>Para repasar</h4>' + flojos.slice(0, 6).map(function (x) { return '<div class="kit-row"><button class="kit-go" data-abrir="' + x.r.ref + '"><span class="kit-id">' + x.r.id + '</span><span><b>' + esc(x.r.t.titulo) + '</b><small>' + x.r.año.n + ' · acertaste ' + x.ok + ' de ' + x.n + '</small></span></button></div>'; }).join('') : '<p class="kit-vacio">¡Sin errores! Prueba con más preguntas.</p>') +
      '<div class="kit-btns"><button data-sim="again">Nuevo simulacro</button></div>';
  }
  function simTick() { var e = $('#simT', root); if (e && sim && !sim.fin) { var t = Math.round((Date.now() - sim.t0) / 1000); e.textContent = Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); } }
  setInterval(simTick, 1000);
  function simClic(b) {
    var a = b.getAttribute('data-sim');
    if (a === 'start') {
      var ys = [].map.call(body.querySelectorAll('.simY:checked'), function (x) { return x.value; }), n = +(body.querySelector('[name=simN]:checked') || { value: 10 }).value, pool = [];
      indice().forEach(function (r) { if (ys.indexOf(r.año.k) >= 0) (r.t.examen || []).forEach(function (q) { pool.push(Object.assign({ _r: r }, q)); }); });
      if (!pool.length) return;
      for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
      sim = { qs: pool.slice(0, n), i: 0, res: [], t0: Date.now(), resp: null, fin: false };
    } else if (a === 'ans') {
      var q = sim.qs[sim.i], raw = q.tipo === 'opt' ? b.getAttribute('data-v') : ($('#simIn', body) || {}).value;
      if (q.tipo !== 'opt' && !String(raw || '').trim()) return;
      var ok = esOk(q, raw); sim.res[sim.i] = ok; sim.resp = { ok: ok }; marcarDia(1);
    } else if (a === 'next') { sim.resp = null; sim.i++; if (sim.i >= sim.qs.length) { sim.fin = true; sim.t1 = Date.now(); } }
    else if (a === 'again') sim = null;
    ir('sim');
  }

  /* calculadora científica (analizador propio, sin eval) */
  var grados = true, mem = 0;
  function evaluar(s) {
    var i = 0; s = s.replace(/\s+/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/,/g, '.');
    function pk() { return s[i]; }
    function num() {
      var m = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(s.slice(i)); if (!m) throw 0; i += m[0].length; return parseFloat(m[0]);
    }
    function pri() {
      var c = pk(), v;
      if (c === '(') { i++; v = sum(); if (pk() !== ')') throw 0; i++; return post(v); }
      if (c === '-') { i++; return -fac(); }
      if (c === '+') { i++; return fac(); }
      var m = /^[a-z]+/.exec(s.slice(i));
      if (m) {
        i += m[0].length; var n = m[0];
        if (n === 'pi') return post(Math.PI); if (n === 'e') return post(Math.E);
        var a = pri(), r = grados ? Math.PI / 180 : 1;
        var F = { sin: function (x) { return Math.sin(x * r); }, cos: function (x) { return Math.cos(x * r); }, tan: function (x) { return Math.tan(x * r); },
          asin: function (x) { return Math.asin(x) / r; }, acos: function (x) { return Math.acos(x) / r; }, atan: function (x) { return Math.atan(x) / r; },
          sqrt: Math.sqrt, ln: Math.log, log: Math.log10, abs: Math.abs, exp: Math.exp, cbrt: Math.cbrt };
        if (!F[n]) throw 0; return F[n](a);
      }
      return post(num());
    }
    function post(v) { while (pk() === '!') { i++; var r = 1; for (var k = 2; k <= v; k++) r *= k; v = r; } if (pk() === '%') { i++; v /= 100; } return v; }
    function fac() { var b = pri(); if (pk() === '^') { i++; var e = pk() === '-' ? (i++, -fac()) : fac(); return Math.pow(b, e); } return b; }
    function prod() {
      var v = fac();
      for (;;) {
        var c = pk();
        if (c === '*') { i++; v *= fac(); } else if (c === '/') { i++; v /= fac(); }
        else if (c && (c === '(' || /[a-z]/i.test(c))) v *= fac(); else break;
      }
      return v;
    }
    function sum() { var v = prod(); for (;;) { var c = pk(); if (c === '+') { i++; v += prod(); } else if (c === '-') { i++; v -= prod(); } else break; } return v; }
    var r = sum(); if (i < s.length) throw 0; return r;
  }
  function fmt(v) { if (!isFinite(v)) return 'Error'; var r = Math.abs(v) < 1e-12 ? 0 : v; return String(parseFloat(r.toPrecision(12))).replace('.', ','); }
  V.calc = function () {
    var ks = ['sin(', 'cos(', 'tan(', 'ln(', 'log(', '√(', 'π', 'e', '^', '(', ')', '!', 'asin(', 'acos(', 'atan(', 'abs(', '7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', ',', '%', '+'];
    return '<div class="kit-cl"><input id="kitE" class="kit-in" placeholder="Escribe: 2(3+4)^2 , sin(30) , √(81)…" autocomplete="off"><div id="kitO" class="kit-out">0</div>' +
      '<div class="kit-keys"><button data-cm="mode" class="wide">' + (grados ? 'DEG' : 'RAD') + '</button><button data-cm="ans" class="wide">Ans</button><button data-cm="del">⌫</button><button data-cm="ac">AC</button>' +
      ks.map(function (k) { return '<button data-ck="' + esc(k) + '">' + esc(k) + '</button>'; }).join('') + '<button data-cm="eq" class="eq wide">=</button></div></div>';
  };
  var ans = 0;
  function calcular() {
    var e = $('#kitE', root), o = $('#kitO', root);
    try { ans = evaluar(e.value || '0'); o.textContent = fmt(ans); o.classList.remove('err'); } catch (x) { o.textContent = 'Revisa la expresión'; o.classList.add('err'); }
  }
  VI.calc = function () { var e = $('#kitE', root); e.onkeydown = function (ev) { if (ev.key === 'Enter') calcular(); }; e.oninput = function () { try { $('#kitO', root).textContent = fmt(evaluar(e.value || '0')); } catch (x) {} }; };

  /* pomodoro */
  var pm = { t: 25 * 60, run: false, foco: true, id: 0 };
  V.pomo = function () {
    return '<div class="kit-pm"><div id="kitT" class="kit-time">' + tiempo() + '</div><p id="kitPL">' + (pm.foco ? 'Concéntrate' : 'Descanso') + '</p>' +
      '<div class="kit-btns"><button data-pm="go">' + (pm.run ? 'Pausar' : 'Empezar') + '</button><button data-pm="reset">Reiniciar</button><button data-pm="skip">Cambiar</button></div>' +
      '<p class="kit-hint">Pomodoros completados hoy: <b id="kitPN">' + (S.pomos[hoy()] || 0) + '</b></p></div>';
  };
  function tiempo() { var m = Math.floor(pm.t / 60), s = pm.t % 60; return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; }
  function tick() {
    pm.t--; var el = $('#kitT', root); if (el) el.textContent = tiempo();
    if (pm.t <= 0) {
      if (pm.foco) { S.pomos[hoy()] = (S.pomos[hoy()] || 0) + 1; guardar(); }
      pm.foco = !pm.foco; pm.t = (pm.foco ? 25 : 5) * 60; pm.run = false; clearInterval(pm.id);
      try { if (navigator.vibrate) navigator.vibrate([300, 150, 300]); } catch (e) {}
      alert(pm.foco ? '¡Descanso terminado! A estudiar 📚' : '¡Pomodoro completado! Descansa 5 minutos ☕');
      if (tabActual === 'pomo') ir('pomo');
    }
  }
  /* notas */
  V.notas = function () { return '<textarea id="kitN" class="kit-in kit-ta" placeholder="Escribe tus apuntes, dudas o tareas… se guardan solos en tu dispositivo.">' + esc(S.notas) + '</textarea>'; };
  /* ajustes */
  var pwaEv = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); pwaEv = e; });
  V.ajus = function () {
    var inst = window.matchMedia('(display-mode: standalone)').matches;
    return '<div class="kit-set"><p>' + (inst ? 'Estás usando la app instalada.' : (/iphone|ipad|ipod/i.test(navigator.userAgent) ? '<b>En iPhone/iPad:</b> abre esta página en <b>Safari</b> (no en Chrome), toca el botón Compartir (⬆️) y elige <b>«Añadir a pantalla de inicio»</b>. Luego pulsa «Descargar todo para usar sin internet» aquí abajo.' : pwaEv ? '<button class="kit-big" data-aj="inst">Instalar la app</button>' : 'Para instalar: menú del navegador → «Instalar app» / «Añadir a pantalla de inicio».')) + '</p>' +
      '<p id="kitOff">Modo sin conexión: ' + ('serviceWorker' in navigator ? 'comprobando…' : 'no disponible en este navegador') + '</p>' +
      '<a class="kit-big kit-apk" id="kitApk" href="descargas/precalculo67.apk" download hidden>Descargar la app para Android (APK)</a>' +
      '<button class="kit-big" data-aj="cache">Descargar todo para usar sin internet</button>' +
      '<hr><button class="kit-big" data-aj="exp">Guardar copia de mi progreso</button><button class="kit-big" data-aj="imp">Restaurar copia</button>' +
      '<hr><button class="kit-big" data-aj="tema">Cambiar claro / oscuro</button><button class="kit-big" data-aj="letra">Letra más grande</button><button class="kit-big" data-aj="mov">Activar / quitar animaciones</button>' +
      '<p class="kit-hint">Atajo: Ctrl+K abre el buscador.</p></div>';
  };
  VI.ajus = function () {
    fetch('descargas/precalculo67.apk', { method: 'HEAD' }).then(function (r) { var a = $('#kitApk', root); if (r.ok && a) a.hidden = false; }).catch(function () {});
    if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) navigator.serviceWorker.getRegistration().then(function (r) {
      var o = $('#kitOff', root); if (o) o.textContent = r && r.active ? 'Modo sin conexión: listo (la página funciona sin internet)' : 'Modo sin conexión: se activará en la próxima visita.';
    });
  };

  /* ---------- eventos ---------- */
  function clics(e) {
    var t = e.target, b;
    if ((b = t.closest('[data-abrir]'))) return abrir(b.getAttribute('data-abrir'));
    if ((b = t.closest('[data-fav]'))) {
      var r = b.getAttribute('data-fav'), i = S.fav.indexOf(r); if (i >= 0) S.fav.splice(i, 1); else S.fav.push(r); guardar();
      b.classList.toggle('on', i < 0); b.textContent = i < 0 ? '★' : '☆'; if (tabActual === 'fav') ir('fav'); return;
    }
    if ((b = t.closest('[data-copy]'))) { try { navigator.clipboard.writeText(b.getAttribute('data-copy')); b.textContent = '¡Copiado!'; } catch (x) {} return; }
    if (t.closest('[data-flip]')) { var a = $('.kit-a', body); if (a) { a.hidden = false; $('#kitBt', body).hidden = false; $('.kit-hint', body).hidden = true; } return; }
    if ((b = t.closest('[data-tk]'))) {
      var q = +b.getAttribute('data-tk'), s = S.tarjetas[tj.id] || { b: 0 }; s.b = q === 0 ? 0 : Math.min(5, s.b + q);
      s.t = Date.now() + [0.01, 1, 3, 7, 14, 30][s.b] * 864e5; S.tarjetas[tj.id] = s; marcarDia(0.5); guardar(); return ir('tarj');
    }
    if ((b = t.closest('[data-reto]'))) {
      if (b.getAttribute('data-reto') === 'ver') { $('#kitSol', body).hidden = false; if (window.Pizarra && Pizarra.activar) try { Pizarra.activar($('#kitSol', body)); } catch (x) {} }
      else { S.reto[hoy()] = 1; marcarDia(5); guardar(); ir('reto'); } return;
    }
    if ((b = t.closest('[data-ck]'))) { var e2 = $('#kitE', root), k = b.getAttribute('data-ck'); e2.value += k; e2.dispatchEvent(new Event('input')); e2.focus(); return; }
    if ((b = t.closest('[data-cm]'))) {
      var m = b.getAttribute('data-cm'), en = $('#kitE', root);
      if (m === 'eq') calcular(); else if (m === 'ac') { en.value = ''; $('#kitO', root).textContent = '0'; }
      else if (m === 'del') { en.value = en.value.slice(0, -1); en.dispatchEvent(new Event('input')); }
      else if (m === 'ans') { en.value += fmt(ans).replace(',', '.'); }
      else if (m === 'mode') { grados = !grados; b.textContent = grados ? 'DEG' : 'RAD'; }
      return;
    }
    if ((b = t.closest('[data-pm]'))) {
      var a2 = b.getAttribute('data-pm');
      if (a2 === 'go') { pm.run = !pm.run; clearInterval(pm.id); if (pm.run) pm.id = setInterval(tick, 1000); }
      else if (a2 === 'reset') { clearInterval(pm.id); pm.run = false; pm.t = (pm.foco ? 25 : 5) * 60; }
      else { clearInterval(pm.id); pm.run = false; pm.foco = !pm.foco; pm.t = (pm.foco ? 25 : 5) * 60; }
      return ir('pomo');
    }
    if ((b = t.closest('[data-sim]'))) return simClic(b);
    if ((b = t.closest('[data-print]'))) return imprimir(b.getAttribute('data-print'));
    if ((b = t.closest('[data-rec]'))) { if (S.rec && S.rec.on) mostrarAviso(); else activarAviso(true, ($('#recHora', root) || {}).value); return; }
    if ((b = t.closest('[data-meta]'))) { S.meta = +b.getAttribute('data-meta'); guardar(); llama(); return ir('prog'); }
    if ((b = t.closest('[data-aj]'))) return ajustes(b.getAttribute('data-aj'));
  }
  function entradas(e) {
    if (e.target.id === 'kitQ') buscar(e.target.value);
    else if (e.target.id === 'kitF') fórmulas(e.target.value);
    else if (e.target.id === 'recOn') activarAviso(e.target.checked, ($('#recHora', root) || {}).value);
    else if (e.target.id === 'recHora') { S.rec = S.rec || {}; S.rec.hora = e.target.value; S.rec.ult = ''; guardar(); if (S.rec.on) activarAviso(true, e.target.value); }
    else if (e.target.id === 'kitN') { S.notas = e.target.value; guardar(); }
  }
  function ajustes(a) {
    if (a === 'inst' && pwaEv) { pwaEv.prompt(); pwaEv = null; }
    else if (a === 'cache') {
      var o = $('#kitOff', root);
      if (navigator.serviceWorker && navigator.serviceWorker.controller) { navigator.serviceWorker.controller.postMessage('precache'); o.textContent = 'Descargando… en unos segundos todo estará disponible sin internet.'; }
      else o.textContent = 'Recarga la página una vez y vuelve a intentarlo.';
    } else if (a === 'exp') {
      var d = {}; Object.keys(localStorage).forEach(function (k) { d[k] = localStorage.getItem(k); });
      var l = document.createElement('a'); l.href = URL.createObjectURL(new Blob([JSON.stringify(d)], { type: 'application/json' })); l.download = 'precalculo67-progreso.json'; l.click();
    } else if (a === 'imp') {
      var f = document.createElement('input'); f.type = 'file'; f.accept = '.json';
      f.onchange = function () { var r = new FileReader(); r.onload = function () { try { var d = JSON.parse(r.result); Object.keys(d).forEach(function (k) { localStorage.setItem(k, d[k]); }); location.reload(); } catch (x) { alert('Archivo no válido'); } }; r.readAsText(f.files[0]); }; f.click();
    } else if (a === 'tema') { var h = document.documentElement, d2 = h.getAttribute('data-theme') !== 'dark'; h.setAttribute('data-theme', d2 ? 'dark' : 'light'); try { localStorage.setItem('p67.theme', JSON.stringify(d2 ? 'dark' : 'light')); } catch (x) {} }
    else if (a === 'mov') { var m = document.documentElement.classList.toggle('sin-mov'); try { localStorage.setItem('app67.sinmov', m ? '1' : ''); } catch (x) {} }
    else if (a === 'letra') { var z = document.documentElement.classList.toggle('kit-big-font'); try { localStorage.setItem('app67.letra', z ? '1' : ''); } catch (x) {} }
  }
  try { if (localStorage.getItem('app67.sinmov')) document.documentElement.classList.add('sin-mov'); } catch (e) {}
  try { if (localStorage.getItem('app67.letra')) document.documentElement.classList.add('kit-big-font'); } catch (e) {}


  /* ---------- portada: cifras reales y panel «Para ti hoy» ---------- */
  function portada() {
    var ix = indice(), ej = 0, ex = 0;
    ix.forEach(function (r) { ej += (r.t.ejercicios || []).length + (r.t.ejemplos || []).length; ex += (r.t.examen || []).length; });
    var vals = [ix.length, ej, ex, ix.length];
    [].forEach.call([], function (el, i) { if (vals[i] != null) { el.setAttribute('data-count', vals[i]); if (+el.textContent > 0) el.textContent = vals[i]; } });
    var st = document.querySelector('.hero-actions');
    if (!st || document.getElementById('kitHome')) return;
    var ult = Object.keys(S.vistos).sort(function (a, b) { return S.vistos[b] - S.vistos[a]; })[0];
    var r = ult && ix.filter(function (x) { return x.ref === ult; })[0];
    var h = document.createElement('div'); h.id = 'kitHome';
    h.innerHTML = '<h3>Para ti hoy</h3><div class="kh-grid">' +
      (r ? '<button data-kh="abrir" data-ref="' + r.ref + '"><span>Seguir donde quedaste</span><b>' + r.id + ' ' + esc(r.t.titulo) + '</b><small>' + r.año.n + '</small></button>' : '<button data-kh="kit" data-t="buscar"><span>Empieza por aquí</span><b>Busca cualquier tema</b><small>Ctrl+K</small></button>') +
      '<button data-kh="kit" data-t="reto"><span>Reto del día</span><b>' + (S.reto[hoy()] ? '¡Cumplido! ✅' : 'Un ejercicio nuevo te espera') + '</b><small>con solución en pizarra</small></button>' +
      '<button data-kh="kit" data-t="tarj"><span>Repasa con tarjetas</span><b>Memoriza lo importante</b><small>repetición espaciada</small></button>' +
      '<button data-kh="kit" data-t="prog"><span>Tu racha</span><b>' + racha() + ' día' + (racha() === 1 ? '' : 's') + '</b><small>' + Object.keys(S.vistos).length + ' temas vistos</small></button></div>';
    st.parentNode.insertBefore(h, st.nextSibling);
    h.addEventListener('click', function (e) {
      var b = e.target.closest('[data-kh]'); if (!b) return;
      if (b.getAttribute('data-kh') === 'abrir') abrir(b.getAttribute('data-ref')); else abrirKit(b.getAttribute('data-t'));
    });
  }


  /* ---------- guía de instalación en iPhone/iPad ---------- */
  function guiaIOS() {
    var ua = navigator.userAgent, esIOS = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var app = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
    if (!esIOS || app || document.getElementById('kitIos')) return;
    var ult = 0; try { ult = +localStorage.getItem('app67.ios') || 0; } catch (e) {}
    if (Date.now() - ult < 7 * 864e5) return;
    var otro = /crios|fxios|edgios|opios/i.test(ua), b = document.createElement('div');
    b.id = 'kitIos'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Instalar la app en iPhone');
    b.innerHTML = '<button class="ios-x" aria-label="Cerrar">✕</button><h4>Instala Precálculo 67 en tu ' + (/ipad/i.test(ua) ? 'iPad' : 'iPhone') + '</h4>' +
      (otro ? '<p><b>Ábrela en Safari</b>: Chrome y otros navegadores de iPhone no pueden instalar apps. Copia esta dirección y ábrela en Safari.</p>' :
      '<ol><li>Toca <b>Compartir</b> <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="botón Compartir"><path d="M12 3v12M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg> abajo en Safari.</li><li>Elige <b>«Añadir a pantalla de inicio»</b>.</li><li>Abre la app desde el ícono y pulsa «Descargar todo» en Herramientas → App para usarla sin internet.</li></ol>') +
      '<button class="ios-ok">Entendido</button>';
    function cerrar() { try { localStorage.setItem('app67.ios', Date.now()); } catch (e) {} b.remove(); }
    b.querySelector('.ios-x').onclick = cerrar; b.querySelector('.ios-ok').onclick = cerrar;
    setTimeout(function () { document.body.appendChild(b); }, 3500);
  }


  /* ---------- diseño propio de iOS: clase, asa y arrastrar para cerrar ---------- */
  function estiloIOS() {
    var ua = navigator.userAgent;
    if (!(/iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))) return;
    document.documentElement.classList.add('kit-ios');
    var hd = $('.kit-head', root), sh = $('.kit-sheet', root), y0 = null, dy = 0;
    if (!hd) return;
    hd.insertAdjacentHTML('afterbegin', '<i class="ios-grab" aria-hidden="true"></i>');
    hd.addEventListener('touchstart', function (e) { y0 = e.touches[0].clientY; dy = 0; sh.style.transition = 'none'; }, { passive: true });
    hd.addEventListener('touchmove', function (e) { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); sh.style.transform = 'translateY(' + dy + 'px)'; }, { passive: true });
    hd.addEventListener('touchend', function () {
      if (y0 == null) return; sh.style.transition = ''; sh.style.transform = '';
      if (dy > 90) close(); y0 = null; dy = 0;
    });
  }

  function barraApp() {
    var app = enApp() || (window.matchMedia && matchMedia('(max-width: 760px)').matches);
    if (!app || document.getElementById('kitAppbar')) return;
    document.documentElement.classList.add('kit-app');
    var ic = { i: '<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>', p: '<path d="M12 2c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/>', b: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>', r: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>', v: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>', m: '<path d="M4 6h16M4 12h16M4 18h16"/>' };
    var nav = document.createElement('nav'); nav.id = 'kitAppbar'; nav.className = 'kit-appbar'; nav.setAttribute('aria-label', 'Navegación de la app');
    nav.innerHTML = [['i', 'Inicio', 'inicio'], ['p', 'Mi panel', 'prog'], ['b', 'Buscar', 'buscar'], ['v', 'Para ti', 'feed'], ['m', 'Más', 'ajus']].map(function (x) {
      return '<button type="button" data-ab="' + x[2] + '"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ic[x[0]] + '</svg><span>' + x[1] + '</span></button>';
    }).join('');
    nav.onclick = function (e) { var b = e.target.closest('[data-ab]'); if (!b) return; var v = b.getAttribute('data-ab'); if (v === 'inicio') { close(); if (window.showSection) window.showSection('inicio'); window.scrollTo(0, 0); } else if (v === 'feed') { close(); if (window.Feed67) window.Feed67.abrir(); } else abrirKit(v); };
    document.body.appendChild(nav);
  }
  setInterval(chequearAviso, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) chequearAviso(); });
  /* Accesos visibles desde el navegador: la caja de herramientas y la descarga de la app no dependen de la racha. */
  function nativa() { try { return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()); } catch (e) { return false; } }
  function enApp() { return nativa() || (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone || /[?&]app=1/.test(location.search); }
  function accesos() {
    var nav = document.getElementById('nav');
    if (nav && !nav.querySelector('[data-kit-ac]')) {
      [['buscar', 'Herramientas'], ['ajus', 'Descargar la app']].forEach(function (a) {
        if (a[0] === 'ajus' && enApp()) return;
        var b = document.createElement('button'); b.type = 'button'; b.className = 'nav-link nav-kit'; b.setAttribute('data-kit-ac', a[0]); b.textContent = a[1];
        b.addEventListener('click', function () {
          nav.classList.remove('open'); var tg = document.getElementById('navToggle'); if (tg) tg.setAttribute('aria-expanded', 'false');
          abrirKit(a[0]);
        });
        nav.appendChild(b);
      });
    }
    var h = document.getElementById('kitHome');
    if (h && !enApp() && !document.getElementById('khApp')) {
      var d = document.createElement('div'); d.id = 'khApp';
      d.innerHTML = '<div><b>Descarga la app</b><small>Funciona sin conexión, guarda tu racha y te recuerda estudiar.</small></div>' +
        '<button type="button" class="kh-main" data-kit-ac="ajus">Descargar</button><button type="button" data-kit-ac="buscar">Herramientas</button>';
      d.addEventListener('click', function (e) { var b = e.target.closest('[data-kit-ac]'); if (b) abrirKit(b.getAttribute('data-kit-ac')); });
      h.insertBefore(d, h.firstChild);
    }
  }
  function init() { construir(); setTimeout(function () { try { cfgSync(); chequearAviso(); programarNativo(); } catch (e) {} }, 1500); try { portada(); } catch (e) {} try { accesos(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.Kit67 = { abrir: abrirKit, _ok: esOk, _fmt: respCorrecta };
})();
