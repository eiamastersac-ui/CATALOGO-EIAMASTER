// @ts-nocheck
 
import { $, $$, reduce } from './util.js';
const CLAVE = 'corte-final-videos';
const boton = $('[data-pausa]');
let pausa = reduce;
try { const g = localStorage.getItem(CLAVE); if (g) pausa = g === 'no'; } catch {   }
const visibles = new Set();
const apagado = (v) => v.closest('[data-apagado]');
export const revisar = () => $$('video[data-video]').forEach((v) => {
  if (!pausa && visibles.has(v) && !apagado(v)) v.play().catch(() => {});
  else if (!v.paused) v.pause();
});
const ojo = new IntersectionObserver((es) => {
  es.forEach((e) => (e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target)));
  revisar();
}, { threshold: 0.1 });
$$('video[data-video]').forEach((v) => { v.muted = true; ojo.observe(v); });
document.addEventListener('cf-videos', revisar);
const pintar = () => { boton.textContent = pausa ? 'Reproducir los videos' : 'Pausar los videos'; };
boton.addEventListener('click', () => {
  pausa = !pausa;
  try { localStorage.setItem(CLAVE, pausa ? 'no' : 'si'); } catch {   }
  pintar(); revisar();
});
pintar();
