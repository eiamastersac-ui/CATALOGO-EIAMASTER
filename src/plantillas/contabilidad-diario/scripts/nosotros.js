// @ts-nocheck
import gsap from 'gsap';
import { $, $$, reduce } from './util.js';
const caja = $('[data-prueba]');
const dice = $('[data-dice]', caja);
const ver = $('[data-ver]', caja);
let n = 0;
const marcar = (b, callado) => {
  if (b.classList.contains('visto')) return;
  b.classList.add('visto');
  const nota = document.createElement('em');
  nota.textContent = b.dataset.si;
  b.append(nota);
  b.setAttribute('aria-label', `${b.getAttribute('aria-label')}. Corregido: ${b.dataset.si}`);
  if (!reduce) gsap.from(nota, { scale: 1.8, opacity: 0, rotation: 8, duration: 0.35, ease: 'power3.out' });
  n++;
  $('[data-n]', caja).textContent = n;
  if (!callado) dice.textContent = b.dataset.por;
  if (n === 4) { ver.disabled = true; dice.textContent = `${callado ? '' : b.dataset.por + ' '}La página ya puede imprimirse: eso es lo que revisamos cada mes en tu registro.`; }
};
$$('[data-c]', caja).forEach((b) => b.addEventListener('click', () => {
  if ('mal' in b.dataset) { marcar(b); return; }
  dice.textContent = 'Esa casilla está bien. Compárala con las demás de su fila.';
  if (!reduce) gsap.fromTo(b, { x: -5 }, { x: 0, duration: 0.4, ease: 'elastic.out(1.2,0.3)' });
}));
ver.addEventListener('click', () => $$('[data-mal]:not(.visto)', caja).forEach((b, i) => setTimeout(() => marcar(b, true), reduce ? 0 : i * 260)));
