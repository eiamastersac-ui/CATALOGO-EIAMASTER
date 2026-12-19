// @ts-nocheck
import { $, $$, fecha, gsap, opciones, pon, reduce, ScrollTrigger, vida } from './base.js';
const ch = $('[data-chat]');
if (ch && !reduce) {
  // El chat se repite: mensajes sin solución hasta que aparece la hoja de reclamación.
  const ms = $$('.m', ch), ho = $('[data-hoja]'), esc = document.createElement('div'); esc.className = 'esc'; esc.innerHTML = '<i></i><i></i><i></i>'; ch.insertBefore(esc, ho);
  const tl = gsap.timeline({ repeat: -1, repeatDelay: .3 });
  tl.set(ms.slice(1), { display: 'none' }).set(esc, { display: 'none' }).set(ho, { yPercent: 130 });
  ms.forEach((m, i) => { tl.set(m, { display: 'block' }, i ? '+=.55' : 0).fromTo(m, { scale: .5, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: .4, ease: 'power3.out' }); if (i === 0 || i === 2) tl.set(esc, { display: 'flex' }, '+=.15').set(esc, { display: 'none' }, '+=.7'); });
  tl.set(esc, { display: 'flex' }, '+=.5').to({}, { duration: 1.7 }).set(esc, { display: 'none' }).to(ho, { yPercent: 0, duration: .8, ease: 'power4.out' }).from($$('h2, dl div, p', ho), { autoAlpha: 0, x: -24, stagger: .12, duration: .4 }, '-=.35').to({}, { duration: 4 }).to([ms, ho], { autoAlpha: 0, duration: .4 }).set([ms, ho], { clearProps: 'opacity,visibility' });
  vida(ch, tl);
  gsap.from('.hero .t > *', { y: 40, autoAlpha: 0, duration: .7, stagger: .1, ease: 'power3.out' });
  gsap.fromTo('.vid video', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.vid', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  gsap.from('.vid .g', { scale: .4, autoAlpha: 0, transformOrigin: '0 100%', duration: .7, ease: 'power4.out', scrollTrigger: { trigger: '.vid', start: 'top 40%' } });
}
const sep = $('[data-sep]');
if (sep) $('[data-fr]').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  const a = b.getBoundingClientRect(), l = document.createElement('li'); l.textContent = b.textContent; $(`[data-c="${b.dataset.k}"]`).append(l);
  const z = l.getBoundingClientRect(), otro = b.nextElementSibling || b.previousElementSibling; b.remove(); otro?.focus({ preventScroll: true });
  if (!reduce) gsap.from(l, { x: a.left - z.left, y: a.top - z.top, scale: 1.15, duration: .6, ease: 'power3.inOut' });
  if (!$('[data-fr] button')) { const p = document.createElement('p'); p.style.fontSize = '20px'; p.textContent = 'Ya sabes distinguirlos. Los dos se registran en el mismo libro.'; $('[data-fr]').append(p); }
});
const q = $('[data-q15]');
if (q) {
  const ds = $$('li', q), fa = $('[data-fase]'), T = [[1, 'Registras el reclamo y guardas tu copia.'], [4, 'La empresa revisa. Sábados y domingos no cuentan.'], [9, 'Si te llaman, pide que también lo escriban.'], [15, 'Último día. Si no responden o no te convence, toca INDECOPI.']];
  const va = (n) => { ds.forEach((d) => d.classList.toggle('on', d.dataset.h && +d.dataset.h <= n)); const t = T.filter(([k]) => k <= Math.max(1, n)).at(-1)[1]; if (fa.textContent !== t) fa.textContent = t; };
  if (reduce) va(15); else ScrollTrigger.create({ trigger: q, start: 'top 30%', end: 'bottom 110%', onUpdate: (s) => va(Math.round(s.progress * 15)) });
}
if (!reduce && $('[data-cfr]')) gsap.from($$('[data-cfr] li'), { scale: .8, autoAlpha: 0, transformOrigin: '0 100%', duration: .5, stagger: .07, ease: 'power3.out' });
const red = $('[data-red]');
if (red) {
  const e = { paso: 'llegó con fallas', pide: 'el cambio por uno en buen estado' }, g = (k) => $(`[data-${k}]`, red), iso = (d) => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); g('dia').value = iso(new Date());
  const va = () => {
    const que = g('que').value.trim() || 'un producto', m = +g('monto').value || 0, t = `Compré ${que}${m ? ` por S/ ${m.toLocaleString('es-PE')}` : ''} y ${e.paso}.\n\nAvisé a la empresa y no me dieron una solución.\n\nPido ${e.pide}. Adjunto comprobante, fotos y mensajes.`;
    g('texto').textContent = t; const d = new Date((g('dia').value || iso(new Date())) + 'T12:00'); let n = 0; while (n < 15) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) n++; } g('lim').textContent = fecha(d); pon('consulta', t + `\n\nFecha límite de respuesta: ${fecha(d)}`);
  };
  $$('[data-g]', red).forEach((f) => opciones(f, (v) => { e[f.dataset.g] = v; va(); })); $$('input', red).forEach((i) => i.addEventListener('input', va)); va();
  g('copia').addEventListener('click', async () => { try { await navigator.clipboard.writeText(g('texto').textContent); g('copia').textContent = 'Copiado'; } catch { g('copia').textContent = 'Selecciona el texto para copiarlo'; } setTimeout(() => { g('copia').textContent = 'Copiar texto'; }, 2200); });
}
