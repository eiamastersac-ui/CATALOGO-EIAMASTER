// @ts-nocheck
 
import gsap from 'gsap';
import { $, $$, reduce } from './util.js';
import { habil, today, DIA, MES, cap, fLong } from '../datos/sunat.js';
const t = $('[data-horas]'), f = $('[data-form]'), eleg = $('[data-elegida]');
const dias = []; const x = new Date(today); while (dias.length < 5) { x.setDate(x.getDate() + 1); if (habil(x)) dias.push(new Date(x)); }
const horas = [9, 10, 11, 12, 15, 16, 17], lee = (h) => `${h > 12 ? h - 12 : h}:00 ${h < 12 ? 'a. m.' : 'p. m.'}`;
t.innerHTML = `<thead><tr><td></td>${dias.map((d) => `<th scope="col">${cap(DIA[d.getDay()]).slice(0, 3)}<b>${d.getDate()}</b>${MES[d.getMonth()]}</th>`).join('')}</tr></thead><tbody>${horas.map((h) => `<tr><th scope="row">${h}:00</th>${dias.map((d, i) => `<td><button type="button" data-i="${i}" data-h="${h}" aria-pressed="false" aria-label="${cap(fLong(d))}, ${lee(h)}"></button></td>`).join('')}</tr>`).join('')}</tbody>`;
let cita = '';
const bs = $$('button', t);
bs.forEach((b) => b.addEventListener('click', () => {
  bs.forEach((k) => { k.setAttribute('aria-pressed', k === b); k.textContent = ''; }); b.textContent = `${b.dataset.h}:00`;
  cita = `${fLong(dias[b.dataset.i])}, ${lee(+b.dataset.h)}`; eleg.textContent = cap(cita); eleg.classList.add('si'); $('[data-err="hora"]').textContent = '';
  if (!reduce) { gsap.fromTo(b, { scale: 0.4 }, { scale: 1, duration: 0.35, ease: 'power3.out', clearProps: 'all' }); gsap.fromTo(eleg, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.5, ease: 'power4.out', clearProps: 'clipPath' }); }
  if (innerWidth <= 1000) f.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}));
const q = new URLSearchParams(location.search).get('tema'); if ($$('option', f).some((o) => o.value === q)) f.elements.tema.value = q;
const reglas = {
  hora: () => (cita ? '' : 'Elige una celda del horario.'),
  nombre: () => (f.elements.nombre.value.trim().length > 1 ? '' : 'Escribe tu nombre.'),
  telefono: () => (/^9\d{8}$/.test(f.elements.telefono.value.replace(/\D/g, '')) ? '' : 'Escribe un celular de 9 dígitos que empiece en 9.'),
  correo: () => (/^\S+@\S+\.\S{2,}$/.test(f.elements.correo.value) ? '' : 'Escribe un correo como nombre@empresa.pe.'),
};
const revisa = (k) => { const m = reglas[k](); $(`[data-err="${k}"]`).textContent = m; f.elements[k]?.setAttribute('aria-invalid', !!m); return !m; };
['nombre', 'telefono', 'correo'].forEach((k) => { const e = f.elements[k]; e.addEventListener('blur', () => e.value && revisa(k)); e.addEventListener('input', () => $(`[data-err="${k}"]`).textContent && revisa(k)); });
f.addEventListener('submit', (e) => {
  e.preventDefault(); $('[data-listo]').textContent = '';
  const mal = Object.keys(reglas).filter((k) => !revisa(k));
  if (mal.length) { (mal[0] === 'hora' ? bs[0] : f.elements[mal[0]]).focus(); return; }
  $('[data-listo]').textContent = `Listo, ${f.elements.nombre.value.trim().split(' ')[0]}. En la web real te llamaríamos el ${cita}`;
});
