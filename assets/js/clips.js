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

  function hablar(texto, fin) {
    var ss = global.speechSynthesis;
    if (!ss) return null;
    var u = new SpeechSynthesisUtterance(texto);
    u.lang = voz ? voz.lang : 'es-MX'; if (voz) u.voice = voz; u.rate = global.Clips.rate || 1.03; u.pitch = 1;
    u.onend = fin; u.onerror = fin;
    ss.speak(u); return u;
  }

  function play(host, clip, opts) {
    opts = opts || {};
    var ss = global.speechSynthesis, i = -1, muted = !!opts.muted, paused = false, dead = false, timers = [], gen = 0;
    host.innerHTML = '<div class="cl-bars">' + clip.escenas.map(function () { return '<i><b></b></i>'; }).join('') + '</div>' +
      '<div class="cl-stage" aria-live="polite"></div><div class="cl-cap"></div>';
    var bars = host.querySelectorAll('.cl-bars i b'), stage = host.querySelector('.cl-stage'), cap = host.querySelector('.cl-cap');
    function clear() { timers.forEach(clearTimeout); timers = []; if (ss) ss.cancel(); }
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
      cap.textContent = e.voz;
      void bars[n].offsetWidth; bars[n].style.transition = 'width ' + dur + 'ms linear'; bars[n].style.width = '100%';
      var done = false;
      function sig() { if (done || dead || g !== gen) return; done = true; show(n + 1); }
      if (!muted && ss && voz !== undefined) { hablar(e.voz, function () { timers.push(setTimeout(sig, 450)); }); timers.push(setTimeout(sig, dur + 6000)); }
      else timers.push(setTimeout(sig, dur));
    }
    var api = {
      pause: function () { paused = true; if (ss) ss.pause(); bars[i] && (bars[i].style.transition = 'none'); host.classList.add('cl-paused'); },
      resume: function () { paused = false; if (ss) ss.resume(); host.classList.remove('cl-paused'); show(i); },
      toggle: function () { paused ? api.resume() : api.pause(); },
      next: function () { show(i + 1); }, prev: function () { show(i - 1); },
      mute: function (m) { muted = m; show(i); },
      stop: function () { dead = true; clear(); host.innerHTML = ''; }
    };
    show(0);
    return api;
  }
  global.Clips = { rate: 1.03, play: play, hayVoz: function () { return !!(global.speechSynthesis && voz); } };
})(window);
