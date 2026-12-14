// @ts-nocheck
 
(function () {
  var d = document, html = d.documentElement, W = window;
  var RM = W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = W.matchMedia('(hover: hover) and (pointer: fine)').matches;
  function all(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function play(v) { try { var p = v.play(); if (p) { p.catch(function () {}); } } catch (e) {} }
  function ready(fn) { if (d.readyState === 'loading') { d.addEventListener('DOMContentLoaded', fn); } else { fn(); } }

  ready(function () {
    try {
      cta(); words(); stagger(); reveal(); counters(); buttons(); tips(); tilt(); magnet();
      header(); marquee(); orbit(); reel(); rows(); story(); cite(); scrollFx(); pages();
    } catch (e) {
      html.classList.remove('st-js');
      if (W.console) { console.error(e); }
    }
    W.stListo = true;
  });

  function words() {
    all('.fx-words, .st-read').forEach(function (el) {
      if (el.getAttribute('data-split')) { return; }
      el.setAttribute('data-split', '1');
      var i = 0;
      (function walk(node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (n) {
          if (n.nodeType === 3) {
            var frag = d.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(function (w) {
              if (!w) { return; }
              if (/^\s+$/.test(w)) { frag.appendChild(d.createTextNode(w)); return; }
              var o = d.createElement('span'), s = d.createElement('span');
              o.className = 'st-w'; s.textContent = w; s.style.setProperty('--i', i++);
              o.appendChild(s); frag.appendChild(o);
            });
            n.parentNode.replaceChild(frag, n);
          } else if (n.nodeType === 1 && n.classList.contains('st-rot')) {
             
            var o2 = d.createElement('span'), s2 = d.createElement('span');
            o2.className = 'st-w st-w-rot'; s2.style.setProperty('--i', i++);
            n.parentNode.replaceChild(o2, n); s2.appendChild(n); o2.appendChild(s2);
          } else if (n.nodeType === 1) { walk(n); }
        });
      })(el);
    });
  }

  function stagger() {
    all('.fx-stagger').forEach(function (p) {
      var mods = [], base = 0;
      Array.prototype.forEach.call(p.classList, function (c) {
        if (/^fx-(fade|blur|up|down|left|right|zoom|wipe)$/.test(c)) { mods.push(c); }
        var m = /^fx-d(\d)$/.exec(c); if (m) { base = m[1] * 0.1; }
      });
      Array.prototype.forEach.call(p.children, function (c, i) {
        if (/^(SCRIPT|STYLE)$/.test(c.tagName)) { return; }
        c.classList.add('fx'); mods.forEach(function (m) { c.classList.add(m); });
        c.style.setProperty('--fx-d', (base + i * 0.09).toFixed(2) + 's');
      });
    });
  }

  function reveal() {
    var els = all('.fx, .fx-words');
    if (!('IntersectionObserver' in W)) { els.forEach(function (el) { el.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  function counters() {
    var els = all('[data-n], .fx-count');
    if (!els.length || !('IntersectionObserver' in W)) { return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); count(e.target); } });
    }, { threshold: 0.4 });
    els.forEach(function (el) {
      if (el.closest('.pc')) { return; }
      if (!el.hasAttribute('data-n')) {
         
        var m = /(\d[\d,]*)(\.\d+)?/.exec(el.textContent); if (!m) { return; }
        el.setAttribute('data-tpl', el.textContent.replace(m[0], '#'));
        el.setAttribute('data-n', parseFloat(m[1].replace(/,/g, '') + (m[2] || '')));
        el.setAttribute('data-dec', m[2] ? m[2].length - 1 : 0);
      }
      io.observe(el);
    });
  }
  function count(el) {
    var to = parseFloat(el.getAttribute('data-n')), dec = +(el.getAttribute('data-dec') || 0), tpl = el.getAttribute('data-tpl') || '#', t0 = null, dur = RM ? 1 : 1500;
    function f(v) { return v.toLocaleString('es-PE', { minimumFractionDigits: dec, maximumFractionDigits: dec }); }
    function step(t) {
      if (t0 === null) { t0 = t; }
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = tpl.replace('#', f(to * e));
      if (1 > p) { requestAnimationFrame(step); }
    }
    requestAnimationFrame(step);
  }

  function buttons() {
    all('.st-btn').forEach(function (b) {
      if (b.getAttribute('data-fx') || b.closest('.pc')) { return; }
      b.setAttribute('data-fx', '1');
      var txt = b.textContent.trim();
      if (txt && b.children.length === 0) {
        b.setAttribute('aria-label', txt);
        var r = d.createElement('span'); r.className = 'st-roll'; r.setAttribute('aria-hidden', 'true');
        Array.prototype.forEach.call(txt, function (ch, i) { var s = d.createElement('span'); s.textContent = ch; s.style.setProperty('--i', i); r.appendChild(s); });
        b.textContent = ''; b.appendChild(r);
      }
      function at(e) {
        var q = b.getBoundingClientRect();
        b.style.setProperty('--bx', (e.clientX - q.left) + 'px');
        b.style.setProperty('--by', (e.clientY - q.top) + 'px');
        b.style.setProperty('--bs', (Math.sqrt(q.width * q.width + q.height * q.height) * 2.2) + 'px');
      }
      b.addEventListener('pointerenter', function (e) { at(e); b.classList.add('is-hov'); });
      b.addEventListener('pointerleave', function (e) { at(e); b.classList.remove('is-hov'); });
      b.addEventListener('focus', function () { b.classList.add('is-hov'); });
      b.addEventListener('blur', function () { b.classList.remove('is-hov'); });
    });
  }

  function tips() {
    all('.st-btn[title]').forEach(function (b) { b.setAttribute('data-tip', b.getAttribute('title')); b.removeAttribute('title'); });
    if (!FINE) { return; }
    var tip = d.createElement('div'); tip.className = 'st-tip'; tip.setAttribute('aria-hidden', 'true'); tip.appendChild(d.createElement('span'));
    document.querySelector('.tpl-contabilidad-estudio').appendChild(tip);
    var inner = tip.firstChild, x = 0, y = 0, tx = 0, ty = 0, on = false, raf = 0;
    function aim(e) { tx = Math.min(e.clientX + 16, W.innerWidth - inner.offsetWidth - 12); ty = e.clientY + 20; }
    function loop() {
      x += (tx - x) * 0.22; y += (ty - y) * 0.22;
      tip.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
      raf = (on || Math.abs(tx - x) > 0.5) ? requestAnimationFrame(loop) : 0;
    }
    d.addEventListener('pointerover', function (e) {
      var el = e.target.closest ? e.target.closest('[data-tip]') : null; if (!el) { return; }
      inner.textContent = el.getAttribute('data-tip'); aim(e);
      if (!on) { x = tx; y = ty; }
      on = true; tip.classList.add('is-on'); if (!raf) { raf = requestAnimationFrame(loop); }
    });
    d.addEventListener('pointermove', function (e) { if (on) { aim(e); if (!raf) { raf = requestAnimationFrame(loop); } } });
    d.addEventListener('pointerout', function (e) {
      var el = e.target.closest ? e.target.closest('[data-tip]') : null; if (!el) { return; }
      if (e.relatedTarget && el.contains(e.relatedTarget)) { return; }
      on = false; tip.classList.remove('is-on');
    });
  }

  function tilt() {
    if (!FINE || RM) { return; }
    all('.fx-tilt').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        el.classList.add('is-tilt');
        el.style.transform = 'perspective(900px) rotateX(' + (-py * 7).toFixed(2) + 'deg) rotateY(' + (px * 9).toFixed(2) + 'deg)';
      });
      el.addEventListener('pointerleave', function () { el.classList.remove('is-tilt'); el.style.transform = ''; });
    });
  }

  function magnet() {
    if (!FINE || RM) { return; }
    all('.fx-magnet, .st-hero .st-btn-main, .st-cta-card .st-btn').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.translate = ((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px';
      });
      el.addEventListener('pointerleave', function () { el.style.translate = ''; });
    });
  }

  function header() {
    var last = W.scrollY;
    function on() {
      var y = W.scrollY, menu = d.querySelector('.st-nav.is-abierto');
      html.classList.toggle('st-scrolled', y > 40);
      if (!menu && y > 700 && y > last + 6) { html.classList.add('st-hide'); }
      else if (last > y + 6 || 700 > y) { html.classList.remove('st-hide'); }
      last = y;
    }
    W.addEventListener('scroll', on, { passive: true }); on();
  }

  function marquee() {
    all('.st-marquee').forEach(function (m) {
      var kids = Array.prototype.filter.call(m.children, function (c) { return c.tagName === 'P'; });
      if (!kids.length) { return; }
      var track = d.createElement('div'), half = d.createElement('div');
      track.className = 'st-track'; half.className = 'st-half';
      kids.forEach(function (k) { half.appendChild(k); });
      track.appendChild(half); m.appendChild(track);
      var g = 0;
      while (half.scrollWidth && W.innerWidth * 1.3 > half.scrollWidth && 8 > g++) { kids.forEach(function (k) { half.appendChild(k.cloneNode(true)); }); }
      var copy = half.cloneNode(true); copy.setAttribute('aria-hidden', 'true'); track.appendChild(copy);
      if (RM || !track.animate) { return; }
      var dur = Math.max(20000, half.scrollWidth * 16);
      var anim = track.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }], { duration: dur, iterations: Infinity });
      anim.currentTime = dur * 500;
      var lastY = W.scrollY, boost = 0, dir = 1, vis = true;
      W.addEventListener('scroll', function () { var dy = W.scrollY - lastY; lastY = W.scrollY; boost = Math.min(5, boost + Math.abs(dy) * 0.035); if (dy) { dir = dy > 0 ? 1 : -1; } }, { passive: true });
      if ('IntersectionObserver' in W) { new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }).observe(m); }
      (function tick() { if (vis) { boost *= 0.93; anim.playbackRate = dir * (1 + boost); } requestAnimationFrame(tick); })();
    });
  }

  function orbit() {
    all('[data-orbit]').forEach(function (stage) {
      var reelEl = stage.querySelector('[data-reel]'), ring = stage.querySelector('.st-orbit'), frame = stage.querySelector('.st-reel-frame');
      var dataEl = stage.querySelector('.st-reel-data'), clips;
      try { clips = JSON.parse(dataEl.textContent); } catch (e) { return; }
      if (!ring || !frame || !clips || !clips.length) { return; }
      var I = {
        calc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>',
        lista: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M3.5 6l1.5 1.5L7.5 5M3.5 12l1.5 1.5L7.5 11M3.5 18l1.5 1.5L7.5 17"/>',
        caja: '<path d="M3 7.5l9-4.5 9 4.5v9l-9 4.5-9-4.5z"/><path d="M3 7.5l9 4.5 9-4.5M12 12v9"/>',
        lupa: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
        escudo: '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z"/><path d="M9 12l2 2 4-4"/>',
        billete: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v.01M18 14.5v.01"/>',
        firma: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
        hoja: '<path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15"/><path d="M5 19c3-4 6-6.5 9.5-8"/>',
        persona: '<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c.9-3.3 3.2-5 6-5s5.1 1.7 6 5"/><path d="M16 5.5a3 3 0 0 1 0 5.5M18 14.7c1.4.7 2.4 2.3 3 4.8"/>',
        recibo: '<path d="M6 3h12v18l-2.5-1.6L13 21l-2.5-1.6L8 21l-2-1.4z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
        grafico: '<path d="M4 20V4"/><path d="M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
        banco: '<path d="M3 9.5L12 4l9 5.5"/><path d="M5 10v7M9.5 10v7M14.5 10v7M19 10v7"/><path d="M3 20h18"/>',
        libro: '<path d="M4 5.5C6.5 4.3 9.3 4.3 12 6c2.7-1.7 5.5-1.7 8-.5v13c-2.5-1.2-5.3-1.2-8 .5-2.7-1.7-5.5-1.7-8-.5z"/><path d="M12 6v13"/>',
        calendario: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/>'
      };
      function icon(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (I[k] || I.lista) + '</svg>'; }
      var DUR = RM ? 4500 : (+(reelEl && reelEl.getAttribute('data-ms')) || 2000);
      stage.style.setProperty('--dur', DUR + 'ms');
      var N = clips.length, STEP = Math.PI * 2 / N;
      var cards = clips.map(function (c, k) {
        var b = d.createElement('button');
        b.type = 'button'; b.className = 'st-oc'; b.setAttribute('aria-label', 'Ver ' + String(c.area));
        b.innerHTML = '<span class="st-oc-ic" aria-hidden="true">' + icon(c.icono) + '</span><b>' + c.area + '</b><small class="st-oc-d">' + (c.dato || '') + '</small><small class="st-oc-v">' + (c.valor || '') + '</small>';
        b.addEventListener('click', function () { if (reelEl && reelEl.stShow) { reelEl.stShow(k); } });
        ring.appendChild(b); return b;
      });
      var cur = 0, spin = 0, target = 0, grow = RM ? 1 : 0, mx = 0, my = 0, tmx = 0, tmy = 0, sp = 0, vis = true, raf = 0;
      var cx = 0, cy = 0, R = 0, cw = 0, ch = 0, wide = true;
      function measure() {
        var s = stage.getBoundingClientRect(), f = frame.getBoundingClientRect();
        wide = s.width > 700;
        cx = f.left - s.left + f.width / 2; cy = f.top - s.top + f.height * (wide ? 0.32 : 0.4);
        R = Math.min(s.width * (wide ? 0.4 : 0.42), 470, f.width * (wide ? 1.55 : 1.3));
        cw = cards[0].offsetWidth; ch = cards[0].offsetHeight;
      }
      function ease(t) { return 1 - Math.pow(1 - t, 3); }
      function place() {
        var g = ease(grow), r = R * (0.2 + 0.8 * g) * (1 + sp * 0.35), tilt = -0.13 + mx * 0.05;
        for (var k = 0; N > k; k++) {
          var th = k * STEP + spin + mx * 0.3, z = Math.cos(th), n = Math.atan2(Math.sin(th), z);
          var x = Math.sin(th) * r, y = z * r * (0.24 + my * 0.08);
          var xr = x * Math.cos(tilt) - y * Math.sin(tilt), yr = x * Math.sin(tilt) + y * Math.cos(tilt);
          var sc = (0.68 + 0.32 * (z + 1) / 2) * (0.55 + 0.45 * g);
          var cut = wide ? -0.35 : 0.3, op = z > cut ? Math.min(1, 0.4 + 0.6 * (z - cut) / (1 - cut)) : 0;
          op *= Math.min(1, grow * 1.6) * (1 - sp * 0.6);
          var el = cards[k];
          el.style.transform = 'translate3d(' + (cx + xr - cw / 2).toFixed(1) + 'px,' + (cy + yr - ch / 2).toFixed(1) + 'px,0) scale(' + sc.toFixed(3) + ') perspective(700px) rotateY(' + (n * 28.6).toFixed(1) + 'deg)';
          el.style.opacity = op.toFixed(3);
          el.style.zIndex = z > 0.05 ? String(6 + Math.round(z * 4)) : '2';
          el.style.visibility = op > 0.02 ? 'visible' : 'hidden';
          el.tabIndex = z > 0.6 ? 0 : -1;
        }
      }
      function tick() {
        raf = 0;
        if (1 > grow) { grow = Math.min(1, grow + 0.0125); }
        spin += (target - spin) * 0.075; mx += (tmx - mx) * 0.06; my += (tmy - my) * 0.06;
        place();
        if (vis && (1 > grow || Math.abs(target - spin) > 0.0004 || Math.abs(tmx - mx) > 0.0008 || Math.abs(tmy - my) > 0.0008)) { raf = requestAnimationFrame(tick); }
      }
      function kick() { if (!raf && vis) { raf = requestAnimationFrame(tick); } }
      stage.addEventListener('st:reel', function (e) {
        var i = e.detail.i, delta = i - cur;
        if (delta > N / 2) { delta -= N; }
        if (-N / 2 > delta) { delta += N; }
        cur = i; target -= delta * STEP;
        cards.forEach(function (c, k) { c.classList.remove('is-on'); if (k === i) { void c.offsetWidth; c.classList.add('is-on'); } });
        if (RM) { spin = target; place(); } else { kick(); }
      });
      var hero = stage.closest('.st-hero') || stage;
      if (FINE && !RM) {
        hero.addEventListener('pointermove', function (e) { var r = hero.getBoundingClientRect(); tmx = (e.clientX - r.left) / r.width - 0.5; tmy = (e.clientY - r.top) / r.height - 0.5; kick(); });
        hero.addEventListener('pointerleave', function () { tmx = 0; tmy = 0; kick(); });
      }
      if (!RM) {
        W.addEventListener('scroll', function () { var r = hero.getBoundingClientRect(); sp = clamp(-r.top / Math.max(1, r.height), 0, 1); if (vis) { place(); } }, { passive: true });
      }
      if ('IntersectionObserver' in W) { new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis) { kick(); } }).observe(stage); }
       
      var svg = stage.querySelector('.st-links'), sides = all('.st-side', stage);
      function links() {
        if (!svg || !sides.length) { return; }
        var s = stage.getBoundingClientRect(), f = frame.getBoundingClientRect(), out = '';
        sides.forEach(function (el) {
          var r = el.getBoundingClientRect(); if (!r.width) { return; }
          var right = r.left + r.width / 2 > f.left + f.width / 2;
          var x1 = (right ? r.left : r.right) - s.left, y1 = r.top + r.height * 0.62 - s.top;
          var x2 = (right ? f.right + 16 : f.left - 16) - s.left, y2 = f.top + f.height * 0.34 - s.top, m = (x1 + x2) / 2;
          out += '<path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'C' + m.toFixed(1) + ' ' + y1.toFixed(1) + ' ' + m.toFixed(1) + ' ' + y2.toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '"/>'
            + '<circle cx="' + x1.toFixed(1) + '" cy="' + y1.toFixed(1) + '" r="3"/><circle cx="' + x2.toFixed(1) + '" cy="' + y2.toFixed(1) + '" r="3"/>';
        });
        svg.innerHTML = out;
        all('path', svg).forEach(function (p) { try { p.style.setProperty('--len', Math.ceil(p.getTotalLength())); } catch (e) {} });
      }
      function layout() { measure(); place(); links(); }
      layout();
      setTimeout(function () { links(); svg && svg.classList.add('is-in'); }, 1500);
      W.addEventListener('resize', layout);
      W.addEventListener('load', layout);
      kick();
    });
  }

  function reel() {
    all('[data-reel]').forEach(function (root) {
      var dataEl = root.querySelector('.st-reel-data'), clips;
      try { clips = JSON.parse(dataEl.textContent); } catch (e) { return; }
      if (!clips || !clips.length) { return; }
      var frame = root.querySelector('.st-reel-frame'), media = root.querySelector('.st-reel-media'), bars = root.querySelector('.st-reel-bars');
      var capT = root.querySelector('.st-reel-t');
      var chipT = root.querySelector('[data-chip]'), chipV = root.querySelector('[data-chip-v]');
      var DUR = RM ? 4500 : (+root.getAttribute('data-ms') || 2000);
      root.style.setProperty('--dur', DUR + 'ms');
      var vids = clips.map(function (c) {
        var v = d.createElement('video');
        v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
        v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
        v.preload = 'auto'; if (c.poster) { v.poster = c.poster; } v.src = c.video;
        media.appendChild(v); return v;
      });
      bars.innerHTML = clips.map(function (c) { return '<button type="button" aria-label="Ver ' + String(c.area).replace(/"/g, '') + '"><i></i></button>'; }).join('');
      var btns = all('button', bars), cur = -1, timer = 0, vis = true;
      function swap(el, t) { if (!el) { return; } el.classList.remove('is-swap'); void el.offsetWidth; el.textContent = t || ''; el.classList.add('is-swap'); }
      function schedule() { clearTimeout(timer); if (vis && !d.hidden) { timer = setTimeout(function () { show(cur + 1); }, DUR); } }
      function show(i) {
        var prev = cur; cur = (i + clips.length) % clips.length;
        vids.forEach(function (v, k) { v.classList.remove('is-prev'); if (k !== cur) { v.classList.remove('is-on'); } if (k !== cur && k !== prev) { v.pause(); } });
        if (prev > -1 && prev !== cur) { vids[prev].classList.add('is-prev'); }
        var v = vids[cur]; try { v.currentTime = 0; } catch (e) {} play(v); v.classList.add('is-on');
        btns.forEach(function (b, k) { b.classList.toggle('is-done', cur > k); b.classList.remove('is-on'); });
        void btns[cur].offsetWidth; btns[cur].classList.add('is-on');
        swap(capT, clips[cur].area); swap(chipT, clips[cur].dato); swap(chipV, clips[cur].valor);
        schedule();
        root.dispatchEvent(new CustomEvent('st:reel', { bubbles: true, detail: { i: cur } }));
      }
      btns.forEach(function (b, k) { b.addEventListener('click', function () { show(k); }); });
      function pause(p) { root.classList.toggle('is-paused', p); if (p) { clearTimeout(timer); if (vids[cur]) { vids[cur].pause(); } } else { if (vids[cur]) { play(vids[cur]); } schedule(); } }
      if ('IntersectionObserver' in W) { new IntersectionObserver(function (es) { vis = es[0].isIntersecting; pause(!vis); }, { threshold: 0.15 }).observe(root); }
      d.addEventListener('visibilitychange', function () { pause(d.hidden || !vis); });
      root.stShow = show;
      show(0);
    });
  }

  function rows() {
    var list = all('.st-row'); if (!list.length || !FINE) { return; }
    var pv = d.createElement('div'); pv.className = 'st-preview'; pv.setAttribute('aria-hidden', 'true');
    pv.innerHTML = '<div class="st-preview-in"></div>'; document.querySelector('.tpl-contabilidad-estudio').appendChild(pv);
    var inner = pv.firstChild, x = 0, y = 0, tx = 0, ty = 0, raf = 0, on = false, made = [];
    function mediaFor(row) {
      for (var k = 0; made.length > k; k++) { if (made[k][0] === row) { return made[k][1]; } }
      var src = row.querySelector('.st-row-media video'), img = row.querySelector('.st-row-media img'), m = null;
      if (src) {
        m = d.createElement('video'); m.muted = true; m.loop = true; m.playsInline = true;
        m.setAttribute('muted', ''); m.setAttribute('playsinline', ''); m.preload = 'auto';
        if (src.getAttribute('poster')) { m.poster = src.getAttribute('poster'); }
        m.src = src.getAttribute('src');
      } else if (img) { m = img.cloneNode(); }
      made.push([row, m]); return m;
    }
    function aim(e) {
      var w = pv.offsetWidth, h = w * 0.625;
      tx = e.clientX + 34; if (tx + w > W.innerWidth - 10) { tx = e.clientX - 34 - w; }
      ty = clamp(e.clientY - h / 2, 10, W.innerHeight - h - 10);
    }
    function loop() {
      var nx = x + (tx - x) * 0.15, vx = nx - x; x = nx; y += (ty - y) * 0.15;
      pv.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + clamp(vx * 0.5, -9, 9).toFixed(2) + 'deg)';
      raf = (on || Math.abs(tx - x) > 0.4) ? requestAnimationFrame(loop) : 0;
    }
    list.forEach(function (row) {
      row.addEventListener('pointerenter', function (e) {
        var m = mediaFor(row); if (!m) { return; }
        inner.textContent = ''; inner.appendChild(m);
        if (m.play) { try { m.currentTime = 0; } catch (er) {} play(m); }
        aim(e); if (!on) { x = tx; y = ty; }
        on = true; pv.classList.add('is-on'); if (!raf) { raf = requestAnimationFrame(loop); }
      });
      row.addEventListener('pointermove', function (e) { aim(e); if (!raf) { raf = requestAnimationFrame(loop); } });
      row.addEventListener('pointerleave', function () { on = false; pv.classList.remove('is-on'); });
    });
  }

  function cta() {
    var box = d.querySelector('[data-cta]'); if (!box) { return; }
    var card = box.closest('.st-cta-card'), h = card ? card.querySelector('h2') : null, frame = box.querySelector('.st-cta-frame'), list = [];
    try { list = JSON.parse(box.querySelector('.st-cta-data').textContent) || []; } catch (e) {}
    if (!h || !frame || !list.length) { return; }
    var first = String(list[0].t), tw = d.createTreeWalker(h, NodeFilter.SHOW_TEXT), n, rot = null;
     
    while (first && (n = tw.nextNode())) {
      var k = n.textContent.indexOf(first);
      if (k > -1) { var mid = n.splitText(k); mid.splitText(first.length); rot = d.createElement('span'); rot.className = 'st-rot'; mid.parentNode.replaceChild(rot, mid); break; }
    }
    function letters(txt) {
      var w = d.createElement('span'); w.className = 'st-rot-w';
      String(txt).split('').forEach(function (c, i) { var e = d.createElement('i'); e.textContent = c === ' ' ? '\u00a0' : c; e.style.setProperty('--k', i); w.appendChild(e); });
      return w;
    }
    if (rot) { rot.appendChild(letters(first)); }
    var vids = [], cur = 0, timer = 0;
    function vid(i) {
      if (!vids[i]) {
        var v = d.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
        v.preload = 'metadata'; if (list[i].poster) { v.poster = list[i].poster; } v.src = list[i].video; frame.appendChild(v); vids[i] = v;
      }
      return vids[i];
    }
    var v0 = vid(0); v0.classList.add('is-on');
    if (RM || 2 > list.length) { return; }
    function show(i) {
      var nv = vid(i), ov = vids[cur];
      if (ov && ov !== nv) { ov.classList.remove('is-on'); ov.classList.add('is-prev'); setTimeout(function () { ov.classList.remove('is-prev'); ov.pause(); }, 950); }
      nv.classList.remove('is-prev'); nv.classList.remove('is-on'); void nv.offsetWidth; nv.classList.add('is-on'); try { nv.currentTime = 0; } catch (e) {} play(nv);
      if (rot) {
        var old = rot.querySelector('.st-rot-w:not(.is-out)'), nw = letters(list[i].t);
        nw.classList.add('is-new'); rot.appendChild(nw); void nw.offsetWidth; nw.classList.remove('is-new');
        if (old) { old.classList.add('is-out'); setTimeout(function () { if (old.parentNode) { old.parentNode.removeChild(old); } }, 1100); }
      }
      cur = i;
    }
    function next() { show((cur + 1) % list.length); }
    if (!('IntersectionObserver' in W)) { play(v0); timer = setInterval(next, 2400); return; }
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { play(vids[cur]); if (!timer) { timer = setInterval(next, 2400); } }
        else { clearInterval(timer); timer = 0; vids.forEach(function (v) { v.pause(); }); }
      });
    }, { threshold: 0.25 }).observe(card);
  }

  function cite() {
    var sec = d.querySelector('.st-quote-cols'); if (!sec) { return; }
    var t = sec.querySelector('.st-read'), ws = t ? all('.st-w', t) : [], fr = sec.querySelector('.st-cite-frame'), au = sec.querySelector('.st-quote-a');
    var v = fr ? fr.querySelector('video') : null;
    if (v && 'IntersectionObserver' in W) {
      new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { play(v); } else { v.pause(); } }); }).observe(v);
    } else if (v) { play(v); }
    if (RM || !t) { if (au) { au.classList.add('is-lit'); } return; }
    var ticking = false, nw = ws.length;
    function upd() {
      ticking = false;
      var vh = W.innerHeight, tr = t.getBoundingClientRect();
      if (-300 > tr.bottom || tr.top > vh + 300) { return; }
      var p = clamp((vh * 0.88 - tr.top) / (vh * 0.5), 0, 1);
      ws.forEach(function (w, i) { var o = clamp(p * (nw + 4) - i, 0, 1); w.style.opacity = (0.16 + 0.84 * o).toFixed(3); });
      if (au) { au.classList.toggle('is-lit', p > 0.94); }
      if (fr) {
        var r = fr.getBoundingClientRect(), pf = clamp((vh - r.top) / (vh * 0.7), 0, 1);
        fr.style.setProperty('--pf', pf.toFixed(3)); fr.style.setProperty('--p', p.toFixed(3));
      }
    }
    W.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    W.addEventListener('resize', upd); upd();
  }

  function story() {
    all('.st-story').forEach(function (sec) {
      var steps = all('.st-step', sec), left = sec.querySelector('.st-story-l');
      if (!steps.length || !('IntersectionObserver' in W)) { return; }
      if (left) { var pr = d.createElement('div'); pr.className = 'st-prog'; pr.innerHTML = '<i></i>'; left.appendChild(pr); }
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) { return; }
          var k = steps.indexOf(e.target);
          steps.forEach(function (s, j) { s.classList.toggle('is-on', j === k); });
          sec.style.setProperty('--p', ((k + 1) / steps.length).toFixed(3));
        });
      }, { rootMargin: '-45% 0px -45% 0px' });
      steps.forEach(function (s) { io.observe(s); });
      steps[0].classList.add('is-on'); sec.style.setProperty('--p', (1 / steps.length).toFixed(3));
    });
  }

  function scrollFx() {
    var items = [];
    all('.fx-parallax').forEach(function (el) { items.push({ el: el, k: 'par', s: parseFloat(el.getAttribute('data-speed')) || 0.12 }); });
    all('.st-show-frame').forEach(function (el) { items.push({ el: el, k: 'show' }); });
    all('.st-band').forEach(function (el) { var v = el.querySelector('video'); if (v) { items.push({ el: el, k: 'band', v: v }); } });
    all('.st-cta-card').forEach(function (el) { items.push({ el: el, k: 'cta' }); });
    if (!items.length || RM) { return; }
    var ticking = false;
    function upd() {
      ticking = false;
      var vh = W.innerHeight;
      items.forEach(function (it) {
        var r = it.el.getBoundingClientRect();
        if (-200 > r.bottom || r.top > vh + 200) { return; }
        if (it.k === 'par') {
          it.el.style.translate = '0 ' + (-(r.top + r.height / 2 - vh / 2) * it.s).toFixed(1) + 'px';
        } else if (it.k === 'show') {
          var pc = it.el.querySelector('.pc'); if (!pc) { return; }
          var p = clamp((vh - r.top) / (vh * 0.8), 0, 1);
          pc.style.transform = p > 0.995 ? 'none' : 'rotateX(' + ((1 - p) * 24).toFixed(2) + 'deg) scale(' + (0.88 + p * 0.12).toFixed(3) + ')';
        } else if (it.k === 'cta') {
           
          var pc2 = clamp((vh - r.top) / (vh * 0.75), 0, 1), e2 = 1 - pc2;
          it.el.style.clipPath = e2 > 0.002 ? 'inset(' + (e2 * 7).toFixed(2) + '% ' + (e2 * 5).toFixed(2) + '% round 46px)' : 'none';
          it.el.style.setProperty('--p', pc2.toFixed(3));
        } else {
          var q = clamp((vh - r.top) / (vh + r.height), 0, 1);
          it.v.style.transform = 'scale(' + (1.2 - q * 0.2).toFixed(3) + ') translateY(' + ((q - 0.5) * -50).toFixed(1) + 'px)';
        }
      });
    }
    W.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    W.addEventListener('resize', upd); upd();
  }

  function pages() {
    var arcs = all('.st-ph-media'), lines = all('.st-tl'), reads = all('.st-read').filter(function (t) { return !t.closest('.st-quote-cols'); });
    if (!arcs.length && !lines.length && !reads.length) { return; }
    var words = reads.map(function (t) { return all('.st-w', t); });
    if (RM) {
      lines.forEach(function (l) { l.style.setProperty('--p', 1); all('li', l).forEach(function (li) { li.classList.add('is-on'); }); });
      return;
    }
    var ticking = false;
    function upd() {
      ticking = false;
      var vh = W.innerHeight;
      arcs.forEach(function (a) {
        var r = a.getBoundingClientRect(); if (-100 > r.bottom || r.top > vh + 100) { return; }
        a.style.setProperty('--p', clamp(1 - r.bottom / (vh * 0.9 + r.height * 0.4), 0, 1).toFixed(3));
      });
      lines.forEach(function (l) {
        var r = l.getBoundingClientRect(), mark = vh * 0.62; if (-200 > r.bottom || r.top > vh + 200) { return; }
        l.style.setProperty('--p', clamp((mark - r.top) / Math.max(1, r.height), 0, 1).toFixed(3));
        all('li', l).forEach(function (li) { li.classList.toggle('is-on', mark > li.getBoundingClientRect().top + 8); });
      });
      reads.forEach(function (t, k) {
        var r = t.getBoundingClientRect(); if (-300 > r.bottom || r.top > vh + 300) { return; }
        var ws = words[k], n = ws.length, p = clamp((vh * 0.86 - r.top) / (vh * 0.55), 0, 1);
        ws.forEach(function (w, i) { w.style.opacity = (0.16 + 0.84 * clamp(p * (n + 4) - i, 0, 1)).toFixed(3); });
      });
    }
    W.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    W.addEventListener('resize', upd); upd();
  }

})();
