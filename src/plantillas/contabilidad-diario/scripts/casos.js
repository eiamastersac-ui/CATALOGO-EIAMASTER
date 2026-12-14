// @ts-nocheck
import gsap from 'gsap';
import { $, $$, reduce } from './util.js';
const tabs = $$('[data-caso]');
const paneles = $$('[data-panel]');
const poner = (p, v) => { const r = $('[data-regla]', p); r.value = v; $('[data-compara]', p).style.setProperty('--v', v + '%'); r.style.setProperty('--p', v + '%'); };
const demo = (p) => {
  if (reduce) { poner(p, 50); return; }
  const s = { v: 0 };
  poner(p, 0);
  p._t?.kill();
  p._t = gsap.timeline({ delay: 0.5, onUpdate: () => poner(p, s.v) }).to(s, { v: 78, duration: 1.3, ease: 'power2.inOut' }).to(s, { v: 50, duration: 0.7, ease: 'power2.inOut' });
};
const ver = (id, baja) => {
  const p = document.getElementById(id);
  if (!p?.matches('[data-panel]')) return;
  tabs.forEach((t) => { const si = t.dataset.caso === id; t.setAttribute('aria-selected', String(si)); t.tabIndex = si ? 0 : -1; });
  paneles.forEach((x) => (x.hidden = x !== p));
  demo(p);
  if (baja) scrollTo({ top: scrollY + p.getBoundingClientRect().top - 70, behavior: reduce ? 'auto' : 'smooth' });
};
tabs.forEach((t, i) => {
  t.addEventListener('click', () => ver(t.dataset.caso, true));
  t.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); ver(n.dataset.caso); });
  if (!reduce) t.addEventListener('pointerenter', () => gsap.fromTo($('.mini', t), { rotation: 5 }, { rotation: 0, duration: 1.1, ease: 'elastic.out(1.1,0.3)', transformOrigin: '50% 0%' }));
});
paneles.forEach((p) => {
  const c = $('[data-compara]', p);
  $('[data-regla]', p).addEventListener('input', (e) => { p._t?.kill(); poner(p, e.target.value); });
  let baja = false;
  const mover = (e) => { const r = c.getBoundingClientRect(); poner(p, Math.round(Math.max(0, Math.min(100, 100 - ((e.clientX - r.left) / r.width) * 100)))); };
  c.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; baja = true; p._t?.kill(); c.setPointerCapture(e.pointerId); mover(e); });
  c.addEventListener('pointermove', (e) => baja && mover(e));
  ['pointerup', 'pointercancel'].forEach((n) => c.addEventListener(n, () => (baja = false)));
});
ver(location.hash.slice(1) || tabs[0].dataset.caso);
if (!paneles.some((p) => !p.hidden && $('[data-regla]', p).value !== '')) ver(tabs[0].dataset.caso);
