// @ts-nocheck
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { $, $$, reduce, num, soles } from './util.js';
gsap.registerPlugin(Draggable);

const pos = $('[data-pos]');
const ticket = $('[data-ticket]', pos);
const D = (s) => $(`[data-${s}]`, pos);
let venta = new Map();  
let recibido = 0;
let doc = 'Boleta';
let cobrada = false;
const serie = { Boleta: 1, Factura: 1 };
const dia = { n: 0, v: 0, i: 0 };
const c = (n) => num(n / 100);
const total = () => [...venta.values()].reduce((s, l) => s + l.precio * l.n, 0);
const baseDe = (t) => Math.round(t / 1.18);

const fecha = () => new Date().toLocaleString('es-PE', { dateStyle: 'short', timeStyle: 'short' });
const rotulo = () => `${doc} de muestra ${doc[0]}001-${String(serie[doc]).padStart(5, '0')}`;

const pintar = () => {
  const t = total();
  D('tk-fecha').textContent = fecha();
  D('tk-doc').textContent = rotulo();
  D('vacio').hidden = venta.size > 0;
  D('totales').hidden = !venta.size;
  D('base').textContent = c(baseDe(t));
  D('igv').textContent = c(t - baseDe(t));
  D('total').textContent = 'S/ ' + c(t);
  D('lineas').innerHTML = [...venta].map(([k, l]) => `<li class="renglon"><span>${l.n > 1 ? l.n + ' x ' : ''}${k}</span><span>${c(l.precio * l.n)}${cobrada ? '' : `<button type="button" data-quitar="${k}" aria-label="Quitar uno de ${k}"><svg viewBox="0 0 16 16" width="13" aria-hidden="true"><path d="M2 8h12" stroke="currentColor" stroke-width="3"/></svg></button>`}</span></li>`).join('');
  const vuelto = recibido - t;
  const ver = (a, b, d) => { D('v-t').textContent = a; D('v-n').textContent = b; D('v-d').textContent = d; };
  if (!venta.size) ver('Por cobrar', 'S/ 0.00', 'Suma productos con las teclas');
  else if (!recibido) ver('Por cobrar', 'S/ ' + c(t), `De aquí, ${soles((t - baseDe(t)) / 100)} es IGV`);
  else if (vuelto < 0) ver('Falta', 'S/ ' + c(-vuelto), `Te dieron S/ ${c(recibido)}`);
  else ver('Vuelto', 'S/ ' + c(vuelto), vuelto ? desglose(vuelto) : 'Pago exacto');
  pos.classList.toggle('con-venta', venta.size > 0);
};
 
function desglose(v) {
  const partes = [];
  for (const b of [10000, 5000, 2000, 1000, 500, 200, 100, 50, 20, 10]) { const n = Math.floor(v / b); if (n) { partes.push(`${n} de ${b >= 100 ? 'S/ ' + b / 100 : b + ' cént.'}`); v -= n * b; } }
  return partes.join(', ');
}
const imprime = (alto = 30) => { if (!reduce) gsap.fromTo(ticket, { y: alto }, { y: 0, duration: 0.28, ease: 'steps(5)', overwrite: true }); };

