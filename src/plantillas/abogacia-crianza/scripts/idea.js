// @ts-nocheck
import { $, $$, gira, gsap, opciones, pon, reduce, ScrollTrigger } from './base.js';
const torre = $('[data-torre]');
if (torre) {
  opciones(torre, () => {}); gira(torre, 2.1);
  if (!reduce) {
    // La torre se apila rubro por rubro y el total sube con ella.
    const bs = $$('button', torre), tot = $('[data-tot]'), n = { v: 0 }, ms = bs.map((b) => +$('i', b).textContent.replace(/\D/g, ''));
    const tl = gsap.timeline({ delay: .2 });
    [...bs].reverse().forEach((b, i) => { const suma = ms.slice(ms.length - 1 - i).reduce((a, x) => a + x, 0); tl.from(b, { y: -260, autoAlpha: 0, duration: .5, ease: 'power3.out' }, i * .16).to(n, { v: suma, duration: .3, ease: 'none', onUpdate: () => { tot.textContent = 'S/ ' + Math.round(n.v).toLocaleString('es-PE'); } }, i * .16 + .2); });
    gsap.from('.hero h1', { x: -60, autoAlpha: 0, duration: .8, ease: 'power3.out' });
    gsap.fromTo('[data-ft]', { scale: 1.3 }, { scale: 1, duration: 1.6, ease: 'power3.out' });
    gsap.to('[data-ft]', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    $$('.ley .im').forEach((i) => gsap.fromTo(i, { '--i': 0 }, { '--i': 1, ease: 'power2.out', scrollTrigger: { trigger: i, start: 'top 92%', end: 'top 45%', scrub: .5 } }));
    gsap.fromTo('[data-px]', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.dos', start: 'top bottom', end: 'bottom 60%', scrub: true } });
    const ls = $$('[data-mar] li'), su = $('[data-suma]'), c = { v: 0 }; let ya = -1; su.textContent = '0';
    ls.forEach((l, i) => ScrollTrigger.create({ trigger: l, start: 'top 62%', onEnter: () => va(i), onLeaveBack: () => va(i - 1) }));
    const va = (i) => { if (i === ya) return; ya = i; ls.forEach((l, k) => l.classList.toggle('on', k <= i)); gsap.to(c, { v: ls.slice(0, i + 1).reduce((a, l) => a + +l.dataset.m, 0), duration: .5, overwrite: true, onUpdate: () => { su.textContent = Math.round(c.v); } }); };
  } else $$('[data-mar] li').forEach((l) => l.classList.add('on'));
}
const pas = $$('[data-pas] li');
if (pas.length && !reduce) gsap.from(pas, { xPercent: -30, autoAlpha: 0, duration: .7, stagger: .1, ease: 'power3.out' });
const arma = $('[data-arma]');
if (arma) {
  const ls = $$('[data-r]', arma), bs = $$('.ba i', arma), yo = $('[data-yo]', arma), s = (n) => 'S/ ' + Math.round(n).toLocaleString('es-PE'), c = { v: 0 };
  const va = () => {
    const vs = ls.map((l) => +$('input', l).value), t = vs.reduce((a, x) => a + x, 0), p = +yo.value;
    ls.forEach((l, i) => { $('output', l).textContent = s(vs[i]); bs[i].style.setProperty('--v', vs[i]); });
    yo.nextElementSibling.textContent = p + ' %';
    gsap.to(c, { v: t, duration: reduce ? 0 : .4, overwrite: true, onUpdate: () => { $('[data-t]').textContent = s(c.v); } });
    $('[data-f]').textContent = t ? `Tú cubres ${s(t * p / 100)}. Falta que el otro padre ponga ${s(t * (100 - p) / 100)}.` : 'Mueve al menos un rubro.';
    const docs = ls.filter((l, i) => vs[i] > 0).map((l) => l.dataset.p);
    $('[data-l]').replaceChildren(...docs.map((d) => Object.assign(document.createElement('li'), { textContent: d })));
    pon('consulta', `Gastos de mi hijo: ${s(t)} al mes. Hoy cubro ${p} %.\n` + ls.map((l, i) => vs[i] && `- ${l.dataset.r}: ${s(vs[i])}`).filter(Boolean).join('\n'));
  };
  $$('input', arma).forEach((i) => i.addEventListener('input', va)); va();
}
