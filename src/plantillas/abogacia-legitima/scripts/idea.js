// @ts-nocheck
import { $, $$, gira, gsap, opciones, pon, reduce, vida } from './base.js';
import { familias } from '../datos/contenido.js';
// Reparte la foto en tantas partes como herederos. Cada parte muestra su pedazo de la misma casa.
const reparte = (casa, ps, quieto) => {
  const n = ps.length, W = casa.clientWidth, viejo = $$('.tro', casa);
  const cae = quieto || reduce ? 0 : .34;
  const pone = () => {
    casa.replaceChildren(...ps.map((p, i) => {
      const t = document.createElement('div'); t.className = 'tro';
      const im = new Image(); im.src = casa.dataset.casa; im.alt = ''; im.style.width = W + 'px'; im.style.left = -i * W / n + 'px';
      const e = document.createElement('div'); e.className = 'e'; const b = document.createElement('b'); b.textContent = n === 1 ? 'Todo' : `1/${n}`; const s = document.createElement('span'); s.textContent = p; e.append(b, s); t.append(im, e); return t;
    }));
    if (cae) { gsap.from($$('.tro', casa), { yPercent: (i) => (i % 2 ? 100 : -100), duration: .75, stagger: .06, ease: 'power4.out' }); gsap.from($$('.e', casa), { yPercent: 100, duration: .5, delay: .4, stagger: .06, ease: 'power3.out' }); }
  };
  if (cae && viejo.length) gsap.to(viejo, { yPercent: (i) => (i % 2 ? -100 : 100), duration: cae, ease: 'power3.in', onComplete: pone }); else pone();
};
const hero = $('[data-hero]');
if (hero) {
  const casa = $('[data-casa]', hero), fam = $('[data-fam]'); let ya = 0;
  reparte(casa, familias[0][1]);
  opciones(fam, (v) => { ya = +v; reparte(casa, familias[ya][1]); }); gira(fam, 4.2);
  let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; reparte(casa, familias[ya][1], true); } });
  if (!reduce) {
    vida(hero, gsap.fromTo(casa, { scale: 1 }, { scale: 1.035, transformOrigin: '50% 100%', duration: 8, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
    gsap.from('.aba > *', { y: 40, autoAlpha: 0, duration: .8, stagger: .12, delay: .3, ease: 'power3.out' });
    const b = $('.tercio .b'); gsap.timeline({ scrollTrigger: { trigger: '[data-tercio]', start: 'top 55%', end: 'bottom 70%', scrub: .5 } }).to(b, { x: () => Math.min(90, innerWidth * .05), y: -34, rotation: 3.5, transformOrigin: '0 100%', ease: 'none' });
    gsap.from('.tercio .a', { clipPath: 'inset(0 55% 0 0)', ease: 'none', scrollTrigger: { trigger: '[data-tercio]', start: 'top 90%', end: 'top 30%', scrub: .5 } });
    gsap.fromTo('[data-px]', { scale: 1.3, yPercent: -6 }, { scale: 1.05, yPercent: 4, ease: 'none', scrollTrigger: { trigger: '.mitad', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('[data-pz]', { scale: 1.3, yPercent: -8 }, { scale: 1.05, yPercent: 6, ease: 'none', scrollTrigger: { trigger: '[data-via2]', start: 'top bottom', end: 'bottom top', scrub: true } });
    if (innerWidth > 820) $$('[data-via2] .l > div').forEach((x, i) => gsap.fromTo(x, { xPercent: i ? 60 : -60, y: i ? 90 : -90 }, { xPercent: 0, y: i ? -70 : 70, ease: 'none', scrollTrigger: { trigger: '[data-via2]', start: 'top 80%', end: 'bottom 60%', scrub: .5 } }));
    gsap.from('.mitad li', { x: 70, autoAlpha: 0, duration: .7, stagger: .14, ease: 'power3.out', scrollTrigger: { trigger: '.mitad ol', start: 'top 82%' } });
  }
}
if (!reduce && $('[data-tra]')) gsap.from($$('[data-tra] > li'), { y: 40, autoAlpha: 0, duration: .6, stagger: .09, ease: 'power3.out' });
const rep = $('[data-rep]');
if (rep) {
  const e = { conyuge: 1, hijos: 2, padres: 1, comun: 1 }, casa = $('[data-casa]', rep), valor = $('[data-valor]'), s = (n) => 'S/ ' + Math.round(n).toLocaleString('es-PE'); let antes = '';
  const nombres = (n, uno, dos) => Array.from({ length: n }, (_, i) => (n === 1 ? uno : `${uno} ${i + 1}`));
  const va = () => {
    const v = +valor.value; $('[data-o]').textContent = s(v);
    const ps = e.hijos ? [...(e.conyuge ? ['Cónyuge'] : []), ...nombres(e.hijos, 'Hijo')] : e.padres ? [...(e.conyuge ? ['Cónyuge'] : []), ...nombres(e.padres, 'Padre')] : e.conyuge ? ['Cónyuge'] : [];
    $('[data-g="comun"]').hidden = !e.conyuge; $('[data-g="padres"]').hidden = !!e.hijos;
    const gan = e.conyuge && e.comun ? v / 2 : 0, masa = v - gan, k = ps.join();
    if (k !== antes) { antes = k; reparte(casa, ps.length ? ps : ['Otros parientes']); }
    if (!ps.length) { $('[data-t]').textContent = 'Pasa a hermanos, tíos o sobrinos'; $('[data-d]').textContent = 'La ley llama a los parientes colaterales hasta el cuarto grado. Hay que revisar el árbol familiar.'; pon('consulta', 'Herencia sin cónyuge, hijos ni padres. Quiero saber quién hereda.'); return; }
    const c = masa / ps.length;
    $('[data-t]').textContent = ps.length === 1 ? `${ps[0]} hereda ${s(c)}` : `${ps.length} partes iguales de ${s(c)}`;
    $('[data-d]').textContent = gan ? `Primero se separan ${s(gan)} del cónyuge por gananciales. La herencia es de ${s(masa)}.${e.conyuge ? ` En total, el cónyuge queda con ${s(gan + c)}.` : ''}` : `La herencia completa es de ${s(masa)}.`;
    pon('consulta', `Herencia de ${s(v)}. Herederos: ${ps.join(', ')}.\n${$('[data-t]').textContent}. ${$('[data-d]').textContent}`);
  };
  $$('[data-g]', rep).forEach((f) => opciones(f, (x) => { e[f.dataset.g] = +x; va(); })); valor.addEventListener('input', va); va();
}
