// @ts-nocheck
import gsap from 'gsap';
import { estaciones, origenes, destinos } from '../datos/red.js';
import { linea } from '../datos/lineas.js';
import { declaracion, sumarHabiles } from '../datos/fechas.js';
import { cap, fLong, today } from '../datos/sunat.js';
import { $, reduce } from './util.js';
import { buscarRuta, crearPlano } from './plano.js';

const caja = $('[data-plan]');
const plano = crearPlano($('[data-plano]', caja));
const lista = $('[data-paradas]');
const val = (n) => $(`[name=${n}]:checked`, caja)?.value;
const url = new URLSearchParams(location.search);
for (const n of ['de', 'a', 'dig']) {
  const r = url.get(n) && $(`[name=${n}][value="${CSS.escape(url.get(n))}"]`, caja);
  if (r) r.checked = true;
}

const letra = (l) => `<span class="letra${l === 'D' ? ' osc' : ''}" style="--c:${linea(l).color}">${l}</span>`;
const trazar = () => {
  const o = origenes.find((x) => x.id === val('de'));
  const d = destinos.find((x) => x.id === val('a'));
  const dig = val('dig');
  $('[data-ruc]', caja).hidden = o.id === 'abrir';
   
  const r = o.e === 'tipo' || o.e === 'ruc' ? [...buscarRuta(o.e, 'comprobantes'), ...buscarRuta('comprobantes', d.e)] : buscarRuta(o.e, d.e);
  const ids = [o.e, ...r.map((t) => t.b)];
  let f = today;
  let dias = 0;
  const pasos = ids.map((id, i) => {
    const e = estaciones[id];
    dias += e.dias;
    f = sumarHabiles(f, e.dias);
    return { id, e, f, entra: r[i - 1]?.l, sale: r[i]?.l };
  });
  const cambia = (p) => p.entra && p.sale && p.entra !== p.sale;
  const cambios = pasos.filter(cambia).length;
  const dec = dig !== undefined && o.id !== 'abrir' ? declaracion(+dig) : null;
  $('[data-resumen]', caja).innerHTML = `<b>${dias} días hábiles</b> ${pasos.length} paradas, ${cambios === 0 ? 'sin trasbordos' : cambios === 1 ? '1 trasbordo' : cambios + ' trasbordos'}. Llegas hacia el ${fLong(f)}.`;
  $('[data-itin-t]').textContent = `${o.t}: ruta para ${d.t.toLowerCase()}`;
  lista.innerHTML = pasos.map((p) => {
    const l = p.sale ?? p.entra;
    return `<li style="--c:${linea(l).color}"><i></i><div><p class="it-f">${cap(fLong(p.f))}</p><h3>${p.e.n}</h3><p>${p.e.d}</p>${cambia(p) ? `<p class="it-c">${letra(p.entra)} Trasbordo a ${letra(p.sale)} ${linea(p.sale).n}</p>` : ''}${p.e.sunat && dec ? `<p class="it-s">Tu vencimiento: ${fLong(dec.fecha)}, periodo ${dec.mes}.</p>` : ''}</div></li>`;
  }).join('');
  const filas = [...lista.children];
  plano.recorrer(r, (i) => filas[i]?.classList.add('on'));
  history.replaceState(null, '', '?' + new URLSearchParams({ de: o.id, a: d.id, ...(dig !== undefined && { dig }) }));
  const en = $('[data-enviar]');
  en.href = en.getAttribute('href').split('?')[0] + '?' + new URLSearchParams({ ruta: `${o.t}, ${d.t.toLowerCase()}`, linea: [...new Set(r.map((t) => t.l))].join('') });
};
let espera;
caja.addEventListener('change', (e) => {
  clearTimeout(espera);
  espera = setTimeout(trazar, 60);
  if (innerWidth <= 900 && e.target.name === 'a') setTimeout(() => $('.plan-m').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), 120);
});
$('[data-repetir]').addEventListener('click', trazar);
$('[data-imprimir]').addEventListener('click', () => print());
trazar();
if (!reduce) gsap.from('.ops label', { x: -30, opacity: 0, stagger: 0.04, duration: 0.4, clearProps: 'all' });
