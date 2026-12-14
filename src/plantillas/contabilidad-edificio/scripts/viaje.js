// @ts-nocheck

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, reduce } from './util.js';
gsap.registerPlugin(ScrollTrigger);

const raiz = $('[data-viaje]'), todo = raiz.closest('.tpl-contabilidad-edificio'), vence = $('[data-vence]'), esc = $('.escena', raiz);
const ANCHO = [
  { disco: [0.62, 0.7, 0.5] },
  { disco: [0.385, 0.51, 0.41], cifra: [0.15, 0.54] },
  { disco: [0.18, 0.56, 0.58], cifra: [0.475, 0.54] },
  { disco: [0.6, 0.9, 2.2], cifra: [0.14, 0.54], ventana: [0.62, 1.0, 0.47] },
  { disco: [0.655, 0.5, 0.45], cifra: [0.43, 0.54] },
  { disco: [0.4, 1.0, 0.66], cifra: [0.12, 0.54] },
  { disco: [0.4, 1.0, 2.7] },
];
const ALTO = [
  { disco: [0.54, 0.74, 0.5] },
  { disco: [0.64, 0.275, 0.34], cifra: [0.24, 0.275] },
  { disco: [0.24, 0.29, 0.46], cifra: [0.72, 0.275] },
  { disco: [0.66, 0.28, 2.9], cifra: [0.24, 0.275], ventana: [0.67, 0.275, 0.31] },
  { disco: [0.66, 0.26, 0.46], cifra: [0.25, 0.275] },
  { disco: [0.5, 0.93, 0.6], cifra: [0.87, 0.2] },
  { disco: [0.5, 0.93, 3.2] },
];
const N = 6, QUIETO = 0.42;  
const suave = (x) => { const t = Math.min(1, Math.max(0, x)); return t * t * t * (t * (t * 6 - 15) + 10); };
const mix = (a, b, t) => a + (b - a) * t;
 
let lleno = false;
const tinte = () => {
  const a = raiz.getBoundingClientRect(), b = vence.getBoundingClientRect();
  todo.classList.toggle('en-amarillo', (lleno && a.bottom > 76) || (b.top <= 76 && b.bottom > 76));
};
addEventListener('scroll', tinte, { passive: true });

