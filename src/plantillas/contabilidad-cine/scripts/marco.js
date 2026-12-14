// @ts-nocheck
 
import { gsap } from 'gsap';
import { $, $$, memoria, reduce } from './util.js';
const raiz = $('.tpl-contabilidad-cine'), abre = $('.abre', raiz), nav = $('.tira-menu', raiz);
const menu = (si) => {
  raiz.classList.toggle('con-menu', si);
  document.documentElement.style.overflow = si ? 'hidden' : '';
  abre.setAttribute('aria-expanded', String(si));
  $('b', abre).textContent = si ? 'Cerrar' : 'Menú';
  if (si && !reduce) gsap.fromTo($('ul', nav), { y: -260 }, { y: 0, duration: 0.5, ease: 'steps(9)', clearProps: 'all' });
};
abre.addEventListener('click', () => menu(!raiz.classList.contains('con-menu')));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && raiz.classList.contains('con-menu')) { menu(false); abre.focus(); } });
matchMedia('(min-width: 1081px)').addEventListener('change', () => menu(false));

const corte = $('[data-corte]'), hojas = $$('i', corte);
if (!reduce && memoria.leer('cf-corte')) {
  corte.style.visibility = 'visible';
  gsap.timeline({ onComplete: () => { corte.style.visibility = ''; } })
    .fromTo(hojas[0], { yPercent: 0 }, { yPercent: -101, duration: 0.5, ease: 'power3.inOut' }, 0.05).fromTo(hojas[1], { yPercent: 0 }, { yPercent: 101, duration: 0.5, ease: 'power3.inOut' }, 0.05);
}
memoria.poner('cf-corte', '');
let yendo = false;
document.addEventListener('click', (e) => {
  const a = e.target.closest?.('a[href]');
  if (!a || reduce || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank' || a.origin !== location.origin || a.pathname === location.pathname || !a.pathname.includes('/contabilidad-cine/')) return;
  e.preventDefault();
  if (yendo) return;
  yendo = true;
  corte.style.visibility = 'visible';
  memoria.poner('cf-corte', '1');
  gsap.timeline({ onComplete: () => { location.href = a.href; } })
    .fromTo(hojas[0], { yPercent: -101 }, { yPercent: 0, duration: 0.34, ease: 'power3.in' }, 0).fromTo(hojas[1], { yPercent: 101 }, { yPercent: 0, duration: 0.34, ease: 'power3.in' }, 0);
});
addEventListener('pageshow', (e) => { if (e.persisted) { yendo = false; corte.style.visibility = ''; } });
