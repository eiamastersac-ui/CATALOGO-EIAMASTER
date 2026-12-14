// @ts-nocheck
import gsap from 'gsap';
import { $, $$, reduce } from './util.js';
$$('[data-banda]').forEach((b) => {
  const tabs = $$('[data-p]', b);
  const tren = $('[data-rec-tren]', b);
  const lista = $('.rec-l', b);
  let n = 0;
  const ir = (i, seco) => {
    n = i;
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; t.classList.toggle('paso', k <= i); });
    $$('[data-t]', b).forEach((p) => (p.hidden = +p.dataset.t !== i));
    const r = $('i', tabs[i]).getBoundingClientRect();
    const l = lista.getBoundingClientRect();
    const vertical = innerWidth <= 900;
    gsap.to(tren, { x: r.left + r.width / 2 - l.left - 32, y: r.top + r.height / 2 - l.top - 15, rotation: vertical ? 90 : 0, duration: seco || reduce ? 0 : 0.7, ease: 'power2.inOut', overwrite: true });
  };
  ir(0, true);
  document.fonts?.ready.then(() => ir(n, true));
  addEventListener('resize', () => ir(n, true));
  let tocado = false;
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => { tocado = true; ir(i); });
    t.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); tocado = true; const k = (i + d + tabs.length) % tabs.length; tabs[k].focus(); ir(k); });
  });
   
  if (!reduce) new IntersectionObserver((es, o) => es.forEach((e) => { if (!e.isIntersecting) return; o.disconnect(); setTimeout(() => !tocado && n === 0 && ir(1), 900); }), { threshold: 0.6 }).observe(b);
});
const nav = $$('[data-lin-nav] a');
const ojo = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) nav.forEach((a) => (a.hash === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))); }), { rootMargin: '-45% 0px -50% 0px' });
$$('[data-banda]').forEach((b) => ojo.observe(b));
