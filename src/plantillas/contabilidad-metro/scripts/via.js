// @ts-nocheck
import gsap from 'gsap';
import { $, $$, reduce } from './util.js';

export function tenderVia(red) {
  const svg = $('[data-via-svg]', red);
  const [negra, amarilla] = $$('path.via-n, path.via-a', svg);
  const coches = $$('[data-coches] > g', svg);
  const marcas = $$('[data-via]', red);
  let tabla = [];
  let largo = 0;
  let y0 = 0;
  let y1 = 1;
  let paradas = [];
  const actual = { l: 0 };

  const medir = () => {
    const c = red.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${c.width} ${c.height}`);
    svg.style.height = c.height + 'px';
    const p = marcas.map((m) => { const r = m.getBoundingClientRect(); const s = m.closest('section, article, footer').getBoundingClientRect(); return { x: r.left + r.width / 2 - c.left, y: r.top + r.height / 2 - c.top, g: s.top - c.top }; });
    let d = `M${p[0].x} ${p[0].y}`;
    for (let i = 1; i < p.length; i++) {
      const a = p[i - 1];
      const b = p[i];
      const dx = b.x - a.x;
      if (Math.abs(dx) < 4) { d += `V${b.y}`; continue; }
      const r = Math.min(46, Math.abs(dx) / 2, (b.y - a.y) / 4);
      const g = Math.max(a.y + r + 4, Math.min(b.y - r - 4, b.g));
      const s = Math.sign(dx);
      d += `V${g - r}Q${a.x} ${g} ${a.x + s * r} ${g}H${b.x - s * r}Q${b.x} ${g} ${b.x} ${g + r}V${b.y}`;
    }
    negra.setAttribute('d', d);
    amarilla.setAttribute('d', d);
    largo = negra.getTotalLength();
     
    tabla = [];
    let w = 0;
    let ant = negra.getPointAtLength(0);
    for (let l = 0; l <= largo; l += 8) { const q = negra.getPointAtLength(l); w += Math.abs(q.y - ant.y) + Math.abs(q.x - ant.x) * 0.45; ant = q; tabla.push([w, l]); }
    paradas = p.map((q) => { let m = 1e9; let en = 0; for (let l = 0; l <= largo; l += 16) { const z = negra.getPointAtLength(l); const t = Math.hypot(z.x - q.x, z.y - q.y); if (t < m) { m = t; en = l; } } return en; });
    y0 = p[0].y + c.top + scrollY;
    y1 = p.at(-1).y + c.top + scrollY;
  };
  const meta = () => {
    const t = Math.max(0, Math.min(1, (scrollY + innerHeight * 0.55 - y0) / (Math.min(y1, document.documentElement.scrollHeight - innerHeight * 0.45) - y0)));
    const w = t * tabla.at(-1)[0];
    let a = 0;
    let b = tabla.length - 1;
    while (a < b) { const m = (a + b) >> 1; if (tabla[m][0] < w) a = m + 1; else b = m; }
    return tabla[a][1];
  };
  const poner = (l) => {
    coches.forEach((g, i) => {
      const k = Math.max(38, Math.min(largo, l + 100 - i * 73));
      const p = negra.getPointAtLength(k - 30);
      const q = negra.getPointAtLength(Math.min(largo, k + 30));
      g.setAttribute('transform', `translate(${(p.x + q.x) / 2} ${(p.y + q.y) / 2}) rotate(${(Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI})`);
    });
    marcas.forEach((m, i) => m.classList.toggle('paso', l + 100 >= paradas[i]));
  };
  medir();
  actual.l = meta();
  poner(actual.l);
  svg.classList.add('lista');
  if (reduce) { marcas.forEach((m) => m.classList.add('paso')); }
  else gsap.ticker.add(() => { const m = meta(); if (Math.abs(m - actual.l) < 0.5) return; actual.l += (m - actual.l) * 0.14; poner(actual.l); });
  let t;
  new ResizeObserver(() => { clearTimeout(t); t = setTimeout(() => { medir(); actual.l = meta(); poner(actual.l); }, 120); }).observe(red);
}
