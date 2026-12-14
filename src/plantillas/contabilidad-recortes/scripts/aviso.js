// @ts-nocheck
import { gsap } from 'gsap';
import { anuncio } from './anuncio.js';
import { $, reduce } from './util.js';
const aviso = $('[data-aviso]'), hoy = new Date();
const quedan = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate() - hoy.getDate();
const mes = hoy.toLocaleDateString('es-PE', { month: 'long' }).toLowerCase();
$('[data-t]', aviso).textContent = quedan === 0 ? `Hoy se acaba ${mes}` : quedan === 1 ? `Falta 1 día para que acabe ${mes}` : `Faltan ${quedan} días para que acabe ${mes}`;
anuncio(aviso, {
  id: 'contabilidad-recortes',
  zonas: '[data-herramienta], [data-mesa], form',
  entra: (a) => !reduce && gsap.fromTo(a, { y: -40, scale: 1.25, rotation: 9, autoAlpha: 0 }, { y: 0, scale: 1, rotation: 0, autoAlpha: 1, duration: 0.32, ease: 'power3.in', overwrite: true }),
  sale: (a, fin) => (reduce ? fin() : gsap.to(a, { y: 260, rotation: 14, duration: 0.45, ease: 'power2.in', overwrite: true, onComplete: fin })),
});
