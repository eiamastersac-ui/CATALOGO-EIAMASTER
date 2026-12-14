// @ts-nocheck
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { evalua, gastos, regimenes } from '../datos/gastos.js';
import { $, $$, reduce } from './util.js';
gsap.registerPlugin(Flip);
const raiz = $('[data-pizarra]'), cajon = $('[data-cajon]', raiz), tab = $('[data-tablero]', raiz), dice = $('[data-dice]', raiz);
const E = { si: 'sí', cond: 'con condición', no: 'no' };
const soles = (n) => 'S/ ' + n.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const variante = Object.fromEntries(gastos.map((g) => [g.id, 0]));
let regimen = 'general', elegido = 'laptop', z = 5;
const dato = (id) => gastos.find((g) => g.id === id), li = (id) => $(`[data-id="${id}"]`, raiz), pegados = () => $$(':scope > li', tab);
const ancho = () => innerWidth >= 1000;

function sellos(x, golpe) {
  const r = evalua(dato(x.dataset.id), variante[x.dataset.id], regimen), p = $('[data-sellos]', x);
  p.innerHTML = `<span class="s-${r.g}">Gasto: ${E[r.g]}</span><span class="s-${r.c}">Crédito: ${E[r.c]}</span>`;
  if (golpe && !reduce) gsap.from(p.children, { scale: 2.2, autoAlpha: 0, duration: 0.22, stagger: 0.13, delay: 0.18, ease: 'power3.in', clearProps: 'all' });
}
const va = { g: 0, c: 0, x: 0 };
function sumar() {
  const s = { g: 0, c: 0, x: 0 };
  pegados().forEach((x) => { const r = evalua(dato(x.dataset.id), variante[x.dataset.id], regimen); if (r.g === 'si') s.g += r.montoG; else if (r.g === 'cond') s.x += r.montoG; if (r.c === 'si') s.c += r.montoC; else if (r.c === 'cond') s.x += r.montoC; });
  const pon = () => { $('[data-sg]', raiz).textContent = soles(va.g); $('[data-sc]', raiz).textContent = soles(va.c); $('[data-sx]', raiz).textContent = soles(va.x); };
  if (reduce) { Object.assign(va, s); pon(); } else gsap.to(va, { ...s, duration: 0.45, overwrite: true, onUpdate: pon });
  $('[data-vacia]', raiz).hidden = !!pegados().length;
}
function explica(id) {
  elegido = id;
  const g = dato(id), r = evalua(g, variante[id], regimen);
  $$('.gasto', raiz).forEach((x) => x.classList.toggle('mira', x.dataset.id === id));
  $('[data-n]', dice).textContent = g.t;
  const foco = document.activeElement?.dataset?.k;
  $('[data-v]', dice).innerHTML = g.v.map((v, i) => `<button type="button" data-k="${i}" aria-pressed="${i === variante[id]}">${v.t}</button>`).join('');
  if (foco && g.v.length > 1) $(`[data-k="${variante[id]}"]`, dice)?.focus();
  for (const [s, e] of [['[data-dg]', r.g], ['[data-dc]', r.c]]) { const f = $(s, dice); f.className = `e-${e}`; $('dd', f).textContent = e === 'si' ? 'Sí' : e === 'no' ? 'No' : 'Con condición'; }
  $('[data-p]', dice).textContent = r.porque;
  $('[data-h]', dice).textContent = r.haz;
}
$('[data-v]', dice).addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (!b) return; variante[elegido] = +b.dataset.k; explica(elegido); const x = li(elegido); if (x.parentElement === tab) sellos(x, true); sumar(); });
$$('[data-reg]', raiz).forEach((b) => b.addEventListener('click', () => {
  regimen = b.dataset.reg;
  $$('[data-reg]', raiz).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  $('[data-regd]', raiz).textContent = regimenes.find((r) => r.id === regimen).d;
  pegados().forEach((x) => sellos(x, true)); sumar(); explica(elegido);
}));

