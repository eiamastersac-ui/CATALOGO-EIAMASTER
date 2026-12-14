// @ts-nocheck
 
import gsap from 'gsap';
import { $, $$, reduce, soles } from './util.js';
import { calcula } from '../datos/mes.js';
const sec = $('[data-calc]'), doc = sec.parentElement;
const f = $$('[data-f]', sec), x = Object.fromEntries($$('[data-x]', sec).map((i) => [i.dataset.x, i]));
const ini = Object.fromEntries(f.map((i) => [i.dataset.f, +i.defaultValue])), val = { ...ini };
const ver = {};
const pinta = () => {
  const r = calcula({ ...val, regimen: $('[name=reg]:checked', sec).value, laboral: $('[name=lab]:checked', sec).value });
  const meta = { ...val, ...r, beneficios: r.cargas - r.essalud };
  f.forEach((i) => { i.style.setProperty('--p', `${Math.min(100, (val[i.dataset.f] / i.max) * 100)}%`); i.setAttribute('aria-valuetext', soles(val[i.dataset.f])); });
  $('[data-n="queda"]', doc).textContent = r.queda < 0 ? 'Te falta para cubrir el mes' : 'Resultado estimado, antes de renta';
  $('[data-n="igv"]', doc).textContent = r.igv < 0 ? 'a tu favor' : 'por pagar';
  $('[data-n="renta"]', doc).textContent = +r.tasa.toFixed(1);
  const tope = Math.max(val.ventas, val.compras, val.planilla, val.otros, r.cargas, 1);
  const dibuja = () => {
    $$('[data-o]', doc).forEach((o) => { o.textContent = soles(Math.abs(ver[o.dataset.o])); });
    $$('[data-b]', sec).forEach((b) => { const n = ver[b.dataset.b]; $('b', b).textContent = soles(n); b.style.setProperty('--h', Math.max(0, n) / tope); });
  };
  const quiero = Object.fromEntries(['ventas', 'compras', 'planilla', 'otros', 'cargas', 'queda', 'igv', 'essalud', 'renta', 'beneficios'].map((k) => [k, meta[k]]));
  Object.keys(quiero).forEach((k) => { ver[k] ??= 0; });
  if (reduce) { Object.assign(ver, quiero); dibuja(); } else gsap.to(ver, { ...quiero, duration: 0.45, ease: 'power3.out', overwrite: true, onUpdate: dibuja });
};
const pon = (k, v, texto = true) => { val[k] = v; f.find((i) => i.dataset.f === k).value = v; if (texto) x[k].value = v.toLocaleString('en-US'); };
f.forEach((i) => i.addEventListener('input', () => { pon(i.dataset.f, +i.value); pinta(); }));
Object.entries(x).forEach(([k, i]) => {
  i.addEventListener('input', () => { pon(k, Math.min(9999999, +i.value.replace(/\D/g, '') || 0), false); pinta(); });
  i.addEventListener('blur', () => { i.value = val[k].toLocaleString('en-US'); });
});
$$('input[type=radio]', sec).forEach((r) => r.addEventListener('change', pinta));
$('[data-cero]', sec).addEventListener('click', () => { Object.entries(ini).forEach(([k, v]) => pon(k, v)); $('[value=rmt]', sec).checked = $('[value=pequena]', sec).checked = true; pinta(); });
pinta();
