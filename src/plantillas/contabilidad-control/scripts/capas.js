// @ts-nocheck
 
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, reduce, raiz } from './util.js';
gsap.registerPlugin(ScrollTrigger);
const k = () => (innerWidth < 820 ? 0.35 : 1);
if (!reduce) {
  const por = $('[data-portada]', raiz);
  if (por) {
    gsap.timeline({ defaults: { ease: 'expo.out', duration: 1.2 } })
      .from($('.r1 i', por), { xPercent: 30, opacity: 0, clearProps: 'all' }, 0.1)
      .from($('.p-quien .persona', por), { yPercent: 18, opacity: 0, clearProps: 'all' }, 0.2)
      .from($('.r2 i', por), { xPercent: -30, opacity: 0, clearProps: 'all' }, 0.35)
      .from([$('.p-foto .medio', por), $('.p-t', por)], { y: 40, opacity: 0, stagger: 0.1, duration: 0.8, clearProps: 'all' }, 0.6);
    gsap.timeline({ scrollTrigger: { trigger: por, start: 'top top', end: () => `+=${innerHeight}`, scrub: 0.5 }, defaults: { ease: 'none' } })
      .to($('.r1', por), { x: () => innerWidth * 0.14 }, 0).to($('.r2', por), { x: () => -innerWidth * 0.14 }, 0)
      .to($('.p-quien', por), { scale: 1.22 }, 0).to($('.p-foto', por), { y: () => -innerHeight * 0.08 }, 0);
    if (matchMedia('(hover: hover) and (min-width: 820px)').matches) {
      const q = $$('[data-cursor]', por).map((n) => { const d = n.firstElementChild; return [+n.dataset.cursor, gsap.quickTo(d, 'x', { duration: 0.9, ease: 'power3' }), gsap.quickTo(d, 'y', { duration: 0.9, ease: 'power3' })]; });
      setTimeout(() => por.addEventListener('pointermove', (e) => { const a = e.clientX / innerWidth - 0.5, b = e.clientY / innerHeight - 0.5; q.forEach(([k, x, y]) => { x(a * 2 * k); y(Math.max(0, b * k)); }); }), 1500);
    }
  }
  $$('[data-desliza]', raiz).forEach((n) => gsap.fromTo(n, { x: () => (innerWidth * n.dataset.desliza * k()) / -100 }, { x: () => (innerWidth * n.dataset.desliza * k()) / 100, ease: 'none', scrollTrigger: { trigger: n.closest('section'), start: 'top bottom', end: 'bottom top', scrub: 0.5 } }));
  gsap.matchMedia().add('(min-width: 820px)', () => {
    $$('[data-v]:not(output)', raiz).forEach((n) => gsap.fromTo(n, { y: +n.dataset.v }, { y: -n.dataset.v, ease: 'none', scrollTrigger: { trigger: n, start: () => `top bottom+=${+n.dataset.v}`, end: 'bottom top', scrub: 0.6 } }));
  });
  $$('[data-pila] li', raiz).forEach((li, i, a) => { if (i < a.length - 1) gsap.to($('.plano', li), { scale: 0.93, transformOrigin: '50% 0', ease: 'none', scrollTrigger: { trigger: a[i + 1], start: 'top bottom', end: 'top 100px', scrub: true } }); });
}
