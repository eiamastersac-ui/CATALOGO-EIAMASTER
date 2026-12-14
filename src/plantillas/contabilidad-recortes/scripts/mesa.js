// @ts-nocheck
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, reduce } from './util.js';
gsap.registerPlugin(ScrollTrigger);
const mesa = $('[data-mesa]');
if (!reduce) {
  mesa.classList.add('viva');
  const dentro = $('.mesa-in', mesa), titulo = $('[data-titulo]', mesa), letrero = $('.letrero', mesa), presenta = $('[data-presenta]', mesa);
  const piezas = $$('.tienda > .pz', mesa), pasos = $$('[data-pasos] li', mesa);
  const ver = (p) => { const k = p < 0.2 ? 0 : p < 0.72 ? 1 : 2; pasos.forEach((x, i) => x.classList.toggle('es', i === k && p > 0.06)); };
  const caja = (el) => { let x = 0, y = 0; const w = el.offsetWidth, h = el.offsetHeight; while (el && el !== dentro) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; } return { x: x + w / 2, y: y + h / 2, w, h }; };
  const movil = () => innerWidth < 820;
  const salida = (el) => { const v = el.dataset.s.split(',').map(Number), c = caja(el), m = movil(); return { x: v[m ? 3 : 0] * dentro.clientWidth - c.x, y: v[m ? 4 : 1] * dentro.clientHeight - c.y, r: v[2] }; };
  const tl = gsap.timeline({ scrollTrigger: { trigger: mesa, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true, onUpdate: (s) => ver(s.progress) } });
  piezas.forEach((el, i) => {
    const t = 0.06 + (i % 5) * 0.07 + Math.floor(i / 5) * 0.04;
    tl.fromTo(el, { x: () => salida(el).x, y: () => salida(el).y, rotation: () => salida(el).r }, { x: 0, y: 0, rotation: () => parseFloat(getComputedStyle(el).getPropertyValue('--r')) || 0, duration: 0.5, ease: 'power2.inOut' }, t);
  });
   
  const destino = () => { const a = caja(titulo), b = caja(letrero); return { x: b.x - a.x, y: b.y - a.y, scale: Math.min((b.w * 0.88) / a.w, (b.h * 0.8) / a.h) }; };
  tl.to(titulo, { x: () => destino().x, y: () => destino().y, scale: () => destino().scale, rotation: -1, duration: 0.5, ease: 'power2.inOut' }, 0.3);
  tl.to(presenta, { autoAlpha: 0, y: 60, duration: 0.14, ease: 'power1.in' }, 0.04);
  tl.to({}, { duration: 0.12 });
  ver(0);
   
  gsap.from($$('.tienda > .pz > *', mesa), { scale: 1.5, autoAlpha: 0, rotation: (i) => (i % 2 ? 22 : -22), duration: 0.45, stagger: 0.045, ease: 'power3.in', clearProps: 'all' });
  gsap.from($$('.l', titulo), { y: -46, rotation: () => gsap.utils.random(-40, 40), autoAlpha: 0, duration: 0.3, stagger: 0.022, ease: 'power3.in', clearProps: 'all' });
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
