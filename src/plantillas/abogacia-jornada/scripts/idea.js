// @ts-nocheck
import { $, $$, gsap, pon, reduce, ScrollTrigger, vida } from './base.js';
const dia = $('[data-dia]');
if (dia) {
  const ex = $('[data-ex]'), reloj = $('[data-reloj]');
  // El día corre: al pasar las 17:00 la palabra "extra" se ensancha con cada minuto.
  const va = (t) => { dia.style.setProperty('--t', t); const m = Math.round(t * 60); reloj.textContent = String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); ex.style.setProperty('--s', (60 + 90 * Math.min(1, Math.max(0, (t - 17) / 3.5))).toFixed(1)); };
  if (reduce) va(20.5);
  else {
    const s = { t: 7 }; va(7);
    const tl = gsap.timeline({ repeat: -1, repeatDelay: .4, onUpdate: () => va(s.t) }).to(s, { t: 17, duration: 4.2, ease: 'none' }).to(s, { t: 20.5, duration: 5, ease: 'none' }).to(s, { t: 22.6, duration: 1.6, ease: 'none' }).to(s, { t: 7, duration: .9, ease: 'power2.inOut' });
    vida(dia, tl);
    gsap.from('.hero h1 > span', { yPercent: 60, autoAlpha: 0, duration: .8, stagger: .09, ease: 'power4.out' });
    gsap.from('.hero .abajo > *', { y: 24, autoAlpha: 0, duration: .6, stagger: .1, delay: .45 });
    $$('[data-suma] li').forEach((l) => { gsap.fromTo(l, { width: '34%' }, { width: () => l.style.getPropertyValue('--v') / 135 * 100 + '%', ease: 'none', scrollTrigger: { trigger: l, start: 'top 95%', end: 'top 45%', scrub: .5 } }); });
    const tu = $('[data-turnos]');
    gsap.matchMedia().add('(min-width: 821px)', () => {
      gsap.to('.tira', { xPercent: -66.6667, ease: 'none', scrollTrigger: { trigger: tu, start: 'top top', end: 'bottom bottom', scrub: .4 } });
      $$('article img', tu).forEach((i) => gsap.fromTo(i, { xPercent: -7 }, { xPercent: 7, ease: 'none', scrollTrigger: { trigger: tu, start: 'top bottom', end: 'bottom top', scrub: true } }));
    });
    $$('[data-pruebas] li').forEach((l) => gsap.fromTo(l, { '--k': 0 }, { '--k': 1, ease: 'none', scrollTrigger: { trigger: l, start: 'top 88%', end: 'top 48%', scrub: .3 } }));
  }
}
const cas = $$('[data-cas] li');
if (cas.length && !reduce) gsap.from(cas, { y: 46, autoAlpha: 0, duration: .6, stagger: .07, ease: 'power3.out' });
const cal = $('[data-cal]');
if (cal) {
  const s = (n) => 'S/ ' + n.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }), g = (k) => $(`[data-${k}]`, cal), ver = { n: 0 }, is = $$('.sem i', cal);
  const va = () => {
    const sueldo = Math.max(0, +g('sueldo').value || 0), h = +g('horas').value, d = +g('dias').value, hora = sueldo / 240, a = Math.min(2, h), b = Math.max(0, h - 2), v1 = hora * 1.25 * a * d, v2 = hora * 1.35 * b * d;
    g('o1').textContent = h.toLocaleString('es-PE'); g('o2').textContent = d; g('hora').textContent = s(hora); g('t1').textContent = `${(a * d).toLocaleString('es-PE')} horas al 25 %`; g('t2').textContent = `${(b * d).toLocaleString('es-PE')} horas al 35 %`; g('v1').textContent = s(v1); g('v2').textContent = s(v2);
    is.forEach((x, i) => { x.className = i < 6 ? 'n' : i - 6 < a ? 'a' : i - 6 < h ? 'b' : ''; });
    gsap.to(ver, { n: v1 + v2, duration: reduce ? 0 : .5, ease: 'power2.out', overwrite: true, onUpdate: () => { g('total').textContent = s(ver.n); } });
    pon('consulta', `Horas extra: ${h} por día, ${d} días al mes, sueldo de ${s(sueldo)}.\nCálculo referencial: ${s(v1 + v2)} al mes.`);
  };
  $$('input', cal).forEach((i) => i.addEventListener('input', va)); va();
}
