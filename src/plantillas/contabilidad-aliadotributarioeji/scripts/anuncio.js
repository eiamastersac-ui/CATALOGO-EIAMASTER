// @ts-nocheck
// Se abre solo; con la X se encoge a una pestaña con la fecha y sigue así al cambiar de página.
import { $, $$, reduce } from './base.js';
import { GRUPOS, MES, MESL, cap, daysTo, due, fLong, fShort, faltan, grupo, nextPeriod } from '../datos/sunat.js';

const a = $('[data-anuncio]'), m = $('[data-mini]'), x = $('[data-cerrar]', a), video = $('video', a), bs = $$('[data-ruc]', a);
const K = 'aliadotributarioeji-aviso', R = 'aliadotributarioeji-ruc';
const lee = (k) => { try { return sessionStorage.getItem(k); } catch { return null; } };
const pon = (k, v) => { try { if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch { /* sin almacenamiento */ } };
const [prox] = [0, 1, 2, 3, 4, 5].map((g) => ({ g, p: nextPeriod(g) })).filter((q) => q.p >= 0).sort((q, w) => due(q.p, q.g) - due(w.p, w.g));
if (performance.getEntriesByType('navigation')[0]?.type === 'reload' || !document.referrer.includes('contabilidad-aliadotributarioeji')) pon(K, null);

let dig = lee(R);
const pinta = () => {
  const g = dig === null ? prox.g : grupo(+dig), p = nextPeriod(g);
  bs.forEach((b) => b.setAttribute('aria-pressed', dig !== null && b.dataset.ruc === dig));
  if (p < 0) { $('[data-res]', a).textContent = 'El cronograma del próximo año aún no está cargado.'; return; }
  const f = due(p, g), n = daysTo(f);
  $('[data-res]', a).innerHTML = `<strong>${cap(fLong(f))}</strong> ${dig === null ? `vence el RUC terminado en ${GRUPOS[g]}.` : `${faltan(n)} para declarar ${MESL[p]}.`}`;
  $('i', m).textContent = f.getDate(); $('small', m).textContent = MES[f.getMonth()];
  $('em', m).textContent = dig === null ? 'Próximo vencimiento' : 'Tu vencimiento'; $('u', m).textContent = faltan(n);
  m.setAttribute('aria-label', `${$('em', m).textContent} ${fShort(f)}, ${faltan(n)}. Abrir el aviso`);
};
const estado = (abre, foco) => {
  a.classList.toggle('on', abre); m.classList.toggle('on', !abre); m.setAttribute('aria-expanded', abre); pon(K, abre ? null : 'mini');
  if (abre && !reduce) video.play().catch(() => {}); else video.pause();
  if (foco) (abre ? x : m).focus({ preventScroll: true });
};
if (prox) {
  pinta();
  bs.forEach((b) => b.addEventListener('click', () => { dig = b.dataset.ruc; pon(R, dig); pinta(); }));
  x.addEventListener('click', () => estado(false, true));
  m.addEventListener('click', () => estado(true, true));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && a.classList.contains('on')) estado(false, a.contains(document.activeElement)); });
  // Al empezar a usar una herramienta se aparta solo.
  addEventListener('pointerdown', (e) => { if (a.classList.contains('on') && !a.contains(e.target) && e.target.closest('form, .calc, .sheet-wrap, .add')) estado(false); });
  if (lee(K) === 'mini') estado(false); else setTimeout(() => !m.classList.contains('on') && estado(true), 2500);
}
