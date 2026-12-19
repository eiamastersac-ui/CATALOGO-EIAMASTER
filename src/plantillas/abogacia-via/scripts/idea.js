// @ts-nocheck
import { $, $$, gsap, late, opciones, pon, reduce, ScrollTrigger, vida } from './base.js';
import { UIT } from '../datos/contenido.js';
const hero = $('[data-hero]');
if (hero) {
  // La línea amarilla avanza en la perspectiva real de la foto (horizonte en y = 524 de 1197).
  const x = $('[data-linea]').getContext('2d'), Y = 524, P = .0007, cx = (y) => -.000218712 * y * y + .0217022 * y + 946.093;
  const pinta = (t) => {
    x.clearRect(0, 0, 1800, 1197); x.fillStyle = '#eba417'; const f = 1 - (t * .9) % 1;
    for (let n = 1; n < 46; n++) {
      const u = (n + f) * P, y1 = Math.min(1205, Y + 1 / u), y0 = Y + 1 / (u + P * .44); if (y0 > 1200 || y1 - y0 < .5) continue;
      const a = .0175 * (y0 - Y), b = .0175 * (y1 - Y), m = (y0 + y1) / 2, c = .0175 * (m - Y); x.globalAlpha = Math.min(1, (y1 - Y) / 60);
      x.beginPath(); x.moveTo(cx(y0) - a, y0); x.lineTo(cx(y0) + a, y0); x.lineTo(cx(m) + c, m); x.lineTo(cx(y1) + b, y1); x.lineTo(cx(y1) - b, y1); x.lineTo(cx(m) - c, m); x.fill();
    }
  };
  pinta(0);
  if (!reduce) {
    vida(hero, late((t) => pinta(t)));
    gsap.from('[data-tit] span', { yPercent: (i) => 190 - i * 70, duration: 1.5, stagger: .12, ease: 'power3.out' });
    gsap.from('.dat', { y: 60, autoAlpha: 0, duration: .8, delay: .9, ease: 'power3.out' });
    const st = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };
    gsap.to('[data-su]', { scale: 1.42, ease: 'none', scrollTrigger: st }); gsap.to('.ci', { scale: 1.1, ease: 'none', scrollTrigger: { ...st } }); gsap.to('[data-tit]', { yPercent: 46, ease: 'none', scrollTrigger: { ...st } });
    // Las coberturas crecen desde el piso, cada una hasta su altura.
    const hor = innerWidth < 821; gsap.from('[data-cols] .c', { [hor ? 'scaleX' : 'scaleY']: 0, ease: 'power2.out', stagger: .12, scrollTrigger: { trigger: '[data-cols]', start: 'top 88%', end: 'top 25%', scrub: .5 } });
    gsap.fromTo('[data-let] h2', { '--y': '0%' }, { '--y': '100%', ease: 'none', scrollTrigger: { trigger: '[data-let]', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('[data-px]', { scale: 1.5, rotation: -7 }, { scale: 1.12, rotation: 0, ease: 'none', scrollTrigger: { trigger: '[data-qui]', start: 'top bottom', end: 'bottom bottom', scrub: true } });
    gsap.from('[data-qui] .p', { x: 90, autoAlpha: 0, duration: .7, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: '[data-qui] .t', start: 'top 75%' } });
  }
  ScrollTrigger.create({ start: 24, end: 999999, toggleClass: { targets: '[data-cab]', className: 'lleno' } });
  // La cámara recorre el auto: cada momento tiene su encuadre.
  const foto = $('[data-foto]'), cu = $('[data-cuando]'), ls = $$('[data-mom] li');
  const ve = (l) => { const [z, a, b] = l.dataset.z.split(' ').map(Number); foto.style.transformOrigin = `${a}% ${b}%`; foto.style.transform = `scale(${z})`; if (cu.textContent !== l.dataset.c) { cu.textContent = l.dataset.c; if (!reduce) gsap.fromTo(cu, { xPercent: -30, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: .45, ease: 'power3.out' }); } };
  ls.forEach((l) => ScrollTrigger.create({ trigger: l, start: 'top 58%', end: 'bottom 58%', onToggle: (s) => s.isActive && ve(l) }));
}
if (!reduce && $('[data-lis]')) { gsap.from($$('[data-lis] li > *'), { y: 46, autoAlpha: 0, duration: .6, stagger: .05, ease: 'power3.out' }); gsap.fromTo('[data-ban]', { yPercent: -10, scale: 1.25 }, { yPercent: 6, scale: 1.1, ease: 'none', scrollTrigger: { trigger: '.ban', start: 'top bottom', end: 'bottom top', scrub: true } }); }
const soa = $('[data-soa]');
if (soa) {
  const cs = $$('.c', soa), p = $('[data-p]'), s = (n) => 'S/ ' + Math.round(n).toLocaleString('es-PE'), c = { v: 0 }; let seg = 'si';
  const va = () => {
    const on = cs.filter((b) => b.getAttribute('aria-pressed') === 'true'), u = on.reduce((a, b) => a + +b.dataset.u, 0), n = +p.value, t = u * UIT * n; $('[data-o]').textContent = n;
    gsap.to(c, { v: t, duration: reduce ? 0 : .5, overwrite: true, onUpdate: () => { $('[data-tot]').textContent = s(c.v); } });
    $('[data-d]').textContent = !u ? 'Marca al menos una consecuencia.' : seg === 'si' ? `${u} UIT por persona${n > 1 ? `, ${n} personas` : ''}. Se pide a la aseguradora o a la AFOCAT con la denuncia y los informes.` : 'Son los montos de referencia. Sin seguro se reclama al conductor y al propietario, y en caso de fuga se evalúa el fondo de compensación.';
    pon('consulta', `Accidente de tránsito. ${on.map((b) => b.dataset.t).join(', ') || 'Sin marcar'}. Personas: ${n}. Vehículo ${seg === 'si' ? 'con' : 'sin'} seguro. Tope referencial: ${s(t)}.`);
  };
  cs.forEach((b) => b.addEventListener('click', () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); va(); })); p.addEventListener('input', va); opciones($('[data-g]'), (v) => { seg = v; va(); }); va();
  if (!reduce) gsap.from(cs, { [innerWidth < 821 ? 'scaleX' : 'scaleY']: 0, duration: .8, stagger: .08, ease: 'power3.out' });
}
