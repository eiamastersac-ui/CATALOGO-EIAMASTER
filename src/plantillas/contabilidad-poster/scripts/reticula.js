// @ts-nocheck
 
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { $, $$, reduce } from './util.js';
gsap.registerPlugin(Flip);
const r = $('[data-reti]'), cs = $$('[data-s]', r), bs = $$('[data-va]');
const abre = (id, baja = false) => {
  const c = cs.find((x) => x.dataset.s === id); if (!c) return;
  bs.forEach((b) => b.setAttribute('aria-pressed', b.dataset.va === id));
  if (c.classList.contains('on')) return;
  const st = Flip.getState(cs);
  cs.forEach((x) => { const v = x === c; x.classList.toggle('on', v); $('.celda-b', x).setAttribute('aria-expanded', v); });
  r.dispatchEvent(new CustomEvent('cuadra:cambio', { bubbles: true }));
  if (!reduce) {
    Flip.from(st, { duration: 0.7, ease: 'power4.inOut', stagger: 0.02, absolute: innerWidth > 1000, nested: true });
    gsap.from($('.celda-x', c).children, { y: 24, autoAlpha: 0, duration: 0.35, stagger: 0.06, delay: 0.45, clearProps: 'all' });
  }
  if (baja) setTimeout(() => c.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' }), 720);
};
bs.forEach((b) => b.addEventListener('click', () => abre(b.dataset.va, innerWidth <= 1000)));
cs.forEach((c) => c.addEventListener('click', (e) => { if (!e.target.closest('a')) abre(c.dataset.s, innerWidth <= 1000); }));
if (location.hash) abre(location.hash.slice(1));
