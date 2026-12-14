// @ts-nocheck
import gsap from 'gsap';
import { $, $$, reduce } from './util.js';
const cajas = $$('[data-sus]');
const enlace = $('[data-sus-a]');
const destino = enlace.getAttribute('href');
const pintar = () => {
  const m = cajas.filter((c) => c.checked);
  $('[data-sus-t]').innerHTML = m.length ? `Tu suscripción: <b>${m.map((c) => c.dataset.n).join(', ')}</b>` : 'Todavía no marcas ninguna sección.';
  enlace.href = m.length ? `${destino}?secciones=${m.map((c) => c.value).join(',')}` : destino;
  enlace.textContent = m.length ? `Pedir propuesta por ${m.length}` : 'Pedir propuesta';
};
cajas.forEach((c) => c.addEventListener('change', () => { pintar(); if (!reduce) gsap.fromTo('.cupon', { rotation: -1.6 }, { rotation: 0, duration: 0.5, ease: 'elastic.out(1,0.4)' }); }));
pintar();
const enlaces = $$('[data-ir]');
new Map($$('[data-art]').map((a) => {
  const o = new IntersectionObserver(([e]) => e.isIntersecting && enlaces.forEach((x) => (x.dataset.ir === a.id ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'))), { rootMargin: '-35% 0px -60% 0px' });
  o.observe(a);
  return [a, o];
}));
