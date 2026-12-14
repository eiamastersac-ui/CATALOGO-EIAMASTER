// @ts-nocheck
import { gsap } from 'gsap';
import { escenas } from '../datos/escenas.js';
import { $, $$, reduce } from './util.js';
const raiz = $('[data-escenas]'), sub = $('[data-sub]', raiz), play = $('[data-play]', raiz), barras = $$('.cr-b b', raiz);
const guiones = $$('[data-guion]'), botones = $$('[data-esc]', raiz);
let e = 0, l = 0, rueda = null;
const ico = (si) => { $('[data-ico]', play).setAttribute('d', si ? 'M3 2h5v16H3zM12 2h5v16h-5z' : 'M4 2v16l14-8z'); $('span', play).textContent = si ? 'Pausar' : l === 4 ? 'Ver de nuevo' : 'Ver el caso'; };
function linea(n) {
  l = Math.max(0, Math.min(4, n));
  const [quien, texto, clip] = escenas[e].lineas[l];
  sub.textContent = `${quien}: ${texto}`;
  $$('[data-clip]', raiz).forEach((v) => { const si = v.dataset.clip === clip; v.classList.toggle('es', si); v.toggleAttribute('data-apagado', !si); });
  const sig = escenas[e].lineas[l + 1]?.[2];
  if (sig) $(`[data-clip="${sig}"]`, raiz).preload = 'auto';
  $$('li', guiones[e]).forEach((x, k) => x.classList.toggle('es', k === l));
  gsap.killTweensOf(barras);
  barras.forEach((b, k) => gsap.set(b, { scaleX: k < l ? 1 : 0 }));
  document.dispatchEvent(new Event('cf-videos'));
}
const parar = () => { rueda?.kill(); rueda = null; ico(false); };
function correr() {
  const texto = escenas[e].lineas[l][1];
   
  rueda = gsap.fromTo(barras[l], { scaleX: 0 }, { scaleX: 1, duration: Math.max(2.6, texto.length / 17), ease: 'none', onComplete: () => { if (l === 4) { parar(); return; } linea(l + 1); correr(); } });
  ico(true);
}
play.addEventListener('click', () => { if (rueda) return parar(); if (l === 4) linea(0); correr(); });
const salta = (d) => { const iba = !!rueda; parar(); linea(l + d); ico(false); if (iba) correr(); else gsap.set(barras[l], { scaleX: 1 }); };
$('[data-ant]', raiz).addEventListener('click', () => salta(-1));
$('[data-sig]', raiz).addEventListener('click', () => salta(1));
botones.forEach((b, i) => b.addEventListener('click', () => {
  parar(); e = i;
  botones.forEach((x, k) => x.setAttribute('aria-pressed', String(k === i)));
  guiones.forEach((g, k) => { g.hidden = k !== i; });
  linea(0);
  if (!reduce) correr(); else ico(false);
}));
linea(0);
