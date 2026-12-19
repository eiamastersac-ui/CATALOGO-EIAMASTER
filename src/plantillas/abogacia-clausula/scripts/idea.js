// @ts-nocheck
import { $, $$, gsap, opciones, pon, reduce, vida } from './base.js';
import { reglas, tramos } from '../datos/contenido.js';
const con = $('[data-contr]');
if (con && !reduce) {
  gsap.from(con, { y: 120, duration: 1, ease: 'power4.out' }); gsap.from('.i > *', { y: 40, autoAlpha: 0, stagger: .1, duration: .7 });
  // Se tacha lo vago y luego se escribe lo exigible.
  $$('li', con).forEach((l, i) => { gsap.set(l, { '--t': 0, '--s': 0, '--o': 0 }); gsap.timeline({ scrollTrigger: { trigger: l, start: 'top 76%' }, delay: i ? 0 : .8 }).to(l, { '--t': 1, duration: .5, ease: 'power2.inOut' }).to(l, { '--o': 1, duration: .25 }, '+=.15').to(l, { '--s': 1, duration: .7, ease: 'power2.out' }, '<'); });
}
const inc = $('[data-inc]');
if (inc) {
  const pinta = (k) => {
    const r = reglas[k]; $('[data-t]').textContent = `${k}: ${r.n.toLowerCase()}`; $('[data-d]').textContent = r.d;
    for (const [f, q] of [['c', r.v], ['r', r.r]]) $$(`[data-f="${f}"]`, inc).forEach((i, n) => { const v = q.includes(n); i.classList.toggle('v', v); i.setAttribute('aria-label', `${f === 'c' ? 'Costo' : 'Riesgo'}, ${tramos[n]}: ${v ? 'vendedor' : 'comprador'}`); });
    pon('consulta', `Incoterm en consulta: ${k} (${r.n.toLowerCase()})`);
  };
  opciones($('.ops', inc), pinta); pinta('FOB');
}
if (con && !reduce) {
  // Un cursor de revisión vuelve sobre cada cláusula visible: tacha y reescribe.
  const lz = $('.lapiz', con), ls = $$('li', con); let n = -1, tl = null, on = false;
  const punta = (e, fin) => { const q = [...e.getClientRects()], r = fin ? q.at(-1) : q[0], o = con.getBoundingClientRect(); return { x: (fin ? r.right : r.left) - o.left, y: r.top - o.top, '--al': r.height + 'px' }; };
  const ciclo = () => {
    if (!on) return; let l = null; for (let k = 1; k <= ls.length; k++) { const c = ls[(n + k) % ls.length], r = c.getBoundingClientRect(); if (r.top > 70 && r.bottom < innerHeight + 20 && +getComputedStyle(c).getPropertyValue('--s') === 1) { l = c; n = (n + k) % ls.length; break; } }
    if (!l) { tl = gsap.delayedCall(.6, ciclo); return; }
    const d = $('del', l), i = $('ins', l);
    tl = gsap.timeline({ onComplete: ciclo }).to(lz, { ...punta(d), autoAlpha: 1, duration: .6, ease: 'power3.inOut' }).to('.estado', { autoAlpha: 1, duration: .3 }, '<').to(l, { '--o': 0, '--t': 0, duration: .3 }).set(l, { '--s': 0 })
      .to(l, { '--t': 1, duration: .65, ease: 'power2.inOut' }).to(lz, { ...punta(d, true), duration: .65, ease: 'power2.inOut' }, '<').to(lz, { ...punta(i), duration: .3 }).to(l, { '--o': 1, duration: .25 }).to(l, { '--s': 1, duration: 1, ease: 'none' }, '<').to(lz, { ...punta(i, true), duration: 1, ease: 'none' }, '<').to('.estado', { autoAlpha: 0, duration: .3 }).to({}, { duration: 1.3 });
  };
  const marcha = { play() { if (on) return; on = true; if (tl && tl.progress() < 1) tl.play(); else gsap.delayedCall(tl ? .1 : 3.2, ciclo); }, pause() { on = false; tl?.pause(); } };
  vida(con, marcha); addEventListener('resize', () => gsap.set(lz, { autoAlpha: 0 }));
  const sg = $$('[data-sig]'), tr = $$('.tray i'); let k = 0;
  const sigla = () => { sg.forEach((a, j) => a.classList.toggle('no', j !== k)); tr.forEach((t, j) => t.classList.toggle('v', reglas[sg[k].dataset.sig].v.includes(j))); k = (k + 1) % sg.length; }; sigla();
  vida($('.mini'), gsap.to({}, { duration: 2, repeat: -1, onRepeat: sigla }));
}
