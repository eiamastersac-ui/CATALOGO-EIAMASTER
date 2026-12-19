// @ts-nocheck
import { $, $$, gsap, opciones, pon, reduce, ScrollTrigger, vida } from './base.js';
const tri = $('[data-tri]');
if (tri && !reduce) {
  gsap.from('.hero h1, .hero .fila', { y: 60, autoAlpha: 0, duration: .9, stagger: .12, ease: 'power3.out' });
  // La sala es una sola foto; al bajar se separa en tres puestos.
  gsap.timeline({ scrollTrigger: { trigger: tri, start: 'top 62%', end: 'bottom 45%', scrub: .6 } }).to(tri, { gap: 28, ease: 'none' }, 0).to(tri.children[1], { y: -34, ease: 'none' }, 0);
}
const exp = $('[data-exp]');
if (exp) {
  const ls = $$('ol li', exp), is = $$('.cinta i', exp), c = $('[data-cuenta]', exp);
  const va = (n) => { ls.forEach((l, i) => l.classList.toggle('on', i <= n)); is.forEach((l, i) => l.classList.toggle('on', i <= n)); c.textContent = `Etapa ${n + 1} de ${ls.length}`; };
  va(0); ls.forEach((l, i) => ScrollTrigger.create({ trigger: l, start: 'top 62%', onEnter: () => va(i), onLeaveBack: () => va(Math.max(0, i - 1)) }));
}
const conv = $('[data-conv]');
if (conv) {
  const t = $('[data-texto]');
  const guarda = () => pon('consulta', 'Cláusula que armé:\n' + t.textContent);
  $$('[data-k]', conv).forEach((g) => opciones(g, (v) => { const m = $(`[data-s="${g.dataset.k}"]`); m.textContent = v; if (!reduce) gsap.fromTo(m, { backgroundColor: '#1c0b0e', color: '#fff' }, { backgroundColor: '#fff', color: '#b5122b', duration: .7 }); }));
  $('[data-pasa]').addEventListener('click', guarda);
  $('[data-copia]').addEventListener('click', async (e) => { const b = e.currentTarget; try { await navigator.clipboard.writeText(t.textContent); b.textContent = 'Copiado'; } catch { b.textContent = 'Selecciona el texto para copiarlo'; } setTimeout(() => { b.textContent = 'Copiar texto'; }, 2200); });
}
// El uso de la palabra pasa de una silla a otra; también se puede tocar una.
if (tri && !reduce) {
  const ds = [...tri.children], ls = $$('.sillas li'), zona = $('.sala'); let n = 0;
  const turno = (i) => { n = i; ds.forEach((d, k) => d.classList.toggle('on', k === i)); ls.forEach((l, k) => l.classList.toggle('on', k === i)); };
  tri.classList.add('turno'); turno(0);
  const t = gsap.fromTo(zona, { '--t': 0 }, { '--t': 1, duration: 3.4, ease: 'none', repeat: -1, onRepeat: () => turno((n + 1) % 3) }); vida(zona, t);
  [...ds.entries()].forEach(([k, d]) => d.addEventListener('click', () => { turno(k); t.restart(); }));
  ls.forEach((l, k) => l.addEventListener('pointerenter', () => { turno(k); t.restart(); }));
}
