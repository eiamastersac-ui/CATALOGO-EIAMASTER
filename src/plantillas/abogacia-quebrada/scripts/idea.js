// @ts-nocheck
import { $, $$, fecha, gsap, late, opciones, pon, reduce, ScrollTrigger, vida } from './base.js';
import { etapas } from '../datos/contenido.js';
const hero = $('[data-hero]');
if (hero) {
  // La orilla ondula: dos curvas que nunca se repiten igual.
  const [a, v] = $$('svg path', hero), onda = (t, y, k) => { let d = `M0 0H1200V${y(1200)}`; for (let x = 1200; x >= 0; x -= 40) d += `L${x} ${(y(x) + Math.sin(x / 190 + t * k) * 20 + Math.sin(x / 85 - t * k * 1.3) * 8).toFixed(1)}`; return d + 'Z'; };
  const y0 = () => { const b = $('.hero .w').getBoundingClientRect(), h = hero.getBoundingClientRect(); return Math.min(560, (b.bottom - h.top) / h.height * 700 + 52); };
  let b = y0(); addEventListener('resize', () => { b = y0(); if (reduce) pinta(0); }); document.fonts?.ready.then(() => { b = y0(); pinta(0); });
  const pinta = (t) => { v.setAttribute('d', onda(t, (x) => b - x * .035, .8)); a.setAttribute('d', onda(t + 1.4, (x) => b + 34 - x * .03, 1.05)); };
  pinta(0); if (!reduce) vida(hero, late((t) => pinta(t)));
  // El río se traza con la posición real de cada etapa.
  const rio = $('[data-rio]'), [c, r] = $$('svg path', rio), ls = $$('li', rio); let L = 0, tr;
  const traza = () => {
    const q = rio.getBoundingClientRect(), W = q.width, m = innerWidth < 821, ps = [[m ? 22 : W * .86, -60], ...ls.map((l, i) => { const z = l.getBoundingClientRect(); return [m ? (i % 2 ? 34 : 14) : i % 2 ? z.left - q.left - W * .07 : z.right - q.left + W * .07, z.top - q.top + z.height / 2]; }), [m ? 22 : W * .5, q.height + 60]];
    let d = `M${ps[0]}`; for (let i = 1; i < ps.length; i++) { const [x0, y] = ps[i - 1], [x1, y1] = ps[i], k = (y1 - y) / 2; d += `C${x0} ${y + k} ${x1} ${y1 - k} ${x1} ${y1}`; }
    [c, r].forEach((p) => p.setAttribute('d', d)); L = r.getTotalLength(); r.style.strokeDasharray = `${L} ${L}`; if (reduce) r.style.strokeDashoffset = 0;
  };
  traza(); addEventListener('load', traza); document.fonts?.ready.then(traza); let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; traza(); } });
  if (!reduce) {
    r.style.strokeDashoffset = L; ScrollTrigger.create({ trigger: rio, start: 'top 60%', end: 'bottom 70%', scrub: .5, animation: gsap.to({}, { duration: 1, onUpdate() { r.style.strokeDashoffset = L * (1 - this.progress()); } }) });
    ls.forEach((l, i) => gsap.from(l, { x: innerWidth < 821 ? 40 : i % 2 ? 110 : -110, autoAlpha: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: l, start: 'top 84%' } }));
    gsap.from('.hero .w > *', { y: 46, autoAlpha: 0, duration: .9, stagger: .14, ease: 'power3.out' });
    gsap.fromTo('[data-alp] > img', { scale: 1.3, yPercent: -5 }, { scale: 1.02, yPercent: 0, ease: 'none', scrollTrigger: { trigger: '[data-alp]', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  }
}
if (!reduce) $$('[data-tem] li').forEach((l) => gsap.fromTo($('img', l), { scale: 1.25, yPercent: -6 }, { scale: 1.05, yPercent: 5, ease: 'none', scrollTrigger: { trigger: l, start: 'top bottom', end: 'bottom top', scrub: true } }));
const eta = $('[data-eta]');
if (eta) {
  const bs = $$('.ops button', eta), dia = $('[data-dia]'), iso = (d) => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); let i = 2; dia.value = iso(new Date());
  const va = () => {
    const [t, d, q, p] = etapas[i]; bs.forEach((b, k) => b.classList.toggle('ya', k < i)); $('[data-t]').textContent = t; $('[data-d]').textContent = d; $('[data-q]').textContent = q; $('[data-p]').textContent = p;
    const f = new Date((dia.value || iso(new Date())) + 'T12:00'); f.setDate(f.getDate() + 120); const h = new Date(); h.setHours(12, 0, 0, 0); const r = Math.round((f - h) / 864e5); $('[data-f]').textContent = fecha(f); $('[data-r]').textContent = r > 0 ? `Día 120 contando desde la publicidad. Quedan ${r} días.` : 'El plazo máximo ya habría pasado. Revisemos qué etapas se cumplieron.';
    pon('consulta', `Consulta previa. Etapa: ${t.toLowerCase()}.\nDía 120: ${fecha(f)}.`); if (!reduce) gsap.fromTo('[data-t]', { x: -30, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: .4, ease: 'power3.out' });
  };
  opciones($('.ops', eta), (v) => { i = +v; va(); }); dia.addEventListener('input', va); va();
}
