// @ts-nocheck
import { $, $$, gsap, opciones, pon, reduce, ScrollTrigger, vida } from './base.js';
import { listas, lotes } from '../datos/contenido.js';
const vue = $('[data-vue]');
if (vue) {
  // La cámara sobrevuela la foto y se detiene sobre cada lote.
  const mapa = $('[data-mapa]'), rs = $$('rect', mapa), fi = $('[data-ficha]'), cam = { x: 0, y: 0, z: 1 };
  const base = () => Math.max(vue.clientWidth, vue.clientHeight * 1800 / 1013);
  const pinta = () => gsap.set(mapa, { x: cam.x, y: cam.y, scale: cam.z });
  const meta = (i) => { const w = base(), h = w * 1013 / 1800, [x, y, a, b] = lotes[i].c, movil = innerWidth < 821, z = movil ? 2.3 : 2.1, W = vue.clientWidth, H = vue.clientHeight; return { z, x: gsap.utils.clamp(W - w * z, 0, W * (movil ? .5 : .74) - (x + a / 2) / 100 * w * z), y: gsap.utils.clamp(H - h * z, 0, H * (movil ? .3 : .36) - (y + b / 2) / 100 * h * z) }; };
  const pone = (i) => { rs.forEach((r, k) => r.classList.toggle('on', k === i)); ['t', 'e', 'q'].forEach((k) => { $(`[data-${k}]`, fi).textContent = lotes[i][k]; }); };
  const mide = () => { mapa.style.width = base() + 'px'; Object.assign(cam, meta(ya)); pinta(); };
  let ya = 0; mide(); let an = innerWidth; addEventListener('resize', () => { if (innerWidth !== an) { an = innerWidth; mide(); } });
  if (!reduce) {
    const tl = gsap.timeline({ repeat: -1 });
    lotes.forEach((_, k) => { const i = (k + 1) % lotes.length; tl.to(fi, { yPercent: 18, autoAlpha: 0, duration: .3 }, '+=2.6').add(() => { ya = i; const m = meta(i); gsap.to(cam, { x: m.x, y: m.y, z: m.z, duration: 1.7, ease: 'power2.inOut', onUpdate: pinta }); }).add(() => pone(i), '+=1.2').fromTo(fi, { yPercent: 18, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: .45, ease: 'power3.out', immediateRender: false }); });
    vida(vue, tl);
    const m = { ...cam }; Object.assign(cam, { x: (vue.clientWidth - base()) / 2, y: 0, z: 1 }); pinta(); gsap.to(cam, { ...m, duration: 2.2, ease: 'power3.inOut', onUpdate: pinta });
    if (innerWidth > 820) gsap.from('.pan', { xPercent: -100, duration: 1.1, ease: 'power4.out' });
    gsap.from('.pan > *', { y: 40, autoAlpha: 0, duration: .7, stagger: .12, delay: .5 });
    gsap.fromTo('[data-cambia]', { '--c': 100 }, { '--c': 0, ease: 'none', scrollTrigger: { trigger: '[data-cambia]', start: 'top 10%', end: 'bottom bottom', scrub: .4 } });
  }
  const ls = $$('[data-part] li'), an2 = $('[data-an]');
  if (reduce) ls.forEach((l) => l.classList.add('on'));
  else ls.forEach((l) => ScrollTrigger.create({ trigger: l, start: 'top 58%', end: 'bottom 58%', onToggle: (s) => { l.classList.toggle('on', s.isActive); if (s.isActive && an2.textContent !== l.dataset.a) { gsap.fromTo(an2, { yPercent: 22, autoAlpha: .2 }, { yPercent: 0, autoAlpha: 1, duration: .35, ease: 'power3.out' }); an2.textContent = l.dataset.a; } } }));
}
const lis = $('[data-lis]');
if (lis) {
  const ul = $('[data-ul]', lis);
  const cuenta = () => { const cs = $$('input', ul), n = cs.filter((c) => c.checked).length, f = cs.filter((c) => !c.checked).map((c) => c.value); $('[data-n]').textContent = `${n}/${cs.length}`; $('[data-p]').textContent = f.length ? `Falta: ${f[0].toLowerCase()}${f.length > 1 ? ` y ${f.length - 1} más` : ''}.` : 'Tienes todo para leerlo con un abogado.'; pon('consulta', `Compra: ${$('[aria-pressed="true"]', lis).textContent.toLowerCase()}. Revisado ${n} de ${cs.length}.${f.length ? '\nFalta:\n' + f.map((x) => '- ' + x).join('\n') : ''}`); };
  const va = (v) => { ul.replaceChildren(...listas[v][1].map((t) => { const l = document.createElement('li'), b = document.createElement('label'), i = document.createElement('input'); i.type = 'checkbox'; i.value = t; b.append(i, t); l.append(b); return l; })); if (!reduce) gsap.from($$('li', ul), { x: -30, autoAlpha: 0, stagger: .045, duration: .4 }); cuenta(); };
  ul.addEventListener('change', cuenta); opciones($('.ops', lis), va); va('depa');
}
const alc = $('[data-alc]');
if (alc) {
  const s = (n) => 'S/ ' + Math.round(n).toLocaleString('es-PE'), p = $('[data-precio]'), a = $('[data-auto]'), c = { v: 0 };
  const va = () => { const b = Math.max(+p.value || 0, +a.value || 0), g = Math.max(0, b - 55000), t = g * .03; $('[data-b]').textContent = s(b); $('[data-g]').textContent = s(g); $('[data-l]').style.setProperty('--v', b ? Math.min(100, 5500000 / b) : 100); gsap.to(c, { v: t, duration: reduce ? 0 : .5, overwrite: true, onUpdate: () => { $('[data-t]').textContent = s(c.v); } }); pon('consulta', `Compra de ${s(b)}. Alcabala estimada: ${s(t)}.`); };
  opciones($('.ops', alc), (v) => { p.value = v; a.value = Math.round(v * .65); va(); }); [p, a].forEach((i) => i.addEventListener('input', va)); va();
}
