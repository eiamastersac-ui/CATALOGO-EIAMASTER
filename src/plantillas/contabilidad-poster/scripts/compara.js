// @ts-nocheck
import gsap from 'gsap';
import { $, $$, reduce } from './util.js';
$$('[data-compara]').forEach((s) => {
  const r = $('input', s), o = { p: 50 };
  const pon = (p) => { o.p = p; r.value = p; s.style.setProperty('--p', p + '%'); $$('[data-a]', s).forEach((b) => b.setAttribute('aria-pressed', Math.abs(+b.dataset.a - p) < 2)); };
  const ir = (p) => (reduce ? pon(p) : gsap.to(o, { p, duration: 0.7, ease: 'power4.inOut', overwrite: true, onUpdate: () => pon(o.p) }));
  r.addEventListener('input', () => { gsap.killTweensOf(o); pon(+r.value); });
  $$('[data-a]', s).forEach((b) => b.addEventListener('click', () => ir(+b.dataset.a)));
  const inicio = innerWidth <= 1000 ? 100 : 50; pon(reduce ? inicio : 100);
  if (!reduce && innerWidth > 1000) { const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) { ob.disconnect(); ir(inicio); } }, { threshold: 0.5 }); ob.observe($('.comp-c', s)); }
});