const GIRO = [-4, 3, -2, 5, -5, 2, 4, -3, 3, -4];
function sitio() {
   
  for (let n = 0; n < 10; n++) {
    const x = [2, 21.500, 41, 60.500, 80][n % 5], y = n < 5 ? 2 : 52;
    if (!pegados().some((p) => Math.abs(parseFloat(p.style.left) - x) < 12 && Math.abs(parseFloat(p.style.top) - y) < 25)) return [x, y];
  }
  return [40, 26];
}
function pegar(x, pos, anima = true) {
  const e = anima && !reduce ? Flip.getState($$('.gasto', raiz)) : null;
  const [l, t] = pos ?? sitio();
  x.style.left = `${l}%`; x.style.top = `${t}%`; x.style.zIndex = String(++z);
  x.style.setProperty('--giro', `${GIRO[gastos.indexOf(dato(x.dataset.id))]}deg`);
  gsap.set(x, { clearProps: 'transform' });
  tab.append(x);
  $('[data-mover]', x).textContent = 'Quitar';
  if (e) Flip.from(e, { duration: 0.45, ease: 'power3.inOut' });
  sellos(x, anima); sumar(); explica(x.dataset.id);
}
function quitar(x, anima = true) {
  const e = anima && !reduce ? Flip.getState($$('.gasto', raiz)) : null;
  gsap.set(x, { clearProps: 'transform' });
  x.style.left = x.style.top = x.style.zIndex = '';
  const i = gastos.indexOf(dato(x.dataset.id));
  cajon.insertBefore(x, $$(':scope > li', cajon).find((o) => gastos.indexOf(dato(o.dataset.id)) > i) ?? null);
  $('[data-mover]', x).textContent = 'Pegar'; $('[data-sellos]', x).innerHTML = '';
  if (e) Flip.from(e, { duration: 0.4, ease: 'power3.inOut' });
  sumar();
}
$$('.gasto', raiz).forEach((x) => {
  $('[data-mover]', x).addEventListener('click', (e) => { if (x.parentElement === tab) quitar(x); else pegar(x); e.currentTarget.focus({ preventScroll: true }); });
  $('[data-ver]', x).addEventListener('click', () => { if (!x._fue) explica(x.dataset.id); });
   
  x.addEventListener('keydown', (e) => {
    const d = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] }[e.key];
    if (!d || x.parentElement !== tab || !ancho()) return;
    e.preventDefault();
    x.style.left = `${Math.max(0, Math.min(82, parseFloat(x.style.left) + d[0]))}%`; x.style.top = `${Math.max(0, Math.min(56, parseFloat(x.style.top) + d[1]))}%`;
  });
  $('.g-p', x).addEventListener('pointerdown', (e) => {
    if (e.button || !ancho() || (e.pointerType !== 'mouse' && x.parentElement !== tab)) return;
    e.preventDefault();
    const x0 = e.clientX, y0 = e.clientY; let movio = false; x._fue = false;
    const va2 = (ev) => {
      if (!movio) { if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 5) return; movio = x._fue = true;
         
        if (x.parentElement === cajon) { const q = x.getBoundingClientRect(); Object.assign(x.style, { position: 'fixed', left: `${q.left}px`, top: `${q.top}px`, width: `${q.width}px` }); }
        x.classList.add('alzado'); }
      gsap.set(x, { x: ev.clientX - x0, y: ev.clientY - y0 });
      const b = tab.getBoundingClientRect(); raiz.classList.toggle('encima', ev.clientX > b.left && ev.clientX < b.right && ev.clientY > b.top && ev.clientY < b.bottom);
    };
    const suelta = () => {
      removeEventListener('pointermove', va2); removeEventListener('pointerup', suelta); removeEventListener('pointercancel', suelta);
      raiz.classList.remove('encima'); x.classList.remove('alzado');
      if (!movio) return;
      const suelto = () => { x.style.position = x.style.width = ''; if (x.parentElement === cajon) x.style.left = x.style.top = ''; };
      setTimeout(() => { x._fue = false; }, 0);
      const r = x.getBoundingClientRect(), b = tab.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      if (cx > b.left && cx < b.right && cy > b.top && cy < b.bottom) {
        const era = x.parentElement === tab, w = 118; suelto();
        const l = ((cx - w / 2 - b.left) / b.width) * 100, t = ((cy - 82 - b.top) / b.height) * 100;
        gsap.set(x, { clearProps: 'transform' });
        pegar(x, [Math.max(0, Math.min(82, l)), Math.max(0, Math.min(56, t))], false);
        if (!era) sellos(x, true);
        if (!reduce) gsap.from(x, { scale: 1.12, duration: 0.2, ease: 'power3.in', clearProps: 'transform' });
      } else if (x.parentElement === tab) quitar(x);
      else gsap.to(x, { x: 0, y: 0, duration: reduce ? 0 : 0.3, ease: 'power3.out', clearProps: 'transform', onComplete: suelto });
    };
    addEventListener('pointermove', va2); addEventListener('pointerup', suelta); addEventListener('pointercancel', suelta);
  });
});
$('[data-todos]', raiz).addEventListener('click', () => {
  const t = $$('.gasto', raiz), e = reduce ? null : Flip.getState(t);
  t.forEach((x) => quitar(x, false));
  gastos.forEach((g) => pegar(li(g.id), null, false));
  if (e) Flip.from(e, { duration: 0.6, ease: 'power3.inOut', stagger: 0.03 });
});
$('[data-limpia]', raiz).addEventListener('click', () => {
  const e = reduce ? null : Flip.getState($$('.gasto', raiz));
  pegados().forEach((x) => quitar(x, false));
  if (e) Flip.from(e, { duration: 0.5, ease: 'power3.inOut' });
});
raiz.classList.add('lista');
['luz', 'mercado', 'laptop'].forEach((id) => pegar(li(id), null, false));
