// @ts-nocheck
 
import gsap from 'gsap';
import { $, $$, reduce } from './util.js';
import { grupo, nextPeriod, due, daysTo, faltan, fLong, fShort, DIA, MESL, cap } from '../datos/sunat.js';
const sec = $('[data-vence]'), bs = $$('[data-d]', sec), buen = $('[data-buen]', sec), fec = $('[data-fecha]', sec);
let d = 0;
const pinta = (mueve = true) => {
  bs.forEach((b) => b.setAttribute('aria-pressed', +b.dataset.d === d));
  const g = buen.checked ? 6 : grupo(d), p = nextPeriod(g);
  if (p < 0) { fec.textContent = '2027'; $('[data-falta]', sec).textContent = 'El cronograma 2026 ya terminó'; $('[data-per]', sec).textContent = 'Carga las fechas nuevas en datos/sunat.js.'; $('[data-sig]', sec).innerHTML = ''; return; }
  const f = due(p, g);
  fec.textContent = fShort(f);
  $('[data-falta]', sec).textContent = `${cap(DIA[f.getDay()])}. ${faltan(daysTo(f))}`;
  $('[data-per]', sec).textContent = `Vence la declaración de ${MESL[p]}, ${buen.checked ? 'para buenos contribuyentes' : `para RUC terminados en ${d}`}.`;
  $('[data-sig]', sec).innerHTML = [p + 1, p + 2].filter((k) => k < 12).map((k) => `<li>${cap(MESL[k])}: <b>${fLong(due(k, g))}</b></li>`).join('');
  if (mueve && !reduce) gsap.fromTo(fec, { yPercent: 100 }, { yPercent: 0, duration: 0.6, ease: 'expo.out', clearProps: 'all' });
};
bs.forEach((b) => b.addEventListener('click', () => { d = +b.dataset.d; pinta(); }));
buen.addEventListener('change', () => pinta());
pinta(false);
