// @ts-nocheck
 
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, memoria, reduce } from './util.js';
gsap.registerPlugin(ScrollTrigger);
const raiz = $('.tpl-contabilidad-edificio');
const abre = $('.abre', raiz), nav = $('.menu', raiz);
const menu = (si) => {
  raiz.classList.toggle('con-menu', si);
  document.documentElement.style.overflow = si ? 'hidden' : '';
  abre.setAttribute('aria-expanded', String(si));
  $('b', abre).textContent = si ? 'Cerrar' : 'Menú';
  if (si && !reduce) {
    gsap.fromTo(nav, { clipPath: 'circle(0px at 88% 0px)' }, { clipPath: 'circle(1400px at 88% 0px)', duration: 0.75, ease: 'power2.inOut', clearProps: 'clipPath' });
    gsap.from($$('li', nav), { y: 40, opacity: 0, duration: 0.5, stagger: 0.05, delay: 0.15, ease: 'power3.out', clearProps: 'all' });
  }
};
abre.addEventListener('click', () => menu(!raiz.classList.contains('con-menu')));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && raiz.classList.contains('con-menu')) { menu(false); abre.focus(); } });
matchMedia('(min-width: 1081px)').addEventListener('change', () => menu(false));

const telon = $('[data-telon]'), lado = () => Math.hypot(innerWidth, innerHeight);
const limpio = () => { telon.classList.remove('lleno'); telon.removeAttribute('style'); };
if (telon.classList.contains('lleno')) {
  const c = $('[data-circulo]')?.getBoundingClientRect();
  const [x, y, r] = c && c.width && c.top < innerHeight ? [c.left + c.width / 2, c.top + c.height / 2, c.width / 2] : [innerWidth / 2, innerHeight * 0.7, 0];
  gsap.fromTo(telon, { clipPath: `circle(${lado()}px at ${x}px ${y}px)` }, { clipPath: `circle(${r}px at ${x}px ${y}px)`, duration: 0.85, ease: 'power3.inOut', onComplete: () => gsap.to(telon, { opacity: 0, duration: 0.2, onComplete: limpio }) });
}
memoria.poner('pe-telon', '');
let yendo = false;
document.addEventListener('click', (e) => {
  const a = e.target.closest?.('a[href]');
  if (!a || reduce || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank' || a.origin !== location.origin || a.pathname === location.pathname || !a.pathname.includes('/contabilidad-edificio/')) return;
  e.preventDefault();
  if (yendo) return;
  yendo = true;
  const b = a.getBoundingClientRect(), x = e.clientX || b.left + b.width / 2, y = e.clientY || b.top + b.height / 2;
  memoria.poner('pe-telon', '1');
  telon.classList.add('lleno');
  gsap.fromTo(telon, { clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${lado()}px at ${x}px ${y}px)`, duration: 0.6, ease: 'power2.in', onComplete: () => { location.href = a.href; } });
});
 
addEventListener('pageshow', (e) => { if (e.persisted) { yendo = false; limpio(); } });

const cierre = $('[data-cierre]');
if (cierre && !reduce) {
  gsap.fromTo($('.cierre-c', cierre), { scale: 0.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: cierre, start: 'top bottom', end: 'top 20%', scrub: 0.5 } });
}
 
document.fonts?.ready.then(() => ScrollTrigger.refresh());
