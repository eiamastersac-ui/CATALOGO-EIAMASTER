// @ts-nocheck
 
import gsap from 'gsap';
import { $, $$, reduce } from './util.js';
 
const corte = (v) => {
  const pt = ['0% 0%', '100% 0%'];
  for (let i = 11; i >= 0; i--) { const h = Math.max(0, Math.min(1, (v * 16 - i) / 4)) * 100; pt.push(`${((i + 1) / 12) * 100}% ${h}%`, `${(i / 12) * 100}% ${h}%`); }
  return `polygon(${pt.join()})`;
};
$$('[data-caso]').forEach((s) => {
  const r = $('[data-rango]', s), pasos = $$('li', s), q = $('.caso-q', s), d = $('.caso-d', s);
  const pinta = () => {
    const v = +r.value / 12; d.style.clipPath = corte(v);
    pasos.forEach((p, i) => p.classList.toggle('hecho', v >= (i + 1) / 4)); q.classList.toggle('hecho', v > 0.98);
    r.setAttribute('aria-valuetext', v > 0.98 ? 'Cómo queda' : v < 0.02 ? 'Cómo llega' : `${pasos.filter((p) => p.classList.contains('hecho')).length} de 3 pasos`);
  };
  const a = { v: 0 };
  s.classList.add('viva-k');
  r.addEventListener('input', () => { gsap.killTweensOf(a); pinta(); });
  r.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (!d) return; e.preventDefault(); gsap.killTweensOf(a); r.value = Math.round(+r.value) + d; pinta(); });
  if (reduce) { pinta(); return; }
  r.value = 0; pinta();
  const o = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; o.disconnect(); gsap.to(a, { v: 7, duration: 1.8, ease: 'power2.inOut', delay: 0.4, onUpdate: () => { r.value = a.v; pinta(); } }); }, { threshold: 0.4 }); o.observe(s);
});
