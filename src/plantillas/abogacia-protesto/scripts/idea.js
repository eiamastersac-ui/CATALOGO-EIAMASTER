// @ts-nocheck
import { $, $$, fecha, gsap, opciones, pon, reduce, vida } from './base.js';
const hero = $('[data-hero]');
if (hero) {
  const ds = $$('[data-reg] i'), se = $('[data-se]'), es = $$('[data-e]'), tx = es.map((e) => e.textContent);
  if (reduce) ds.slice(0, 6).forEach((d) => d.classList.add('on'));
  else {
    // La letra se escribe, vence, recibe el sello y empieza la cuenta de 15 días.
    const s = { d: 0 }, tl = gsap.timeline({ repeat: -1, repeatDelay: .6 }), dia = () => ds.forEach((x, i) => x.classList.toggle('on', i < Math.floor(s.d)));
    tl.set(se, { autoAlpha: 0 }).add(() => { s.d = 0; dia(); });
    es.forEach((e, i) => { const c = { n: i < 1 ? tx[i].length : 0 }; tl.fromTo(c, { n: 0 }, { n: tx[i].length, duration: .18 + tx[i].length * .022, ease: 'none', onStart: () => { e.textContent = ''; }, onUpdate: () => { e.textContent = tx[i].slice(0, Math.round(c.n)) || '\u00a0'; } }, i ? '>.05' : 0); });
    tl.fromTo(se, { scale: 2.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: .28, ease: 'power4.in' }, '+=.5').fromTo('[data-let]', { y: 0 }, { y: 7, duration: .07, yoyo: true, repeat: 1 }).to(s, { d: 15.9, duration: 5.6, ease: 'none', onUpdate: dia }, '+=.3').to({}, { duration: 1 });
    vida(hero, tl);
    gsap.from('.hero .t > *', { y: 44, autoAlpha: 0, duration: .8, stagger: .12, ease: 'power3.out' });
    gsap.from('[data-esc] li', { scaleY: 0, ease: 'power2.out', stagger: .22, scrollTrigger: { trigger: '[data-esc] ol', start: 'top 88%', end: 'bottom 88%', scrub: .5 } });
    gsap.fromTo('[data-tel] > img', { scale: 1.35 }, { scale: 1.02, ease: 'none', scrollTrigger: { trigger: '[data-tel]', start: 'top bottom', end: 'bottom bottom', scrub: true } });
    if (innerWidth > 820) gsap.from('[data-tel] .q', { xPercent: 100, duration: .9, ease: 'power4.out', scrollTrigger: { trigger: '[data-tel]', start: 'top 45%' } });
    gsap.from('[data-tit] li', { x: -50, autoAlpha: 0, duration: .6, stagger: .09, ease: 'power3.out', scrollTrigger: { trigger: '[data-tit]', start: 'top 78%' } });
  }
}
if (!reduce && $('[data-cob]')) gsap.from($$('[data-cob] li'), { x: -70, autoAlpha: 0, duration: .7, stagger: .11, ease: 'power3.out' });
const plz = $('[data-plz]');
if (plz) {
  const dia = $('[data-dia]'), ul = $('[data-ul]'), iso = (d) => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); let k = 'letra'; { const h = new Date(); h.setDate(h.getDate() - 6); dia.value = iso(h); }
  const mas = (d, n, u) => { const f = new Date(d); if (u === 'd') f.setDate(f.getDate() + n); else f.setFullYear(f.getFullYear() + n); return f; };
  const va = () => {
    const ch = k === 'cheque', hoy = new Date(); hoy.setHours(12, 0, 0, 0); $('[data-l]').textContent = ch ? 'Fecha de emisión' : 'Fecha de vencimiento'; const b = new Date((dia.value || iso(new Date())) + 'T12:00'), v = ch ? mas(b, 29, 'd') : b;
    const L = ch ? [['Presentarlo al banco', v], ['Acción de regreso', mas(v, 1)], ['Acción directa', mas(v, 3)]] : [['Entregarlo al fedatario', mas(b, 8, 'd')], ['Protestar', mas(b, 15, 'd')], ['Acción de regreso', mas(b, 1)], ['Acción directa', mas(b, 3)]]; let pr = true;
    ul.replaceChildren(...L.map(([t, f]) => { const q = Math.round((f - hoy) / 864e5), l = document.createElement('li'), h = document.createElement('h2'), s = document.createElement('strong'), p = document.createElement('span'); h.textContent = t; s.textContent = fecha(f); p.textContent = q < 0 ? 'Venció' : q === 0 ? 'Vence hoy' : q > 60 ? `Faltan ${Math.round(q / 30)} meses` : `Faltan ${q} ${q === 1 ? 'día' : 'días'}`; if (q < 0) l.className = 'no'; else if (pr) { l.className = 'pr'; pr = false; } l.append(h, s, p); return l; }));
    if (!reduce) gsap.from($$('li', ul), { x: -24, autoAlpha: 0, stagger: .05, duration: .35 });
    pon('consulta', `${$('[aria-pressed="true"]', plz).textContent}, ${ch ? 'emitido' : 'vencimiento'} ${fecha(b)}.\n` + L.map(([t, f]) => `- ${t}: ${fecha(f)}`).join('\n'));
  };
  opciones($('.ops', plz), (x) => { k = x; va(); }); dia.addEventListener('input', va); va();
}
