// @ts-nocheck

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, reduce } from './util.js';
gsap.registerPlugin(ScrollTrigger);

function alVer(bloque, crear, margen = '-12%') {
  const anim = crear(gsap.timeline({ paused: true, defaults: { ease: 'power3.out', duration: 0.7 } }));
  new IntersectionObserver((e, o) => {
    if (!e[0].isIntersecting) return;
    o.disconnect();
    anim.play();
  }, { rootMargin: `0px 0px ${margen} 0px` }).observe(bloque);
}
 
const escribir = (sel) => $$(sel).forEach((f) => alVer(f, (t) => t.from(f.children, { x: -26, autoAlpha: 0, stagger: 0.09, duration: 0.55 }), '-6%'));

if (!reduce) {
   
  $$('main h2').filter((h) => !h.closest('.guia-t ~ *, .exp, .rub, .cierre, .copia, .legal, .copias, .datos, .mes, .sala') && !h.classList.contains('oculto'))
    .forEach((h) => alVer(h, (t) => t.from(h, { clipPath: 'inset(0% 100% -20% 0%)', duration: 0.9, ease: 'power3.inOut', clearProps: 'clipPath' })));

  $$('.trato > div').forEach((d, i) => alVer(d, (t) => t.from($$('li', d), { x: i ? 60 : -60, autoAlpha: 0, stagger: 0.1 }, 0.2)));
  escribir('.encargo dl > div');
  escribir('.dir tbody tr');
  escribir('.quien tbody tr');
  $$('.rub li').forEach((l) => alVer(l, (t) => t.from(l.firstElementChild, { xPercent: -18, autoAlpha: 0 }).from(l.lastElementChild, { autoAlpha: 0 }, 0.2), '-4%'));

  $$('.encargo aside').forEach((a) => alVer(a, (t) => t.from(a, { y: 70, rotation: 5, autoAlpha: 0, transformOrigin: '100% 100%', ease: 'back.out(1.3)' }).from($$('li', a), { autoAlpha: 0, x: 18, stagger: 0.08, duration: 0.4 }, 0.35)));

  const pasos = $('.pasos');
  if (pasos) {
    const li = $$('li', pasos);
    ScrollTrigger.create({
      trigger: pasos, start: 'top 75%', end: 'bottom 70%', scrub: 0.4,
      onUpdate: (s) => { pasos.style.setProperty('--p', s.progress); li.forEach((l, i) => l.classList.toggle('on', s.progress > (i + 0.15) / li.length)); },
    });
    pasos.classList.add('avanza');
  }
   
  const primer = $('.primer ol');
  if (primer) alVer(primer, (t) => t.from(primer.children, { xPercent: -30, autoAlpha: 0, stagger: 0.16, duration: 0.8 }));

  gsap.matchMedia().add('(min-width: 901px) and (min-height: 681px)', () => {
    const exp = $$('.exp');
    exp.slice(0, -1).forEach((x, i) => gsap.to(x, { scale: 0.95 + i * 0.012, ease: 'none', transformOrigin: '50% 0', scrollTrigger: { trigger: exp[i + 1], start: 'top 85%', end: 'top 25%', scrub: true } }));
  });

  $$('.separa').forEach((n) => alVer(n, (t) => t.from(n.children, { yPercent: 100, stagger: 0.06, duration: 0.5 }), '0%'));

  const cierre = $('.cierre');
  if (cierre) {
    const h = $$('.cierre-p i', cierre);
    const giro = [-24, 17, -11, 31, -19, 9, 26, -14, 20, -29, 12, -8];
    gsap.from(h, {
      x: (i) => giro[(i + 5) % 12] * 6, y: (i) => -30 - Math.abs(giro[i]) * 5, rotation: (i) => giro[i] * 2, stagger: 0.03, ease: 'power2.out',
      scrollTrigger: { trigger: cierre, start: 'top 95%', end: 'top 35%', scrub: 0.5 },
    });
  }

  gsap.matchMedia().add('(min-width: 821px)', () => {
    if (!$('.sala')) return;
    gsap.from('.sala-v', { clipPath: 'inset(16% 22% 16% 22%)', ease: 'none', scrollTrigger: { trigger: '.sala', start: 'top 85%', end: 'top 12%', scrub: 0.4 } });
    gsap.from('.sala-v .medio', { scale: 1.25, ease: 'none', scrollTrigger: { trigger: '.sala', start: 'top 85%', end: 'top 12%', scrub: 0.4 } });
    gsap.from('.sala-t', { y: 160, ease: 'none', scrollTrigger: { trigger: '.sala', start: 'top 60%', end: 'top 8%', scrub: 0.4 } });
  });
   
  $$('.franja > div').forEach((f) => gsap.fromTo(f, { x: 0 }, { x: () => Math.min(0, innerWidth - f.scrollWidth), ease: 'none', scrollTrigger: { trigger: f.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.5, invalidateOnRefresh: true } }));
  const tira = $('.tira ul');
  if (tira) alVer(tira, (t) => t.from(tira.children, { x: 220, autoAlpha: 0, stagger: 0.08, duration: 0.8 }));

  let alto = 0, reloj;
  new ResizeObserver(() => {
    const a = $('main').offsetHeight;
    if (Math.abs(a - alto) < 4) return;
    alto = a;
    clearTimeout(reloj);
    reloj = setTimeout(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); }, 250);
  }).observe($('main'));
}
