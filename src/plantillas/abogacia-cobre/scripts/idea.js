// @ts-nocheck
import { $, $$, gsap, opciones, pon, reduce, vida } from './base.js';
import { vehiculos } from '../datos/contenido.js';
if (!reduce) {
  if ($('.hero')) gsap.from('.hero .bl', { yPercent: 26, duration: 1.1, ease: 'power4.out' });
  $$('[data-px]').forEach((i) => gsap.fromTo(i, { yPercent: -9 }, { yPercent: i.closest('.pila') ? -15 : 9, ease: 'none', scrollTrigger: { trigger: i.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
  // Cada capa se oscurece apenas cuando la siguiente la cubre.
  $$('.pila > li').forEach((l, i, a) => a[i + 1] && gsap.to(l.firstElementChild, { scale: .94, autoAlpha: .3, transformOrigin: '50% 0%', ease: 'none', scrollTrigger: { trigger: a[i + 1], start: 'top 80%', end: 'top 76px', scrub: true } }));
  $$('.cp > li').forEach((l) => gsap.from(l, { x: 90, autoAlpha: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: l, start: 'top 88%' } }));
}
const ac = $('[data-ac]');
if (ac) {
  const e = { p: 'Canadá', a: 1, v: 'Comprar una empresa' };
  const pinta = () => {
    $('[data-t]').textContent = e.a ? `${e.p} tiene un acuerdo con el Perú que cubre inversiones` : 'Hay que revisar los acuerdos de tu país';
    $('[data-d]').textContent = e.a ? 'Puede incluir trato justo, reglas frente a la expropiación y arbitraje internacional contra el Estado.' : 'Aunque no exista un acuerdo, quedan la ley peruana, el convenio de estabilidad jurídica y la cláusula arbitral del contrato.';
    $('[data-v2]').textContent = `${e.v}: qué preparar`;
    const l = $('[data-l]'); l.replaceChildren(...vehiculos[e.v].map((x) => Object.assign(document.createElement('li'), { textContent: x })));
    if (!reduce) { gsap.fromTo($('[data-t]'), { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .4 }); gsap.fromTo(l.children, { x: 30, autoAlpha: 0 }, { x: 0, autoAlpha: 1, stagger: .06, duration: .35 }); }
    pon('consulta', `Inversión desde: ${e.p}\nForma de entrada: ${e.v}`);
  };
  $$('[data-k]', ac).forEach((g) => opciones(g, (v, b) => { e[g.dataset.k] = v; if (b.dataset.a) e.a = +b.dataset.a; pinta(); })); pinta();
}
if ($('.sonda') && !reduce) {
  // La sonda baja por la mina y nombra cada capa que el estudio revisa.
  const so = $('.sonda'), b = $('b', so), n = ['El trato', 'El suelo', 'Los permisos', 'La protección'], q = { y: 0 };
  const tl = gsap.timeline({ repeat: -1, repeatDelay: .6, delay: 1.2 }).set(so, { autoAlpha: 1 });
  n.forEach((t, i) => tl.call(() => { b.textContent = t; }).to(q, { y: 22 + i * 25, duration: 1.3, ease: 'power2.inOut', onUpdate: () => so.style.setProperty('--y', q.y + '%') }).to({}, { duration: .75 }));
  tl.to(so, { autoAlpha: 0, duration: .5 }).set(q, { y: 0 }).call(() => so.style.setProperty('--y', '0%'));
  vida($('.hero .cap'), tl);
  vida($('.metal'), gsap.to('.metal figure img', { rotation: 360, duration: 48, ease: 'none', repeat: -1 }));
}
