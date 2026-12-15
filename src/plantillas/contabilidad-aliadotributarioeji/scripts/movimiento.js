// @ts-nocheck

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { $, $$ } from './base.js';

gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.config({ nullTargetWarn: false });

gsap.to('#avance', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  const suave = 'power3.out';
  const al = (trigger, start = 'top 82%') => ({ trigger, start, once: true });

  const titulares = $$('.sec-head h2, [data-h]').map((h) => SplitText.create(h, {
    type: 'lines', mask: 'lines', linesClass: 'linea', autoSplit: true,
    onSplit: (s) => gsap.from(s.lines, { yPercent: 120, duration: 0.9, stagger: 0.12, ease: 'power4.out', scrollTrigger: al(h, 'top 88%') }),
  }));

  const entrar = (sel, vars, start = 'top 88%') => {
    const els = $$(sel);
    gsap.set(els, { transition: 'none', ...vars });
    ScrollTrigger.batch(els, {
      start, once: true,
      onEnter: (lote) => gsap.to(lote, {
        autoAlpha: 1, x: 0, y: 0, scale: 1, duration: 0.8, stagger: 0.09, ease: suave, overwrite: true,
        clearProps: 'transform,opacity,visibility,transition',
      }),
    });
  };
  entrar('.keys .key', { autoAlpha: 0, scale: 0.6 });
  entrar('.res', { autoAlpha: 0, x: 60 });
  entrar('.calc', { autoAlpha: 0, y: 40 });
  entrar('.tabs .tab', { autoAlpha: 0, x: -40 });
  entrar('.faq details', { autoAlpha: 0, y: 24 });
  entrar('.ct-list li', { autoAlpha: 0, y: 24 });
  entrar('.form', { autoAlpha: 0, x: 60 });

  $$('[data-marca]').forEach((e) => gsap.fromTo(e, { clipPath: 'inset(-10% 100% -10% 0%)' }, { clipPath: 'inset(-10% -2% -10% 0%)', duration: 1.1, ease: 'power3.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: e.parentElement, start: 'top 88%', once: true } }));
  $$('[data-ventana]').forEach((v) => {
    gsap.fromTo(v, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.inOut', scrollTrigger: al(v, 'top 90%') });
    gsap.fromTo(v.firstElementChild, { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: v, start: 'top bottom', end: 'bottom top', scrub: 0.4 } });
  });
  entrar('.ind-l li', { autoAlpha: 0, y: 26 });
  gsap.from('.pag-p > *, .pag .volver', { autoAlpha: 0, y: 18, duration: 0.7, stagger: 0.1, delay: 0.25, ease: suave });

  if ($('.prom')) {
  const compromisos = gsap.timeline({ scrollTrigger: al('.prom', 'top 80%') });
  $$('.prom li').forEach((li, i) => {
    const nodo = $('.big', li).firstChild, fin = Number(nodo.textContent), n = { v: 0 };
    compromisos.from(li, { autoAlpha: 0, y: 48, duration: 0.8, ease: suave }, i * 0.14);
    if (fin > 1) compromisos.to(n, { v: fin, duration: 1.1, ease: 'power2.out', onUpdate: () => { nodo.textContent = String(Math.round(n.v)); } }, i * 0.14);
  });

  }
  $$('.svc').forEach((fila) => {
    gsap.timeline({ scrollTrigger: al(fila, 'top 90%') })
      .from(fila, { clipPath: 'inset(0 100% 0 0)', duration: 0.9, ease: 'power3.inOut', clearProps: 'clipPath' })
      .from($$('li', fila), { autoAlpha: 0, x: -14, duration: 0.4, stagger: 0.08, ease: suave }, 0.45)
      .from($('.when', fila), { autoAlpha: 0, x: 20, duration: 0.5, ease: suave }, 0.6);
  });

  if ($('.cmp')) {
  const tabla = gsap.timeline({ scrollTrigger: al('.cmp', 'top 78%') });
  tabla.from('.cmp tbody th', { autoAlpha: 0, x: -20, duration: 0.5, stagger: 0.04, ease: suave });
  [0, 1, 2].forEach((p) => tabla.from(`.cmp [data-p="${p}"]`, { autoAlpha: 0, y: 18, duration: 0.5, stagger: 0.04, ease: suave }, 0.15 + p * 0.18));
  }

  return () => titulares.forEach((t) => t.revert());
});

let alto = document.body.offsetHeight, espera;
new ResizeObserver(() => {
  clearTimeout(espera);
  espera = setTimeout(() => {
    if (Math.abs(document.body.offsetHeight - alto) < 2) return;
    ScrollTrigger.refresh();
    alto = document.body.offsetHeight;
  }, 200);
}).observe(document.body);

addEventListener('load', () => {
  ScrollTrigger.refresh();
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
});
