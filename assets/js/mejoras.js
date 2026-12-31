/* mejoras.js — Mejoras compartidas para los gráficos interactivos de todos los años.
   · Cursor con coordenadas (ratón y dedo) que se pega a la curva.
   · Las curvas se dibujan solas la primera vez que aparece el gráfico.
   · Botón «Restablecer» que devuelve los deslizadores a su valor inicial.
   No depende de nada: observa el DOM y se activa solo cuando aparece una figura con datos. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function fmt(x) { var a = Math.abs(x), d = a >= 100 ? 0 : a >= 10 ? 1 : 2; return (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toString().replace('-', '−').replace('.', ','); }
  function mk(tag, attrs) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }

  /* ---------- cursor con coordenadas ---------- */
  function cursor(svg) {
    if (svg.getAttribute('data-cur')) return; var xr = (svg.getAttribute('data-xr') || '').split(',').map(Number), yr = (svg.getAttribute('data-yr') || '').split(',').map(Number), pad = +svg.getAttribute('data-pad');
    if (xr.length !== 2 || yr.length !== 2 || !(pad >= 0) || xr.some(isNaN) || yr.some(isNaN)) return;
    svg.setAttribute('data-cur', '1'); svg.classList.add('mj-live');
    var vb = svg.viewBox.baseVal, W = vb.width, H = vb.height;
    var g = mk('g', { class: 'mj-cur', 'pointer-events': 'none', visibility: 'hidden' });
    var vl = mk('line', { class: 'mj-l', y1: pad, y2: H - pad }), hl = mk('line', { class: 'mj-l', x1: pad, x2: W - pad });
    var dot = mk('circle', { class: 'mj-dot', r: 6 }), bg = mk('rect', { class: 'mj-bg', rx: 6, height: 22 }), tx = mk('text', { class: 'mj-tx' });
    [vl, hl, dot, bg, tx].forEach(function (n) { g.appendChild(n); }); svg.appendChild(g);
    var path = null;
    function curva() { var ps = svg.querySelectorAll('path.cv'); path = ps.length ? ps[0] : null; }
    function mover(ev) {
      var r = svg.getBoundingClientRect(), px = (ev.clientX - r.left) / r.width * W;
      if (px < pad || px > W - pad) { g.setAttribute('visibility', 'hidden'); return; }
      var X = xr[0] + (px - pad) / (W - 2 * pad) * (xr[1] - xr[0]), sx = px, sy;
      curva();
      if (path && path.getTotalLength) {
        var L = path.getTotalLength(), lo = 0, hi = L, i, p;
        for (i = 0; i < 24; i++) { var mid = (lo + hi) / 2; p = path.getPointAtLength(mid); if (p.x < px) lo = mid; else hi = mid; }
        p = path.getPointAtLength((lo + hi) / 2); if (Math.abs(p.x - px) < 14 && p.y > -50 && p.y < H + 50) { sx = p.x; sy = p.y; }
      }
      if (sy == null) { sy = Math.min(Math.max((ev.clientY - r.top) / r.height * H, pad), H - pad); }
      var xv = xr[0] + (sx - pad) / (W - 2 * pad) * (xr[1] - xr[0]), yv = yr[0] + (H - pad - sy) / (H - 2 * pad) * (yr[1] - yr[0]);
      g.setAttribute('visibility', 'visible');
      vl.setAttribute('x1', sx); vl.setAttribute('x2', sx); hl.setAttribute('y1', sy); hl.setAttribute('y2', sy); dot.setAttribute('cx', sx); dot.setAttribute('cy', sy);
      var t = '(' + fmt(xv) + ' ; ' + fmt(yv) + ')'; tx.textContent = t;
      var w = t.length * 7.4 + 14, bx = sx + 12 + w > W - 4 ? sx - 12 - w : sx + 12, by = sy - 30 < 4 ? sy + 10 : sy - 30;
      bg.setAttribute('x', bx); bg.setAttribute('y', by); bg.setAttribute('width', w); tx.setAttribute('x', bx + 7); tx.setAttribute('y', by + 15);
    }
    svg.addEventListener('pointermove', mover); svg.addEventListener('pointerdown', mover);
    svg.addEventListener('pointerleave', function () { g.setAttribute('visibility', 'hidden'); });
    svg.style.touchAction = 'pan-y';
  }

  /* ---------- las curvas se dibujan solas la primera vez ---------- */
  function dibujar(fig) {
    var host = fig.parentNode; if (!host || host.getAttribute('data-mj-vista')) return; host.setAttribute('data-mj-vista', '1');
    if (document.documentElement.classList.contains('sin-mov')) return;
    Array.prototype.forEach.call(fig.querySelectorAll('path.cv, line.cv, polygon.cv'), function (p, k) {
      p.setAttribute('pathLength', '1'); p.classList.add('mj-draw'); p.style.setProperty('--mj-d', (k * 0.18) + 's');
    });
  }

  /* ---------- restablecer deslizadores ---------- */
  function restablecer(box) {
    if (box.querySelector('.mj-reset')) return;
    var sl = box.querySelectorAll('.s2-sliders input[type=range]'); if (!sl.length) return;
    var row = box.querySelector('.s2-toolrow') || (function () { var r = document.createElement('div'); r.className = 's2-toolrow'; var s = box.querySelector('.s2-sliders'); s.parentNode.insertBefore(r, s.nextSibling); return r; })();
    var b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-ghost btn-sm mj-reset'; b.textContent = '↺ Restablecer';
    b.onclick = function () { Array.prototype.forEach.call(sl, function (i) { i.value = i.defaultValue; i.dispatchEvent(new Event('input', { bubbles: true })); }); };
    row.appendChild(b);
  }


  /* ---------- navegación entre temas (anterior / siguiente) ---------- */
  var CUR = { noveno: 'CURSO_9', primero: 'CURSO_1A', segundo: 'CURSO_2A', tercero: 'CURSO_3A' }, actual = {};
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-open]'), sec = b && b.closest('section.view');
    if (b && sec) actual[sec.id] = b.getAttribute('data-open');
  }, true);
  function navTemas() {
    /* desactivada: cada año ya trae sus propios botones de tema anterior/siguiente */
    Array.prototype.forEach.call(document.querySelectorAll('.mj-nav'), function (n) { n.remove(); });
    return;
    Object.keys(CUR).forEach(function (y) {
      var sec = document.getElementById(y), root = sec && sec.querySelector('.wrap[id$="Root"]');
      if (!root || !root.querySelector('.s2-tabs')) return;
      var T = window[CUR[y]] && window[CUR[y]].temas, ids = T ? Object.keys(T) : [], id = actual[y], i = ids.indexOf(id);
      var old = root.querySelector('.mj-nav'); if (old && old.getAttribute('data-id') === id) return; if (old) old.remove();
      if (i < 0) return;
      var n = document.createElement('nav'); n.className = 'mj-nav'; n.setAttribute('data-id', id); n.setAttribute('aria-label', 'Cambiar de tema');
      function btn(j, dir) {
        if (j < 0 || j >= ids.length) return '<span></span>';
        return '<button type="button" class="mj-nb ' + dir + '" data-open="' + ids[j] + '"><small>' + (dir === 'prev' ? '← Anterior' : 'Siguiente →') + '</small><b>' + ids[j] + ' · ' + String(T[ids[j]].titulo).replace(/</g, '&lt;') + '</b></button>';
      }
      n.innerHTML = btn(i - 1, 'prev') + btn(i + 1, 'next');
      root.appendChild(n);
    });
  }

  function revisar() {
    navTemas();
    Array.prototype.forEach.call(document.querySelectorAll('.s2-explora'), restablecer);
    Array.prototype.forEach.call(document.querySelectorAll('figure.s2-plot'), function (f) { dibujar(f); var s = f.querySelector('svg'); if (s) cursor(s); });
  }
  var pend = 0;
  new MutationObserver(function () { if (pend) return; pend = setTimeout(function () { pend = 0; revisar(); }, 30); }).observe(document.body, { childList: true, subtree: true });
  revisar();
})();

