// @ts-nocheck
 
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, reduce } from './util.js';
import { SUNAT, due, nextPeriod, grupo, MES, MESL, fLong, cap, faltan, daysTo, today } from '../datos/sunat.js';
gsap.registerPlugin(ScrollTrigger);
const tira = $('[data-tira]'), pista = $('[data-pista]'), ps = $$('[data-panel]'), bs = $$('[data-ir]');

let st = null;
const va = (i, suave = true) => {
  const b = suave && !reduce ? 'smooth' : 'auto';
  if (st) scrollTo({ top: st.start + (ps[i].offsetLeft / (pista.scrollWidth - tira.clientWidth)) * (st.end - st.start), behavior: b });
  else ps[i].scrollIntoView({ behavior: b });
};
const marca = (p) => { const k = Math.round(p * (ps.length - 1)); bs.forEach((b, i) => (i === k ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'))); };
gsap.matchMedia().add('(min-width: 1001px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)', () => {
  document.documentElement.classList.add('cuadra-h');
  const largo = () => pista.scrollWidth - tira.clientWidth;
  const t = gsap.to(pista, { x: () => -largo(), ease: 'none', scrollTrigger: { trigger: tira, start: 'top top', end: () => '+=' + largo() * 0.9, pin: true, scrub: 0.5, invalidateOnRefresh: true, onUpdate: (s) => marca(s.progress) } });
  st = t.scrollTrigger;
  return () => { st = null; document.documentElement.classList.remove('cuadra-h'); gsap.set(pista, { clearProps: 'transform' }); };
});
bs.forEach((b, i) => b.addEventListener('click', () => va(i)));
 
tira.addEventListener('focusin', (e) => { tira.scrollLeft = 0; if (!st || !e.target.matches(':focus-visible')) return; const i = ps.findIndex((p) => p.contains(e.target)); if (i >= 0 && Math.abs(ps[i].getBoundingClientRect().left - tira.getBoundingClientRect().left) > 60) va(i); });
const aDoce = () => { if (location.hash === '#doce') { tira.scrollLeft = 0; va(1, false); } };
addEventListener('load', () => setTimeout(aDoce, 80)); addEventListener('hashchange', aDoce);
document.querySelector('[data-aviso] a')?.addEventListener('click', (e) => { e.preventDefault(); va(1); });

const pr = $('[data-precio]'), dos = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const ig = $('.igv'), tu = $('.tuyo');
pr.addEventListener('input', () => {
  const v = Math.min(9999999, parseFloat(pr.value.replace(/[^\d.]/g, '')) || 0), b = Math.round(v / 1.18 * 100) / 100;
  $('[data-base]').textContent = dos(b); $('[data-imp]').textContent = dos(v - b);
  if (!reduce) { gsap.fromTo(ig, { yPercent: -14 }, { yPercent: 0, duration: 0.45, ease: 'power3.out' }); gsap.fromTo(tu, { yPercent: 8 }, { yPercent: 0, duration: 0.45, ease: 'power3.out' }); }
});

const bar = $('[data-barras]'), prox = $('[data-prox]'), ds = $$('[data-d]');
bar.innerHTML = SUNAT.map((_, p) => `<li data-p="${p}"><div><b></b></div><span>${cap(MES[(p + 1) % 12])}</span></li>`).join('');
const col = $$('li', bar);
const fechas = (d, anima) => {
  const g = grupo(d), n = nextPeriod(g);
  ds.forEach((b) => b.setAttribute('aria-pressed', +b.dataset.d === d));
  col.forEach((li, p) => {
    const f = due(p, g), dia = f.getDate();
    li.className = p === n ? 'va' : f < today ? 'fue' : ''; $('b', li).textContent = dia; li.setAttribute('aria-label', `${cap(fLong(f))}, declaración de ${MESL[p]}`);
    const h = `${22 + (dia - 15) * 6}%`; if (anima && !reduce) gsap.to($('div', li), { height: h, duration: 0.7, ease: 'expo.out', delay: p * 0.025, overwrite: true }); else gsap.set($('div', li), { height: h });
  });
  if (n < 0) { prox.textContent = 'El cronograma 2026 terminó. Carga el nuevo en datos/sunat.js.'; return; }
  const f = due(n, g); prox.innerHTML = `<b>${cap(fLong(f))}</b> ${faltan(daysTo(f))} para declarar ${MESL[n]}.`;
};
fechas(0, false);
ds.forEach((b) => b.addEventListener('click', () => fechas(+b.dataset.d, true)));

const cols = $$('[data-col]'), seis = $('[data-seis]');
const abreCol = (i) => { if (cols[i].classList.contains('on')) return; cols.forEach((c, k) => { c.classList.toggle('on', k === i); $('button', c).setAttribute('aria-expanded', k === i); }); seis.dispatchEvent(new CustomEvent('cuadra:cambio', { bubbles: true })); };
cols.forEach((c, i) => { $('button', c).addEventListener('click', () => abreCol(i)); let t; c.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && innerWidth > 1000) t = setTimeout(() => abreCol(i), 110); }); c.addEventListener('pointerleave', () => clearTimeout(t)); });

if (!reduce) { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { o.disconnect(); gsap.from('.tpl-contabilidad-poster .topes li', { height: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08, clearProps: 'height' }); } }, { threshold: 0.4 }); o.observe($('.topes')); }