if (!reduce) {
  raiz.classList.add('viva');
  const nivel = $$('.nivel', raiz), enlaces = $$('[data-ir]', raiz), porta = $('.porta', raiz);
  const palabra = $('[data-palabra]', raiz);
   
  const texto = palabra.textContent;
  palabra.innerHTML = `<span class="oculto">${texto}</span>` + [...texto].map((l) => `<i aria-hidden="true">${l}</i>`).join('');
  const letras = $$('i', palabra);
  const est = { u: 0, entra: 0 };
  let W = 0, H = 0, T = ANCHO, unidad = 0, activo = -1;
  const discoEl = $('.disco', raiz), discoEs = $('.espejo', discoEl);

  const medir = () => {
    W = esc.clientWidth; H = esc.clientHeight; T = W < 820 || W / H < 10 / 11 ? ALTO : ANCHO;
    unidad = T === ALTO ? Math.min(W, H * 0.53) : H;
    const f = T === ALTO ? Math.min(H * 0.6, W * 1.18) : Math.min(H * 1.14, W * 0.62);
    esc.style.setProperty('--f', `${f}px`); esc.style.setProperty('--W', `${W}px`); esc.style.setProperty('--H', `${H}px`);
    pintar();
  };
  const geo = (x, y, r) => ({ left: `${x - r}px`, top: `${y - r}px`, width: `${r * 2}px`, height: `${r * 2}px` });
  const espejo = (el, x, y, r) => { el.style.transform = `translate(${r - x}px, ${r - y}px)`; };

  function pintar() {
    const u = Math.min(N - 0.0001, est.u), i = Math.floor(u), e = suave((u - i - QUIETO) / (1 - QUIETO)), p = i + e;
    const a = T[i].disco, b = T[i + 1].disco;
     
    const x = mix(a[0], b[0], e) * W, y = mix(a[1], b[1], e) * H;
    const r = Math.exp(mix(Math.log(a[2]), Math.log(b[2]), e)) * unidad * mix(0.02, 1, est.entra);
    Object.assign(discoEl.style, geo(x, y, r)); espejo(discoEs, x, y, r);
    for (let k = 1; k <= 5; k++) {
      const c = T[k].cifra, n = 6 - k, el = nivel[k - 1], v = $('.ventana', el);
      esc.style.setProperty(`--x${n}`, `${c[0] * W}px`);
      esc.style.setProperty(`--y${n}`, `${c[1] * H + (k - p) * H * 1.12}px`);
      if (v) {
        const q = T[k].ventana, op = suave(1.35 - Math.abs(p - k) * 2.1);
        const [vx, vy, vr] = q ? [q[0] * W, q[1] * H, q[2] * unidad * op] : [x, y, r];
         
        if (v.hasAttribute('data-apagado') !== op <= 0.004) { v.toggleAttribute('data-apagado', op <= 0.004); document.dispatchEvent(new Event('pe-videos')); }
        v.style.visibility = op > 0.004 ? 'visible' : 'hidden';
        v.style.opacity = q ? 1 : op;
        if (op > 0.004) { Object.assign(v.style, geo(vx, vy, Math.max(1, vr))); espejo($('.espejo', v), vx, vy, vr); }
      }
      el.classList.toggle('es', Math.abs(p - k) < 0.2);
    }
    letras.forEach((l, j) => { l.style.transform = `translateY(${-p * H * (0.75 + ((j * 7) % 5) * 0.16)}px)`; });
    porta.classList.toggle('fuera', p > 0.22);
    porta.style.visibility = p > 0.98 ? 'hidden' : 'visible';
    $('.r-portada', raiz).style.transform = `translate(-50%, ${suave(p * 1.3) * 108}%)`;
    $('.r-senora', raiz).style.transform = `translate(-50%, ${suave(Math.abs(p - 5) * 1.5) * 108}%)`;
    const n = p < 0.5 ? 0 : Math.min(5, Math.round(p));
    if (n !== activo) { activo = n; enlaces.forEach((l, j) => { if (j + 1 === n) l.setAttribute('aria-current', 'step'); else l.removeAttribute('aria-current'); }); }
    raiz.classList.toggle('sale', p > 5.35);
    lleno = Math.hypot(Math.max(x, W - x), y) < r;
    tinte();
  }

  medir();
  gsap.timeline({ scrollTrigger: { trigger: raiz, start: 'top top', end: 'bottom bottom', scrub: 0.45 } }).to(est, { u: N, ease: 'none', duration: 1, onUpdate: pintar });
  addEventListener('resize', medir);

  const ir = (k, modo = 'smooth') => {
    const t = raiz.getBoundingClientRect().top + scrollY, largo = raiz.offsetHeight - innerHeight;
    scrollTo({ top: t + (largo * (k + 0.2)) / N, behavior: modo });
  };
  enlaces.forEach((l) => l.addEventListener('click', (e) => { e.preventDefault(); ir(+l.dataset.ir); history.replaceState(null, '', l.hash); }));
   
  const h = /^#nivel-([1-5])$/.exec(location.hash);
  if (h) setTimeout(() => ir(6 - +h[1], 'instant'), 60);

  gsap.to(est, { entra: 1, duration: 1.15, delay: 0.1, ease: 'expo.out', onUpdate: pintar });
  gsap.fromTo(letras, { '--sube': '105%' }, { '--sube': '0%', duration: 0.95, stagger: 0.035, delay: 0.1, ease: 'expo.out' });
  gsap.from($$('.bajo, .porta-t', porta), { opacity: 0, y: 24, duration: 0.7, stagger: 0.12, delay: 0.7, ease: 'power3.out', clearProps: 'all' });
}
