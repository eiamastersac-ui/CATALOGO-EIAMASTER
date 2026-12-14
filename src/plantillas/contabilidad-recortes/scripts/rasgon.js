// @ts-nocheck
 
import { gsap } from 'gsap';
import { $, $$, reduce } from './util.js';
const raiz = $('[data-rasgon]'), esc = $('[data-escena]', raiz), rango = $('[data-rango]', raiz), orilla = $('[data-orilla] path', raiz), manija = $('[data-manija]', raiz);
const N = 26, d1 = [], d2 = [];
let s = 77; const azar = () => (s = (s * 16807) % 2147483647) / 2147483647;
for (let i = 0; i <= N; i++) { d1.push(azar() * 26 - 13 + Math.sin(i / 3) * 12); d2.push(5 + azar() * 13); }
const est = { v: 62 };
function pinta() {
  const W = esc.clientWidth, H = esc.clientHeight, x = (est.v / 100) * W, incl = 34;
  const px = (i) => x + d1[i] + incl * (0.5 - i / N), y = (i) => (i / N) * H;
  const borde = d1.map((_, i) => `${px(i).toFixed(1)}px ${y(i).toFixed(1)}px`);
  $$('.ra-a', esc).forEach((a) => { a.style.clipPath = `polygon(0 0,${borde.join(',')},0 100%)`; });
  orilla.setAttribute('d', `M${d1.map((_, i) => `${px(i).toFixed(1)} ${y(i).toFixed(1)}`).join('L')}L${d1.map((_, k) => { const i = N - k; return `${(px(i) + d2[i]).toFixed(1)} ${y(i).toFixed(1)}`; }).join('L')}Z`);
  manija.style.left = `${est.v}%`;
}
const ir = (v, t = 0.7) => { rango.value = v; if (reduce) { est.v = v; pinta(); } else gsap.to(est, { v, duration: t, ease: 'power3.inOut', overwrite: true, onUpdate: pinta }); };
rango.addEventListener('input', () => { gsap.killTweensOf(est); est.v = +rango.value; pinta(); });
$$('[data-a]', raiz).forEach((b) => b.addEventListener('click', () => ir(+b.dataset.a)));
$$('[data-caso]', raiz).forEach((b, i) => b.addEventListener('click', () => {
  $$('[data-caso]', raiz).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  $$('[data-c]', esc).forEach((x, k) => { x.hidden = k !== i; });
  $$('[data-t]').forEach((x, k) => { x.hidden = k !== i; });
  est.v = 100; pinta(); ir(50, 0.9);
  document.dispatchEvent(new Event('cr-videos'));
}));
new ResizeObserver(pinta).observe(esc);
pinta();
if (!reduce) { est.v = 100; pinta(); setTimeout(() => ir(55, 1.1), 600); }
