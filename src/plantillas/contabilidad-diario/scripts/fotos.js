// @ts-nocheck
 
import gsap from 'gsap';
import { $, $$, reduce } from './util.js';

const CLAVE = 'elcierre-videos';
let pausa = reduce;
try { pausa = (localStorage.getItem(CLAVE) ?? (reduce ? 'no' : 'si')) === 'no'; } catch {   }
const vistos = new Set();
const abiertas = new Set();
const revisar = () => $$('[data-foto]').forEach((f) => {
  const v = $('video', f);
  if (!pausa && vistos.has(f) && abiertas.has(f)) v.play().catch(() => {});
  else if (!v.paused) v.pause();
});
const abrir = (f, si) => { if (si) abiertas.add(f); else abiertas.delete(f); revisar(); };

$$('[data-foto]').forEach((f) => {
  const caja = $('.foto-c', f);
  const img = $('.trama', f);
  const bot = $('[data-color]', f);
  $('video', f).muted = true;
  const s = { x: 0, y: 0, r: -2 };
  const pintar = () => { img.style.setProperty('--x', s.x + 'px'); img.style.setProperty('--y', s.y + 'px'); img.style.setProperty('--r', s.r + 'px'); };
  const radio = () => Math.min(170, caja.clientWidth * 0.26);
  const ir = (o) => gsap.to(s, { duration: reduce ? 0 : 0.45, ease: 'power3.out', overwrite: true, onUpdate: pintar, ...o });
  const color = () => bot.getAttribute('aria-pressed') === 'true';
  const cerrar = (o) => ir({ r: -2, ...o, onComplete: () => { pintar(); if (!color()) abrir(f, false); } });
  const alternar = (x = caja.clientWidth / 2, y = caja.clientHeight / 2) => {
    const si = !color();
    bot.setAttribute('aria-pressed', String(si));
    $('span', bot).textContent = si ? 'Volver a tinta' : 'Ver en color';
    if (s.r < 4) { s.x = x; s.y = y; }
    const duration = reduce ? 0 : 0.8;
    if (!si) { cerrar({ duration, ease: 'power2.inOut' }); return; }
    abrir(f, true);
    ir({ r: Math.hypot(caja.clientWidth, caja.clientHeight) + 10, duration, ease: 'power2.inOut', onComplete: pintar });
  };
  const punto = (e) => { const r = caja.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * caja.clientWidth, ((e.clientY - r.top) / r.height) * caja.clientHeight]; };
  bot.addEventListener('click', (e) => { e.stopPropagation(); alternar(); });
  caja.addEventListener('click', (e) => alternar(...punto(e)));
  caja.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || color()) return;
    const [x, y] = punto(e);
    if (s.r < 4) { s.x = x; s.y = y; }
    abrir(f, true);
    ir({ x, y, r: radio() });
  });
  caja.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && !color()) cerrar(); });

  let barrido = false;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) vistos.add(f); else vistos.delete(f);
    revisar();
     
    if (!e.isIntersecting || barrido || reduce || !('barrido' in f.dataset) || color()) return;
    barrido = true;
    s.x = -radio(); s.y = caja.clientHeight * 0.45; s.r = radio();
    abrir(f, true);
    ir({ x: caja.clientWidth * 0.62, duration: 1.8, delay: 0.7, ease: 'power1.inOut', onComplete: () => !color() && cerrar({ delay: 1.2 }) });
  }, { threshold: 0.45 }).observe(f);
  pintar();
});
const botones = $$('[data-pausa]');
const texto = () => botones.forEach((b) => (b.textContent = pausa ? 'Reproducir los videos' : 'Pausar los videos'));
botones.forEach((b) => b.addEventListener('click', () => { pausa = !pausa; try { localStorage.setItem(CLAVE, pausa ? 'no' : 'si'); } catch {   } texto(); revisar(); }));
texto();
