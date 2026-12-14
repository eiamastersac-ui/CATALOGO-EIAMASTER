// @ts-nocheck
import { $, $$, reduce } from './util.js';
import { SUNAT, due, nextPeriod, grupo, MESL, cap, fLong, faltan, daysTo, today } from '../datos/sunat.js';
const sec = $('[data-vence]'), cols = $$('[data-p]', sec), res = $('[data-res]'), digs = $$('[data-d]', sec);
const elige = (d, dice = true) => {
  const g = grupo(d), prox = nextPeriod(g);
  digs.forEach((b) => b.setAttribute('aria-pressed', +b.dataset.d === d));
  cols.forEach((c, p) => {
    c.style.setProperty('--d', SUNAT[p][g] - 15); $('[data-marca]', c).textContent = SUNAT[p][g];
    c.classList.toggle('paso', due(p, g) < today); c.classList.toggle('prox', p === prox);
  });
  if (prox < 0) { res.textContent = 'El cronograma 2026 terminó. Carga el nuevo en datos/sunat.js.'; return; }
  const f = due(prox, g);
  res.innerHTML = `<b>${cap(fLong(f))}</b> ${faltan(daysTo(f))} para declarar ${MESL[prox]}${dice ? `, RUC terminado en ${d}` : ', si tu RUC termina en 0'}.`;
};
elige(0, false);
digs.forEach((b) => b.addEventListener('click', () => elige(+b.dataset.d)));
if (!reduce) {
  sec.classList.add('espera');
  const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { o.disconnect(); sec.classList.remove('espera'); } }, { threshold: 0.3 }); o.observe($('[data-calen]'));
}
