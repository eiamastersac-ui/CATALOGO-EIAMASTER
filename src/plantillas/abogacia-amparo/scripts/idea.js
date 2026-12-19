// @ts-nocheck
import { $, $$, fecha, gira, gsap, late, opciones, pon, reduce, vida } from './base.js';
const hero = $('[data-hero]');
if (hero) {
  // Rueda de derechos: el que pasa por el centro crece y se enciende.
  const rue = $('[data-rueda]'), ss = $$('span', rue), n = ss.length;
  const va = (t) => { const paso = rue.clientHeight / 4.6, f = (t / 2.1) % n; ss.forEach((s, i) => { let d = i - f; d = ((d + n / 2) % n + n) % n - n / 2; const a = Math.abs(d), k = Math.max(0, 1 - a * .42); gsap.set(s, { yPercent: -50, y: Math.sign(d) * paso * (a < 1 ? a * 1.05 : 1.05 + (a - 1) * .72), x: a * a * 10, scale: .34 + .66 * Math.max(0, k * k), opacity: a > 3.4 ? 0 : Math.max(.16, 1 - a * .55) }); }); };
  if (reduce) va(2.1); else { let t0 = 0, u = 0; vida(hero, late((_, dt) => { u += Math.min(dt, 60) / 1000; const c = Math.floor(u / 2.1), r = (u / 2.1) % 1, e = r < .42 ? 0 : gsap.parseEase('power3.inOut')((r - .42) / .58); va((c + e) * 2.1); })); va(0);
    gsap.from('.hero .t > *', { y: 46, autoAlpha: 0, duration: .8, stagger: .12, ease: 'power3.out' });
    gsap.fromTo('[data-plaza]', { '--c': 1 }, { '--c': 0, ease: 'none', scrollTrigger: { trigger: '[data-plaza]', start: 'top 40%', end: '60% bottom', scrub: .4 } });
    gsap.from('.plaza .q', { xPercent: -100, ease: 'none', scrollTrigger: { trigger: '[data-plaza]', start: '22% top', end: '46% top', scrub: .4 } });
    gsap.fromTo('[data-px]', { yPercent: -8, scale: 1.2 }, { yPercent: 6, scale: 1.1, ease: 'none', scrollTrigger: { trigger: '.pub', start: 'top bottom', end: 'bottom top', scrub: true } });
  }
  addEventListener('resize', () => reduce && va(2.1));
  const g = $('[data-gar]'); opciones(g, () => {}); gira(g, 3.4);
}
if (!reduce && $('[data-pp]')) gsap.from($$('[data-pp] li'), { y: 50, autoAlpha: 0, duration: .6, stagger: .09, ease: 'power3.out' });
const gui = $('[data-gui]');
if (gui) {
  const R = {
    libertad: ['Hábeas corpus', 'Lo puede presentar cualquiera a favor de la persona afectada, sin firma de abogado ni formalidades.', 0],
    derecho: ['Amparo', 'Para frenar el acto que vulnera el derecho y volver las cosas al estado anterior.', 60],
    judicial: ['Amparo contra resolución', 'Solo si la resolución ya es firme y la afectación es evidente.', 30],
    info: ['Hábeas data', 'Guarda el cargo de tu solicitud y la respuesta, o la prueba de que no respondieron.', 60],
    datos: ['Hábeas data', 'Primero reclama por documento de fecha cierta. Si en diez días útiles no responden o responden mal, se demanda.', 60],
    norma: ['Cumplimiento', 'Primero reclama por documento de fecha cierta y espera diez días útiles.', 60],
  }, dia = $('[data-dia]'), iso = (d) => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); let k = 'derecho'; dia.value = iso(new Date());
  const va = () => {
    const [t, d, n] = R[k]; $('[data-t]').textContent = t; $('[data-d]').textContent = d; let l = 'Preséntalo mientras dure la afectación. Cada hora cuenta.';
    if (n) { const f = new Date((dia.value || iso(new Date())) + 'T12:00'), h = new Date(); let q = n; while (q) { f.setDate(f.getDate() + 1); if (f.getDay() % 6) q--; } l = f < h ? `El plazo de ${n} días hábiles habría vencido el ${fecha(f)}. Revisemos si hay una excepción.` : `${n} días hábiles: hasta el ${fecha(f)}.`; if (k === 'info' || k === 'datos' || k === 'norma') l = `Plazo a vigilar: ${l}`; }
    $('[data-l]').textContent = l; pon('consulta', `${$('[aria-pressed="true"]', gui).textContent}.\nCorresponde evaluar: ${t}.\n${l}`); if (!reduce) gsap.fromTo('[data-t]', { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .4, ease: 'power3.out' });
  };
  opciones($('.ops', gui), (v) => { k = v; va(); }); dia.addEventListener('input', va); va();
}
