// @ts-nocheck
import { $, $$, gsap, opciones, pon, reduce, ScrollTrigger, vida } from './base.js';
import { motivos } from '../datos/contenido.js';
const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
/** Las letras pasan como en un panel de salidas hasta llegar a la palabra. */
const flip = (e, t, dur = 620) => { if (reduce) { e.textContent = t; return; } const t0 = performance.now(), k = (e.k = (e.k || 0) + 1); const p = (n) => { if (e.k !== k) return; const a = Math.min(1, (n - t0) / dur), f = Math.floor(a * t.length); e.textContent = t.slice(0, f) + (a < 1 ? [...t.slice(f)].map((c) => (c === ' ' ? ' ' : AB[(Math.random() * 26) | 0].toLowerCase())).join('') : ''); if (a < 1) requestAnimationFrame(p); }; requestAnimationFrame(p); };
const tabl = $('[data-tabl]');
if (tabl) {
  if (!reduce) { gsap.from('.hero h1', { y: 70, autoAlpha: 0, duration: .9, ease: 'power4.out' }); gsap.fromTo('[data-zoom]', { scale: 1.22 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.hero figure', start: 'top bottom', end: 'bottom top', scrub: true } }); }
  $$('.fila', tabl).forEach((f, i) => { const b = $('button', f), t = $('[data-flip]', f);
    ScrollTrigger.create({ trigger: f, start: 'top 94%', once: true, onEnter: () => setTimeout(() => flip(t, t.dataset.flip), i * 90) });
    b.addEventListener('click', () => { const v = !f.classList.contains('ab'); $$('.fila', tabl).forEach((x) => { x.classList.remove('ab'); $('button', x).setAttribute('aria-expanded', false); }); f.classList.toggle('ab', v); b.setAttribute('aria-expanded', v); if (v) flip(t, t.dataset.flip); setTimeout(() => ScrollTrigger.refresh(), 450); }); });
}
const via = $('[data-via]');
if (via) {
  const e = { m: motivos[0].m, l: 'En el Perú', n: 'Argentina' };
  const pinta = () => {
    const m = motivos.find((x) => x.m === e.m), q = [...m.p];
    q.push(e.l === 'En el Perú' ? 'Cambio de calidad migratoria ante Migraciones' : 'Visa en el consulado peruano o ingreso y cambio de calidad');
    if (e.n !== 'Otro país') q.push(`Alternativa: residencia por el Acuerdo Mercosur para nacionales de ${e.n}`);
    flip($('[data-c]'), m.c, 480); $('[data-d]').textContent = m.d;
    $('[data-p]').replaceChildren(...q.map((x) => Object.assign(document.createElement('li'), { textContent: x })));
    pon('consulta', `Motivo: ${e.m}. Estoy ${e.l.replace("En", "en")}. Pasaporte: ${e.n}.\nVía probable: ${m.c}`);
  };
  $$('[data-k]', via).forEach((g) => opciones(g, (v) => { e[g.dataset.k] = v; pinta(); })); pinta();
}
if (tabl && !reduce) {
  const pan = $('[data-pan]'), fs = $$('.fila', tabl); let i = 0, k = -1;
  vida($('.hero'), gsap.to({}, { duration: 2.5, repeat: -1, onRepeat: () => { i = (i + 1) % motivos.length; flip(pan, motivos[i].c, 560); } }));
  vida($('.hero'), gsap.fromTo('[data-zoom]', { objectPosition: '50% 34%' }, { objectPosition: '50% 78%', duration: 11, ease: 'sine.inOut', repeat: -1, yoyo: true }));
  // Una luz recorre el panel y vuelve a escribir cada destino.
  const fin = vida(tabl, gsap.to({}, { duration: 2.1, repeat: -1, onRepeat: () => { k = (k + 1) % fs.length; fs.forEach((f, n) => f.classList.toggle('luz', n === k)); const t = $('[data-flip]', fs[k]); flip(t, t.dataset.flip); } }));
  ['pointerenter', 'focusin'].forEach((t) => tabl.addEventListener(t, () => { fin(); fs.forEach((f) => f.classList.remove('luz')); }));
}
