// @ts-nocheck
 
import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { $, $$, memoria, reduce } from './util.js';
gsap.registerPlugin(Draggable);
const raiz = $('.tpl-contabilidad-recortes'), abre = $('.abre', raiz);
const menu = (si) => {
  raiz.classList.toggle('con-menu', si);
  document.documentElement.style.overflow = si ? 'hidden' : '';
  abre.setAttribute('aria-expanded', String(si));
  $('b', abre).textContent = si ? 'Cerrar' : 'Menú';
  if (si && !reduce) gsap.from($$('nav li', $('.cab')), { x: (i) => (i % 2 ? 260 : -260), rotation: (i) => (i % 2 ? 14 : -14), duration: 0.45, stagger: 0.045, ease: 'back.out(1.3)', clearProps: 'all' });
};
abre.addEventListener('click', () => menu(!raiz.classList.contains('con-menu')));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && raiz.classList.contains('con-menu')) { menu(false); abre.focus(); } });
matchMedia('(min-width: 1081px)').addEventListener('change', () => menu(false));

const dedo = matchMedia('(pointer: coarse)').matches;
let z = 20;
$$('[data-mueve]').filter((x) => !dedo || x.closest('.chica')).forEach((x) => {
  Draggable.create(x, {
    type: 'x,y', allowNativeTouchScrolling: false, zIndexBoost: false, cursor: 'grab', activeCursor: 'grabbing',
    onPress() { const p = x.closest('.pz'); p.style.zIndex = String(++z); gsap.to(x, { scale: 1.05, rotation: '+=2', duration: 0.15 }); },
    onRelease() { gsap.to(x, { scale: 1, rotation: 0, duration: reduce ? 0 : 0.25, ease: 'power2.out' }); },
  });
});

if (!reduce) {
  const ojo = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    ojo.unobserve(e.target);
    gsap.from($$('[data-pega]', e.target), { y: -60, scale: 1.18, rotation: (i) => (i % 2 ? 16 : -16), duration: 0.5, stagger: 0.09, ease: 'power3.in', clearProps: 'transform' });
  }), { threshold: 0.25 });
  $$('[data-grupo]').filter((g) => g.getBoundingClientRect().top > innerHeight * 0.6).forEach((g) => ojo.observe(g));
}

const paso = $('[data-paso]'), hojas = $$('i', paso);
if (!reduce && memoria.leer('cr-paso')) {
  paso.style.visibility = 'visible';
  gsap.fromTo([...hojas].reverse(), { xPercent: 0 }, { xPercent: -112, duration: 0.5, stagger: 0.07, ease: 'power3.in', onComplete: () => { paso.style.visibility = ''; } });
}
memoria.poner('cr-paso', '');
let yendo = false;
document.addEventListener('click', (e) => {
  const a = e.target.closest?.('a[href]');
  if (!a || reduce || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank' || a.origin !== location.origin || a.pathname === location.pathname || !a.pathname.includes('/contabilidad-recortes/')) return;
  e.preventDefault();
  if (yendo) return;
  yendo = true;
  paso.style.visibility = 'visible';
  memoria.poner('cr-paso', '1');
  gsap.fromTo(hojas, { xPercent: 112 }, { xPercent: 0, duration: 0.4, stagger: 0.07, ease: 'power3.out', onComplete: () => { location.href = a.href; } });
});
addEventListener('pageshow', (e) => { if (e.persisted) { yendo = false; paso.style.visibility = ''; } });
