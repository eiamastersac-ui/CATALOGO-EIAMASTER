// @ts-nocheck
 
import { $, $$, reduce } from './util.js';
const CLAVE = 'cinco-pisos-videos';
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
}, { threshold: 0.05 });
$$('video[data-video]').forEach((v) => { v.muted = true; ojo.observe(v); });
document.addEventListener('pe-videos', revisar);

const safari = /^((?!chrome|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent) || /iP(hone|ad|od)/.test(navigator.userAgent);
if (!safari) $$('img[data-alfa]').forEach((img) => {
  const v = document.createElement('video');
  Object.assign(v, { muted: true, loop: true, playsInline: true, src: img.dataset.alfa, poster: img.src, width: img.width, height: img.height });
  v.className = img.className; v.dataset.video = '';
  v.setAttribute('role', 'img'); v.setAttribute('aria-label', img.alt);
  v.addEventListener('loadeddata', () => { v.style.cssText = img.style.cssText; img.replaceWith(v); ojo.observe(v); }, { once: true });
  v.preload = 'auto'; v.load();
});

const pintar = () => { boton.textContent = pausa ? 'Reproducir los videos' : 'Pausar los videos'; };
boton.addEventListener('click', () => {
  pausa = !pausa;
  try { localStorage.setItem(CLAVE, pausa ? 'no' : 'si'); } catch {   }
  pintar(); revisar();
});
pintar();
