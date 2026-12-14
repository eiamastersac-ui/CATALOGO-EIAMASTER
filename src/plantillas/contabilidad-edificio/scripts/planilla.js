// @ts-nocheck
 
import { gsap } from 'gsap';
import { RMV, costo, partes } from '../datos/planilla.js';
import { PARTES } from '../datos/partes.js';
import { $, $$, reduce } from './util.js';

const TOPE = 12;
const s0 = (n) => 'S/\u00a0' + Math.round(n).toLocaleString('en-US');
const raiz = $('[data-simulador]'), lista = $('[data-lista]');
const v = (k) => $(`[data-v="${k}"]`);
const arcos = Object.fromEntries($$('.rosca [data-parte]', raiz).map((c) => [c.dataset.parte, c]));
let equipo = [];
const ver = { sueldo: 0, af: 0, salud: 0, gra: 0, cts: 0 };

function dibujar() {
  const total = PARTES.reduce((a, { k }) => a + ver[k], 0);
  let van = 0;
  PARTES.forEach(({ k }) => {
    const p = total ? (ver[k] / total) * 100 : 0;
    arcos[k].setAttribute('stroke-dasharray', `${Math.max(0, p - 0.45)} 100`);
    arcos[k].setAttribute('stroke-dashoffset', -van);
    arcos[k].style.visibility = p > 0.46 ? 'visible' : 'hidden';
    van += p;
  });
  v('real').textContent = s0(total);
  v('real').classList.toggle('largo', total >= 10000);
}
function calcular() {
  const reg = $('input[name=reg]:checked', raiz).value, hay = equipo.length > 0;
  const c = equipo.map((t) => costo(t, reg)), p = partes(c);
  const total = Object.values(p).reduce((a, b) => a + b, 0);
  const gra = c.reduce((a, x) => a + x.grati, 0), cts = c.reduce((a, x) => a + x.cts, 0);
  const fijo = p.sueldo + p.af + p.salud;
  gsap.to(ver, { ...p, duration: reduce ? 0 : 0.7, ease: 'power3.out', overwrite: true, onUpdate: dibujar, onComplete: dibujar });
  v('sueldos').textContent = `${s0(p.sueldo)} en sueldos`;
  v('frase').textContent = !hay ? 'Agrega trabajadores para ver el reparto.' : reg === 'micro' ? 'En microempresa la ley no obliga a pagar gratificación ni CTS, por eso la diferencia es pequeña.' : `Por cada S/\u00a0100 de sueldo, pon S/\u00a0${Math.round((total / p.sueldo) * 100)} en tu presupuesto.`;
  PARTES.forEach(({ k }) => {
    v(`t-${k}`).textContent = s0(p[k]);
    v(`p-${k}`).textContent = total ? `${((p[k] / total) * 100).toFixed(1)} %` : '';
    $(`[data-f="${k}"]`, raiz).classList.toggle('cero', hay && p[k] === 0);
  });
  $('[data-n=salud]', raiz).textContent = reg === 'micro' ? 'SIS, S/ 15 por trabajador' : 'EsSalud, 9 %';
   
  const meses = Array.from({ length: 12 }, (_, i) => fijo + (i === 6 || i === 11 ? gra : 0) + (i === 4 || i === 10 ? cts : 0));
  const max = Math.max(...meses, 1);
  $$('[data-meses] li').forEach((li, i) => {
    li.style.setProperty('--r', hay ? Math.sqrt(meses[i] / max) : 0.1);
    li.classList.toggle('pico', hay && meses[i] > fijo + 1);
    $('b', li).textContent = hay ? s0(meses[i]) : '';
  });
  v('pico').textContent = !hay ? 'Agrega trabajadores para ver qué meses pesan más.' : reg === 'micro' ? `Todos los meses salen ${s0(fijo)}.` : `En un mes normal salen ${s0(fijo)}. En julio y en diciembre, ${s0(fijo + gra)}.`;
  $('[data-vacio]').hidden = hay;
  $('[data-tope]').textContent = equipo.length === TOPE ? 'Llegaste a 12 trabajadores. Para equipos más grandes lo calculamos contigo.' : '';
  $$('[data-rol]', raiz).forEach((b) => { b.disabled = equipo.length === TOPE; });
}
function fila(t) {
  const li = document.createElement('li');
  li.innerHTML = `<b>${t.rol}</b>
    <span class="paso"><button type="button" data-m="-100" aria-label="Bajar el sueldo de ${t.rol} en 100 soles">−</button><output>${s0(t.sueldo)}</output><button type="button" data-m="100" aria-label="Subir el sueldo de ${t.rol} en 100 soles">+</button></span>
    <label class="check"><input type="checkbox" ${t.hijos ? 'checked' : ''}/><span>Con hijos</span></label>
    <button class="saca" type="button" aria-label="Quitar a ${t.rol}"><svg viewBox="0 0 16 16" width="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m2 2 12 12M14 2 2 14"/></svg></button>`;
  li.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.m) { t.sueldo = Math.min(15000, Math.max(RMV, (b.dataset.m > 0 ? Math.floor(t.sueldo / 100) : Math.ceil(t.sueldo / 100)) * 100 + +b.dataset.m)); $('output', li).textContent = s0(t.sueldo); calcular(); } else quitar(t);
  });
  $('input', li).addEventListener('change', (e) => { t.hijos = e.target.checked; calcular(); });
  t.li = li;
  return li;
}
function agregar(rol, sueldo, hijos = false, ya = false) {
  if (equipo.length >= TOPE) return;
  const t = { rol, sueldo, hijos };
  equipo.push(t);
  lista.append(fila(t));
  if (!ya) {
    lista.scrollTo({ top: lista.scrollHeight, behavior: reduce ? 'auto' : 'smooth' });
    if (!reduce) gsap.from(t.li, { backgroundColor: '#ffd000', x: 30, opacity: 0, duration: 0.5, ease: 'power3.out', clearProps: 'all' });
  }
  calcular();
}
function quitar(t) {
  const foco = t.li.nextElementSibling ?? t.li.previousElementSibling;
  equipo = equipo.filter((x) => x !== t);
  t.li.remove();
  calcular();
  (foco ? $('.saca', foco) : $('[data-rol]', raiz)).focus({ preventScroll: true });
}
$$('[data-rol]', raiz).forEach((b) => b.addEventListener('click', () => agregar(b.dataset.rol, +b.dataset.sueldo)));
$$('input[name=reg]', raiz).forEach((r) => r.addEventListener('change', calcular));
 
agregar('Vendedor', 1300, false, true);
agregar('Asistente', 1600, true, true);
