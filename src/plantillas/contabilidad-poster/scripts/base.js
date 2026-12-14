// @ts-nocheck
import gsap from 'gsap';
import { anuncio } from './anuncio.js';
import { $, $$, reduce } from './util.js';
import './cifra.js';
import { nextPeriod, due, daysTo, fLong } from '../datos/sunat.js';
const raiz = $('.tpl-contabilidad-poster');

const abre = $('.abre', raiz), nav = $('#indice', raiz);
const menu = (v) => { abre.setAttribute('aria-expanded', v); nav.classList.toggle('on', v); abre.textContent = v ? 'Cerrar' : 'Menú'; if (v && !reduce) gsap.from($$('a', nav), { clipPath: 'inset(0 100% 0 0)', duration: 0.4, stagger: 0.05, ease: 'power3.out', clearProps: 'clipPath' }); };
abre.addEventListener('click', () => menu(abre.getAttribute('aria-expanded') !== 'true'));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('on')) { menu(false); abre.focus(); } });

const per = $('.persianas', raiz), cs = $$('i', per), CL = 'cuadra-columnas';
const origen = (entra) => cs.forEach((c, i) => { c.style.transformOrigin = (i % 2 === 0) === entra ? '50% 100%' : '50% 0'; });
if (!reduce) {
  if (sessionStorage.getItem(CL)) {
    sessionStorage.removeItem(CL); per.style.visibility = 'visible'; origen(false);
    gsap.fromTo(cs, { scaleY: 1 }, { scaleY: 0, duration: 0.5, ease: 'power4.inOut', stagger: 0.04, onComplete: () => { per.style.visibility = ''; } });
  }
  raiz.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey || e.defaultPrevented) return;
    const u = new URL(a.href);
    if (u.origin !== location.origin || !u.pathname.startsWith('/plantillas/contabilidad-poster') || (u.pathname === location.pathname && u.hash)) return;
    e.preventDefault(); sessionStorage.setItem(CL, '1'); per.style.visibility = 'visible'; origen(true);
    gsap.fromTo(cs, { scaleY: 0 }, { scaleY: 1, duration: 0.42, ease: 'power4.inOut', stagger: 0.035, onComplete: () => { location.href = a.href; } });
  });
  addEventListener('pageshow', (e) => { if (e.persisted) per.style.visibility = ''; });
}

const CV = 'cuadra-videos', bp = $('[data-pausa]', raiz);
let pausa = reduce;
try { pausa = (localStorage.getItem(CV) ?? (reduce ? 'no' : 'si')) === 'no'; } catch {   }
const vis = new Set();
const revisar = () => $$('[data-video]', raiz).forEach((v) => {
  const pl = v.closest('.col, .celda');
  if (!pausa && vis.has(v) && (!pl || pl.classList.contains('on') || pl.matches(':hover'))) v.play().catch(() => {});
  else if (!v.paused) v.pause();
});
const ojo = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? vis.add(e.target) : vis.delete(e.target))); revisar(); }, { threshold: 0.05 });
$$('[data-video]', raiz).forEach((v) => { v.muted = true; ojo.observe(v); });
raiz.addEventListener('cuadra:cambio', revisar);
const pinta = () => { bp.textContent = pausa ? 'Reproducir los videos' : 'Pausar los videos'; };
bp.addEventListener('click', () => { pausa = !pausa; try { localStorage.setItem(CV, pausa ? 'no' : 'si'); } catch {   } pinta(); revisar(); });
pinta();

const s = $('[data-aviso]', raiz);
if (s) {
  const f = [0, 1, 2, 3, 4, 5].filter((k) => nextPeriod(k) >= 0).map((k) => due(nextPeriod(k), k)).sort((a, b) => a - b)[0];
  if (f) { const n = daysTo(f); $('[data-aviso-t]', s).innerHTML = `<b>${n > 0 ? n : 'Hoy'}</b> ${n > 1 ? 'días para el próximo vencimiento, el' : n === 1 ? 'día para el próximo vencimiento, el' : 'vence el primer grupo,'} ${fLong(f)}.`; }
  anuncio(s, {
    id: 'contabilidad-poster',
    entra: (a) => !reduce && gsap.fromTo(a, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.5, ease: 'power4.out', overwrite: true }),
    sale: (a, fin) => (reduce ? fin() : gsap.to(a, { clipPath: 'inset(100% 0 0 0)', duration: 0.25, ease: 'power2.in', overwrite: true, onComplete: fin })),
  });
}
