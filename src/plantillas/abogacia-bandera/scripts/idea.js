// @ts-nocheck
import { $, $$, gsap, opciones, pon, reduce, gira, late, vida } from './base.js';
import { senales } from '../datos/contenido.js';
const hero = $('[data-hero]');
if (hero) {
  if (!reduce) { // La nave cruza la pantalla mientras bajas.
    gsap.fromTo('.hero img', { xPercent: -9, scale: 1.12 }, { xPercent: 9, scale: 1, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom bottom', scrub: .4 } });
    gsap.from('.hero h1', { y: 80, autoAlpha: 0, duration: 1, ease: 'power4.out' });
    gsap.from('.sen .bd', { scaleX: 0, transformOrigin: '0 50%', duration: .7, stagger: .13, ease: 'power3.out', clearProps: 'transform', scrollTrigger: { trigger: '.ban', start: 'top 82%' } });
  }
  opciones($('.ban'), (v) => { const s = senales[v], t = $('[data-t]'), d = $('[data-d]'); t.textContent = s.t; d.textContent = s.d; if (!reduce) gsap.fromTo([t, d], { x: 34, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: .4, stagger: .05 }); });
}
const sob = $('[data-sob]');
if (sob) {
  const n = new Intl.NumberFormat('es-PE'), v = {}, visto = { x: 0 };
  const pinta = () => {
    $$('[data-k]', sob).forEach((i) => { v[i.dataset.k] = +i.value; $(`[data-o="${i.dataset.k}"]`).textContent = i.value; });
    const ex = Math.max(0, v.d - v.l), tot = ex * v.n * v.t;
    gsap.killTweensOf(visto); gsap.to(visto, { x: tot, duration: reduce ? 0 : .45, onUpdate: () => { $('[data-tot]').textContent = 'US$ ' + n.format(Math.round(visto.x)); } }); if (!tot) $('[data-tot]').textContent = 'US$ 0';
    $('[data-x]').textContent = ex ? `${ex} ${ex === 1 ? 'día' : 'días'} fuera de plazo por ${v.n} ${v.n === 1 ? 'contenedor' : 'contenedores'}.` : 'Todavía estás dentro de los días libres.';
    $('[data-dd]').replaceChildren(...Array.from({ length: v.d }, (_, i) => { const b = document.createElement('i'); const l = i < v.l; if (l) b.className = 'l'; b.style.setProperty('--h', l ? '14%' : `${20 + 80 * (i - v.l + 1) / Math.max(1, ex)}%`); return b; }));
    pon('consulta', `Sobrestadía: ${v.n} contenedores, ${v.d} días (${v.l} libres), US$ ${v.t} por día.\nEstimado: US$ ${n.format(tot)}`);
  };
  sob.addEventListener('input', pinta); pinta();
}
if (!reduce) {
  // Cada bandera se divide en tiras que suben y bajan como tela; el lado del mástil queda fijo.
  const bds = $$('.bd'), N = 14, tiras = bds.map((bd, b) => {
    const svg = $('svg', bd), fr = document.createDocumentFragment(), w = bd.clientWidth, is = [];
    for (let k = 0; k < N; k++) { const i = document.createElement('i'); i.style.left = k * 100 / N + '%'; i.style.width = 'calc(' + 100 / N + '% + 1px)'; const c = svg.cloneNode(true); c.style.width = N * 100 + '%'; c.style.left = -k * 100 + '%'; i.append(c); fr.append(i); is.push(i); }
    svg.style.visibility = 'hidden'; bd.append(fr); bd.classList.add('ond'); return { is, am: w * .045, f: b * .9 };
  });
  const onda = (t) => tiras.forEach((q) => q.is.forEach((i, k) => { const z = k / N, s = Math.sin(t * 3.4 - z * 7 + q.f); i.style.transform = `translateY(${(s * q.am * z).toFixed(2)}px)`; i.style.setProperty('--so', (Math.max(0, -Math.cos(t * 3.4 - z * 7 + q.f)) * .26 * z).toFixed(3)); }));
  if (tiras.length) vida($('main'), late(onda));
  if (hero) {
    gsap.from('.izada .bd', { y: 90, autoAlpha: 0, duration: .9, stagger: .12, delay: .4, ease: 'power3.out' });
    vida(hero, gsap.fromTo('.hero img', { yPercent: -1.4, rotation: -.7 }, { yPercent: 1.4, rotation: .7, duration: 4.6, ease: 'sine.inOut', repeat: -1, yoyo: true }));
    gira($('.ban'), 4.2, $('.sen .tx'));
  }
}
