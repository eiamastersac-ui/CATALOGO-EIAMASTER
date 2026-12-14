// @ts-nocheck
import gsap from 'gsap';
import { $, $$, reduce } from './util.js';
const caja = $('[data-casos]');
const tabs = $$('[data-caso]', caja);
const abrir = (id, mueve) => {
  const b = tabs.find((t) => t.dataset.caso === id);
  if (!b) return;
  tabs.forEach((t) => t.setAttribute('aria-selected', String(t === b)));
  $$('[data-detalle]').forEach((d) => (d.id === id ? delete d.dataset.off : (d.dataset.off = '')));
  const d = document.getElementById(id);
  if (!mueve) return;
  if (!reduce) {
    gsap.timeline().to(b, { y: 70, duration: 0.14, ease: 'power2.in' }).to(b, { y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
    gsap.fromTo(d, { y: -260, scaleY: 0.4, transformOrigin: '50% 0' }, { y: 0, scaleY: 1, duration: 0.5, ease: 'back.out(1.3)', clearProps: 'all' });
  }
  const r = d.getBoundingClientRect();
  if (r.top > innerHeight * 0.45) scrollTo({ top: scrollY + r.top - innerHeight * 0.12, behavior: reduce ? 'auto' : 'smooth' });
};
tabs.forEach((t, i) => {
  t.addEventListener('click', () => { abrir(t.dataset.caso, true); history.replaceState(null, '', '#' + t.dataset.caso); });
  if (!reduce) t.addEventListener('pointerenter', (e) => { const r = t.getBoundingClientRect(); gsap.timeline().to(t, { rotation: e.clientX < r.left + r.width / 2 ? -5 : 5, duration: 0.16 }).to(t, { rotation: 0, duration: 1.4, ease: 'elastic.out(1.2, .25)' }); });
  t.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); abrir(n.dataset.caso, false); } });
});
if (location.hash) abrir(location.hash.slice(1), false);
if (!reduce) gsap.from(tabs, { rotation: (i) => (i % 2 ? -12 : 12), duration: 1.8, stagger: 0.08, ease: 'elastic.out(1, .3)' });
