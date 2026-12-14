// @ts-nocheck
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { planos } from '../datos/montaje.js';
import { MESL, bizBefore, due, fLong, fShort, grupo, habil, nextPeriod } from '../datos/sunat.js';
import { $, $$, reduce } from './util.js';
gsap.registerPlugin(Flip);

const raiz = $('[data-montaje]'), ol = $('ol', raiz), aguja = $('.aguja', raiz), linea = $('[data-linea]', raiz);
const sub = $('[data-sub]', raiz), res = $('[data-res]', raiz), play = $('[data-play]', raiz);
const orden = () => $$(':scope > li', ol);
const de = (li) => planos.findIndex((p) => p.id === li.dataset.id);
const monta = (id) => { $$('[data-plano]', raiz).forEach((v) => { const si = v.dataset.plano === id; v.classList.toggle('es', si); v.toggleAttribute('data-apagado', !si); }); document.dispatchEvent(new Event('cf-videos')); };

let digito = 0;
export function fechas(d) {
  const g = grupo(d), p = nextPeriod(g);
  if (p < 0) return null;
  const vence = due(p, g), primero = new Date(2026, p + 1, 1);
  while (!habil(primero)) primero.setDate(primero.getDate() + 1);
  return { p, vence, f: planos.map((x) => (x.habiles ? bizBefore(vence, x.habiles) : primero)) };
}
function ponFechas(si) {
  const k = fechas(digito);
  orden().forEach((li) => { $('time', li).textContent = si && k ? fShort(k.f[de(li)]) : ''; });
  return k;
}
$$('[data-d]', raiz).forEach((b) => b.addEventListener('click', () => {
  $$('[data-d]', raiz).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  digito = +b.dataset.d;
  if (raiz.classList.contains('bien')) final(); else { const k = fechas(digito); sub.textContent = k ? `Con ese RUC, ${MESL[k.p]} vence el ${fLong(k.vence)}.` : 'Falta cargar el cronograma del siguiente año.'; }
}));

let corriendo = null;
const parar = () => { corriendo?.kill(); corriendo = null; $('span', play).textContent = 'Comprobar'; raiz.classList.remove('rodando'); };
const limpiar = () => { parar(); raiz.classList.remove('bien'); res.hidden = true; orden().forEach((l) => l.classList.remove('mal', 'va')); ponFechas(false); gsap.set(aguja, { autoAlpha: 0 }); };
function mover(li, pos, foco) {
  const l = orden(), i = l.indexOf(li);
  pos = Math.max(0, Math.min(l.length - 1, pos));
  if (pos === i) return;
  limpiar();
  const e = reduce ? null : Flip.getState(l);
  ol.insertBefore(li, pos > i ? l[pos].nextSibling : l[pos]);
  if (e) Flip.from(e, { duration: 0.35, ease: 'power3.out' });
  sub.textContent = `${planos[de(li)].t}: ahora es el paso ${pos + 1} de ${l.length}.`;
  monta(li.dataset.id);
  foco?.focus();
}
orden().forEach((li) => {
  $$('[data-m]', li).forEach((b) => b.addEventListener('click', () => mover(li, orden().indexOf(li) + +b.dataset.m, b)));
  li.addEventListener('keydown', (e) => {
    const d = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
    if (d) { e.preventDefault(); mover(li, orden().indexOf(li) + d, document.activeElement); }
  });
  const pl = $('.plano', li);
  pl.addEventListener('click', () => { if (corriendo) return; monta(li.dataset.id); sub.textContent = planos[de(li)].d; });
   
  pl.addEventListener('pointerdown', (e) => {
    if (e.button || (e.pointerType !== 'mouse' && !e.target.closest('.asa'))) return;
    e.preventDefault();
    let x0 = e.clientX, y0 = e.clientY, movido = false;
    const va = (ev) => {
      const dx = ev.clientX - x0, dy = ev.clientY - y0;
      if (!movido) { if (Math.hypot(dx, dy) < 5) return; movido = true; limpiar(); li.classList.add('alzado'); monta(li.dataset.id); }
      gsap.set(li, { x: dx, y: dy });
      const l = orden(), otros = l.filter((o) => o !== li);
      const vertical = linea.clientWidth < 820;
      const hueco = otros.filter((o) => { const r = o.getBoundingClientRect(); return vertical ? ev.clientY > r.top + r.height / 2 : ev.clientX > r.left + r.width / 2; }).length;
      if (hueco !== l.indexOf(li)) {
        const a = li.getBoundingClientRect(), est = Flip.getState(otros);
        ol.insertBefore(li, otros[hueco] ?? null);
        gsap.set(li, { x: 0, y: 0 });
        const b = li.getBoundingClientRect();
         
        x0 = ev.clientX - (a.left - b.left); y0 = ev.clientY - (a.top - b.top);
        gsap.set(li, { x: a.left - b.left, y: a.top - b.top });
        if (!reduce) Flip.from(est, { duration: 0.28, ease: 'power2.out' });
      }
    };
    const suelta = () => {
      removeEventListener('pointermove', va); removeEventListener('pointerup', suelta); removeEventListener('pointercancel', suelta);
      li.classList.remove('alzado');
      if (movido) { gsap.to(li, { x: 0, y: 0, duration: reduce ? 0 : 0.25, ease: 'power3.out', clearProps: 'transform' }); sub.textContent = `${planos[de(li)].t}: ahora es el paso ${orden().indexOf(li) + 1} de 7.`; }
    };
    addEventListener('pointermove', va); addEventListener('pointerup', suelta); addEventListener('pointercancel', suelta);
  });
});