const sumar = (k, precio) => {
  if (cobrada) return;
  const l = venta.get(k) ?? { precio, n: 0 };
  const nueva = !l.n;
  l.n += 1;
  venta.set(k, l);
  recibido = 0;
  pintar();
  imprime(venta.size === 1 && nueva ? 150 : nueva ? 30 : 8);
};
const cobrar = () => {
  if (!venta.size) { D('v-d').textContent = 'Primero toca un producto'; if (!reduce) gsap.fromTo('.visor-g', { x: -8 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, .25)' }); return; }
  const t = total();
  if (recibido && recibido < t) { D('v-d').textContent = 'Aún falta dinero para cobrar'; return; }
  if (!recibido) recibido = t;
  cobrada = true;
  pintar();
  D('pagado').hidden = false;
  D('pagado').innerHTML = `<p class="renglon"><span>Recibido</span><span>${c(recibido)}</span></p><p class="renglon"><span>Vuelto</span><span>${c(recibido - t)}</span></p><p class="mono">Muestra sin valor tributario.<br>Gracias por su compra.</p>`;
  D('tirador').hidden = false;
  D('cobro').hidden = true;
  D('final').hidden = false;
  if (innerWidth < 1000) ticket.scrollIntoView({ block: 'end', behavior: reduce ? 'auto' : 'smooth' });
  imprime(190);
  arrastre.enable();
  D('arrancar').focus({ preventScroll: true });
};
const nueva = () => {
  venta = new Map(); recibido = 0; cobrada = false;
  ['pagado', 'tirador', 'final'].forEach((x) => (D(x).hidden = true));
  D('cobro').hidden = false;
  arrastre.disable();
  pintar();
};
const arrancar = () => {
  if (!cobrada) return;
  const t = total();
  dia.n += 1; dia.v += t; dia.i += t - baseDe(t);
  serie[doc] += 1;
  const fin = () => {
    D('dia-n').textContent = dia.n; D('dia-v').textContent = soles(dia.v / 100); D('dia-i').textContent = soles(dia.i / 100);
    nueva();
    if (!reduce) { gsap.fromTo(ticket, { x: 0, y: 260, rotation: 0, opacity: 1 }, { y: 0, duration: 0.5, ease: 'steps(9)', overwrite: true }); gsap.fromTo('.dia', { backgroundColor: '#ffffff' }, { backgroundColor: '#0a1033', duration: 0.7, clearProps: 'backgroundColor' }); }
    $('[data-prod]', pos).focus({ preventScroll: true });
    if (innerWidth < 1000) pos.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };
  if (reduce) fin();
  else gsap.to(ticket, { y: '-=420', x: 120, rotation: 16, opacity: 0, duration: 0.45, ease: 'power2.in', onComplete: fin });
};
const [arrastre] = Draggable.create(ticket, {
  type: 'x,y', cursor: 'grab', activeCursor: 'grabbing', allowNativeTouchScrolling: false,
  onDrag() { gsap.set(ticket, { rotation: gsap.utils.clamp(-10, 10, this.x / 14) }); },
  onDragEnd() { if (Math.abs(this.y) > 70 || Math.abs(this.x) > 110) arrancar(); else gsap.to(ticket, { x: 0, y: 0, rotation: 0, duration: 0.5, ease: 'elastic.out(1, .5)' }); },
});
arrastre.disable();

pos.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.prod) sumar(d.prod, Math.round(+d.precio * 100));
  else if (d.negocio) { $$('[data-negocio]', pos).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); $$('[data-productos]', pos).forEach((x) => (x.hidden = x.dataset.productos !== d.negocio)); if (!reduce) gsap.from(`[data-productos="${d.negocio}"] .tecla`, { y: -12, opacity: 0, duration: 0.25, stagger: 0.03, clearProps: 'all' }); }
  else if (d.quitar) { if (cobrada) return; const l = venta.get(d.quitar); l.n -= 1; if (!l.n) venta.delete(d.quitar); recibido = 0; pintar(); imprime(-12); }
  else if (d.doc) { if (cobrada) return; doc = d.doc; $$('[data-doc]', pos).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); pintar(); }
  else if (d.billete && venta.size) { recibido += +d.billete * 100; pintar(); }
  else if ('exacto' in d && venta.size) { recibido = total(); pintar(); }
  else if ('cobrar' in d || ((d.billete || 'exacto' in d) && !venta.size)) cobrar();
  else if ('limpiar' in d) nueva();
  else if ('arrancar' in d) arrancar();
});
const campo = $('input', D('otro'));
campo.addEventListener('input', () => (campo.value = campo.value.replace(/[^\d.]/g, '').replace(/(\..*)\./g, '$1').replace(/(\.\d\d)\d+$/, '$1')));
const otro = (n) => { if (n > 0) sumar(`Varios ${num(n)}`, Math.round(n * 100)); };
D('otro').addEventListener('submit', (e) => { e.preventDefault(); otro(parseFloat(campo.value) || 0); campo.value = ''; });

pintar();
const llega = parseFloat(new URLSearchParams(location.search).get('monto'));
if (llega > 0 && llega < 1e7) otro(llega);
else if (!reduce) gsap.from(ticket, { y: 300, duration: 0.9, ease: 'steps(14)' });
