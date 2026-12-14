// @ts-nocheck
 
import { $, $$, reduce } from './util.js';
import { abreCapa } from './capas.js';
import { situaciones } from '../datos/situaciones.js';
import { anio } from '../datos/anio.js';
const sec = $('[data-simula]'), arts = $$('[data-mes]', sec), cols = $$('[data-ver]', sec), final = $('[data-final]', sec), guia = $('[data-guia]', sec), N = 12, inicio = guia.textContent;
sec.classList.add('viva-p');
let r = Array(N).fill(null), en = 0, texto = '';
const bien = (i) => r[i] !== null && !!situaciones[i].op[r[i]].ok;
const cuenta = () => {
  $$('[data-frente]', sec).forEach((f) => { const n = situaciones.filter((s, i) => s.tipo === f.dataset.frente && bien(i)).length; $('[data-v]', f).textContent = n; f.style.setProperty('--v', n / +f.dataset.n); });
  const hechos = r.filter((x) => x !== null).length, ok = r.filter((_, i) => bien(i)).length;
  cols.forEach((b, i) => {
    b.disabled = i > hechos; b.classList.toggle('bien', bien(i)); b.classList.toggle('mal', r[i] !== null && !bien(i)); b.toggleAttribute('aria-current', i === en);
    b.setAttribute('aria-label', `${anio[i].m}, ${r[i] === null ? 'sin decidir' : bien(i) ? 'en regla' : 'por corregir'}`);
  });
  guia.textContent = hechos ? `${ok} en regla, ${hechos - ok} por corregir, ${N - hechos} por decidir.` : inicio;
};
const muestra = (i, foco = true) => {
  en = i; final.hidden = i < N;
  arts.forEach((a, k) => a.classList.toggle('on', k === i));
  if (i < N) abreCapa($('[data-capas]', sec), i); else cierra();
  cuenta();
  if (!foco) return;
  $('h2', i < N ? arts[i] : final).focus({ preventScroll: true });
  const tope = innerWidth < 821 ? 130 : 82, y = $('[data-panel]', sec).getBoundingClientRect().top;
  if (y < tope || y > innerHeight * 0.5) scrollTo({ top: scrollY + y - tope - 8, behavior: reduce ? 'auto' : 'smooth' });
};
const pintaArt = (a, i) => {
  $$('.ops button', a).forEach((b, k) => { b.setAttribute('aria-pressed', r[i] === k); b.classList.toggle('era', r[i] !== null && 'ok' in b.dataset); });
  a.classList.toggle('resuelta', r[i] !== null); a.classList.toggle('mal', r[i] !== null && !bien(i));
  if (r[i] !== null) $('[data-veredicto]', a).textContent = bien(i) ? `${anio[i].m} queda en regla` : `${anio[i].m} queda por corregir`;
};
arts.forEach((a, i) => {
  $('[data-fallo]', a).setAttribute('role', 'status'); pintaArt(a, i);
  $$('.ops button', a).forEach((b, k) => b.addEventListener('click', () => { r[i] = k; pintaArt(a, i); cuenta(); $('[data-fallo]', a).scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' }); }));
  $('[data-sigue]', a).addEventListener('click', () => muestra(r.includes(null) ? i + 1 : N));
});
cols.forEach((b, i) => b.addEventListener('click', () => muestra(i)));
function cierra() {
  const ok = r.filter((_, i) => bien(i)).length, mal = situaciones.map((s, i) => [s, i]).filter(([, i]) => !bien(i));
  $('[data-final-t]', final).textContent = ok === N ? 'Terminas el año en regla' : `Terminas con ${N - ok} ${N - ok === 1 ? 'mes' : 'meses'} por corregir`;
  $('[data-final-x]', final).textContent = ok === N ? 'Tus doce decisiones siguen la norma. Conserva el calendario y revisa tu Buzón SOL cada semana.' : 'Esto es lo que conviene ordenar primero. Puedes volver a cualquier mes desde las doce columnas.';
  $('[data-final-l]', final).replaceChildren(...mal.map(([s, i]) => { const li = document.createElement('li'), b = document.createElement('b'), t = document.createElement('span'); b.textContent = anio[i].m; t.textContent = s.hacer; li.append(b, t); return li; }));
  texto = [`Simulé mi año con Doce Casillas: ${ok} de 12 meses en regla.`, ...mal.map(([s, i]) => `${anio[i].m}: ${s.hacer}`)].join('\n');
  $('[data-final-wa]', final).href = `https://wa.me/${sec.dataset.wa}?text=${encodeURIComponent(texto)}`;
}
$('[data-copia]', sec).addEventListener('click', async () => { let m = 'Resumen copiado.'; try { await navigator.clipboard.writeText(texto); } catch { m = 'Tu navegador no dejó copiar. Usa el botón de WhatsApp.'; } $('[data-copia-t]', sec).textContent = m; });
$('[data-otra]', sec).addEventListener('click', () => { r = Array(N).fill(null); arts.forEach(pintaArt); $('[data-copia-t]', sec).textContent = ''; muestra(0); });
muestra(0, false);