const lugar = (li, fin) => { const a = li.getBoundingClientRect(), b = linea.getBoundingClientRect(), v = linea.clientWidth < 820; return v ? { x: 0, y: (fin ? a.bottom : a.top) - b.top } : { x: (fin ? a.right : a.left) - b.left, y: 0 }; };
function final() {
  const k = ponFechas(true);
  raiz.classList.add('bien');
  res.hidden = false;
  res.textContent = k ? `Bien hecho. El cierre de ${MESL[k.p]} empieza el ${fLong(k.f[0])}, se presenta el ${fLong(k.f[5])} y vence el ${fLong(k.vence)}. Quedan dos días hábiles de margen.` : 'Bien hecho. Falta cargar el cronograma del siguiente año para ver las fechas.';
  sub.textContent = 'En orden: el mes quedó cerrado.';
}
function reproducir() {
  if (corriendo) { parar(); gsap.set(aguja, { autoAlpha: 0 }); return; }
  limpiar();
  const l = orden(), k = fechas(digito), falla = l.findIndex((li, i) => de(li) !== i);
  raiz.classList.add('rodando');
  $('span', play).textContent = 'Parar';
  const tl = (corriendo = gsap.timeline());
  tl.set(aguja, { ...lugar(l[0]), autoAlpha: 1 });
  l.some((li, i) => {
    const p = planos[de(li)], mal = i === falla;
    tl.call(() => {
      l.forEach((o) => o.classList.toggle('va', o === li));
      monta(li.dataset.id);
      if (!mal) { sub.textContent = k ? `${fShort(k.f[i])}. ${p.d}` : p.d; $('time', li).textContent = k ? fShort(k.f[i]) : ''; }
    });
    tl.fromTo(aguja, lugar(li), { ...lugar(li, !mal), duration: mal ? 0.45 : 1.5, ease: 'none', immediateRender: false });
    if (mal) tl.call(() => {
      const falta = planos[i];
      li.classList.add('mal');
      res.hidden = false;
      res.textContent = `Falta un paso. Antes de "${p.t}" va "${falta.t}": ${falta.porque}.`;
      sub.textContent = res.textContent;
      if (!reduce) gsap.fromTo($('.monitor', raiz), { x: -9 }, { x: 0, duration: 0.5, ease: 'elastic.out(1.4,0.2)', clearProps: 'transform' });
      parar();
    });
    return mal;
  });
  if (falla < 0) tl.call(() => { l.forEach((o) => o.classList.remove('va')); parar(); final(); });
  if (reduce) tl.progress(1);
}
play.addEventListener('click', reproducir);
$('[data-resuelve]', raiz).addEventListener('click', () => {
  limpiar();
  const l = orden(), e = reduce ? null : Flip.getState(l);
  l.sort((a, b) => de(a) - de(b)).forEach((x) => ol.append(x));
  if (e) Flip.from(e, { duration: 0.8, ease: 'power3.inOut', stagger: 0.03, onComplete: reproducir }); else reproducir();
});
monta(orden()[0].dataset.id);
