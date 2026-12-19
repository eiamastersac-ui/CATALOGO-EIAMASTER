// @ts-nocheck
import { $, $$, fecha, gsap, opciones, pon, reduce, gira, vida } from './base.js';
const hero = $('[data-hero]');
if (hero) {
  const cab = $('[data-cab]'), ve = () => cab.classList.toggle('lleno', scrollY > 30); ve(); addEventListener('scroll', ve, { passive: true });
  const hora = () => $$('[data-z]').forEach((e) => { e.textContent = new Intl.DateTimeFormat('es-PE', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: e.dataset.z }).format(new Date()); e.style.setProperty('--s', new Date().getSeconds() / 59); }); hora(); setInterval(hora, 1000);
  if (!reduce) {
    gsap.from('.hero h1', { yPercent: 45, autoAlpha: 0, duration: .9, ease: 'power4.out' }); gsap.from('.reloj', { y: 30, autoAlpha: 0, stagger: .12, delay: .5, duration: .6 });
    gsap.fromTo('.hero > img', { scale: 1.16 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.fromTo('.retr img', { objectPosition: '50% 0%' }, { objectPosition: '50% 45%', ease: 'none', scrollTrigger: { trigger: '.retr', start: 'top bottom', end: 'bottom top', scrub: true } });
  }
  const cam = $('[data-cam]'), corre = () => gsap.fromTo($$('[data-t]:not([hidden]) li', cam), { '--x': 0 }, { '--x': 1, duration: reduce ? 0 : .45, stagger: reduce ? 0 : .32, ease: 'none' });
  opciones($('.ops', cam), (v) => { $$('[data-t]', cam).forEach((t) => { t.hidden = t.dataset.t !== v; }); corre(); });
  gira($('.ops', cam), 5); new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { corre(); o.disconnect(); } }, { threshold: .35 }).observe(cam);
}
const calc = $('[data-calc]');
if (calc) {
  const f = $('[data-f]'), hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  f.value = iso(hoy); f.max = iso(hoy);
  const pinta = () => {
    if (!f.value) return; const [y, m, d] = f.value.split('-').map(Number), ini = new Date(y, m - 1, d), fin = new Date(y, m - 1, d + 60), pas = Math.round((hoy - ini) / 864e5), n = 60 - pas;
    if (pas < 0) { $('[data-d2]').textContent = 'Revisa la fecha'; $('[data-d3]').textContent = 'La detención no puede ser futura.'; return; }
    $('[data-d2]').textContent = new Intl.DateTimeFormat('es-PE', { day: 'numeric', month: 'long' }).format(fin);
    $('[data-d3]').textContent = n > 0 ? `${pas === 1 ? 'Ha pasado 1 día' : `Han pasado ${pas} días`} y ${n === 1 ? 'queda 1' : `quedan ${n}`}.` : n === 0 ? 'El plazo termina hoy.' : `El plazo terminó hace ${-n === 1 ? '1 día' : `${-n} días`}. Si no llegó la solicitud formal, se puede pedir el cese de la detención.`;
    const is = $$('.dias i', calc); is.forEach((i) => i.classList.remove('p')); is.slice(0, Math.max(0, Math.min(60, pas))).forEach((i, k) => setTimeout(() => i.classList.add('p'), reduce ? 0 : k * 12));
    pon('consulta', `Detención: ${fecha(ini)}\nLímite de 60 días: ${fecha(fin)}`);
  };
  f.addEventListener('input', pinta); pinta();
}
if (hero && !reduce) {
  // El pedido viaja a un país y la respuesta vuelve.
  const ru = $('.ruta'), an = $('.an', ru), va = $('.va', ru), L = an.getTotalLength(), q = { t: 0 };
  const pon1 = () => { const p = an.getPointAtLength(L * q.t); va.setAttribute('cx', p.x); va.setAttribute('cy', p.y); ru.style.setProperty('--o', 1 - q.t); }; pon1();
  vida(hero, gsap.to(q, { t: 1, duration: 3.6, ease: 'sine.inOut', repeat: -1, yoyo: true, repeatDelay: .5, onUpdate: pon1 }));
  vida(hero, gsap.fromTo('.hero > img', { objectPosition: '42% 50%' }, { objectPosition: '58% 50%', duration: 14, ease: 'sine.inOut', repeat: -1, yoyo: true }));
  const se = $('[data-sesenta]'), is = $$('i', se);
  gsap.to({ n: 60 }, { n: 0, ease: 'none', scrollTrigger: { trigger: '.banda', start: 'top 60%', end: 'bottom 70%', scrub: .3 }, onUpdate() { const n = Math.round(this.targets()[0].n); $('b', se).textContent = n; is.forEach((i, k) => i.classList.toggle('f', k >= n)); } });
}
