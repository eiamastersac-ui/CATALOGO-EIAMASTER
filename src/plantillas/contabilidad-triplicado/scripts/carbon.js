// @ts-nocheck
import { gsap } from 'gsap';
import { servicios } from '../datos/servicios.js';
import { $, $$, reduce } from './util.js';

const raiz = $('[data-carbon]');
const form = $('form', raiz);
const copia = $('.copia', raiz);
const error = $('.error', raiz);

const calcar = () => $$('[data-c]', copia).forEach((d) => { d.textContent = form.elements[d.dataset.c].value; });
form.addEventListener('input', (e) => { calcar(); e.target.removeAttribute('aria-invalid'); error.textContent = ''; });
 
const pedido = servicios.find((s) => s.id === new URLSearchParams(location.search).get('servicio'));
if (pedido) form.elements.servicio.value = pedido.nombre;
calcar();

const problema = () => {
  const f = form.elements;
  if (!f.nombre.value.trim()) return [f.nombre, 'Escribe tu nombre.'];
  if (!f.correo.value || !f.correo.validity.valid) return [f.correo, 'Revisa el correo: lo usamos para responderte.'];
  if (f.ruc.value && !/^(10|15|16|17|20)\d{9}$/.test(f.ruc.value)) return [f.ruc, 'El RUC tiene 11 dígitos y empieza con 10, 15, 16, 17 o 20. También puedes dejarlo vacío.'];
  if (!f.mensaje.value.trim()) return [f.mensaje, 'Cuéntanos qué necesitas, aunque sea en una línea.'];
  if (!f.acepto.checked) return [f.acepto, 'Falta aceptar la política de privacidad.'];
};
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const p = problema();
  if (p) { error.textContent = p[1]; p[0].setAttribute('aria-invalid', 'true'); p[0].focus(); return; }
  $('button', form).disabled = true;
  $('button', form).textContent = 'Consulta lista';
  $('.copia-ok', copia).hidden = false;
  copia.classList.add('suelta');
  if (!reduce) gsap.from(copia, { x: -40, rotation: -2, duration: 0.6, ease: 'back.out(1.6)' });
  copia.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
});
$('[data-bajar]', raiz).addEventListener('click', () => {
  const texto = $$('dl > div', copia).map((d) => `${$('dt', d).textContent}: ${$('dd', d).textContent || '-'}`).join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\ufeff' + texto], { type: 'text/plain;charset=utf-8' }));
  a.download = 'mi-consulta.txt';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
