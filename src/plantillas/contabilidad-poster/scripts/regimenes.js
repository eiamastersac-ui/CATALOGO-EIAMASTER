// @ts-nocheck
 
import gsap from 'gsap';
import { $, $$, reduce, soles } from './util.js';
import { compara, regimenes } from '../datos/regimenes.js';
const sec = $('[data-reg]'), f = $('[data-datos]'), vn = $('[data-vn]'), vr = $('[data-vr]'), mg = $('[data-mg]');
const MIN = 24000, MAX = 12000000;
const aV = (p) => { const v = MIN * (MAX / MIN) ** (p / 1000), r = v < 200000 ? 1000 : v < 1e6 ? 5000 : 50000; return Math.round(v / r) * r; };
const aP = (v) => 1000 * Math.log(Math.max(MIN, Math.min(MAX, v)) / MIN) / Math.log(MAX / MIN);
$('[data-marcas]').innerHTML = [[96000, '96 mil'], [525000, '525 mil'], [9350000, '9.35 mill.']].map(([v, t]) => `<span style="left:${aP(v) / 10}%">${t}</span>`).join('');
let ventas = 84000;
const pinta = (anima = true) => {
  const e = f.elements, d = { ventas, margen: +mg.value, actividad: e.act.value, empresa: e.per.value === 'e', factura: e.fac.value === 's' };
  const rs = compara(d), ok = rs.filter((r) => !r.motivos.length), max = Math.max(...ok.map((r) => r.renta), 1), min = ok.reduce((a, b) => (b.renta < a.renta ? b : a));
  $('[data-mgt]').textContent = `S/ ${mg.value}`;
  [vr, mg].forEach((x) => x.style.setProperty('--v', `${(x.value - x.min) / (x.max - x.min) * 100}%`));
  rs.forEach((r) => {
    const c = $(`[data-r="${r.id}"]`), va = !r.motivos.length;
    c.classList.toggle('no', !va); c.classList.toggle('menor', r.id === min.id);
    $('[data-m]', c).textContent = va ? (r.id === min.id ? 'La menor renta con estos datos' : '') : r.motivos.join(' ');
    $('[data-s]', c).textContent = va ? soles(r.renta) : 'No calza'; c.querySelector('.rg-s span').hidden = !va;
    const h = va ? `${Math.max(5, r.renta / max * 100)}%` : '100%', g = va ? 1 : 0.62;
    if (anima && !reduce) { gsap.to($('[data-b]', c), { height: h, duration: 0.6, ease: 'expo.out', overwrite: true }); gsap.to(c, { flexGrow: g, duration: 0.6, ease: 'expo.out', overwrite: true }); }
    else { gsap.set($('[data-b]', c), { height: h }); gsap.set(c, { flexGrow: g }); }
  });
  $('[data-cifra]', sec)._cifra?.cambia(String(ok.length));
  const n = regimenes.find((r) => r.id === min.id).n;
  $('[data-res]').innerHTML = `${ok.length === 1 ? 'Solo uno de los 4 te acepta' : `${ok.length} de 4 te aceptan`}. Pagarías menos renta en el <b>${n}</b>: ${soles(min.renta)} al año.${d.actividad === 'consultoria' && !d.empresa ? ' Si emites recibos por honorarios, tributas en cuarta categoría y no necesitas régimen.' : ''}`;
};
const muestra = () => { vn.value = Math.round(ventas).toLocaleString('en-US'); };
vr.addEventListener('input', () => { ventas = aV(+vr.value); muestra(); pinta(); });
vn.addEventListener('input', () => { const v = +vn.value.replace(/\D/g, ''); if (v > 0) { ventas = v; if (vn.selectionStart === vn.value.length) muestra(); vr.value = aP(v); pinta(); } });
vn.addEventListener('blur', muestra);
f.addEventListener('change', (e) => { if (e.target !== vn) pinta(); }); mg.addEventListener('input', () => pinta());
vr.value = aP(ventas); muestra(); pinta(false);
