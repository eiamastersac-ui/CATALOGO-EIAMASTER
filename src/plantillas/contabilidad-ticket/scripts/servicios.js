// @ts-nocheck
import gsap from 'gsap';
import { $, $$, reduce, pedido } from './util.js';
const caja = $('[data-deptos]');
const teclas = $$('[data-dep]', caja);
const zona = $('.dep-d', caja);
const abrir = (id, mueve = true) => {
  if (!teclas.some((t) => t.dataset.dep === id)) return;
  teclas.forEach((t) => { const si = t.dataset.dep === id; t.setAttribute('aria-selected', String(si)); t.setAttribute('aria-pressed', String(si)); t.tabIndex = si ? 0 : -1; });
  const sale = $('[data-panel]:not([data-off])', caja);
  const entra = $(`[data-panel="${id}"]`, caja);
  if (sale === entra) return;
  sale.dataset.off = ''; delete entra.dataset.off;
  const top = zona.getBoundingClientRect().top;
  if (mueve && (top < 60 || innerWidth < 900)) scrollTo({ top: scrollY + top - 112, behavior: 'auto' });
  if (reduce) return;
  gsap.fromTo(entra, { y: (i, el) => -el.offsetHeight - 60 }, { y: 0, duration: 0.9, ease: 'steps(16)', clearProps: 'transform', overwrite: true });
  const copia = sale.cloneNode(true);
  copia.removeAttribute('id'); copia.removeAttribute('data-off'); copia.setAttribute('aria-hidden', 'true'); copia.classList.add('sale'); copia.inert = true;
  zona.append(copia);
  gsap.to(copia, { y: innerHeight, rotation: 5, duration: 0.55, ease: 'power2.in', onComplete: () => copia.remove() });
};
caja.addEventListener('click', (e) => {
  const t = e.target.closest('[data-dep]');
  if (t) { abrir(t.dataset.dep); history.replaceState(null, '', '#' + t.dataset.dep); return; }
  const a = e.target.closest('[data-agrega]');
  if (a) { pedido.alternar(a.dataset.agrega); pintar(); }
});
$('[role=tablist]', caja).addEventListener('keydown', (e) => {
  const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  if (!d) return;
  e.preventDefault();
  const n = teclas[(teclas.indexOf(document.activeElement) + d + teclas.length) % teclas.length];
  n.focus(); abrir(n.dataset.dep, false);
});
const pintar = () => $$('[data-agrega]', caja).forEach((b) => { const si = pedido.lista().includes(b.dataset.agrega); b.setAttribute('aria-pressed', String(si)); b.textContent = si ? 'En tu pedido. Quitar' : 'Agregar a mi pedido'; });
pintar();
if (location.hash) abrir(location.hash.slice(1), false);
if (!reduce) gsap.from('[data-panel]:not([data-off])', { y: (i, el) => -el.offsetHeight - 60, duration: 1.1, ease: 'steps(18)', clearProps: 'transform' });
