// @ts-nocheck
import { $, $$, gsap, opciones, pon, reduce, ScrollTrigger } from './base.js';
import { areas } from '../datos/contenido.js';
const org = $('[data-org]');
if (org) {
  const caja = $('.org', org), svg = $('svg', caja), bs = $$('button', caja), ps = $$('path', svg), hall = $('[data-hall]'), r = $('[data-r]'), m = $('[data-m]');
  let sel = 4, W = 0, H = 0;
  svg.removeAttribute('viewBox');
  const mide = () => { W = caja.clientWidth; H = caja.clientHeight; };
  // Cada área flota apenas y sigue al mouse; las líneas se redibujan con ella.
  const nodo = areas.map((q, i) => ({ dx: 0, dy: 0, f: i * 1.7, prof: 5 + (q.y > 60 ? 9 : q.y > 30 ? 5 : 0) })), mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  const pos = (i) => [areas[i].x / 100 * W + nodo[i].dx, areas[i].y / 100 * H + nodo[i].dy];
  const traza = () => ps.forEach((p) => { const [ax, ay] = pos(+p.dataset.a), [bx, by] = pos(+p.dataset.b), my = (ay + by) / 2; p.setAttribute('d', `M${ax} ${ay}V${my}H${bx}V${by}`); });
  const marca = () => { ps.forEach((p) => p.classList.toggle('on', +p.dataset.a === sel || +p.dataset.b === sel)); bs.forEach((b, i) => b.setAttribute('aria-pressed', i === sel)); };
  const ver = (i) => {
    sel = i; marca();
    const pone = () => { r.textContent = areas[i].r; m.textContent = areas[i].m; };
    if (reduce) { pone(); return; }
    gsap.killTweensOf([r, m]);
    gsap.timeline().to([r, m], { yPercent: -115, duration: .24, stagger: .05, ease: 'power2.in' }).add(pone).fromTo([r, m], { yPercent: 115 }, { yPercent: 0, duration: .55, stagger: .08, ease: 'power4.out' });
  };
  mide(); traza(); marca(); addEventListener('resize', () => { mide(); traza(); });

  let auto = null; const boton = $('[data-pausa]'), barra = $('[data-barra]');
  const manual = (v) => { auto?.[v ? 'pause' : 'play'](); boton.textContent = v ? 'Reanudar recorrido' : 'Pausar recorrido'; boton.dataset.quieto = v ? '1' : ''; hall.setAttribute('aria-live', v ? 'polite' : 'off'); };
  bs.forEach((b, i) => b.addEventListener('click', () => { if (auto) manual(true); ver(i); hall.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' }); }));
  if (reduce) hall.setAttribute('aria-live', 'polite');
  else {
    // Recorrido automático: se detiene al pasar el mouse, al enfocar o con el botón.
    $('[data-paso]').hidden = false;
    auto = gsap.fromTo(barra, { scaleX: 0 }, { scaleX: 1, duration: 4.4, ease: 'none', repeat: -1, delay: 1.6, onRepeat: () => ver((sel + 1) % bs.length) });
    const suelta = () => { if (!boton.dataset.quieto && vivo) auto.play(); };
    let vivo = true;
    boton.addEventListener('click', () => manual(!boton.dataset.quieto));
    caja.addEventListener('pointerenter', () => auto.pause()); caja.addEventListener('pointerleave', () => { mouse.x = mouse.y = 0; suelta(); });
    caja.addEventListener('focusin', () => auto.pause()); caja.addEventListener('focusout', suelta);
    if (matchMedia('(hover: hover)').matches) caja.addEventListener('pointermove', (e) => { const q = caja.getBoundingClientRect(); mouse.x = (e.clientX - q.left) / q.width - .5; mouse.y = (e.clientY - q.top) / q.height - .5; });

    // Pagos que bajan por las líneas; los que llegan al área elegida la hacen latir.
    const pagos = ps.flatMap((p, k) => [0, .5].map((d) => { const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('r', 4.5); svg.append(c); return { p, c, t: (d + k * .13) % 1, v: .2 + (k % 3) * .035 }; }));
    gsap.set(pagos.map((q) => q.c), { autoAlpha: 0 });
    const paso = (t, dt) => {
      mouse.sx += (mouse.x - mouse.sx) * .07; mouse.sy += (mouse.y - mouse.sy) * .07;
      nodo.forEach((n, i) => { n.dx = Math.sin(t * .8 + n.f) * 3.5 + mouse.sx * n.prof * 2.2; n.dy = Math.cos(t * .95 + n.f) * 4 + mouse.sy * n.prof * 1.6; bs[i].style.setProperty('--dx', n.dx.toFixed(2) + 'px'); bs[i].style.setProperty('--dy', n.dy.toFixed(2) + 'px'); });
      traza();
      for (const q of pagos) {
        const on = q.p.classList.contains('on'); q.t += q.v * (on ? 1.7 : 1) * Math.min(dt, 60) / 1000;
        if (q.t >= 1) { q.t -= 1; if (+q.p.dataset.b === sel) gsap.fromTo(bs[sel], { scale: 1.07 }, { scale: 1, duration: .4, ease: 'power2.out', overwrite: 'auto' }); }
        const l = q.p.getTotalLength(), z = q.p.getPointAtLength(l * q.t); q.c.setAttribute('cx', z.x); q.c.setAttribute('cy', z.y); q.c.setAttribute('r', on ? 7 : 4.5); q.c.classList.toggle('on', on);
      }
    };
    new IntersectionObserver(([e]) => { vivo = e.isIntersecting; gsap.ticker.remove(paso); if (vivo) gsap.ticker.add(paso); if (vivo) suelta(); else auto.pause(); }).observe(org);

    // Entrada: el titular sube palabra por palabra, las líneas se trazan y aparecen las áreas.
    const h = $('h1', org); h.innerHTML = h.textContent.split(' ').map((w) => `<span class="pal"><span>${w}</span></span>`).join(' ');
    gsap.from($$('.pal > span', h), { yPercent: 120, duration: .9, stagger: .06, ease: 'power4.out' });
    gsap.from('.hero .t p, .hero .t .btn', { y: 26, autoAlpha: 0, duration: .7, stagger: .1, delay: .5 });
    gsap.from(bs, { scale: 0, duration: .65, stagger: .12, delay: .25, ease: 'back.out(1.6)' });
    ps.forEach((p) => p.setAttribute('pathLength', 1)); gsap.fromTo(ps, { strokeDasharray: '1 1', strokeDashoffset: 1, animation: 'none' }, { strokeDashoffset: 0, duration: .8, stagger: .1, delay: .4, ease: 'power2.inOut', onComplete: () => { ps.forEach((p) => p.removeAttribute('pathLength')); gsap.set(ps, { clearProps: 'all' }); } });
    gsap.to(pagos.map((q) => q.c), { autoAlpha: 1, duration: .5, delay: 2, stagger: .04 });

    // Fotos y video: se abren al bajar.
    gsap.fromTo('[data-px]', { scale: 1.35 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.sala', start: 'top bottom', end: 'bottom 60%', scrub: true } });
    gsap.fromTo('.sala figure', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: 'power3.inOut', scrollTrigger: { trigger: '.sala', start: 'top 70%' } });
    gsap.from('.sala .w > div > *', { x: 60, autoAlpha: 0, duration: .8, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.sala', start: 'top 60%' } });
    gsap.fromTo('[data-alto] video', { clipPath: 'inset(16% 24% 16% 24% round 10px)', scale: 1.2 }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', scale: 1, ease: 'none', scrollTrigger: { trigger: '[data-alto]', start: 'top 85%', end: 'top 5%', scrub: .4 } });
    gsap.from('[data-alto] .q', { xPercent: 100, duration: .9, ease: 'power4.out', scrollTrigger: { trigger: '[data-alto]', start: 'top 25%' } });
  }
}
const ras = $('[data-rastro]');
if (ras) {
  const ls = $$('li', ras), linea = $('.linea', ras), movil = matchMedia('(max-width: 820px)');
  // El avance se mide sobre los puntos reales para que el monto pase justo por cada uno.
  const va = (p) => {
    ras.style.setProperty('--p', p); const c = linea.getBoundingClientRect();
    ls.forEach((l) => { const q = l.getBoundingClientRect(), d = movil.matches ? (q.top + 14 - c.top) / c.height : (q.left - c.left) / c.width; l.classList.toggle('on', p >= d - .005); });
    ras.classList.toggle('corto', ls[2].classList.contains('on'));
  };
  const quieto = reduce || matchMedia('(max-height: 560px)').matches;
  if (quieto) va(1); else { va(0); ScrollTrigger.create({ trigger: ras, start: 'top 76px', end: 'bottom bottom', scrub: true, onUpdate: (e) => va(Math.min(1, e.progress / .86)) }); }
}
const ele = $$('.ele > li');
if (ele.length && !reduce) { gsap.fromTo(ele, { clipPath: 'inset(100% 0 0 0 round 6px)' }, { clipPath: 'inset(0% 0 0 0 round 6px)', duration: .9, stagger: .13, ease: 'power4.out' }); gsap.from($$('.ele h2, .ele p'), { y: 24, autoAlpha: 0, stagger: .05, delay: .5, duration: .5 }); }
const per = $('[data-per]');
if (per) {
  const qs = $$('[data-q]', per), r = new Map();
  if (!reduce) gsap.from(qs, { x: -40, autoAlpha: 0, stagger: .06, duration: .5 });
  qs.forEach((q) => opciones($('.ops', q), (v) => {
    r.set(q, v === q.dataset.malo); const f = qs.filter((x) => r.get(x)), n = f.length, falta = qs.length - r.size, t = falta && n < 4 ? `Faltan ${falta}` : n >= 4 ? 'Alto' : n >= 2 ? 'Medio' : 'Bajo';
    $('[data-t]').textContent = falta && n < 4 ? (falta === 1 ? 'Falta 1 respuesta' : `Faltan ${falta} respuestas`) : t;
    $$('.me i', per).forEach((i, k) => i.classList.toggle('on', k < n)); $('[data-l]').replaceChildren(...f.map((x) => Object.assign(document.createElement('li'), { textContent: x.dataset.q })));
    pon('consulta', `Perfil de riesgo: ${$('[data-t]').textContent.toLowerCase()}${n ? '\n' + f.map((x) => '- ' + x.dataset.q).join('\n') : ''}`);
  }));
}
