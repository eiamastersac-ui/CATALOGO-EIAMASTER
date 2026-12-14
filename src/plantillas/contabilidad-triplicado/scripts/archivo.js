// @ts-nocheck
import { gsap } from 'gsap';
import { meses } from '../datos/archivo.js';
import { $, $$, reduce, soles } from './util.js';

const raiz = $('[data-archivo]');
const hoja = $('.arch-h .doc', raiz);
let mes = meses.at(-1);
let filtro = '';
let actual = mes.docs[0];
let copia = 'blanco';

const igv = (t) => t - t / 1.18;
const suma = (tipo) => mes.docs.filter((d) => d.tipo === tipo).reduce((s, d) => s + d.total, 0);

function verHoja() {
  const d = actual;
  hoja.className = `doc num doc-${copia}`;
  const extra = {
    blanco: [['Estado', d.estado], ['Responsable', d.quien]],
    rosa: [['Registro', d.tipo === 'venta' ? 'Ventas' : 'Compras'], ['Situación', d.estado === 'Declarada' ? 'En la declaración de ' + mes.t.toLowerCase() : 'Se declara con ' + mes.t.toLowerCase()]],
    amarillo: [['Carpeta', `2026 / ${mes.t} / ${d.tipo === 'venta' ? 'Ventas' : 'Compras'}`], ['Sustento', d.estado === 'Falta la guía' ? 'Incompleto' : 'Completo']],
  }[copia];
  hoja.innerHTML = `<div class="doc-h"><b>${d.tipo === 'venta' ? 'Factura emitida' : 'Factura recibida'}</b><span>${d.num}</span></div>
    <dl><div><dt>${d.tipo === 'venta' ? 'Cliente' : 'Proveedor'}</dt><dd>${d.nombre}</dd></div><div><dt>Fecha</dt><dd>${d.fecha} 2026</dd></div>
    <div><dt>Valor</dt><dd>${soles(d.total / 1.18)}</dd></div><div><dt>IGV 18 %</dt><dd>${soles(igv(d.total))}</dd></div>
    <div class="tot"><dt>Total</dt><dd>${soles(d.total)}</dd></div>${extra.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
}
 
function girar() {
  if (reduce) return verHoja();
  gsap.timeline()
    .to(hoja, { rotationY: 90, duration: 0.2, ease: 'power2.in', transformPerspective: 1100, onComplete: verHoja })
    .fromTo(hoja, { rotationY: -90 }, { rotationY: 0, duration: 0.35, ease: 'power3.out', clearProps: 'transform' });
}
function verLista() {
  const v = mes.docs.filter((d) => !filtro || d.tipo === filtro);
  if (!v.includes(actual)) actual = v[0];
  $('.arch-d', raiz).innerHTML = v
    .map((d) => `<li><button type="button" data-i="${mes.docs.indexOf(d)}" aria-pressed="${d === actual}"><span><b>${d.nombre}</b><small>${d.fecha}, ${d.estado.toLowerCase()}</small></span><span>${d.tipo === 'compra' ? `(${soles(d.total)})` : soles(d.total)}</span></button></li>`)
    .join('');
  verHoja();
}
function verMes() {
  $$('[data-mes]', raiz).forEach((b) => { const si = b.dataset.mes === mes.id; b.setAttribute('aria-selected', String(si)); b.tabIndex = si ? 0 : -1; });
  $('#arch-p').setAttribute('aria-labelledby', 'mes-' + mes.id);
  const [a, b] = [igv(suma('venta')), igv(suma('compra'))];
  $('.arch-s', raiz).innerHTML = `<div><dt>IGV de ventas</dt><dd>${soles(a)}</dd></div><div><dt>IGV de compras</dt><dd>(${soles(b)})</dd></div><div><dt>IGV estimado</dt><dd>${soles(a - b)}</dd></div>`;
  verLista();
}
raiz.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const { mes: m, f, i, k } = b.dataset;
  if (m) { mes = meses.find((x) => x.id === m); actual = mes.docs[0]; verMes(); }
  if (f !== undefined) { filtro = f; $$('[data-f]', raiz).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); verLista(); }
  if (i) { actual = mes.docs[+i]; $$('[data-i]', raiz).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); verHoja(); }
  if (k) { copia = k; $$('[data-k]', raiz).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); girar(); }
   
  if ((m || f !== undefined) && !reduce) gsap.from($$('.arch-d li', raiz), { x: -24, autoAlpha: 0, stagger: 0.06, duration: 0.4, ease: 'power3.out' });
});
$('.arch-m', raiz).addEventListener('keydown', (e) => {
  const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!paso) return;
  const t = $$('[data-mes]', raiz);
  const n = t[(t.indexOf(document.activeElement) + paso + t.length) % t.length];
  n.focus();
  n.click();
});
verMes();
