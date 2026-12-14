// @ts-nocheck
import gsap from 'gsap';
import { $, $$, reduce, soles } from './util.js';
 
export function igvVivo(caja) {
  const campo = $('[data-monto]', caja);
  let modo = 'con';
  let nuevo = true;
  const ver = { base: 0, igv: 0, total: 0 };
  const r = (n) => Math.round(n * 100) / 100;
  const poner = (o) => $$('[data-r]', caja).forEach((d) => (d.textContent = soles(o[d.dataset.r])));
  const calcular = () => {
    const n = Math.min(99999999, parseFloat(campo.value) || 0);
    const total = modo === 'con' ? r(n) : r(n * 1.18);
    const base = modo === 'con' ? r(n / 1.18) : r(n);
    const fin = { base, igv: r(total - base), total };
    if (reduce) poner(fin);
    else gsap.to(ver, { ...fin, duration: 0.35, ease: 'power2.out', overwrite: true, onUpdate: () => poner(ver), onComplete: () => poner(fin) });
    $('[data-barra-base]', caja).style.flexGrow = n ? 100 : 1;
    $('[data-barra-igv]', caja).style.flexGrow = n ? 18 : 0.18;
    const a = $('[data-a-caja]', caja);
    a.href = a.getAttribute('href').split('?')[0] + (total ? '?monto=' + total.toFixed(2) : '');
  };
  const tecla = (t) => {
    if (t === 'cero') { campo.value = '0'; nuevo = true; }
    else if (t === 'borra') { campo.value = campo.value.slice(0, -1) || '0'; nuevo = false; }
    else {
      let v = nuevo || campo.value === '0' ? '' : campo.value;
      nuevo = false;
      if ((t === '.' && v.includes('.')) || /\.\d\d$/.test(v)) return;
      v += t;
      if (v === '.') v = '0.';
      if (v === '00') v = '0';
      campo.value = v.replace(/(\.\d\d)\d+$/, '$1').slice(0, 11);
    }
    calcular();
  };
  caja.addEventListener('click', (e) => {
    const t = e.target.closest('[data-t]');
    if (t) return tecla(t.dataset.t);
    const m = e.target.closest('[data-modo]');
    if (!m) return;
    modo = m.dataset.modo;
    $$('[data-modo]', caja).forEach((x) => x.setAttribute('aria-pressed', String(x === m)));
    calcular();
  });
  campo.addEventListener('focus', () => campo.select());
  campo.addEventListener('input', () => {
    campo.value = campo.value.replace(/[^\d.]/g, '').replace(/(\..*)\./g, '$1').replace(/(\.\d\d)\d+$/, '$1');
    nuevo = false;
    calcular();
  });
  calcular();
}
