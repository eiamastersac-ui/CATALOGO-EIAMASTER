// @ts-nocheck
 
import gsap from 'gsap';
import { $, $$, reduce } from './util.js';
const fotos = $$('[data-mazo] .foto'), arts = $$('[data-lista] article'), ln = $$('[data-lista] nav a'), nav = $('[data-lista] nav');
const N = fotos.length;
let act = 0;
const sitio = (p) => ({ xPercent: p * 4.2, yPercent: p * -4.6, scale: 1 - p * 0.045 });
const pon = (k, mueve = true) => {
  if (k === act && mueve) return;
  const antes = act; act = k;
  fotos.forEach((f, i) => {
    const p = (i - k + N) % N, v = sitio(p);
    gsap.killTweensOf(f);
    if (reduce || !mueve) { gsap.set(f, { ...v, zIndex: N - p }); return; }
    if (i === antes) gsap.timeline().to(f, { xPercent: -62, duration: 0.32, ease: 'power2.in' }).set(f, { zIndex: N - p }).to(f, { ...v, duration: 0.5, ease: 'expo.out' });
    else { gsap.set(f, { zIndex: N - p }); gsap.to(f, { ...v, duration: 0.7, delay: 0.15, ease: 'expo.out' }); }
  });
  if (mueve && antes !== k) gsap.set(fotos[antes], { zIndex: N + 1 });
  ln.forEach((a, i) => (i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  if (nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: ln[k].offsetLeft - 20, behavior: reduce ? 'auto' : 'smooth' });
};
pon(0, false);
const mira = () => { let k = 0; arts.forEach((a, i) => { if (a.getBoundingClientRect().top < innerHeight * 0.45) k = i; }); pon(k); };
addEventListener('scroll', mira, { passive: true }); mira();
ln.forEach((a, i) => a.addEventListener('click', (e) => { e.preventDefault(); arts[i].scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); history.replaceState(null, '', a.hash); }));
