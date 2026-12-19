// @ts-nocheck
import { $, $$, gsap, opciones, pon, reduce, ScrollTrigger, vida } from './base.js';
const mesa = $('[data-mesa]');
if (mesa) {
  if (!reduce) { gsap.from('.hero .t > *', { x: -50, autoAlpha: 0, duration: .8, stagger: .1, ease: 'power3.out' }); gsap.from('.hero .f img', { scale: 1.35, yPercent: -8, duration: 1.5, ease: 'power4.out' }); }
  const ls = $$('.capas li', mesa), caps = ['.c1', '.c2', '.c3'].map((s) => $(s, mesa)), ver = [false, false, false];
  const va = (n) => { ls.forEach((l, i) => l.classList.toggle('on', i === n)); caps.forEach((c, i) => { const v = n > i; if (v === ver[i]) return; ver[i] = v; const giro = i === 1 ? -4 : 0;
    // El sello cae con peso; al subir, se retira.
    if (v) gsap.fromTo(c, { autoAlpha: 0, scale: 1.7, rotation: giro - 6 }, { autoAlpha: 1, scale: 1, rotation: giro, duration: reduce ? 0 : .42, ease: 'power4.in' }); else gsap.to(c, { autoAlpha: 0, duration: .2 });
    if (v && !reduce) gsap.fromTo('[data-pliego]', { y: 0 }, { y: 7, duration: .07, delay: .4, yoyo: true, repeat: 1 }); }); };
  va(0); ls.forEach((l, i) => ScrollTrigger.create({ trigger: l, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => s.isActive && va(i) }));
}
const plan = $('[data-plan]');
if (plan) {
  const e = { s: 'sale', p: 'España', d: 'Partida', t: 'a es' };
  const pinta = () => {
    const a = e.t.startsWith('a'), es = e.t.includes('es'), q = [];
    if (e.s === 'sale') { q.push(`Obtener ${{ Partida: 'la partida', 'Título de estudios': 'el título', Antecedentes: 'el certificado de antecedentes', 'Poder notarial': 'el poder' }[e.d]} en su versión vigente`); if (e.d === 'Poder notarial') q.push('Certificar la firma del notario en el Colegio de Notarios'); if (e.d === 'Título de estudios') q.push('Certificar las firmas en la entidad educativa competente'); q.push(a ? 'Apostillar en el Ministerio de Relaciones Exteriores' : 'Legalizar en el Ministerio de Relaciones Exteriores'); if (!a) q.push(`Legalizar en el consulado de ${e.p}`); if (!es) q.push('Traducir como lo pida la entidad de destino'); q.push(`Presentarlo en ${e.p}`); }
    else { q.push(`Pedir el documento certificado en ${e.p}`); q.push(a ? `Apostillarlo ante la autoridad de ${e.p}` : `Legalizarlo en ${e.p} y en el consulado peruano`); if (!a) q.push('Legalizarlo en el Ministerio de Relaciones Exteriores del Perú'); if (!es) q.push('Hacer la traducción oficial al español en el Perú'); q.push('Presentarlo ante la entidad peruana'); }
    const t = `${e.d} ${e.s === 'sale' ? 'para' : 'de'} ${e.p}: ${a ? 'apostilla' : 'legalización'}`; $('[data-tit]').textContent = t;
    const o = $('[data-pasos]'); o.replaceChildren(...q.map((x) => Object.assign(document.createElement('li'), { textContent: x })));
    if (!reduce) gsap.from(o.children, { y: 22, autoAlpha: 0, duration: .35, stagger: .06 });
    pon('consulta', t + '\n' + q.map((x, i) => `${i + 1}. ${x}`).join('\n'));
  };
  $$('[data-k]', plan).forEach((g) => opciones(g, (v, b) => { e[g.dataset.k] = v; if (b.dataset.t) e.t = b.dataset.t; pinta(); })); pinta();
}
const gol = $$('.golpes div');
if (gol.length && !reduce) {
  // Un sello distinto cae sobre la mesa y la foto acusa el golpe.
  const d = [['España', 8, 9, -7], ['Italia', 34, 34, 5], ['Chile', 10, 66, -4], ['Japón', 32, 12, 7], ['Canadá', 7, 42, 4], ['Argentina', 33, 68, -6]], tl = gsap.timeline({ repeat: -1, delay: 1.4 });
  d.forEach(([p, x, y, g], i) => { const e = gol[i % 3], t = i * 1.9;
    tl.call(() => { $('span', e).textContent = 'Del Perú a ' + p; e.style.left = x + '%'; e.style.top = y + '%'; }, null, t)
      .fromTo(e, { autoAlpha: 0, scale: 2.1, rotation: g - 12 }, { autoAlpha: 1, scale: 1, rotation: g, duration: .38, ease: 'power4.in' }, t + .02)
      .fromTo('.hero .f img', { y: 0 }, { y: 9, duration: .06, yoyo: true, repeat: 3 }, t + .38).to(e, { autoAlpha: 0, duration: .5 }, t + 4.6); });
  vida($('.hero .f'), tl);
}
