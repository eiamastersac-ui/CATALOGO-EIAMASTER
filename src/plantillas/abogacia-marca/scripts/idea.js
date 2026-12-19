// @ts-nocheck
import { $, $$, fecha, gsap, lee, pon, reduce, ScrollTrigger, vida } from './base.js';
const inp = $('[data-nombre]');
if (inp) {
  const pone = (v) => { const t = v.trim() || 'Tu marca', l = Math.max(...t.split(/\s+/).map((p) => p.length)); $$('[data-m]').forEach((e) => { e.textContent = t; }); $('[data-frasco]').style.setProperty('--tam', Math.max(7, Math.min(19, 104 / l)).toFixed(1)); };
  inp.value = lee('nombre'); pone(inp.value);
  inp.addEventListener('input', () => { pone(inp.value); pon('nombre', inp.value); pon('consulta', inp.value.trim() ? `Marca: ${inp.value.trim()}` : ''); if (!reduce) gsap.fromTo('.et b', { scale: 1.08 }, { scale: 1, duration: .25 }); });
  const ls = $$('[data-vj] li');
  if (!reduce) {
    gsap.from('.frasco', { yPercent: 30, rotation: 7, duration: 1.1, ease: 'power4.out' }); gsap.from('.hero .t > *', { y: 44, autoAlpha: 0, stagger: .1, duration: .8, ease: 'power3.out' });
    gsap.to('.frasco', { rotation: -5, yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .5 }, immediateRender: false });
  }
  ls.forEach((l, i) => ScrollTrigger.create({ trigger: l, start: 'top 72%', onEnter: () => setTimeout(() => l.classList.add('on'), reduce ? 0 : i * 260) }));
}
const pla = $('[data-pla]');
if (pla) {
  const f = $('[data-f]'), hoy = new Date(); hoy.setHours(0, 0, 0, 0); const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const masMeses = (d, n) => { const r = new Date(d.getFullYear(), d.getMonth() + n, 1), u = new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate(); r.setDate(Math.min(d.getDate(), u)); return r; };
  f.value = iso(masMeses(hoy, -2)); f.max = iso(hoy);
  const pinta = () => {
    if (!f.value) return; const [y, m, d] = f.value.split('-').map(Number), a = new Date(y, m - 1, d), z = masMeses(a, 6), q = Math.round((z - hoy) / 864e5), tot = Math.round((z - a) / 864e5), ps = $$('input:checked', pla).map((i) => i.value);
    if (a > hoy) { $('[data-t]').textContent = 'Revisa la fecha'; $('[data-d]').textContent = 'La solicitud no puede ser futura.'; $('[data-l]').replaceChildren(); return; }
    $('[data-t]').textContent = fecha(z).replace(/ de (\d{4})$/, ' $1'); $('[data-b]').style.width = Math.max(0, Math.min(100, 100 - q / tot * 100)) + '%';
    $('[data-d]').textContent = q > 0 ? `${q === 1 ? 'Queda 1 día' : `Quedan ${q} días`} de prioridad.` : q === 0 ? 'El plazo termina hoy.' : 'El plazo ya terminó. Todavía puedes pedir la marca, pero con la fecha en que presentes.';
    $('[data-l]').replaceChildren(...ps.map((p) => { const l = document.createElement('li'); l.append(Object.assign(document.createElement('span'), { textContent: p }), Object.assign(document.createElement('span'), { textContent: 'Solicitud propia' })); return l; }));
    const n = lee('nombre').trim(); pon('consulta', `${n ? `Marca: ${n}\n` : ''}Primera solicitud: ${fecha(a)}\nPrioridad hasta: ${fecha(z)}${ps.length ? `\nPaíses: ${ps.join(', ')}` : ''}`);
  };
  pla.addEventListener('input', pinta); pinta();
}
const cop = $('.copia');
if (cop && !reduce) {
  // Una imitación con el nombre casi igual intenta colarse; recibe la oposición y sale.
  const b = $('.et b', cop), e = $('em', cop), otro = { c: 'k', s: 'z', v: 'b', i: 'y', q: 'k', k: 'c', z: 's', b: 'v', y: 'i' };
  const imita = (t) => { const j = [...t].findLastIndex((x) => otro[x.toLowerCase()]); if (j < 0) return t + 's'; const x = t[j], o = otro[x.toLowerCase()]; return t.slice(0, j) + (x === x.toLowerCase() ? o : o.toUpperCase()) + t.slice(j + 1); };
  const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.6, delay: 2 })
    .call(() => { b.textContent = imita(inp.value.trim() || 'Tu marca'); cop.style.setProperty('--tam', $('[data-frasco]').style.getPropertyValue('--tam')); }).set(e, { autoAlpha: 0 })
    .fromTo(cop, { xPercent: 170, rotation: 12, autoAlpha: 1 }, { xPercent: 0, rotation: 0, duration: 1.2, ease: 'power3.out' }).to({}, { duration: 1 })
    .fromTo(e, { autoAlpha: 0, scale: 2.4, rotation: -22 }, { autoAlpha: 1, scale: 1, rotation: -9, duration: .32, ease: 'power4.in' }).to(cop, { x: 10, duration: .06, repeat: 3, yoyo: true }).to({}, { duration: 1 })
    .to(cop, { xPercent: 190, rotation: 32, duration: .8, ease: 'power3.in' }).fromTo('.et b', { scale: 1 }, { scale: 1.07, duration: .2, repeat: 1, yoyo: true });
  vida($('.hero'), tl); vida($('.hero'), gsap.to('.frasco', { y: -12, duration: 2.6, ease: 'sine.inOut', repeat: -1, yoyo: true }));
}
