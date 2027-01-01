/* clips.js — reproductor de clips verticales con voz (speechSynthesis).
   Clip: {id, tema, titulo, gancho, escenas:[{voz:'texto hablado', lineas:['html',...], enfasis?:'html grande'}]}
   API: Clips.play(host, clip, {onEnd, muted}) → {pause, resume, toggle, stop, mute, next, prev} */
(function (global) {
  'use strict';
  var M = function (h) { return global.MathRender && global.MathRender.render ? global.MathRender.render(h) : h; };
  var CPS = 14; // caracteres por segundo al hablar (estimado)
  var voz = null;

  function elegirVoz() {
    var ss = global.speechSynthesis; if (!ss) return null;
    var vs = ss.getVoices() || [];
    var es = vs.filter(function (v) { return /^es/i.test(v.lang); });
    if (!es.length) return null;
    function score(v) { var s = 0; if (/es[-_](MX|US|419)/i.test(v.lang)) s += 3; if (/natural|neural|google|premium|enhanced|paulina|monica|m[óo]nica|sabina|dalia/i.test(v.name)) s += 2; if (!v.localService) s += 1; return s; }
    es.sort(function (a, b) { return score(b) - score(a); });
    return es[0];
  }
  if (global.speechSynthesis) { global.speechSynthesis.onvoiceschanged = function () { voz = elegirVoz(); }; voz = elegirVoz(); }

  function nativo() { try { var C = global.Capacitor; return C && C.isNativePlatform && C.isNativePlatform() && C.Plugins && C.Plugins.TextToSpeech || null; } catch (e) { return null; } }
  function hablar(texto, fin) {
    var nat = nativo(), t0 = Date.now();
    if (nat) {
      nat.speak({ text: texto, lang: 'es-MX', rate: Math.min(global.Clips.rate || 1, 1.4), pitch: 1, volume: 1, category: 'ambient' }).then(function () { fin(false); }).catch(function () { fin(true); });
      return true;
    }
    var ss = global.speechSynthesis;
    if (!ss) return null;
    var u = new SpeechSynthesisUtterance(texto);
    u.lang = voz ? voz.lang : 'es-MX'; if (voz) u.voice = voz; u.rate = global.Clips.rate || 1.03; u.pitch = 1;
    u.onend = function () { fin(false); }; u.onerror = function () { fin(Date.now() - t0 < 400); };
    ss.speak(u); return u;
  }

  /* ---- muñeco (stickman) ---- */
  var POSES = {
    idle:     { lu: 14, lf: 0,   ru: -14, rf: 0 },
    senala:   { lu: 14, lf: 0,   ru: -125, rf: 0 },
    explica:  { lu: 85, lf: -30, ru: -85, rf: 30 },
    pregunta: { lu: 14, lf: 0,   ru: -35, rf: -164 },
    ojo:      { lu: 70, lf: -15, ru: -70, rf: 15 },
    celebra:  { lu: 152, lf: -10, ru: -152, rf: 10 }
  };
  var ACC = {
    gafas: '<circle cx="53" cy="31" r="6.5" class="gaf"/><circle cx="67" cy="31" r="6.5" class="gaf"/><path d="M59.5 31h1" class="gaf"/>',
    birrete: '<path d="M36 21L60 10L84 21L60 31Z" class="birr"/><path d="M78 24V38" class="borla"/>',
    gorra: '<path d="M41 26A19 19 0 0 1 79 26Z" class="gor"/><path d="M62 26H88" class="gor-v"/>',
    ninguno: ''
  };
  function accDe(id) { var k = ['gafas', 'birrete', 'gorra', 'ninguno'], h = global.ClipsGfx ? global.ClipsGfx.hash(id) : 0; return ACC[k[h % 4]]; }
  function manSvg(acc) {
    function arm(c, x) { return '<g class="bz-' + c + 'u" style="transform-origin:' + x + 'px 70px"><line x1="' + x + '" y1="70" x2="' + x + '" y2="100"/><g class="bz-' + c + 'f" style="transform-origin:' + x + 'px 100px"><line x1="' + x + '" y1="100" x2="' + x + '" y2="126"/><circle cx="' + x + '" cy="129" r="3.5" class="mano"/></g></g>'; }
    return '<svg class="cl-svg" viewBox="0 0 120 170" aria-hidden="true" focusable="false"><g class="bz-all">' +
      '<g class="bz-pl" style="transform-origin:60px 108px"><line x1="60" y1="108" x2="42" y2="156"/></g><g class="bz-pr" style="transform-origin:60px 108px"><line x1="60" y1="108" x2="78" y2="156"/></g><line x1="60" y1="56" x2="60" y2="108"/>' +
      arm('l', 60).replace('x1="60" y1="70"', 'x1="60" y1="70"') + arm('r', 60) +
      '<g class="bz-head"><circle cx="60" cy="34" r="19" class="cab"/><circle cx="53" cy="31" r="2.2" class="ojo"/><circle cx="67" cy="31" r="2.2" class="ojo"/><ellipse cx="60" cy="43" rx="5" ry="3" class="boca"/></g>' +
      '<path d="M46 58 Q60 66 74 58" class="bufanda"/>' +
      '<text x="94" y="22" class="simb" text-anchor="middle"></text></g></svg>';
  }
  function poseDe(e, n, total) {
    if (e.pose && POSES[e.pose]) return e.pose;
    if (/error|ojo|cuidado|no olvides|equivoc|trampa|nunca|peligro/i.test(e.voz)) return 'ojo';
    if (n === total - 1) return 'celebra';
    if (n === 0) return /¿/.test(e.voz) ? 'pregunta' : 'senala';
    return n % 2 ? 'explica' : 'senala';
  }
  function ponerPose(svg, pose) {
    var q = POSES[pose] || POSES.idle;
    function r(c, v) { var el = svg.querySelector('.bz-' + c); if (el) el.style.transform = 'rotate(' + v + 'deg)'; }
    r('lu', q.lu); r('lf', q.lf); r('ru', q.ru); r('rf', q.rf);
    svg.setAttribute('data-pose', pose);
    var sm = svg.querySelector('.simb'); sm.textContent = pose === 'pregunta' ? '?' : pose === 'ojo' ? '!' : pose === 'celebra' ? '★' : '';
  }

  function confeti(man, si) {
    var c = man.querySelector('.cl-conf'); if (c) c.remove(); if (!si) return;
    c = document.createElement('div'); c.className = 'cl-conf'; var h = '';
    for (var k = 0; k < 14; k++) h += '<i style="--x:' + (Math.round(Math.random() * 200 - 100)) + 'px;--y:' + (Math.round(Math.random() * 90 + 30)) + 'px;--r:' + Math.round(Math.random() * 360) + 'deg;--d:' + (Math.random() * .25).toFixed(2) + 's;--c:' + (k % 3) + '"></i>';
    c.innerHTML = h; man.appendChild(c);
  }
  function play(host, clip, opts) {
    opts = opts || {};
    var ss = global.speechSynthesis, nat = nativo(), i = -1, muted = !!opts.muted, paused = false, dead = false, timers = [], gen = 0;
    var fb = global.ClipsGfx ? global.ClipsGfx.fondoDe(clip.id + (opts.contexto || '')) : null; if (fb) host.setAttribute('data-bg', fb); else host.removeAttribute('data-bg');
    host.innerHTML = (fb ? '<div class="cl-bg">' + global.ClipsGfx.fondoSvg(fb) + '</div>' : '') + '<div class="cl-bars">' + clip.escenas.map(function () { return '<i><b></b></i>'; }).join('') + '</div>' +
      '<div class="cl-stage" aria-live="polite"></div><div class="cl-man">' + manSvg(accDe(clip.id)) + '<div class="cl-art"></div></div><div class="cl-cap"></div>';
    var bars = host.querySelectorAll('.cl-bars i b'), stage = host.querySelector('.cl-stage'), cap = host.querySelector('.cl-cap'), art = host.querySelector('.cl-art'), man = host.querySelector('.cl-man'), svg = man.querySelector('svg');
    ponerPose(svg, 'idle');
    function clear() { timers.forEach(clearTimeout); timers = []; man.classList.remove('habla'); if (nat) { try { nat.stop(); } catch (x) {} } if (ss) ss.cancel(); }
    function show(n) {
      clear(); gen++; var g = gen;
      if (n >= clip.escenas.length) { if (opts.onEnd) opts.onEnd(); return; }
      if (n < 0) n = 0;
      i = n;
      Array.prototype.forEach.call(bars, function (b, k) { b.style.transition = 'none'; b.style.width = k < n ? '100%' : '0'; });
      var e = clip.escenas[n], dur = Math.max(2800, e.voz.length / CPS * 1000 + 500);
      var h = '';
      if (e.enfasis) h += '<div class="cl-big">' + M(e.enfasis) + '</div>';
      var poco = !e.enfasis && (e.lineas || []).length <= 2;
      h += (e.lineas || []).map(function (l) { return '<p class="cl-l' + (poco ? ' cl-xl' : '') + '">' + M(l) + '</p>'; }).join('');
      stage.innerHTML = h; stage.className = 'cl-stage cl-in';
      var ls = stage.querySelectorAll('.cl-l'), step = dur * 0.8 / (ls.length + 0.5);
      Array.prototype.forEach.call(ls, function (el, k) { timers.push(setTimeout(function () { el.classList.add('on'); }, 350 + k * step)); });
      cap.innerHTML = e.voz.split(' ').map(function (w) { return '<span>' + w.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>'; }).join(' ');
      var pals = cap.querySelectorAll('span'); Array.prototype.forEach.call(pals, function (w, k) { timers.push(setTimeout(function () { w.className = 'on'; }, 250 + (k / pals.length) * dur * 0.82 / (global.Clips.rate > 1.1 ? 1.15 : 1))); });
      if (global.ClipsGfx) { var kk = global.ClipsGfx.pick(opts.contexto || clip.titulo); if (kk === 'defecto') kk = global.ClipsGfx.pick(e.voz); art.innerHTML = global.ClipsGfx.svg(kk); art.setAttribute('data-n', n % 4); }
      host.setAttribute('data-pal', n % 4);
      confeti(man, svg.getAttribute('data-pose') === 'celebra');
      ponerPose(svg, poseDe(e, n, clip.escenas.length)); man.classList.add('habla');
      man.classList.remove('camina'); void man.offsetWidth; man.classList.add('camina'); timers.push(setTimeout(function () { man.classList.remove('camina'); }, 900));
      void bars[n].offsetWidth; bars[n].style.transition = 'width ' + dur + 'ms linear'; bars[n].style.width = '100%';
      var done = false;
      function sig() { if (done || dead || g !== gen) return; done = true; show(n + 1); }
      if (!muted && (nat || (ss && voz !== undefined))) {
        var t0 = Date.now();
        hablar(e.voz, function (fallo) {
          if (g !== gen) return;
          var resto = fallo ? Math.max(500, dur - (Date.now() - t0)) : 450;
          timers.push(setTimeout(sig, resto));
        });
        timers.push(setTimeout(sig, dur + 9000));
      } else timers.push(setTimeout(sig, dur));
    }
    var api = {
      pause: function () { paused = true; if (nat) { try { nat.stop(); } catch (x) {} } if (ss) ss.pause(); bars[i] && (bars[i].style.transition = 'none'); host.classList.add('cl-paused'); man.classList.remove('habla'); },
      resume: function () { paused = false; if (ss) ss.resume(); host.classList.remove('cl-paused'); show(i); },
      toggle: function () { paused ? api.resume() : api.pause(); },
      next: function () { show(i + 1); }, prev: function () { show(i - 1); },
      mute: function (m) { muted = m; show(i); },
      stop: function () { dead = true; clear(); host.innerHTML = ''; }
    };
    show(0);
    return api;
  }
  global.Clips = { rate: 1.03, play: play, hayVoz: function () { return !!(nativo() || (global.speechSynthesis && voz)); } };
})(window);
