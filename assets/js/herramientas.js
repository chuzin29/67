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
  var S = { fav: [], vistos: {}, dias: {}, tarjetas: {}, notas: '', reto: {}, pomos: {} };
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
  function guardar() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function hoy() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function txt(h) { var d = document.createElement('div'); d.innerHTML = h || ''; return d.textContent.replace(/\s+/g, ' ').trim(); }
  function norm(t) { return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function marcarDia(min) { S.dias[hoy()] = (S.dias[hoy()] || 0) + (min || 0.1); guardar(); }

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

  /* ---------- racha ---------- */
  function racha() {
    var n = 0, d = new Date();
    if (!S.dias[hoy()]) d.setDate(d.getDate() - 1);
    for (;;) {
      var k = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
      if (S.dias[k]) { n++; d.setDate(d.getDate() - 1); } else break;
    }
    return n;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-open]');
    if (b && !e.target.closest('#kit67')) {
      var sec = b.closest('section.view'); if (sec) { S.vistos[sec.id + '|' + b.getAttribute('data-open')] = Date.now(); marcarDia(0.5); }
    }
  }, true);
  setInterval(function () { if (!document.hidden) marcarDia(0.5); }, 30000);

  /* ---------- UI base ---------- */
  var root, body, tabActual = 'buscar';
  var TABS = [
    ['buscar', '', 'Buscar'], ['fav', '', 'Favoritos'], ['prog', '', 'Mi progreso'], ['form', '', 'Fórmulas'],
    ['tarj', '', 'Tarjetas'], ['reto', '', 'Reto del día'], ['calc', '', 'Calculadora'], ['pomo', '', 'Pomodoro'],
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
    var tot = indice().length, v = Object.keys(S.vistos).length, h = '', dias = [];
    var d = new Date();
    for (var i = 6; i >= 0; i--) { var x = new Date(d); x.setDate(d.getDate() - i); var k = x.getFullYear() + '-' + (x.getMonth() + 1) + '-' + x.getDate(); dias.push([['D', 'L', 'M', 'M', 'J', 'V', 'S'][x.getDay()], S.dias[k] || 0]); }
    var mx = Math.max.apply(null, dias.map(function (a) { return a[1]; }).concat([5]));
    h += '<div class="kit-cards"><div><b>' + racha() + '</b><small>días de racha</small></div><div><b>' + v + '/' + tot + '</b><small>temas vistos</small></div><div><b>' + Math.round(S.dias[hoy()] || 0) + ' min</b><small>hoy</small></div></div>';
    h += '<h4>Esta semana</h4><div class="kit-bars">' + dias.map(function (a) { return '<div><i style="height:' + Math.max(4, Math.round(a[1] / mx * 80)) + 'px"></i><small>' + a[0] + '</small></div>'; }).join('') + '</div>';
    var rp = repasar();
    if (rp.length) h += '<h4>Te conviene repasar</h4>' + rp.map(function (x) { return '<div class="kit-row"><button class="kit-go" data-abrir="' + x.r.ref + '"><span class="kit-id">' + x.r.id + '</span><span><b>' + esc(x.r.t.titulo) + '</b><small>' + x.r.año.n + ' · último examen ' + x.b + '/10</small></span></button></div>'; }).join('');
    h += '<h4>Por año</h4>' + AÑOS.map(function (a) {
      var n = indice().filter(function (r) { return r.año === a; }).length, m = Object.keys(S.vistos).filter(function (k) { return k.indexOf(a.k + '|') === 0; }).length;
      return '<div class="kit-pb"><span>' + a.n + '</span><div><i style="width:' + (n ? Math.round(m / n * 100) : 0) + '%"></i></div><small>' + m + '/' + n + '</small></div>';
    }).join('');
    return h;
  };
  V.form = function () { return '<input class="kit-in" id="kitF" type="search" placeholder="Filtra fórmulas (ej. pendiente, seno, derivada)…"><div id="kitFR"></div>'; };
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
    return '<div class="kit-set"><p>' + (inst ? 'Estás usando la app instalada.' : (/iphone|ipad|ipod/i.test(navigator.userAgent) ? '<b>En iPhone/iPad:</b> abre esta página en <b>Safari</b>, toca el botón Compartir (⬆️) y elige <b>«Añadir a pantalla de inicio»</b>. Luego pulsa «Descargar todo para usar sin internet» aquí abajo.' : pwaEv ? '<button class="kit-big" data-aj="inst">Instalar la app</button>' : 'Para instalar: menú del navegador → «Instalar app» / «Añadir a pantalla de inicio».')) + '</p>' +
      '<p id="kitOff">Modo sin conexión: ' + ('serviceWorker' in navigator ? 'comprobando…' : 'no disponible en este navegador') + '</p>' +
      '<a class="kit-big kit-apk" id="kitApk" href="descargas/precalculo67.apk" download hidden>Descargar la app para Android (APK)</a>' +
      '<button class="kit-big" data-aj="cache">Descargar todo para usar sin internet</button>' +
      '<hr><button class="kit-big" data-aj="exp">Guardar copia de mi progreso</button><button class="kit-big" data-aj="imp">Restaurar copia</button>' +
      '<hr><button class="kit-big" data-aj="tema">Cambiar claro / oscuro</button><button class="kit-big" data-aj="letra">Letra más grande</button>' +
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
    if ((b = t.closest('[data-aj]'))) return ajustes(b.getAttribute('data-aj'));
  }
  function entradas(e) {
    if (e.target.id === 'kitQ') buscar(e.target.value);
    else if (e.target.id === 'kitF') fórmulas(e.target.value);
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
    else if (a === 'letra') { var z = document.documentElement.classList.toggle('kit-big-font'); try { localStorage.setItem('app67.letra', z ? '1' : ''); } catch (x) {} }
  }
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

  function init() { construir(); try { portada(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.Kit67 = { abrir: abrirKit };
})();
