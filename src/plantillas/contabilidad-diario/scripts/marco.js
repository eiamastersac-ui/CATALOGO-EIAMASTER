// @ts-nocheck
import gsap from 'gsap';
import { anuncio } from './anuncio.js';
import { cap, today } from '../datos/sunat.js';
import { $, $$, reduce } from './util.js';
import { largo, leer, noticia } from './titular.js';
import './fotos.js';

addEventListener('pageswap', (e) => e.viewTransition?.skipTransition());
addEventListener('pagereveal', (e) => e.viewTransition?.skipTransition());
$('[data-hoy]').textContent = `Lima, ${largo(today)} de ${today.getFullYear()}`;

const vuelta = $('[data-vuelta]');
const hoja = $('div', vuelta);
const pasar = () => {
  try { sessionStorage.removeItem('elcierre-vuelta'); } catch { /* */ }
  if (!vuelta.classList.contains('puesta')) return;
  gsap.fromTo(hoja, { rotationY: 0, xPercent: 0 }, { rotationY: -96, duration: reduce ? 0 : 0.75, delay: 0.06, ease: 'power2.in', onComplete: () => vuelta.classList.remove('puesta') });
};
pasar();
addEventListener('pageshow', (e) => e.persisted && (vuelta.classList.add('puesta'), pasar()));
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a || reduce || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target || !a.getAttribute('href').startsWith('/plantillas/contabilidad-diario/') || a.pathname === location.pathname) return;
  e.preventDefault();
  try { sessionStorage.setItem('elcierre-vuelta', '1'); } catch { /* */ }
  vuelta.classList.add('puesta');
  gsap.fromTo(hoja, { rotationY: 0, xPercent: 102 }, { xPercent: 0, duration: 0.45, ease: 'power3.out', onComplete: () => (location.href = a.href) });
});

const tira = $('.tira');
new IntersectionObserver(([e]) => tira.classList.toggle('pegada', !e.isIntersecting)).observe($('.mancheta'));
const nav = $('#menu');
const bot = $('.tira-m');
const menu = (si) => {
  nav.classList.toggle('abierto', si);
  bot.setAttribute('aria-expanded', String(si));
  bot.textContent = si ? 'Cerrar' : 'Secciones';
  document.documentElement.style.overflow = si ? 'hidden' : '';
  if (si) { $('a', nav).focus(); if (!reduce) gsap.from($$('li', nav), { y: 30, opacity: 0, stagger: 0.045, duration: 0.35, clearProps: 'all' }); }
};
bot.addEventListener('click', () => menu(!nav.classList.contains('abierto')));
document.addEventListener('keydown', (e) => e.key === 'Escape' && nav.classList.contains('abierto') && (menu(false), bot.focus()));
addEventListener('pagehide', () => (document.documentElement.style.overflow = ''));

const ocupado = () => nav.classList.contains('abierto') || $$('[data-ocupa]').some((x) => { const r = x.getBoundingClientRect(); return r.height && r.top < innerHeight * 0.7 && r.bottom > innerHeight * 0.15; });
const wa = $('.wa');
const cuidarWa = () => wa.classList.toggle('guardado', innerWidth <= 900 && ocupado());
addEventListener('scroll', cuidarWa, { passive: true });
cuidarWa();

const aviso = $('[data-aviso]');
if (aviso) {
  const poner = () => {
    const d = leer() ?? '0';
    const n = noticia(d);
    if (!n) return;
    $('[data-aviso-t]').textContent = `RUC terminado en ${d}: ${n.dias === 0 ? 'vence hoy' : n.dias === 1 ? 'falta 1 día' : `faltan ${n.dias} días`}`;
    $('[data-aviso-d]').textContent = `${cap(n.larga)}. ${leer() ? 'Revisa también tus otras fechas.' : '¿El tuyo es otro? Búscalo en Mercado.'}`;
  };
  anuncio(aviso, {
    id: 'contabilidad-diario',
    zonas: '[data-ocupa], form',
    tapado: () => nav.classList.contains('abierto'),
    entra: (a) => { poner(); if (!reduce) gsap.fromTo(a, { y: 360, rotation: 9 }, { y: 0, rotation: -1.5, duration: 0.7, ease: 'back.out(1.3)', overwrite: true }); },
    sale: (a, fin) => (reduce ? fin() : gsap.to(a, { y: 360, rotation: 6, duration: 0.35, ease: 'power2.in', overwrite: true, onComplete: fin })),
  });
}
