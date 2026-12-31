/* feed.js — «Para ti»: feed vertical de clips con voz. Lee window.CLIPS_9|1A|2A|3A y usa Clips.play. */
(function (global) {
  'use strict';
  var ANIOS = [['CLIPS_9', 'CURSO_9', 'noveno', '9.º grado'], ['CLIPS_1A', 'CURSO_1A', 'primero', '1.er año'], ['CLIPS_2A', 'CURSO_2A', 'segundo', '2.º año'], ['CLIPS_3A', 'CURSO_3A', 'tercero', '3.er año']];
  var LS = 'p67.clips.v1', ov, sc, filtro = 'todos', ctrl = null, activo = null, muted = false, vistos = {}, items = [];
  try { var s = JSON.parse(localStorage.getItem(LS) || '{}'); vistos = s.vistos || {}; muted = !!s.muted; } catch (e) {}
  function guardar() { try { localStorage.setItem(LS, JSON.stringify({ vistos: vistos, muted: muted })); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function reunir() {
    var out = [];
    ANIOS.forEach(function (a) {
      var cl = global[a[0]]; if (!cl) return;
      var temas = (global[a[1]] && global[a[1]].temas) || {};
      Object.keys(cl).forEach(function (tid) {
        (cl[tid] || []).forEach(function (c, k) { out.push({ clip: c, tid: tid, k: k, sec: a[2], anio: a[3], tema: (temas[tid] && temas[tid].titulo) || tid }); });
      });
    });
    // orden intercalado: primero los clip 'a' de todos los temas, luego 'b'… y dentro de cada ronda, mezclado de forma estable
    out.sort(function (x, y) { return x.k - y.k || ((x.sec + x.tid) > (y.sec + y.tid) ? 1 : -1); });
    var noVistos = out.filter(function (o) { return !vistos[o.clip.id + o.sec]; }), vis = out.filter(function (o) { return vistos[o.clip.id + o.sec]; });
    return noVistos.concat(vis);
  }

  function construir() {
    if (ov) return;
    ov = document.createElement('div'); ov.id = 'feed67'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Para ti: clips de matemática');
    ov.hidden = true;
    ov.innerHTML = '<div class="fd-top"><button type="button" class="fd-x" data-fd="cerrar">Cerrar</button><div class="fd-chips" role="group" aria-label="Filtrar por año"></div><button type="button" class="fd-mute" data-fd="mute" aria-pressed="false"></button></div><div class="fd-sc" tabindex="-1"></div>';
    document.body.appendChild(ov); sc = ov.querySelector('.fd-sc');
    var chips = ov.querySelector('.fd-chips');
    [['todos', 'Todos']].concat(ANIOS.map(function (a) { return [a[2], a[3]]; })).forEach(function (c) {
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('data-f', c[0]); b.textContent = c[1]; chips.appendChild(b);
    });
    ov.addEventListener('click', function (e) {
      var f = e.target.closest('[data-f]'); if (f) { filtro = f.getAttribute('data-f'); pintar(); return; }
      var a = e.target.closest('[data-fd]'); if (a) {
        var q = a.getAttribute('data-fd');
        if (q === 'cerrar') cerrar();
        else if (q === 'mute') { muted = !muted; guardar(); marcarMute(); if (ctrl) ctrl.mute(muted); }
        else if (q === 'tema') abrirTema(a.getAttribute('data-sec'), a.getAttribute('data-tid'));
        else if (q === 'sig') sigSlide(a.closest('.fd-slide'));
        return;
      }
      var card = e.target.closest('.cl-card'); if (card && card.parentNode === (activo && activo.host.parentNode)) { ctrl && ctrl.toggle(); }
    });
    document.addEventListener('keydown', function (e) { if (!ov.hidden && e.key === 'Escape') cerrar(); });
  }
  function marcarMute() { var b = ov.querySelector('.fd-mute'); b.textContent = muted ? 'Sin voz' : 'Con voz'; b.setAttribute('aria-pressed', muted ? 'true' : 'false'); }

  function pintar() {
    if (ctrl) { ctrl.stop(); ctrl = null; } activo = null;
    ov.querySelectorAll('.fd-chips button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-f') === filtro); });
    items = reunir().filter(function (o) { return filtro === 'todos' || o.sec === filtro; });
    if (!items.length) { sc.innerHTML = '<p class="fd-vacio">Aún no hay clips para este año.</p>'; return; }
    sc.innerHTML = items.map(function (o, i) {
      return '<section class="fd-slide" data-i="' + i + '"><div class="cl-card"><div class="cl-host"></div></div>' +
        '<div class="fd-meta"><div><strong>' + esc(o.clip.titulo) + '</strong><small>' + esc(o.anio) + ' · ' + esc(o.tema) + (vistos[o.clip.id + o.sec] ? ' · visto' : '') + '</small></div>' +
        '<div class="fd-act"><button type="button" data-fd="tema" data-sec="' + o.sec + '" data-tid="' + o.tid + '">Abrir tema</button><button type="button" data-fd="sig">Siguiente</button></div></div></section>';
    }).join('');
    sc.scrollTop = 0; observar();
  }
  function sigSlide(s) { var n = s && s.nextElementSibling; if (n) n.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }

  var io;
  function observar() {
    if (io) io.disconnect();
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting && e.intersectionRatio > .6) activar(e.target); });
    }, { root: sc, threshold: [.6] });
    sc.querySelectorAll('.fd-slide').forEach(function (s) { io.observe(s); });
  }
  function activar(slide) {
    if (activo && activo.slide === slide) return;
    if (ctrl) ctrl.stop();
    var o = items[+slide.getAttribute('data-i')], host = slide.querySelector('.cl-host');
    activo = { slide: slide, host: host };
    ctrl = global.Clips.play(host, o.clip, { muted: muted, onEnd: function () { vistos[o.clip.id + o.sec] = 1; guardar(); sigSlide(slide); } });
  }
  function abrirTema(sec, tid) {
    cerrar();
    if (global.showSection) global.showSection(sec);
    setTimeout(function () { var b = document.querySelector('#' + sec + ' [data-open="' + tid + '"]'); if (b) b.click(); }, 450);
  }
  var ARCH = ['clips-9-a.js', 'clips-9-b.js', 'clips-1a-a.js', 'clips-1a-b.js', 'clips-1a-c.js', 'clips-2a-a.js', 'clips-2a-b.js', 'clips-2a-c.js', 'clips-2a-d.js', 'clips-2a-e.js', 'clips-3a-a.js', 'clips-3a-b.js', 'clips-3a-c.js'], cargado = false;
  function cargar(cb) {
    if (cargado) return cb(); var n = ARCH.length;
    ARCH.forEach(function (a) { var s = document.createElement('script'); s.src = 'assets/js/' + a + '?v=1'; s.onload = s.onerror = function () { if (--n === 0) { cargado = true; cb(); } }; document.head.appendChild(s); });
  }
  function abrir() {
    construir(); ov.hidden = false; document.documentElement.classList.add('fd-abierto'); marcarMute();
    sc.innerHTML = '<p class="fd-vacio">Cargando clips…</p>';
    cargar(function () { if (!ov.hidden) pintar(); });
    if (global.speechSynthesis) { try { global.speechSynthesis.cancel(); } catch (e) {} }
  }
  function cerrar() { if (!ov) return; if (ctrl) { ctrl.stop(); ctrl = null; } activo = null; ov.hidden = true; document.documentElement.classList.remove('fd-abierto'); }

  function boton() {
    var nav = document.getElementById('nav'); if (!nav || nav.querySelector('[data-feed]')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'nav-link nav-kit'; b.setAttribute('data-feed', '1'); b.textContent = 'Para ti';
    b.addEventListener('click', function () { nav.classList.remove('open'); var tg = document.getElementById('navToggle'); if (tg) tg.setAttribute('aria-expanded', 'false'); abrir(); });
    nav.insertBefore(b, nav.firstChild);
  }
  global.Feed67 = { abrir: abrir, cerrar: cerrar };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boton); else boton();
  setTimeout(boton, 1800); // por si el menú se arma después
})(window);
