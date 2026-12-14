// @ts-nocheck
import { gsap } from 'gsap';
import { MESL, daysTo, today } from '../datos/sunat.js';
import { anuncio } from './anuncio.js';
import { $, reduce } from './util.js';
const aviso = $('[data-aviso]');
 
const plazos = [0, 1].flatMap((a) => [[4, 'el depósito de CTS de mayo'], [6, 'la gratificación de Fiestas Patrias'], [10, 'el depósito de CTS de noviembre'], [11, 'la gratificación de Navidad']].map(([m, q]) => ({ f: new Date(today.getFullYear() + a, m, 15), q })));
const p = plazos.find((x) => x.f >= today), n = daysTo(p.f);
$('[data-fecha]', aviso).textContent = `15 de ${MESL[p.f.getMonth()]}`;
$('[data-que]', aviso).textContent = `${n === 0 ? 'Hoy vence' : n === 1 ? 'Mañana vence' : `Faltan ${n} días para`} ${p.q}.`;
anuncio(aviso, {
  id: 'contabilidad-edificio',
  entra: (a) => !reduce && gsap.fromTo(a, { scale: 0 }, { scale: 1, duration: 0.6, ease: 'expo.out', overwrite: true }),
  sale: (a, fin) => (reduce ? fin() : gsap.to(a, { scale: 0, duration: 0.35, ease: 'power3.in', overwrite: true, onComplete: fin })),
});
