// @ts-nocheck
 
(function () {
  'use strict';
  var pa = document.querySelector('.pa');
  if (!pa || pa.getAttribute('data-ready')) return;
  pa.setAttribute('data-ready', '1');
  document.documentElement.classList.add('pa-lock');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var steps = pa.querySelectorAll('.pa-steps li'), bar = pa.querySelector('.pa-bar i');
  var api = null, pcRoot = null, loaded = false, minDone = false;

  function setState(s) { pa.setAttribute('data-state', s); }

  var k = 0, stepMs = reduce ? 60 : 650;
  (function step() {
    if (k > 0) { steps[k - 1].classList.remove('is-run'); steps[k - 1].classList.add('is-ok'); }
    bar.style.width = Math.round(k / steps.length * 100) + '%';
    if (steps.length > k) { steps[k].classList.add('is-run'); k++; setTimeout(step, stepMs); }
    else { minDone = true; setTimeout(maybeStart, reduce ? 0 : 350); }
  })();
  window.addEventListener('load', function () { loaded = true; maybeStart(); });
  if (document.readyState === 'complete') loaded = true;

  function attach() {
    pcRoot = document.querySelector('.pc[data-pc]');
    if (pcRoot && pcRoot.pcApi) { api = pcRoot.pcApi; setup(); maybeStart(); return true; }
    return false;
  }
  document.addEventListener('pc:ready', function () { if (!api) attach(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { if (!api) attach(); }); else attach();

  function accentOf(i) { return api.accent ? api.accent(i) : ['#2F8F6F', '#D3EFE2']; }

  function setup() {
    pa.querySelector('.pa-app').appendChild(pcRoot);
    var data = api.data(), cards = pa.querySelector('.pa-cards');
    cards.innerHTML = data.servicios.map(function (s, i) {
      var p = (s.resumen && s.resumen.principal) || [0, ''], a = accentOf(i);
      return '<button type="button" class="pa-card" style="--i:' + i + ';--c:' + a[0] + ';--cs:' + a[1] + '" data-area="' + i + '">' +
        '<span class="pa-card-top"><span class="pa-card-ic">' + api.icon(s.icono || 'doc', 24) + '</span></span>' +
        '<strong>' + esc(s.nombre) + '</strong><p>' + esc(s.descripcion || '') + '</p>' +
        '<span class="pa-card-foot"><span><b>' + Number(p[0]).toLocaleString('es-PE') + '</b><small>' + esc(p[1]) + '</small></span><span class="pa-go">' + api.icon('chev', 18) + '</span></span></button>';
    }).join('');
    cards.addEventListener('pointermove', function (e) {
      var c = e.target.closest('.pa-card'); if (!c) return;
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
    cards.addEventListener('click', function (e) { var c = e.target.closest('.pa-card'); if (c) openArea(+c.getAttribute('data-area'), c); });
    cards.addEventListener('animationend', function (e) { if (e.target.classList.contains('pa-card')) e.target.classList.add('is-shown'); });

    var create = pcRoot.querySelector('.pc-create');
    if (create) {
      var sw = document.createElement('button');
      sw.type = 'button'; sw.className = 'pa-switch'; sw.innerHTML = api.icon('grid', 16) + '<span>Cambiar área</span>';
      sw.addEventListener('click', function () { backToPick(); });
      create.parentNode.insertBefore(sw, create);
    }
    var tools = pcRoot.querySelector('.pc-tools');
    if (tools) {
      var exit = document.createElement('a');
      exit.href = pa.querySelector('.pa-exit').getAttribute('href'); exit.className = 'pa-out'; exit.textContent = 'Salir de la demo';
      tools.insertBefore(exit, tools.firstChild);
    }
  }

  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function maybeStart() {
    if (!api || !minDone || pa.getAttribute('data-state') !== 'loading') return;
    if (!loaded && document.readyState !== 'complete') { setTimeout(maybeStart, 150); return; }
    var h = parseInt((location.hash || '').replace('#area-', ''), 10);
    if (!isNaN(h) && api.data().servicios[h]) { api.open(h); setState('app'); }
    else setState('pick');
  }

  function openArea(i, card) {
    var zoom = pa.querySelector('.pa-zoom'), label = zoom.querySelector('span'), a = accentOf(i);
    label.textContent = 'Abriendo ' + api.data().servicios[i].nombre;
    history.replaceState(null, '', '#area-' + i);
    if (reduce || !zoom.animate) { api.open(i); setState('app'); return; }
    var r = card.getBoundingClientRect(), box = pa.getBoundingClientRect();
    zoom.style.cssText = 'display:grid;left:' + (r.left - box.left) + 'px;top:' + (r.top - box.top) + 'px;width:' + r.width + 'px;height:' + r.height + 'px;' +
      'background:radial-gradient(90% 90% at 100% 0%,color-mix(in srgb,' + a[0] + ' 55%,transparent),transparent 60%),#0E1A16';
    var anim = zoom.animate([
      { left: (r.left - box.left) + 'px', top: (r.top - box.top) + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: '28px' },
      { left: '0px', top: '0px', width: box.width + 'px', height: box.height + 'px', borderRadius: '0px' }
    ], { duration: 750, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' });
    anim.onfinish = function () {
      zoom.classList.add('is-on');
      setTimeout(function () {
        pa.querySelector('.pa-app').scrollTop = 0;
        setState('app');
        api.open(i);
        zoom.classList.remove('is-on');
        zoom.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, fill: 'forwards' }).onfinish = function () { zoom.style.display = 'none'; anim.cancel(); };
      }, 600);
    };
  }

  function backToPick() {
    history.replaceState(null, '', location.pathname);
    pa.querySelectorAll('.pa-card').forEach(function (c) { c.classList.remove('is-shown'); c.style.animation = 'none'; void c.offsetWidth; c.style.animation = ''; });
    pa.querySelector('.pa-pick').scrollTop = 0;
    setState('pick');
  }
})();
