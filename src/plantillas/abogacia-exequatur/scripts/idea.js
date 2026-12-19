// @ts-nocheck
import { $, $$, gsap, opciones, pon, reduce, vida } from './base.js';
const corte = $('[data-corte]'), hero = $('[data-hero]');
if (corte) {
  // La frontera pasa justo por la mitad del nombre, en cualquier pantalla.
  const mide = () => hero.style.setProperty('--corte', corte.offsetTop + corte.offsetHeight * .5385 + 'px');
  mide(); addEventListener('resize', mide); document.fonts.ready.then(mide);
  if (!reduce) {
    gsap.fromTo('.corte .a', { xPercent: -22 }, { xPercent: 0, duration: 1.7, ease: 'power4.out', delay: .15 });
    gsap.fromTo('.corte .b', { xPercent: 22 }, { xPercent: 0, duration: 1.7, ease: 'power4.out', delay: .15 });
    $$('[data-filas] tr').forEach((r) => gsap.from(r.children[2], { xPercent: 24, autoAlpha: 0, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: r, start: 'top 84%' } }));
    const via = $('[data-via]'), c = $('[data-carril]'), d = () => Math.max(0, c.scrollWidth - innerWidth);
    gsap.to(c, { x: () => -d(), ease: 'none', scrollTrigger: { trigger: via, start: 'top top', end: () => '+=' + Math.max(500, d() * 1.15), pin: true, scrub: .5, invalidateOnRefresh: true } });
  }
}
const rev = $('[data-rev]');
if (rev) {
  const qs = $$('[data-q]', rev), r = new Map(), s = $('[data-fallo]'), u = $('[data-falta]');
  qs.forEach((q) => opciones($('.ops', q), (v) => {
    r.set(q, v); const f = qs.filter((x) => r.get(x) === 'no').map((x) => x.dataset.q), n = qs.length - r.size;
    u.replaceChildren(...f.map((t) => Object.assign(document.createElement('li'), { textContent: t })));
    s.textContent = f.length ? (f.length === 1 ? 'Falta resolver un punto' : `Faltan resolver ${f.length} puntos`) : n ? `Vas bien. ${n === 1 ? 'Queda 1 pregunta' : `Quedan ${n} preguntas`}` : 'Tienes lo básico para presentar la solicitud';
    if (!reduce) gsap.from(s, { x: 24, autoAlpha: 0, duration: .35 });
    pon('consulta', 'Revisión de mi sentencia: ' + s.textContent + (f.length ? '\n' + f.map((x) => '- ' + x).join('\n') : ''));
  }));
}
if (corte && !reduce) {
  // Cada sentencia baja, espera la revisión en la línea y cruza ya reconocida.
  const cs = $$('.pasan div'), alto = () => corte.offsetTop + corte.offsetHeight * .5385, tl = gsap.timeline({ repeat: -1, repeatRefresh: true });
  if (innerWidth > 820) cs.forEach((c, i) => {
    const e = $('em', c), en = i * 3.1;
    tl.call(() => { c.classList.remove('si'); e.textContent = 'En revisión'; }, null, en)
      .fromTo(c, { y: () => -c.offsetHeight - 20, autoAlpha: 1, rotation: i % 2 ? 4 : -4 }, { y: () => alto() - c.offsetHeight - 16, rotation: 0, duration: 1.5, ease: 'power2.out' }, en)
      .call(() => { c.classList.add('si'); e.textContent = 'Reconocida'; }, null, en + 2.3)
      .to(c, { y: () => alto() + 24, duration: .8, ease: 'power3.inOut' }, en + 2.4).to(c, { y: '+=70', autoAlpha: 0, duration: .7, ease: 'power1.in' }, en + 3.6);
  });
  vida(hero, tl);
  // Las dos mitades del nombre se sueltan y vuelven a calzar.
  vida(hero, gsap.timeline({ repeat: -1, repeatDelay: 2.4, delay: 3 }).to('.corte .a', { xPercent: -2.4, duration: 1.1, ease: 'power2.inOut' }).to('.corte .b', { xPercent: 2.4, duration: 1.1, ease: 'power2.inOut' }, '<').to('.corte span', { xPercent: 0, duration: .5, ease: 'power4.in' }, '+=.3'));
}
