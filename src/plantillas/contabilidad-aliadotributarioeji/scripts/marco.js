// @ts-nocheck
import { gsap } from 'gsap';
import { $, $$, reduce } from './base.js';
const ID = 'contabilidad-aliadotributarioeji', hoja = $('[data-hoja]'), K = 'aliadotributarioeji-hoja';
if (!reduce) {
  let viene = null; try { viene = sessionStorage.getItem(K); sessionStorage.removeItem(K); } catch { /* */ }
  if (viene) { gsap.set(hoja, { visibility: 'visible' }); gsap.fromTo(hoja, { yPercent: 0 }, { yPercent: -101, duration: 0.6, ease: 'power3.inOut', delay: 0.05, onComplete: () => gsap.set(hoja, { clearProps: 'all' }) }); }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey || e.defaultPrevented) return;
    const u = new URL(a.href);
    if (u.origin !== location.origin || !u.pathname.includes(ID) || (u.pathname === location.pathname && u.hash)) return;
    e.preventDefault(); try { sessionStorage.setItem(K, '1'); } catch { /* */ }
    gsap.set(hoja, { visibility: 'visible' });
    gsap.timeline({ onComplete: () => { location.href = a.href; } }).fromTo(hoja, { yPercent: 101 }, { yPercent: 0, duration: 0.42, ease: 'power3.inOut', overwrite: true }).fromTo($('i', hoja), { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: 'power2.inOut' }, 0.18);
  });
  addEventListener('pageshow', (e) => { if (e.persisted) gsap.set(hoja, { clearProps: 'all' }); });
}
const V = 'aliadotributarioeji-videos', b = $('[data-pausa]'), vs = $$('[data-video]'), vis = new Set();
let pausa = reduce; try { pausa = (localStorage.getItem(V) ?? (reduce ? 'no' : 'si')) === 'no'; } catch { /* */ }
const revisar = () => vs.forEach((v) => { if (!pausa && vis.has(v)) v.play().catch(() => {}); else if (!v.paused) v.pause(); });
const ojo = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? vis.add(e.target) : vis.delete(e.target))); revisar(); }, { threshold: 0.1 });
vs.forEach((v) => { v.muted = true; ojo.observe(v); });
const pinta = () => { b.textContent = pausa ? 'Reproducir los videos' : 'Pausar los videos'; };
b.hidden = !vs.length; pinta();
b.addEventListener('click', () => { pausa = !pausa; try { localStorage.setItem(V, pausa ? 'no' : 'si'); } catch { /* */ } pinta(); revisar(); });
