// @ts-nocheck
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { $, $$, reduce } from './util.js';
gsap.registerPlugin(Draggable);
const caja = $('[data-ventana-tren]');
const tren = $('[data-tren-nos]');
const vagones = $$('[data-vagon]', tren);
const botones = $$('[data-ir]');
let actual = -1;
const x = (i) => caja.clientWidth / 2 - (vagones[i].offsetLeft + vagones[i].offsetWidth / 2);
const puertas = (i, si) => gsap.to($('[data-puertas]', vagones[i]).children, { xPercent: (k) => (si ? (k ? 88 : -88) : 0), duration: reduce ? 0 : 0.6, delay: si && !reduce ? 0.55 : 0, ease: 'power2.inOut', overwrite: true });
const ir = (i, seco) => {
  if (i !== actual) { if (actual >= 0) puertas(actual, false); puertas(i, true); }
  actual = i;
  botones.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
  $$('[data-dice]').forEach((d) => (d.hidden = +d.dataset.dice !== i));
  gsap.to(tren, { x: x(i), duration: seco || reduce ? 0 : 0.9, ease: 'power3.inOut', overwrite: 'auto' });
};
botones.forEach((b, i) => b.addEventListener('click', () => ir(i)));
Draggable.create(tren, { type: 'x', cursor: 'grab', activeCursor: 'grabbing', dragClickables: true, onDragEnd() { const c = vagones.map((_, i) => Math.abs(x(i) - this.x)); const d = Math.sign(this.x - this.startX); let i = c.indexOf(Math.min(...c)); if (i === actual && Math.abs(this.x - this.startX) > 60) i = Math.max(0, Math.min(2, actual - d)); ir(i); } });
if (reduce) ir(0, true);
else { gsap.set(tren, { x: -tren.scrollWidth }); gsap.to(tren, { x: x(0), duration: 1.8, ease: 'power3.out', onComplete: () => ir(0, true) }); }
addEventListener('resize', () => actual >= 0 && ir(actual, true));
