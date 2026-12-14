// @ts-nocheck

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, reduce } from './util.js';
gsap.registerPlugin(ScrollTrigger);
const peli = $('[data-peli]'), sala = $('.sala', peli), caps = $$('.cap', peli), botones = $$('[data-salta]', peli), cabezal = $('.cabezal', peli);
const N = caps.length, tiraO = $('.tira ol', peli);

function cajas() {
  const W = sala.clientWidth, H = sala.clientHeight, tira = $('.tira', sala).offsetHeight;
  const centro = (w, h, y) => ({ w, h, x: (W - w) / 2, y });
  if (W < 820) {
    const y0 = 172, libre = H - tira - y0 - 130;
     
    const medio = (w, h) => centro(w, h, y0 + Math.max(0, (libre - h) * 0.42));
    const h1 = Math.min(W * 1.06, libre), h3 = libre;
    return [medio(W * 0.94, h1 * 0.86), medio(W, W * 0.7), centro(Math.min(h3 * 0.5625, W * 0.84), h3, y0), medio(W, W * 0.6), { w: W, h: H - tira, x: 0, y: 0 }];
  }
  const top = 92, libre = H - top - tira - 24, b = parseFloat(getComputedStyle($('.cap-t', sala)).left) || 60;
  const h1 = Math.min(libre, (W * 0.54) / 1.333), w2 = Math.min(W * 0.6, libre * 1.85), h3 = libre, w4 = Math.min(W * 0.66, (libre - W * 0.11) * 2.39);
  return [
    { w: h1 * 1.333, h: h1, x: W - b - h1 * 1.333, y: top },
    { w: w2, h: w2 / 1.85, x: b, y: top },
    { w: h3 * 0.72, h: h3, x: W - b - h3 * 0.72, y: top },
    { w: w4, h: w4 / 2.39, x: W - b - w4, y: top + libre - w4 / 2.39 },
    { w: W, h: H - tira, x: 0, y: 0 },
  ];
}
let activo = -1, plano = '';
function cortar(i, t) {
   
  const toma = t < 0.42 ? 0 : t < 0.66 ? 1 : 2, sub = t < 0.5 ? 0 : 1, clave = `${i}-${toma}-${sub}`;
  if (clave === plano) return;
  plano = clave;
  if (i !== activo) {
    activo = i;
    caps.forEach((c, k) => c.classList.toggle('es', k === i));
    botones.forEach((b, k) => (k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
     
    [i, i + 1].forEach((k) => caps[k] && $$('video', caps[k]).forEach((v) => { v.preload = 'auto'; }));
  }
  caps.forEach((c, k) => $$('video', c).forEach((v, n) => {
    const si = k === i && n === toma;
    v.classList.toggle('es', si || (k !== i && n === 0));
    v.toggleAttribute('data-apagado', !si);
  }));
  $$('.sub', caps[i]).forEach((s, n) => s.classList.toggle('es', n === sub));
  document.dispatchEvent(new Event('cf-videos'));
}
if (reduce) {
  $$('video', peli).forEach((v, k) => k % 3 === 0 && v.removeAttribute('data-apagado'));
  botones.forEach((b, i) => b.addEventListener('click', () => caps[i].scrollIntoView()));
} else {
  peli.classList.add('cine');
  const est = { p: 0 };
  let cj = cajas();
  const mezcla = (a, b, t) => ['w', 'h', 'x', 'y'].forEach((k) => sala.style.setProperty('--' + k, (a[k] + (b[k] - a[k]) * t).toFixed(1) + 'px'));
  const facil = gsap.parseEase('power2.inOut');
  const pintar = () => {
    const q = Math.min(est.p * N, N - 0.0001), i = Math.floor(q), t = q - i;
     
    const ini = t < 0.16 && i ? { a: i - 1, b: i, t: 0.5 + t / 0.32 } : t > 0.84 && i < N - 1 ? { a: i, b: i + 1, t: (t - 0.84) / 0.32 } : { a: i, b: i, t: 0 };
    mezcla(cj[ini.a], cj[ini.b], facil(ini.t));
    sala.style.setProperty('--t', t.toFixed(3));
    cabezal.style.setProperty('--va', `${(q / N) * tiraO.offsetWidth}px`);
    cortar(i, t);
  };
  const st = ScrollTrigger.create({ trigger: peli, start: 'top top', end: 'bottom bottom', onUpdate: (s) => { gsap.to(est, { p: s.progress, duration: 0.35, ease: 'power2.out', overwrite: true, onUpdate: pintar }); }, onRefresh: (s) => { cj = cajas(); est.p = s.progress; pintar(); } });
  botones.forEach((b, i) => b.addEventListener('click', () => scrollTo({ top: st.start + ((i + 0.3) / N) * (st.end - st.start), behavior: 'smooth' })));
  pintar();
}
