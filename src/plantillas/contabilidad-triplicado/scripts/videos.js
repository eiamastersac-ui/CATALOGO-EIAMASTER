// @ts-nocheck
 
import { $, $$, reduce } from './util.js';

const CLAVE = 'triplicado-videos';
const boton = $('[data-pausa]');
let pausa = reduce;
try { pausa = (localStorage.getItem(CLAVE) ?? (reduce ? 'no' : 'si')) === 'no'; } catch {   }

const visibles = new Set();
const toca = (v) => {
  const li = v.closest('.estante li');
  if (li && innerWidth > 820 && !li.matches('.fijo, :hover, :focus-within')) return false;
  return !v.closest('.aviso.fuera');
};
const revisar = () => $$('[data-video]').forEach((v) => {
  if (!pausa && visibles.has(v) && toca(v)) v.play().catch(() => {});
  else if (!v.paused) v.pause();
});
const ojo = new IntersectionObserver((es) => {
  es.forEach((e) => (e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target)));
  revisar();
}, { threshold: 0.15 });
$$('[data-video]').forEach((v) => { v.muted = true; ojo.observe(v); });

const estante = $('.estante');
if (estante) {
  new MutationObserver(revisar).observe(estante, { subtree: true, attributeFilter: ['class'] });
  for (const ev of ['pointerover', 'pointerleave', 'focusin', 'focusout']) estante.addEventListener(ev, () => requestAnimationFrame(revisar));
}
const aviso = $('.aviso');
if (aviso) new MutationObserver(revisar).observe(aviso, { attributeFilter: ['class'] });

const pintar = () => { boton.textContent = pausa ? 'Reproducir los videos' : 'Pausar los videos'; };
boton.addEventListener('click', () => {
  pausa = !pausa;
  try { localStorage.setItem(CLAVE, pausa ? 'no' : 'si'); } catch {   }
  pintar();
  revisar();
});
pintar();
