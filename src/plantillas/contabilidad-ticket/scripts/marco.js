// @ts-nocheck
import gsap from 'gsap';
import { anuncio } from './anuncio.js';
import { cap, due, faltan, daysTo, fLong, grupo, MESL, nextPeriod } from '../datos/sunat.js';
import { $, $$, reduce, pedido } from './util.js';

addEventListener('pageswap', (e) => e.viewTransition?.skipTransition());
addEventListener('pagereveal', (e) => e.viewTransition?.skipTransition());

const cinta = $('[data-cambio]');
const destapar = () => {
  try { sessionStorage.removeItem('vuelto-cambio'); } catch {   }
  if (!cinta.classList.contains('puesto')) return;
  gsap.fromTo(cinta, { yPercent: 0 }, { yPercent: 104, duration: reduce ? 0 : 0.5, ease: 'steps(9)', delay: 0.05, onComplete: () => { cinta.classList.remove('puesto'); gsap.set(cinta, { clearProps: 'all' }); } });
};
destapar();
addEventListener('pageshow', (e) => e.persisted && (cinta.classList.add('puesto'), destapar()));
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a || reduce || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target || !a.getAttribute('href').startsWith('/plantillas/contabilidad-ticket/')) return;
  if (a.pathname === location.pathname) return;
  e.preventDefault();
  try { sessionStorage.setItem('vuelto-cambio', '1'); } catch {   }
  cinta.classList.add('puesto');
  gsap.fromTo(cinta, { yPercent: -104 }, { yPercent: 0, duration: 0.42, ease: 'steps(8)', onComplete: () => (location.href = a.href) });
});

const menu = $('[data-menu]');
const teclado = $('#teclado');
const cerrarMenu = () => { teclado.classList.remove('abierto'); menu.setAttribute('aria-expanded', 'false'); menu.textContent = 'Menú'; };
menu.addEventListener('click', () => {
  const abre = teclado.classList.toggle('abierto');
  menu.setAttribute('aria-expanded', String(abre));
  menu.textContent = abre ? 'Cerrar' : 'Menú';
  if (abre) { if (!reduce) gsap.from($$('.tecla', teclado), { y: -24, opacity: 0, stagger: 0.04, duration: 0.25, clearProps: 'all' }); $('.tecla', teclado).focus(); }
});
document.addEventListener('keydown', (e) => e.key === 'Escape' && teclado.classList.contains('abierto') && (cerrarMenu(), menu.focus()));
document.addEventListener('pointerdown', (e) => teclado.classList.contains('abierto') && !e.target.closest('.caja-fija') && cerrarMenu());

const visor = $('[data-visor]');
const base = visor.textContent;
const tramos = $$('[data-visor-t]');
if (tramos.length) {
  const ojo = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) visor.textContent = e.target.dataset.visorT || base;
  }), { rootMargin: '-45% 0px -45% 0px' });
  tramos.forEach((t) => ojo.observe(t));
}
let quieto;
addEventListener('scroll', () => {
  const caja = $('.caja-fija');
  caja.classList.add('imprime');
  clearTimeout(quieto);
  quieto = setTimeout(() => caja.classList.remove('imprime'), 160);
}, { passive: true });

const cuentas = $$('[data-cuenta]');
const pintarPedido = () => { const n = pedido.lista().length; cuentas.forEach((c) => { c.hidden = !n; c.textContent = n; c.title = `${n} en tu pedido`; }); };
addEventListener('vuelto:pedido', () => { pintarPedido(); visor.textContent = `Tu pedido: ${pedido.lista().length}`; if (!reduce) gsap.fromTo(cuentas, { scale: 1.9 }, { scale: 1, duration: 0.5, delay: 0.7, ease: 'back.out(3)' }); });
pintarPedido();

const CLAVE = 'vuelto-videos';
let pausa = reduce;
try { pausa = (localStorage.getItem(CLAVE) ?? (reduce ? 'no' : 'si')) === 'no'; } catch { /* */ }
const vistos = new Set();
const revisar = () => $$('[data-video]').forEach((v) => { if (!pausa && vistos.has(v)) v.play().catch(() => {}); else if (!v.paused) v.pause(); });
const ojoV = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? vistos.add(e.target) : vistos.delete(e.target))); revisar(); }, { threshold: 0.1 });
$$('[data-video]').forEach((v) => { v.muted = true; ojoV.observe(v); });
const botones = $$('[data-pausa]');
const pintar = () => botones.forEach((b) => (b.textContent = pausa ? 'Reproducir los videos' : 'Pausar los videos'));
botones.forEach((b) => b.addEventListener('click', () => { pausa = !pausa; try { localStorage.setItem(CLAVE, pausa ? 'no' : 'si'); } catch { /* */ } pintar(); revisar(); }));
pintar();

const ocupado = () => teclado.classList.contains('abierto') || $$('[data-ocupa]').some((x) => { const r = x.getBoundingClientRect(); return r.height && r.top < innerHeight * 0.62 && r.bottom > innerHeight * 0.12; });
const wa = $('.wa');
const guardarWa = () => wa.classList.toggle('guardado', (innerWidth <= 820 || !!$('[data-pos]')) && ocupado());

const aviso = $('[data-aviso]');
if (aviso) {
  const papel = $('.aviso-p', aviso);
  anuncio(aviso, {
    id: 'contabilidad-ticket',
    zonas: '[data-ocupa], form',
    tapado: () => teclado.classList.contains('abierto'),
     
    entra: () => !reduce && gsap.fromTo(papel, { yPercent: innerWidth > 820 ? -102 : 110, y: 0, rotation: 0, opacity: 1 }, { yPercent: 0, duration: 0.9, ease: 'steps(14)', overwrite: true }),
    sale: (a, fin) => (reduce ? fin() : gsap.to(papel, { yPercent: innerWidth > 820 ? -104 : 112, duration: 0.25, ease: 'steps(5)', overwrite: true, onComplete: fin })),
  });
  aviso.addEventListener('click', (e) => {
    const b = e.target.closest('[data-d]');
    if (!b) return;
    $$('[data-d]', aviso).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const g = grupo(+b.dataset.d);
    const p = nextPeriod(g);
    const r = $('.aviso-r', aviso);
    if (p < 0) { r.textContent = 'El cronograma del próximo año aún no está cargado en este sitio.'; return; }
    const f = due(p, g);
    r.innerHTML = `<b>${cap(fLong(f))}</b> Declaración de ${MESL[p]}. ${faltan(daysTo(f))}.`;
  });
}
addEventListener('scroll', guardarWa, { passive: true });
guardarWa();
