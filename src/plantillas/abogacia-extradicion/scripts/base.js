// @ts-nocheck
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const $ = (s, c = document) => c.querySelector(s);
export const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const K = 'abogacia-extradicion-';
export const lee = (k) => { try { return sessionStorage.getItem(K + k) || ''; } catch { return ''; } };
export const pon = (k, v) => { try { sessionStorage.setItem(K + k, v); } catch { /* sin almacenamiento */ } };
/** Botones excluyentes dentro de un grupo: marca el elegido y avisa. */
export const opciones = (grupo, cb) => { const bs = $$('button', grupo); bs.forEach((b) => b.addEventListener('click', () => { bs.forEach((x) => x.setAttribute('aria-pressed', x === b)); cb(b.dataset.v, b); })); };
export const fecha = (d) => new Intl.DateTimeFormat('es-PE', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
// Movimiento continuo: corre solo mientras se ve y un botón lo pausa en toda la página.
const vivos = []; let quieto = false, boton;
const rige = () => { vivos.forEach((v) => (v.ve && !quieto ? v.a.play() : v.a.pause())); if (boton) boton.hidden = !vivos.some((v) => v.ve); };
const alterna = () => {
  quieto = !quieto; document.documentElement.toggleAttribute('data-quieto', quieto); boton.setAttribute('aria-label', quieto ? 'Reanudar el movimiento' : 'Pausar el movimiento'); boton.classList.toggle('q', quieto); rige();
  $$('video').forEach((v) => { const r = v.getBoundingClientRect(); if (quieto) v.pause(); else if (r.bottom > 0 && r.top < innerHeight) v.play().catch(() => {}); });
};
/** Convierte una función por cuadro en algo que se puede reproducir y pausar. */
export const late = (fn) => { let on = false; return { play() { if (!on) { on = true; gsap.ticker.add(fn); } }, pause() { on = false; gsap.ticker.remove(fn); } }; };
export const vida = (zona, anima) => {
  if (!boton) { boton = document.createElement('button'); boton.type = 'button'; boton.className = 'pausa'; boton.hidden = true; boton.setAttribute('aria-label', 'Pausar el movimiento'); boton.addEventListener('click', alterna); $('[data-pagina]').append(boton); }
  const v = { a: anima, ve: false }; anima.pause(); vivos.push(v); new IntersectionObserver(([e]) => { v.ve = e.isIntersecting; rige(); }).observe(zona);
  return () => { anima.pause(); const i = vivos.indexOf(v); if (i >= 0) vivos.splice(i, 1); rige(); };
};
/** Recorre solo las opciones de un grupo hasta que la persona interviene. */
export const gira = (grupo, seg, lee) => {
  if (reduce) return; const bs = $$('button', grupo); let i = 0; lee?.setAttribute('aria-live', 'off');
  const fin = vida(grupo, gsap.to({}, { duration: seg, repeat: -1, onRepeat: () => { i = (i + 1) % bs.length; bs[i].click(); } }));
  const corta = (e) => { if (e.type === 'click' && !e.isTrusted) return; fin(); lee?.setAttribute('aria-live', 'polite'); };
  ['click', 'pointerenter', 'focusin'].forEach((t) => grupo.addEventListener(t, corta));
};
addEventListener('load', () => ScrollTrigger.refresh());
document.fonts?.ready.then(() => ScrollTrigger.refresh());
