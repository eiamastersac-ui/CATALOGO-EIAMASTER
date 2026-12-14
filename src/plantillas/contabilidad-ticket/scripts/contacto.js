// @ts-nocheck
import gsap from 'gsap';
import { cap, due, fLong, grupo, MESL, nextPeriod } from '../datos/sunat.js';
import { $, $$, reduce, pedido } from './util.js';
const form = $('[data-form]');
const listo = $('[data-listo]');
$('[data-hoy]').textContent = new Date().toLocaleDateString('es-PE');
$$('[name=servicio]', form).forEach((x) => {
  x.checked = pedido.lista().includes(x.value);
  x.addEventListener('change', () => { if (pedido.lista().includes(x.value) !== x.checked) pedido.alternar(x.value); });
});
 
const rucValido = (r) => /^(10|15|16|17|20)\d{9}$/.test(r) && (11 - ([5, 4, 3, 2, 7, 6, 5, 4, 3, 2].reduce((s, p, i) => s + p * +r[i], 0) % 11)) % 10 === +r[10];
const error = (n, t = '', ok = false) => { const e = $('#e-' + n); e.textContent = t; e.classList.toggle('ok', ok); form.elements[n].setAttribute('aria-invalid', String(!!t && !ok)); return !t || ok; };
const revisar = {
  nombre: () => error('nombre', form.nombre.value.trim().length < 2 ? 'Escribe tu nombre.' : ''),
  medio: () => { const v = form.medio.value.trim(); return error('medio', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || /^9\d{8}$/.test(v.replace(/[\s+-]/g, '').replace(/^51/, '')) ? '' : 'Pon un celular de 9 dígitos o un correo completo.'); },
  ruc: () => {
    const v = form.ruc.value;
    if (!v) return error('ruc');
    if (!rucValido(v)) return error('ruc', v.length < 11 ? `Van ${v.length} de 11 dígitos.` : 'Ese RUC no existe. Revisa los dígitos.');
    const g = grupo(+v[10]); const p = nextPeriod(g);
    return error('ruc', p < 0 ? 'RUC correcto.' : `RUC correcto. Tu declaración de ${MESL[p]} vence el ${fLong(due(p, g))}.`, true);
  },
  mensaje: () => error('mensaje', form.mensaje.value.trim().length < 8 ? 'Cuéntanos un poco más, una línea basta.' : ''),
};
form.ruc.addEventListener('input', () => { form.ruc.value = form.ruc.value.replace(/\D/g, ''); revisar.ruc(); });
Object.keys(revisar).forEach((k) => form.elements[k].addEventListener('input', () => form.elements[k].getAttribute('aria-invalid') === 'true' && revisar[k]()));
Object.keys(revisar).forEach((k) => form.elements[k].addEventListener('blur', () => form.elements[k].value && revisar[k]()));
const txt = (t) => { const d = document.createElement('i'); d.textContent = t; return d.innerHTML; };
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const malo = Object.keys(revisar).filter((k) => !revisar[k]());
  if (malo.length) { form.elements[malo[0]].focus(); return; }
  const s = $$('[name=servicio]:checked', form).map((x) => x.dataset.n);
  listo.innerHTML = `<p class="sello"><b>Copia</b><span>${new Date().toLocaleString('es-PE', { dateStyle: 'short', timeStyle: 'short' })}</span></p><h2 tabindex="-1">Listo, ${txt(form.nombre.value.trim().split(' ')[0])}. Esta copia es tuya</h2>${(s.length ? s : ['Servicio por definir']).map((x) => `<p class="renglon"><span>${x}</span><span>1</span></p>`).join('')}<p class="renglon"><span>Te escribimos a</span><span>${txt(form.medio.value.trim())}</span></p><hr class="corte"><p>${txt(form.mensaje.value.trim())}</p><p class="chico">Es una muestra: en el sitio real, un contador leería este pedido y te respondería en horario de oficina.</p><button class="tecla" type="button" data-otra>Escribir otro pedido</button>`;
  form.hidden = true; listo.hidden = false;
  scrollTo({ top: 0 });
  $('h2', listo).focus({ preventScroll: true });
  if (!reduce) gsap.fromTo(listo, { y: (i, el) => -el.offsetHeight - 60 }, { y: 0, duration: 1, ease: 'steps(16)' });
});
listo.addEventListener('click', (e) => { if (!e.target.closest('[data-otra]')) return; form.reset(); $$('[name=servicio]', form).forEach((x) => (x.checked = false)); pedido.lista().forEach((x) => pedido.alternar(x)); ['nombre', 'medio', 'ruc', 'mensaje'].forEach((n) => error(n)); listo.hidden = true; form.hidden = false; form.nombre.focus(); });
if (!reduce) gsap.from(form, { y: (i, el) => -el.offsetHeight - 60, duration: 1.1, ease: 'steps(18)', clearProps: 'transform' });
