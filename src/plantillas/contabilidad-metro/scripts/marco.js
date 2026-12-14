// @ts-nocheck
import gsap from 'gsap';
import { anuncio } from './anuncio.js';
import { cap, faltan, daysTo, fLong } from '../datos/sunat.js';
import { declaracion } from '../datos/fechas.js';
import { $, $$, reduce } from './util.js';
import { tenderVia } from './via.js';

addEventListener('pageswap', (e) => e.viewTransition?.skipTransition());
addEventListener('pagereveal', (e) => e.viewTransition?.skipTransition());

const cierra = $('[data-cierra]');
const hojas = $$(':scope > div', cierra);
const abrir = () => {
  try { sessionStorage.removeItem('trasbordo-puertas'); } catch {   }
  if (!cierra.classList.contains('puesto')) return;
  gsap.fromTo(hojas, { xPercent: 0 }, { xPercent: (i) => (i ? 102 : -102), duration: reduce ? 0 : 0.7, delay: 0.08, ease: 'power3.inOut', onComplete: () => cierra.classList.remove('puesto') });
};
abrir();
addEventListener('pageshow', (e) => e.persisted && (cierra.classList.add('puesto'), abrir()));
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a || reduce || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target || !a.getAttribute('href').startsWith('/plantillas/contabilidad-metro/') || a.pathname === location.pathname) return;
  e.preventDefault();
  try { sessionStorage.setItem('trasbordo-puertas', '1'); } catch {   }
  cierra.classList.add('puesto');
  gsap.fromTo(hojas, { xPercent: (i) => (i ? 102 : -102) }, { xPercent: 0, duration: 0.5, ease: 'power3.in', onComplete: () => (location.href = a.href) });
});

const nav = $('#menu');
const tren = $('[data-cab-tren]');
const actual = $('[aria-current]', nav) ?? $('a', nav);
const irA = (a, seco) => {
  if (innerWidth <= 900) return;
  const r = $('i', a).getBoundingClientRect();
  const x = r.left + r.width / 2 - nav.getBoundingClientRect().left;
  gsap.to(tren, { x: x - 32, duration: seco || reduce ? 0 : 0.6, ease: 'power3.inOut', overwrite: true });
};
const aSitio = () => irA(actual, true);
aSitio();
document.fonts?.ready.then(aSitio);
addEventListener('resize', aSitio);
$$('a', nav).forEach((a) => { a.addEventListener('pointerenter', () => irA(a)); a.addEventListener('focus', () => irA(a)); });
nav.addEventListener('pointerleave', () => irA(actual));
nav.addEventListener('focusout', (e) => !nav.contains(e.relatedTarget) && irA(actual));

const bot = $('.cab-m');
const menu = (si) => {
  nav.classList.toggle('abierto', si);
  bot.setAttribute('aria-expanded', String(si));
  bot.textContent = si ? 'Cerrar' : 'Menú';
  document.documentElement.style.overflow = si ? 'hidden' : '';
  if (si) { $('a', nav).focus(); if (!reduce) gsap.from($$('li', nav), { x: -24, opacity: 0, stagger: 0.05, duration: 0.3, clearProps: 'all' }); }
};
bot.addEventListener('click', () => menu(!nav.classList.contains('abierto')));
document.addEventListener('keydown', (e) => e.key === 'Escape' && nav.classList.contains('abierto') && (menu(false), bot.focus()));
addEventListener('pagehide', () => (document.documentElement.style.overflow = ''));

const CLAVE = 'trasbordo-videos';
let pausa = reduce;
try { pausa = (localStorage.getItem(CLAVE) ?? (reduce ? 'no' : 'si')) === 'no'; } catch {   }
const vistos = new Set();
const revisar = () => $$('[data-video]').forEach((v) => { if (!pausa && vistos.has(v)) v.play().catch(() => {}); else if (!v.paused) v.pause(); });
const ojo = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? vistos.add(e.target) : vistos.delete(e.target))); revisar(); }, { threshold: 0.1 });
$$('[data-video]').forEach((v) => { v.muted = true; ojo.observe(v); });
const botones = $$('[data-pausa]');
const pintar = () => botones.forEach((b) => (b.textContent = pausa ? 'Reproducir los videos' : 'Pausar los videos'));
botones.forEach((b) => b.addEventListener('click', () => { pausa = !pausa; try { localStorage.setItem(CLAVE, pausa ? 'no' : 'si'); } catch {   } pintar(); revisar(); }));
pintar();

if ($('[data-red]')) tenderVia($('[data-red]'));

const ocupado = () => nav.classList.contains('abierto') || $$('[data-ocupa]').some((x) => { const r = x.getBoundingClientRect(); return r.height && r.top < innerHeight * 0.7 && r.bottom > innerHeight * 0.15; });
const wa = $('.wa');
const cuidarWa = () => wa.classList.toggle('guardado', innerWidth <= 900 && ocupado());
addEventListener('scroll', cuidarWa, { passive: true });
cuidarWa();

const aviso = $('[data-aviso]');
if (aviso) {
  anuncio(aviso, {
    id: 'contabilidad-metro',
    zonas: '[data-ocupa], form',
    tapado: () => nav.classList.contains('abierto'),
    entra: (a) => !reduce && gsap.fromTo(a, { y: 420 }, { y: 0, duration: 0.6, ease: 'back.out(1.2)', overwrite: true }),
    sale: (a, fin) => (reduce ? fin() : gsap.to(a, { y: 420, duration: 0.3, ease: 'power2.in', overwrite: true, onComplete: fin })),
  });
  aviso.addEventListener('click', (e) => {
    const b = e.target.closest('[data-d]');
    if (!b) return;
    $$('[data-d]', aviso).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const d = declaracion(+b.dataset.d);
    $('.aviso-r', aviso).innerHTML = d ? `<b>${cap(fLong(d.fecha))}</b> IGV y renta de ${d.mes}. ${faltan(daysTo(d.fecha))}.` : 'El cronograma del próximo año aún no está cargado.';
  });
}
