// @ts-nocheck
 
import gsap from 'gsap';
import { anuncio } from './anuncio.js';
import { $, $$, reduce } from './util.js';
import { nextPeriod, due, daysTo, fLong } from '../datos/sunat.js';
const raiz = $('.tpl-contabilidad-tablero');

const nav = $('[data-menu]'), regla = $('[data-regla]'), act = $('[aria-current]', nav) ?? $('a', nav);
const linea = (a) => { regla.style.transform = `translateX(${a.offsetLeft}px) scaleX(${(a.offsetWidth - 1) / 100})`; };
const pone = () => linea(act);
pone(); document.fonts?.ready.then(pone); addEventListener('resize', pone);
$$('a', nav).forEach((a) => { a.addEventListener('pointerenter', () => linea(a)); a.addEventListener('focus', () => linea(a)); });
nav.addEventListener('pointerleave', pone); nav.addEventListener('focusout', pone);
const abre = $('.abre', raiz);
const menu = (v) => { abre.setAttribute('aria-expanded', v); raiz.classList.toggle('con-menu', v); document.documentElement.style.overflow = v ? 'hidden' : ''; abre.firstElementChild.textContent = v ? 'Cerrar' : 'Menú'; };
abre.addEventListener('click', () => menu(abre.getAttribute('aria-expanded') !== 'true'));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && raiz.classList.contains('con-menu')) { menu(false); abre.focus(); } });
matchMedia('(min-width: 961px)').addEventListener('change', () => menu(false));

const telon = $('.telon', raiz), fr = $$('i', telon), CL = 'doce-telon';
if (!reduce) {
  if (sessionStorage.getItem(CL)) {
    sessionStorage.removeItem(CL); telon.style.visibility = 'visible';
    gsap.fromTo(fr, { scaleY: 1, transformOrigin: '50% 100%' }, { scaleY: 0, duration: 0.6, ease: 'power3.inOut', stagger: 0.028, onComplete: () => { telon.style.visibility = ''; } });
  }
  raiz.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey || e.defaultPrevented) return;
    const u = new URL(a.href);
    if (u.origin !== location.origin || !u.pathname.startsWith('/plantillas/contabilidad-tablero')) return;
    if (u.pathname === location.pathname && u.hash) return;
    e.preventDefault(); sessionStorage.setItem(CL, '1'); telon.style.visibility = 'visible';
    gsap.fromTo(fr, { scaleY: 0, transformOrigin: '50% 0%' }, { scaleY: 1, duration: 0.42, ease: 'power3.inOut', stagger: 0.022, onComplete: () => { location.href = a.href; } });
  });
  addEventListener('pageshow', (e) => { if (e.persisted) telon.style.visibility = ''; });
}

const CV = 'doce-videos', bp = $('[data-pausa]', raiz);
let pausa = reduce;
try { pausa = (localStorage.getItem(CV) ?? (reduce ? 'no' : 'si')) === 'no'; } catch { /* nada */ }
const vis = new Set();
const revisar = () => $$('[data-video]', raiz).forEach((v) => {
  const capa = v.closest('[data-capa]');
  if (!pausa && vis.has(v) && (!capa || capa.classList.contains('on'))) v.play().catch(() => {});
  else if (!v.paused) v.pause();
});
const ojo = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? vis.add(e.target) : vis.delete(e.target))); revisar(); }, { threshold: 0.05 });
$$('[data-video]', raiz).forEach((v) => { v.muted = true; ojo.observe(v); });
raiz.addEventListener('doce:cambio', revisar);
const pinta = () => { bp.textContent = pausa ? 'Reproducir los videos' : 'Pausar los videos'; };
bp.addEventListener('click', () => { pausa = !pausa; try { localStorage.setItem(CV, pausa ? 'no' : 'si'); } catch { /* nada */ } pinta(); revisar(); });
pinta();

if (!reduce) {
  const oe = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { oe.unobserve(e.target); e.target.classList.add('dentro'); } }), { threshold: 0.25 });
  $$('[data-entra]', raiz).forEach((s) => { s.classList.add('espera'); oe.observe(s); });
}

const s = $('[data-aviso]', raiz);
if (s) {
  const f = [0, 1, 2, 3, 4, 5].filter((k) => nextPeriod(k) >= 0).map((k) => due(nextPeriod(k), k)).sort((a, b) => a - b)[0];
  if (f) { const n = daysTo(f); $('[data-aviso-t]', s).textContent = `SUNAT empieza a vencer el ${fLong(f)}${n > 0 ? `, en ${n} ${n === 1 ? 'día' : 'días'}` : ''}.`; }
  anuncio(s, {
    id: 'contabilidad-tablero',
    entra: (a) => { raiz.classList.add('con-aviso'); if (!reduce) gsap.fromTo(a, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.7, ease: 'power3.inOut', overwrite: true }); },
    sale: (a, fin) => { const listo = () => { fin(); if (a.hidden) raiz.classList.remove('con-aviso'); }; if (reduce) listo(); else gsap.to(a, { clipPath: 'inset(0 0 0 100%)', duration: 0.35, ease: 'power2.in', overwrite: true, onComplete: listo }); },
  });
}
