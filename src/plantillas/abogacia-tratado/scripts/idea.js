// @ts-nocheck
import { $, $$, gsap, opciones, pon, reduce, ScrollTrigger, vida } from './base.js';
const tx = $('[data-texto]');
if (tx) {
  const ls = $$('li', tx); let mano = false;
  const abre = (n) => ls.forEach((l, i) => { l.classList.toggle('on', i === n); $('button', l).setAttribute('aria-expanded', i === n); });
  ls.forEach((l, i) => $('button', l).addEventListener('click', () => { mano = true; abre(l.classList.contains('on') ? -1 : i); }));
  if (!reduce) {
    gsap.from('.hero h1', { xPercent: -14, autoAlpha: 0, duration: 1, ease: 'power4.out' }); gsap.from('.hero .h', { xPercent: 14, autoAlpha: 0, duration: 1, ease: 'power4.out' });
    gsap.fromTo('[data-px]', { yPercent: -20 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.lib', start: 'top bottom', end: 'bottom top', scrub: true } });
    // Las dos versiones llegan desplazadas y quedan alineadas al mismo nivel.
    if (innerWidth > 820) ls.forEach((l) => { const [a, b] = $('.fr', l).children, st = { trigger: l, start: 'top 98%', end: 'top 62%', scrub: .4 }; gsap.from(a, { y: 46, ease: 'none', scrollTrigger: st }); gsap.from(b, { y: -46, ease: 'none', scrollTrigger: st }); });
  }
  ScrollTrigger.create({ trigger: ls[0], start: 'top 50%', once: true, onEnter: () => !mano && abre(0) });
}
const apr = $('[data-apr]');
if (apr) {
  const r = {}; let antes = null;
  const pinta = () => {
    const s = Object.entries(r).filter(([, v]) => v === 'si').map(([k]) => k), c = s.length > 0;
    $('[data-t]').textContent = c ? 'Lo aprueba el Congreso' : 'Lo ratifica el Presidente';
    $('[data-d]').textContent = c ? `Por ${s.length === 1 ? 'la respuesta' : `las ${s.length} respuestas`} que marcaste, el Congreso debe aprobarlo antes de la ratificación.` : 'Sin ninguna de esas materias, el Presidente puede ratificarlo y debe dar cuenta al Congreso.';
    $('[data-l]').replaceChildren(...(c ? ['Firma del tratado', 'Informes de las entidades competentes', 'Aprobación del Congreso', 'Ratificación del Presidente', 'Publicación y entrada en vigor'] : ['Firma del tratado', 'Informes de las entidades competentes', 'Ratificación del Presidente', 'Dar cuenta al Congreso', 'Publicación y entrada en vigor']).map((x) => Object.assign(document.createElement('li'), { textContent: x })));
    if (antes !== null && antes !== c && !reduce) gsap.fromTo($('[data-t]'), { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: .45, ease: 'power3.out' }); antes = c;
    pon('consulta', `${$('[data-t]').textContent}${c ? '\n' + s.map((x) => '- ' + x + ' Sí').join('\n') : ''}`);
  };
  $$('[data-q]', apr).forEach((q) => opciones($('.ops', q), (v) => { r[q.dataset.q] = v; pinta(); })); pinta();
}
const enl = $('[data-enl]');
if (enl && !reduce) {
  // Cada frase en español se une con su equivalente en inglés.
  const caja = enl.parentElement, pa = $('path', enl), [c1, c2] = $$('circle', enl); let n = -1;
  const une = () => {
    n = (n + 1) % 3; $$('[data-par]', caja).forEach((s) => s.classList.toggle('on', +s.dataset.par === n));
    const o = caja.getBoundingClientRect(), [a, b] = $$('[data-par="' + n + '"]', caja).map((s) => [...s.getClientRects()]), p = a.at(-1), q = b.reduce((m, z) => (z.left < m.left - 4 ? z : m)), x1 = p.right - o.left + 16, y1 = p.top + p.height * .55 - o.top, x2 = q.left - o.left - 18, y2 = q.top + q.height * .55 - o.top, m = o.width / 2;
    $('#tr-dos', enl).setAttribute('x2', o.width); pa.setAttribute('d', `M${x1} ${y1}C${m} ${y1} ${m - 60} ${y2} ${x2} ${y2}`);
    c1.setAttribute('cx', x1); c1.setAttribute('cy', y1); c2.setAttribute('cx', x2); c2.setAttribute('cy', y2);
  };
  gsap.set(pa, { strokeDasharray: 1, strokeDashoffset: 1 }); gsap.set([c1, c2], { scale: 0, transformOrigin: '50% 50%' });
  vida(caja, gsap.timeline({ repeat: -1, delay: 1.2 }).call(une).to(c1, { scale: 1, duration: .25 }).to(pa, { strokeDashoffset: 0, duration: .8, ease: 'power2.inOut' }).to(c2, { scale: 1, duration: .25 }).to({}, { duration: 1.3 }).to([c1, c2], { scale: 0, duration: .25 }).to(pa, { strokeDashoffset: -1, duration: .45, ease: 'power2.in' }, '<'));
}
