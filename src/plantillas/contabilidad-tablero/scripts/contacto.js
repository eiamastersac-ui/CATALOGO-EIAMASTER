// @ts-nocheck
 
import { $, $$ } from './util.js';
const f = $('[data-form]'), tapas = $$('.tapas i');
const reglas = {
  tema: (v) => (v ? '' : 'Elige un tema.'),
  nombre: (v) => (v.trim().length > 1 ? '' : 'Escribe tu nombre.'),
  correo: (v) => (/^\S+@\S+\.\S{2,}$/.test(v) ? '' : 'Escribe un correo como nombre@empresa.pe.'),
  mensaje: (v) => (v.trim().length > 9 ? '' : 'Cuéntanos un poco más, en una frase.'),
};
const ks = Object.keys(reglas), falla = (k) => reglas[k](f.elements[k].value);
$('[data-ventana]').classList.add('viva-v');
const avanza = () => { const n = ks.filter((k) => !falla(k)).length * 2 + 4; tapas.forEach((t, i) => t.classList.toggle('abierta', i >= 12 - n)); };
const q = new URLSearchParams(location.search).get('tema'), r = $$('[data-id]', f).find((x) => x.dataset.id === q); if (r) r.checked = true;
avanza();
const revisa = (k) => { const m = falla(k), el = f.elements[k]; $(`[data-err="${k}"]`, f).textContent = m; (el.setAttribute ? [el] : [...el]).forEach((e) => e.setAttribute('aria-invalid', !!m)); return !m; };
f.addEventListener('input', (e) => { avanza(); if ($(`[data-err="${e.target.name}"]`, f).textContent) revisa(e.target.name); });
['nombre', 'correo', 'mensaje'].forEach((k) => f.elements[k].addEventListener('blur', () => f.elements[k].value && revisa(k)));
f.addEventListener('submit', (e) => {
  e.preventDefault(); const mal = ks.filter((k) => !revisa(k)), l = $('[data-listo]', f); l.textContent = '';
  if (mal.length) { const el = f.elements[mal[0]]; (el.focus ? el : el[0]).focus(); return; }
  l.textContent = `Gracias, ${f.elements.nombre.value.trim().split(' ')[0]}. Esta es una plantilla de muestra: conecta el formulario a tu correo para recibir la consulta.`;
});
