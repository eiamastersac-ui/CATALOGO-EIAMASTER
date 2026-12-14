// @ts-nocheck
 
import gsap from 'gsap';
import { anuncio } from './anuncio.js';
import { $, $$, reduce, raiz } from './util.js';
import { nextPeriod, due, fLong, cap } from '../datos/sunat.js';

const abre = $('.abre', raiz), nav = $('[data-menu]', raiz), marca = $('.marca', nav);
const menu = (v) => { abre.setAttribute('aria-expanded', v); raiz.classList.toggle('con-menu', v); $('span', abre).textContent = v ? 'Cerrar' : 'Menú'; document.documentElement.style.overflow = v ? 'hidden' : ''; };
abre.addEventListener('click', () => menu(abre.getAttribute('aria-expanded') !== 'true'));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && raiz.classList.contains('con-menu')) { menu(false); abre.focus(); } });
matchMedia('(min-width: 1081px)').addEventListener('change', () => menu(false));
const actual = $('[aria-current]', nav);
const marcar = (a) => { if (!a) { marca.style.opacity = 0; return; } marca.style.cssText = `opacity:1;width:${a.offsetWidth}px;transform:translateX(${a.offsetLeft}px)`; $$('a', nav).forEach((x) => x.classList.toggle('sobre', x === a)); };
const listo = () => { marcar(actual); nav.classList.add('lista'); };
(document.fonts?.ready ?? Promise.resolve()).then(listo); addEventListener('resize', () => marcar(actual));
$$('a', nav).forEach((a) => { a.addEventListener('pointerenter', () => marcar(a)); a.addEventListener('focus', () => marcar(a)); });
nav.addEventListener('pointerleave', () => marcar(actual)); nav.addEventListener('focusout', () => marcar(actual));

const telon = $('[data-telon]', raiz), CT = 'c621-telon';
const guarda = (a, k, v) => { try { return v === undefined ? a.getItem(k) : v === null ? a.removeItem(k) : a.setItem(k, v); } catch { return null; } };
if (!reduce) {
  if (guarda(sessionStorage, CT)) {
    guarda(sessionStorage, CT, null);
    gsap.fromTo(telon, { yPercent: 0, visibility: 'visible' }, { yPercent: -101, duration: 0.6, ease: 'power3.inOut', onComplete: () => gsap.set(telon, { clearProps: 'all' }) });
  }
  raiz.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey || e.defaultPrevented) return;
    const u = new URL(a.href);
    if (u.origin !== location.origin || !u.pathname.startsWith('/plantillas/contabilidad-control')) return;
    if (u.pathname === location.pathname) { if (!u.hash) { e.preventDefault(); menu(false); scrollTo({ top: 0, behavior: 'smooth' }); } return; }
    e.preventDefault(); guarda(sessionStorage, CT, '1');
    gsap.fromTo(telon, { yPercent: 101, visibility: 'visible' }, { yPercent: 0, duration: 0.4, ease: 'power3.in', onComplete: () => { location.href = a.href; } });
  });
  addEventListener('pageshow', (e) => { if (e.persisted) { gsap.set(telon, { clearProps: 'all' }); menu(false); } });
}

const esSafari = /^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent) || /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
$$('[data-alfa]', raiz).forEach((v) => {
  if (esSafari || !v.canPlayType('video/webm; codecs="vp9"')) { v.remove(); return; }
  v.src = v.dataset.alfa;
  v.addEventListener('playing', () => v.parentElement.classList.add('viva'), { once: true });
});
const CV = 'c621-videos', bp = $('[data-pausa]', raiz);
let pausa = (guarda(localStorage, CV) ?? (reduce ? 'no' : 'si')) === 'no';
const vis = new Set();
const revisar = () => $$('[data-video]', raiz).forEach((v) => { if (!pausa && vis.has(v)) v.play().catch(() => {}); else if (!v.paused) v.pause(); });
const ojo = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? vis.add(e.target) : vis.delete(e.target))); revisar(); }, { threshold: 0.08 });
$$('[data-video]', raiz).forEach((v) => { v.muted = true; ojo.observe(v); });
const pinta = () => { bp.textContent = pausa ? 'Reproducir los videos' : 'Pausar los videos'; };
bp.addEventListener('click', () => { pausa = !pausa; guarda(localStorage, CV, pausa ? 'no' : 'si'); pinta(); revisar(); });
pinta();

const aviso = $('[data-aviso]', raiz);
if (aviso) {
  const f = [0, 1, 2, 3, 4, 5].filter((k) => nextPeriod(k) >= 0).map((k) => due(nextPeriod(k), k)).sort((a, b) => a - b)[0];
  if (f) $('[data-aviso-f]', aviso).textContent = cap(fLong(f));
  anuncio(aviso, {
    id: 'contabilidad-control',
    entra: (a) => !reduce && gsap.fromTo(a, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', overwrite: true }),
    sale: (a, fin) => (reduce ? fin() : gsap.to(a, { y: 40, opacity: 0, duration: 0.25, ease: 'power2.in', overwrite: true, onComplete: fin })),
  });
}
