// @ts-nocheck
 
import gsap from 'gsap';
import { DIA, MESL, daysTo, fShort, bizBefore, due, grupo, nextPeriod, today } from '../datos/sunat.js';
import { $$, reduce } from './util.js';

const CLAVE = 'elcierre-digito';
export const leer = () => { try { return localStorage.getItem(CLAVE); } catch { return null; } };
export const guardar = (d) => { try { localStorage.setItem(CLAVE, d); } catch {   } };
export const largo = (f) => `${DIA[f.getDay()]} ${f.getDate()} de ${MESL[f.getMonth()]}`;

export const noticia = (d) => {
  const g = grupo(+d);
  const p = nextPeriod(g);
  if (p < 0) return null;
  const f = due(p, g);
  const n = daysTo(f);
  const antes = bizBefore(f, 3);
  return {
    fecha: f, periodo: p, dias: n, larga: largo(f),
    titulo: n === 0 ? `Tu IGV de ${MESL[p]} vence hoy` : `Tu IGV de ${MESL[p]} vence el ${largo(f)}`,
    bajada: n === 0 ? 'Todavía puedes declarar por internet hasta la medianoche.' : `${n === 1 ? 'Falta 1 día' : `Faltan ${n} días`} para los RUC terminados en ${d}. ${antes > today ? `Entrega tus comprobantes hasta el ${DIA[antes.getDay()]} ${fShort(antes)} y llegas con calma.` : 'Entrega tus comprobantes hoy mismo.'}`,
  };
};

const partir = (t) => `<span aria-hidden="true">${t.split(' ').map((w) => `<span class="pal">${[...w].map((c) => `<i>${c}</i>`).join('')}</span>`).join(' ')}</span>`;
export const componer = (el, t) => {
  el.setAttribute('aria-label', t);
  if (reduce) { el.textContent = t; return; }
  gsap.killTweensOf($$('i', el));
  if (!$$('i', el).length) el.innerHTML = partir(el.textContent.trim());
  gsap.to($$('i', el), { yPercent: -125, duration: 0.2, stagger: { amount: 0.2 }, ease: 'power2.in', onComplete: () => {
    el.innerHTML = partir(t);
    gsap.from($$('i', el), { yPercent: 125, duration: 0.42, stagger: { amount: 0.5 }, ease: 'back.out(1.5)' });
  } });
};
