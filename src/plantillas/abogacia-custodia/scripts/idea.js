// @ts-nocheck
import { $, $$, gsap, opciones, pon, reduce, gira, vida } from './base.js';
import { planes } from '../datos/contenido.js';
const casas = $('[data-casas]');
if (casas) {
  if (!reduce) { // Dos fotos separadas que se juntan al bajar.
    const [a, b] = casas.children, st = { trigger: casas, start: 'top 92%', end: 'top 22%', scrub: .5 };
    gsap.from(a, { xPercent: -13, rotation: -2.5, ease: 'none', scrollTrigger: st }); gsap.from(b, { xPercent: 13, rotation: 2.5, ease: 'none', scrollTrigger: st });
    gsap.from('.hero h1, .hero .w > p, .hero .btn', { y: 40, autoAlpha: 0, duration: .8, stagger: .1, ease: 'power3.out' });
    gsap.from('.meses li', { scaleY: 0, transformOrigin: '50% 100%', stagger: .04, duration: .6, ease: 'power3.out', scrollTrigger: { trigger: '.meses', start: 'top 82%' } });
  }
  const an = $('[data-anio]'), ms = $$('.meses li', an);
  opciones($('.ops', an), (v) => { const p = planes[v]; ms.forEach((m, i) => m.classList.toggle('b', p.c[i] === 'B')); $('[data-d]', an).textContent = p.d; });
}
const hor = $('[data-hor]');
if (hor) {
  const e = { a: ['Europe/Madrid', 'Madrid'], b: ['America/Lima', 'Lima'] }, hoy = new Date(); hoy.setUTCHours(0, 0, 0, 0);
  const local = (z, i) => +new Intl.DateTimeFormat('en-US', { hour: '2-digit', hourCycle: 'h23', timeZone: z }).format(new Date(hoy.getTime() + i * 36e5));
  const hh = (n) => `${((n + 11) % 12) + 1} ${n < 12 ? 'a. m.' : 'p. m.'}`;
  const pinta = () => {
    let ini = 0; while (local(e.a[0], ini) !== 0) ini++;
    const A = [], B = [], ok = []; for (let i = 0; i < 24; i++) { const a = local(e.a[0], ini + i), b = local(e.b[0], ini + i); A.push(a); B.push(b); ok.push((a === 7 || (a >= 15 && a < 20)) && b >= 7 && b < 22); }
    const fila = (s, q) => $(s).replaceChildren(...q.map((h, i) => { const x = document.createElement('i'); x.textContent = h; if (ok[i]) x.className = 's'; return x; })); fila('[data-da]', A); fila('[data-db]', B);
    $('[data-na]').textContent = `${e.a[1]}, hora de tu hijo`; $('[data-nb]').textContent = `${e.b[1]}, tu hora`;
    const f = ok.lastIndexOf(true), n = ok.filter(Boolean).length; let i0 = f; while (i0 > 0 && ok[i0 - 1]) i0--;
    const t = n ? `Mejor momento: ${hh(A[i0])} en ${e.a[1]}${e.a[1] === e.b[1] ? '' : `, ${hh(B[i0])} en ${e.b[1]}`}` : 'Entre semana no coinciden. Conviene acordar el fin de semana'; $('[data-t]').textContent = t;
    if (!reduce) gsap.from('.dia .s', { scaleY: .2, transformOrigin: '50% 100%', stagger: .03, duration: .3 });
    pon('consulta', t);
  };
  $$('[data-k]', hor).forEach((g) => opciones(g, (v, b) => { e[g.dataset.k] = [v, b.dataset.n]; pinta(); })); pinta();
}
if (casas) {
  const vs = $$('.voz', casas), hora = () => vs.forEach((v) => { const b = $('b', v); b.textContent = (b.dataset.n ||= b.textContent) + ' ' + new Intl.DateTimeFormat('es-PE', { hour: 'numeric', minute: '2-digit', timeZone: b.dataset.z }).format(new Date()); });
  hora(); setInterval(hora, 20000);
  if (!reduce) {
    const [a, b] = vs.map((v) => $('span', v)), ch = [['¿Me llamas al salir del cole?', 'Sí, te llamo a las tres'], ['Ya compré tu pasaje de julio', '¿Puedo llevar mi bici?'], ['Hoy te toca elegir el cuento', 'El del zorro, otra vez']], tl = gsap.timeline({ repeat: -1, delay: 1.2 });
    ch.forEach(([x, y]) => tl.call(() => { a.textContent = x; b.textContent = y; }).fromTo(a, { autoAlpha: 0, y: 26, scale: .86, transformOrigin: '100% 100%' }, { autoAlpha: 1, y: 0, scale: 1, duration: .5, ease: 'back.out(1.5)' }).fromTo(b, { autoAlpha: 0, y: 26, scale: .86, transformOrigin: '0% 100%' }, { autoAlpha: 1, y: 0, scale: 1, duration: .5, ease: 'back.out(1.5)' }, '+=1.1').to([a, b], { autoAlpha: 0, y: -14, duration: .35, stagger: .08 }, '+=2.1'));
    vida(casas, tl); gira($('[data-anio] .ops'), 4, $('[data-anio] [data-d]'));
    vida(casas, gsap.fromTo($$('img', casas), { scale: 1.02 }, { scale: 1.12, duration: 9, ease: 'sine.inOut', repeat: -1, yoyo: true, stagger: 2 }));
  }
}
