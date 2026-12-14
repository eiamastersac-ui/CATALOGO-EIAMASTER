// @ts-nocheck
 
(function () {
  var root = document.querySelector('[data-promo]');
  if (!root || root.getAttribute('data-ready')) { return; }
  root.setAttribute('data-ready', '1');
  var KEY = 'stPromoContable', W = window, d = document;
  var RM = W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var card = root.querySelector('.st-promo-card'), media = root.querySelector('.st-promo-media'), line = root.querySelector('.st-promo-line i');
  var h = root.querySelector('.st-promo-h'), p = root.querySelector('.st-promo-p'), go = root.querySelector('.st-promo-go');
  var formBox = root.querySelector('.st-promo-form'), ok = root.querySelector('.st-promo-ok');
  var msgs = [], vids = [], idx = 0, timer = 0, MS = RM ? 7000 : 4200, stage = 'pitch';
  try { msgs = JSON.parse(root.getAttribute('data-mensajes')) || []; } catch (e) {}
  if (!msgs.length) { return; }
  root.style.setProperty('--st-promo-ms', MS + 'ms');
  function store(v) { try { sessionStorage.setItem(KEY, v); } catch (e) {} }
  function stored() { try { return sessionStorage.getItem(KEY); } catch (e) { return null; } }
  function anim(el) { el.classList.remove('st-promo-in'); void el.offsetWidth; el.classList.add('st-promo-in'); }
  function play(v) { try { var pr = v.play(); if (pr && pr.catch) { pr.catch(function () {}); } } catch (e) {} }
  function video(i) {
    if (vids[i]) { return vids[i]; }
    var m = msgs[i], v = d.createElement('video');
    v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; v.preload = 'auto';
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
    if (m[3]) { v.poster = m[3]; }
    if (m[2]) { v.src = m[2]; }
    media.insertBefore(v, media.firstChild); vids[i] = v; return v;
  }
  function runLine() { line.classList.remove('is-run'); if (stage === 'pitch') { void line.offsetWidth; line.classList.add('is-run'); } }
  function showMsg(i) {
    idx = (i + msgs.length) % msgs.length;
    h.textContent = msgs[idx][0]; p.textContent = msgs[idx][1]; anim(h); anim(p);
    var v = video(idx);
    vids.forEach(function (o, k) { if (o && k !== idx) { o.classList.remove('is-on'); o.pause(); } });
    try { v.currentTime = 0; } catch (e) {}
    play(v); void v.offsetWidth; v.classList.add('is-on');
    runLine(); rotate();
  }
  function rotate() { clearTimeout(timer); if (stage === 'pitch' && root.getAttribute('data-state') === 'open' && !root.classList.contains('is-hold')) { timer = setTimeout(function () { showMsg(idx + 1); }, MS); } }
  function setState(s) {
    root.hidden = false; root.setAttribute('data-state', s);
    if (s === 'open') { showMsg(idx); }
    else { clearTimeout(timer); vids.forEach(function (o) { if (o) { o.pause(); } }); }
  }
  function open() { setState('open'); var f = card.querySelector('.st-promo-x'); if (f) { f.focus({ preventScroll: true }); } }
  var again = 0;
  root.querySelector('.st-promo-x').addEventListener('click', function () {
    setState('tab');
    if (stage !== 'done') { store('cerrado'); }
    if (!again && stage !== 'done') { again = setTimeout(function () { if (root.getAttribute('data-state') === 'tab' && stage !== 'done') { setState('open'); } }, 40000); }
  });
  root.querySelector('.st-promo-tab').addEventListener('click', open);
  card.addEventListener('pointerenter', function () { root.classList.add('is-hold'); clearTimeout(timer); });
  card.addEventListener('pointerleave', function () { root.classList.remove('is-hold'); rotate(); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.getAttribute('data-state') === 'open') { setState('tab'); } });
  d.addEventListener('click', function (e) { var a = e.target.closest ? e.target.closest('a[href$="#caso"]') : null; if (a) { e.preventDefault(); open(); } });
  go.addEventListener('click', function () {
    stage = 'form'; clearTimeout(timer); runLine(); go.hidden = true; formBox.hidden = false; anim(formBox);
    var sel = formBox.querySelector('select'); if (sel && sel.options.length > idx) { sel.selectedIndex = idx; }
    var first = formBox.querySelector('input[type=text]'); if (first) { first.focus(); }
  });
  d.addEventListener('st:enviado', function (e) {
    if (!root.contains(e.target)) { return; }
    stage = 'done'; formBox.hidden = true; ok.hidden = false; anim(ok); runLine(); store('sent');
    setTimeout(function () { setState('tab'); }, 5000);
  });
  if (stored() === 'sent') { stage = 'done'; go.hidden = true; ok.hidden = false; setState('tab'); return; }
   
  var nav0 = performance.getEntriesByType('navigation')[0];
  if (stored() !== 'sent' && ((nav0 && nav0.type === 'reload') || d.referrer.indexOf('contabilidad-estudio') < 0)) { try { sessionStorage.removeItem(KEY); } catch (e) {} }
  setState('tab');
   
  if (stored() === 'cerrado' || root.hasAttribute('data-solo-pestana')) { return; }
  var shown = false;
  function auto() { if (shown) { return; } shown = true; W.removeEventListener('scroll', onScroll); setState('open'); }
  function onScroll() { var max = d.documentElement.scrollHeight - W.innerHeight; if (max > 0 && W.scrollY / max > 0.25) { auto(); } }
  W.addEventListener('scroll', onScroll, { passive: true });
  setTimeout(auto, 3500);
})();
