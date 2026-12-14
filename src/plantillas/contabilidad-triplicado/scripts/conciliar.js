// @ts-nocheck
import { $, $$ } from './util.js';
const raiz = $('[data-conciliar]');
const pista = $('.pista', raiz);
const porque = {
  a: 'Cuadra: el cliente pagó la factura completa.',
  b: 'Cuadra, aunque los montos difieran: el cliente depositó la detracción de 12 % (1,200.00) en tu cuenta del Banco de la Nación.',
  c: 'Cuadra: el pago sale del banco y la compra queda sustentada.',
  d: 'Cuadra: es un gasto bancario. Se sustenta con el estado de cuenta.',
};
let sel = {};
 
const hilos = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
hilos.setAttribute('class', 'hilos');
hilos.setAttribute('aria-hidden', 'true');
raiz.append(hilos);
const pares = [];
const trazo = ({ b, d, p }) => {
  const r = raiz.getBoundingClientRect(), x = b.getBoundingClientRect(), y = d.getBoundingClientRect();
  const [x1, y1, x2, y2] = [x.right - r.left, x.top + x.height / 2 - r.top, y.left - r.left, y.top + y.height / 2 - r.top];
  const m = (x1 + x2) / 2;
  p.setAttribute('d', `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`);
};
const unir = (b, d) => {
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p.setAttribute('pathLength', '1');
  hilos.append(p);
  pares.push({ b, d, p });
  trazo(pares.at(-1));
};
new ResizeObserver(() => pares.forEach(trazo)).observe(raiz);
raiz.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b || b.disabled) return;
  const lado = b.dataset.b ? 'b' : 'd';
  $$(`[data-${lado}]`, raiz).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  sel[lado] = b;
  if (!sel.b || !sel.d) return;
  const id = sel.b.dataset.b;
  if (id === sel.d.dataset.d) {
    [sel.b, sel.d].forEach((x) => { x.disabled = true; x.classList.add('ok'); });
    unir(sel.b, sel.d);
    const q = $$('[data-b]:not(:disabled)', raiz).length;
    pista.textContent = porque[id] + (q ? ` Quedan ${q}.` : ' Todo conciliado: el mes se puede cerrar.');
  } else pista.textContent = 'Esos dos no corresponden. Fíjate en el sentido del movimiento y en si pudo haber detracción.';
  [sel.b, sel.d].forEach((x) => x.setAttribute('aria-pressed', 'false'));
  sel = {};
});
