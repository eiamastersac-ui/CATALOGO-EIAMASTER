// @ts-nocheck
 
import gsap from 'gsap';
import { $, $$, reduce, soles } from './util.js';
import { calcula } from '../datos/mes.js';
const sec = $('[data-mes]'), f = $$('[data-f]', sec), cifra = $('[data-o="queda"]', sec), igvN = $('[data-o="igv"]', sec);
const ver = { queda: 0, igv: 0 };
const pinta = (anima = true) => {
  const v = Object.fromEntries(f.map((i) => [i.dataset.f, +i.value])), r = calcula(v);
  f.forEach((i) => { const t = soles(+i.value); $(`[data-v="${i.dataset.f}"]`, sec).textContent = t; i.setAttribute('aria-valuetext', t); i.style.setProperty('--p', `${(i.value / i.max) * 100}%`); });
  const tot = Math.max(v.ventas, v.compras + v.planilla + r.cargas, 1);
  [['compras', v.compras], ['planilla', v.planilla], ['cargas', r.cargas], ['queda', r.queda]].forEach(([k, n]) => { const b = $(`[data-b="${k}"]`, sec), p = (Math.max(0, n) / tot) * 100; b.style.setProperty('--p', `${p}%`); b.classList.toggle('fino', p * innerWidth / 100 < 110); });
  $('h2', sec).textContent = r.queda < 0 ? 'Con esos montos, te falta' : 'De lo que vendes, te queda';
  $('[data-igv-t]', sec).textContent = r.igv < 0 ? 'IGV a tu favor para el próximo mes' : 'IGV que pagarías este mes';
  const pon = () => { cifra.textContent = soles(Math.abs(ver.queda)); igvN.textContent = soles(Math.abs(ver.igv)); };
  if (reduce || !anima) { Object.assign(ver, { queda: r.queda, igv: r.igv }); pon(); } else gsap.to(ver, { queda: r.queda, igv: r.igv, duration: 0.35, ease: 'power2.out', overwrite: true, onUpdate: pon });
};
f.forEach((i) => i.addEventListener('input', () => pinta()));
pinta(false); addEventListener('resize', () => pinta(false));
if (!reduce) {
  const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { o.disconnect(); gsap.from($$('.franja i', sec), { scaleX: 0, transformOrigin: 'left', duration: 0.9, stagger: 0.12, ease: 'expo.out', clearProps: 'transform' }); } }, { threshold: 0.3 });
  o.observe($('.franja', sec));
}
