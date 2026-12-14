// @ts-nocheck
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cap, daysTo, fLong } from '../datos/sunat.js';
import { proximas } from '../datos/fechas.js';
import { $, $$, reduce } from './util.js';
import { crearPlano } from './plano.js';
gsap.registerPlugin(ScrollTrigger);

const tren = $('[data-tren-grande]');
const puertas = $$('[data-puertas]', tren);
const mover = (si) => puertas.forEach((p) => gsap.to(p.children, { xPercent: (i) => (si ? (i ? 88 : -88) : 0), duration: reduce ? 0 : 0.8, ease: 'power2.inOut', overwrite: true }));
if (reduce) mover(true);
else {
  gsap.from(tren, { x: () => -innerWidth * 1.15, duration: 2.1, ease: 'power3.out', delay: 0.15, onComplete: () => {
    mover(true);
    let abierto = true;
    ScrollTrigger.create({ trigger: '[data-anden]', start: 'top top', end: 'bottom 35%', onUpdate: (s) => { const a = s.progress < 0.06; if (a !== abierto) { abierto = a; mover(a); } } });
    gsap.to(tren, { x: () => innerWidth * 1.05, ease: 'power1.in', scrollTrigger: { trigger: '[data-anden]', start: 'top+=40 top', end: 'bottom 30%', scrub: 0.6, invalidateOnRefresh: true } });
  } });
}

const mapa = $('[data-red-mapa]');
const plano = crearPlano($('[data-plano]', mapa));
let tocado = false;
const ver = (l) => {
  $$('[data-linea]', mapa).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.linea === l)));
  $$('[data-info]', mapa).forEach((i) => (i.hidden = i.dataset.info !== l));
  $('[data-red-vacio]', mapa).hidden = true;
  plano.verLinea(l);
};
mapa.addEventListener('click', (e) => {
  const x = e.target.closest('[data-linea], g[data-l]');
  if (!x) return;
  tocado = true;
  ver(x.dataset.linea ?? x.dataset.l);
});
 
new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { o.disconnect(); if (!tocado) ver('A'); } }), { threshold: 0.45 }).observe($('[data-plano]', mapa));

const sal = $('[data-salidas]');
const ABC = 'abcdefghijklmnopqrstuvwxyz0123456789';
const paletas = (el, txt) => {
  if (reduce) { el.textContent = txt; return; }
  const o = { k: 0 };
  el.setAttribute('aria-label', txt);
  gsap.killTweensOf(el);
  gsap.to(o, { k: txt.length + 5, duration: 0.75, ease: 'none', onUpdate: () => { el.textContent = [...txt].map((c, i) => (i < o.k - 5 || c === ' ' ? c : ABC[(Math.random() * 36) | 0])).join(''); }, onComplete: () => (el.textContent = txt) });
};
const tablero = (d, anima = true) => {
  $$('[data-digito]', sal).forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.digito === d)));
  const f = proximas(d);
  const filas = $$('[data-fila]', sal).sort((a, b) => (f[a.dataset.fila] ?? 1e15) - (f[b.dataset.fila] ?? 1e15));
  filas.forEach((x) => {
    $('[data-filas]', sal).append(x);
    const fecha = f[x.dataset.fila];
    const n = fecha ? daysTo(fecha) : null;
    const t = [fecha ? cap(fLong(fecha)) : 'Por publicar', n === null ? '-' : n === 0 ? 'Hoy' : n === 1 ? '1 día' : `${n} días`];
    x.classList.toggle('pronto', n !== null && n <= 7);
    [$('[data-fecha]', x), $('[data-faltan]', x)].forEach((c, i) => (anima ? paletas(c, t[i]) : (c.textContent = t[i])));
  });
};
sal.addEventListener('click', (e) => { const b = e.target.closest('[data-digito]'); if (b) tablero(+b.dataset.digito); });
tablero(0, false);
new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { o.disconnect(); tablero(+($('[data-digito][aria-pressed=true]', sal).dataset.digito)); } }), { threshold: 0.4 }).observe($('[data-tablero]'));

if (!reduce) $$('[data-cruce] .medio').forEach((v) => gsap.fromTo(v, { xPercent: -9 }, { xPercent: 9, ease: 'none', scrollTrigger: { trigger: v.closest('[data-cruce]'), start: 'top bottom', end: 'bottom top', scrub: true } }));
