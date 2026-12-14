// @ts-nocheck
import gsap from 'gsap';
import { estaciones, trazos } from '../datos/red.js';
import { linea } from '../datos/lineas.js';
import { $, $$, reduce } from './util.js';

const NS = 'http://www.w3.org/2000/svg';
const pt = (p) => (typeof p === 'string' ? [estaciones[p].x, estaciones[p].y] : p);

const tramos = [];
for (const [l, t] of Object.entries(trazos)) {
  let desde = null;
  let pts = [];
  for (const p of t) {
    pts.push(pt(p));
    if (typeof p !== 'string') continue;
    if (desde) tramos.push({ l, a: desde, b: p, pts });
    desde = p;
    pts = [pt(p)];
  }
}
 
export function buscarRuta(a, b) {
  const cola = [{ e: a, r: [], cambios: 0 }];
  const mejor = new Map();
  let sol = null;
  while (cola.length) {
    const n = cola.shift();
    if (sol && n.r.length > sol.r.length) break;
    if (n.e === b) { if (!sol || n.cambios < sol.cambios) sol = n; continue; }
    for (const t of tramos.filter((x) => x.a === n.e)) {
      const cambios = n.cambios + (n.r.length && n.r.at(-1).l !== t.l ? 1 : 0);
      const k = t.b + t.l;
      const costo = (n.r.length + 1) * 10 + cambios;
      if (mejor.has(k) && mejor.get(k) < costo) continue;
      mejor.set(k, costo);
      cola.push({ e: t.b, r: [...n.r, t], cambios });
    }
  }
  return sol?.r ?? [];
}

export function crearPlano(caja) {
  const svg = $('svg', caja);
  const capa = $('[data-trazo]', svg);
  const tren = $('[data-tren]', svg);
  let tl;
  const seguir = (x) => { if (caja.scrollWidth > caja.clientWidth + 4) caja.scrollLeft = (x / 1200) * caja.scrollWidth - caja.clientWidth / 2; };
  const limpiar = () => { tl?.kill(); capa.replaceChildren(); svg.classList.remove('activo', 'con-ruta'); $$('.on, .meta', svg).forEach((x) => x.classList.remove('on', 'meta')); tren.style.opacity = 0; };
   
  const recorrer = (lista, alLlegar = () => {}) => {
    limpiar();
    svg.classList.add('activo', 'con-ruta');
    const est = (id) => $(`[data-e="${id}"]`, svg);
    est(lista[0].a).classList.add('on');
    alLlegar(0);
    tl = gsap.timeline();
    tren.style.opacity = 1;
    lista.forEach((t, i) => {
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', t.pts.map((q, j) => (j ? 'L' : 'M') + q.join(' ')).join(''));
      p.setAttribute('class', 'trazo');
      p.style.setProperty('--c', linea(t.l).color);
      capa.append(p);
      const n = p.getTotalLength();
      gsap.set(p, { strokeDasharray: n + 1, strokeDashoffset: reduce ? 0 : n + 1 });
      const poner = (k) => {
        const a = p.getPointAtLength(Math.max(0, k - 2));
        const b = p.getPointAtLength(Math.min(n, k + 2));
        const g = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
        tren.setAttribute('transform', `translate(${b.x} ${b.y}) rotate(${g})`);
        seguir(b.x);
      };
      const llega = () => { est(t.b).classList.add('on'); if (i === lista.length - 1) est(t.b).classList.add('meta'); alLlegar(i + 1); };
      if (reduce) { poner(n); llega(); return; }
      const v = { k: 0 };
      tl.to(v, { k: n, duration: Math.max(0.35, n / 420), ease: 'power1.inOut', onStart: () => gsap.set(tren, { '--c': linea(t.l).color }), onUpdate: () => { p.style.strokeDashoffset = n + 1 - v.k; poner(v.k); }, onComplete: llega });
    });
    return tl;
  };
  const verLinea = (l) => recorrer(tramos.filter((t) => t.l === l));
  tren.style.opacity = 0;
  return { recorrer, verLinea, limpiar };
}
