// @ts-nocheck
import gsap from 'gsap';
import { $, $$, reduce, soles } from './util.js';
const caja = $('[data-arqueo]');
const debe = $('[data-debe]', caja);
const filas = $$('[data-valor]', caja);
const n = new Map(filas.map((f) => [f, 0]));
const ver = { v: 0 };
const pintar = () => {
  const cent = filas.reduce((s, f) => s + Math.round(+f.dataset.valor * 100) * n.get(f), 0);
  const esp = Math.round((parseFloat(debe.value) || 0) * 100);
  gsap.to(ver, { v: cent / 100, duration: reduce ? 0 : 0.3, overwrite: true, onUpdate: () => ($('[data-contado]', caja).textContent = soles(ver.v)) });
  const d = (cent - esp) / 100;
  const t = $('[data-dif]', caja);
  t.dataset.estado = !cent ? 'espera' : d === 0 ? 'ok' : d < 0 ? 'falta' : 'sobra';
  t.textContent = !cent ? 'Toca un billete o una moneda para empezar.' : d === 0 ? 'Cuadra. Puedes cerrar la caja.' : d < 0 ? `Faltan ${soles(-d)}. Revisa vueltos y pagos a proveedores.` : `Sobran ${soles(d)}. Puede haber una venta sin boleta.`;
  filas.forEach((f) => { $('output', f).textContent = n.get(f); f.classList.toggle('hay', n.get(f) > 0); });
};
caja.addEventListener('click', (e) => {
  const f = e.target.closest('[data-valor]');
  if (f && e.target.closest('[data-mas]')) { n.set(f, n.get(f) + 1); if (!reduce) gsap.fromTo($('[data-mas]', f), { y: 9 }, { y: 0, duration: 0.4, ease: 'back.out(4)' }); }
  else if (f && e.target.closest('[data-menos]')) n.set(f, Math.max(0, n.get(f) - 1));
  else if (e.target.closest('[data-ejemplo]')) { const q = [1, 1, 2, 2, 3, 2, 2, 1, 2, 2, 1]; filas.forEach((x, i) => n.set(x, q[i])); debe.value = '486.50'; }
  else if (e.target.closest('[data-vaciar]')) filas.forEach((x) => n.set(x, 0));
  else return;
  pintar();
});
debe.addEventListener('input', () => { debe.value = debe.value.replace(/[^\d.]/g, ''); pintar(); });
pintar();
if (!reduce) gsap.from('[data-sale]', { y: (i, el) => -el.offsetHeight - 60, duration: 1.2, stagger: 0.18, ease: 'steps(18)', clearProps: 'transform' });
