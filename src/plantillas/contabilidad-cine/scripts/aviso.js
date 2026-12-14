// @ts-nocheck
import { gsap } from 'gsap';
import { GRUPOS, MESL, daysTo, due, fLong } from '../datos/sunat.js';
import { anuncio } from './anuncio.js';
import { $, reduce } from './util.js';
const aviso = $('[data-aviso]');
 
let prox = null;
for (let p = 0; p < 12; p++) for (let g = 0; g < 6; g++) { const f = due(p, g), n = daysTo(f); if (n >= 0 && (!prox || f < prox.f)) prox = { f, n, p, g }; }
$('[data-inter]', aviso).textContent = prox
  ? `${prox.n === 0 ? 'Hoy' : `El ${fLong(prox.f)}`} vence la declaración de ${MESL[prox.p]} para los RUC que terminan en ${GRUPOS[prox.g]}.`
  : 'Pronto sale el cronograma del nuevo año.';
anuncio(aviso, {
  id: 'contabilidad-cine',
  zonas: '[data-herramienta], form',
  entra: (a) => !reduce && gsap.fromTo(a, { clipPath: 'inset(50% 0 50% 0)' }, { clipPath: 'inset(0% 0 0% 0)', duration: 0.45, ease: 'power3.out', overwrite: true }),
  sale: (a, fin) => {
    const listo = () => { fin(); document.dispatchEvent(new Event('cf-videos')); };
    if (reduce) listo(); else gsap.to(a, { clipPath: 'inset(50% 0 50% 0)', duration: 0.3, ease: 'power2.in', overwrite: true, onComplete: listo });
  },
});