/* Móvil: la mascota se oculta con la página arriba del todo (ahí tapaba los filtros) y aparece al desplazar */
(function () {
  function m() { var top = (window.scrollY || 0) < 80; document.documentElement.classList.toggle('masc-top', top); }
  window.addEventListener('scroll', m, { passive: true }); m();
})();

/* Aparición al desplazar: tarjetas y encabezados entran suavemente cuando se ven */
(function () {
  if (!('IntersectionObserver' in window)) return;
  var SEL = '.card, .topic-card, .item-card, .section-head, .s2-goals, .s2-formula, .s2-ex, .s2-prob, .s2-acc, .footer-grid > *, .toolbar';
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('mj-in'); io.unobserve(e.target); } }); }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  function scan(root) {
    if (document.documentElement.classList.contains('sin-mov')) return;
    (root || document).querySelectorAll(SEL).forEach(function (el) {
      if (el.__mj) return; el.__mj = 1;
      var r = el.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0 && el.offsetParent) return; /* ya visible: no esconder */
      el.classList.add('mj-rv'); io.observe(el);
    });
  }
  var t; new MutationObserver(function () { clearTimeout(t); t = setTimeout(scan, 120); }).observe(document.body, { childList: true, subtree: true });
  scan();
})();

/* Despliegue y contracción suaves de <details> (acordeones, «Expandir/Contraer todo») */
(function () {
  var D = 380, EASE = 'cubic-bezier(.22,1,.36,1)';
  function sinMov() { return document.documentElement.classList.contains('sin-mov'); }
  function animar(det, abrir) {
    if (det.__anim) { det.__anim.cancel(); det.__anim = null; }
    var sum = det.querySelector('summary'); if (!sum) { det.open = abrir; return; }
    if (sinMov()) { det.open = abrir; return; }
    var h0 = det.offsetHeight, sh = sum.offsetHeight, bor = h0 - det.clientHeight;
    det.style.overflow = 'hidden';
    if (abrir) { det.open = true; }
    var h1 = abrir ? det.scrollHeight + bor : sh + bor;
    var a = det.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: D, easing: EASE });
    det.__anim = a;
    a.onfinish = a.oncancel = function () { det.__anim = null; det.style.height = det.style.overflow = ''; if (!abrir) det.open = false; };
    if (!abrir) { det.style.height = h0 + 'px'; }
  }
  document.addEventListener('click', function (e) {
    var s = e.target.closest && e.target.closest('details > summary');
    if (!s || !s.parentElement.classList.contains('s2-acc')) return;
    e.preventDefault(); var d = s.parentElement; animar(d, !d.open);
  }, true);
  /* botones «Expandir todo / Contraer todo»: se animan uno tras otro */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-acc]'); if (!b || sinMov()) return;
    var abrir = b.getAttribute('data-acc') === 'open', i = 0;
    e.stopImmediatePropagation();
    var cont = b.closest('.s2-panel') || document;
    cont.querySelectorAll('details.s2-acc:not(.s2-sol)').forEach(function (d) {
      if (d.open === abrir) return;
      setTimeout(function () { animar(d, abrir); }, 50 * i++);
    });
  }, true);
})();
