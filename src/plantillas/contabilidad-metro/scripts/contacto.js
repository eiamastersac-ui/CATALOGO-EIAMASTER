// @ts-nocheck
import gsap from 'gsap';
import { fLong } from '../datos/sunat.js';
import { declaracion } from '../datos/fechas.js';
import { $, $$, reduce } from './util.js';
const form = $('[data-form]');
const q = new URLSearchParams(location.search);
$$('[name=linea]', form).forEach((x) => (x.checked = (q.get('linea') ?? '').includes(x.value)));
if (q.get('ruta')) form.mensaje.value = `Mi ruta: ${q.get('ruta')}.`;
 
const rucValido = (r) => /^(10|15|16|17|20)\d{9}$/.test(r) && (11 - ([5, 4, 3, 2, 7, 6, 5, 4, 3, 2].reduce((s, p, i) => s + p * +r[i], 0) % 11)) % 10 === +r[10];
const mal = {
  nombre: () => (form.nombre.value.trim().length < 2 ? 'Escribe tu nombre.' : ''),
  medio: () => { const v = form.medio.value.trim(); return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || /^9\d{8}$/.test(v.replace(/[\s+-]/g, '').replace(/^51/, '')) ? '' : 'Pon un celular de 9 dígitos o un correo completo.'; },
  ruc: () => { const v = form.ruc.value; return !v || rucValido(v) ? '' : v.length < 11 ? `Van ${v.length} de 11 dígitos.` : 'Ese RUC no existe. Revisa los dígitos.'; },
  mensaje: () => (form.mensaje.value.trim().length < 8 ? 'Cuéntanos un poco más, una línea basta.' : ''),
};
const decir = (n) => {
  const t = mal[n]();
  const e = $('#e-' + n);
  e.textContent = t;
  e.classList.remove('ok');
  form[n].setAttribute('aria-invalid', String(!!t));
  if (n === 'ruc' && !t && form.ruc.value) {
    const d = declaracion(+form.ruc.value[10]);
    e.classList.add('ok');
    e.textContent = d ? `RUC correcto. Tu declaración de ${d.mes} vence el ${fLong(d.fecha)}.` : 'RUC correcto.';
  }
  return !t;
};

const paradas = $$('[data-f]', form);
const tren = $('[data-f-tren]', form);
const via = $('[data-f-vi]', form);
const lleno = { linea: () => $$('[name=linea]:checked', form).length > 0, nombre: () => !mal.nombre(), medio: () => !mal.medio(), mensaje: () => !mal.mensaje() };
const avanzar = (seco) => {
  let k = 0;
  paradas.forEach((p) => p.classList.toggle('listo', lleno[p.dataset.f]()));
  while (k < paradas.length - 1 && paradas[k].classList.contains('listo')) k++;
  const y = paradas[k].offsetTop;
  const duration = seco || reduce ? 0 : 0.7;
  gsap.to(tren, { y: y - 8, duration, ease: 'power2.inOut', overwrite: true });
  gsap.to(via, { height: y + 20, duration, ease: 'power2.inOut', overwrite: true });
};
form.addEventListener('input', (e) => {
  const n = e.target.name;
  if (n === 'ruc') { form.ruc.value = form.ruc.value.replace(/\D/g, ''); decir('ruc'); }
  else if (mal[n] && form[n].getAttribute('aria-invalid') === 'true') decir(n);
  avanzar();
});
form.addEventListener('focusout', (e) => mal[e.target.name] && e.target.value && (decir(e.target.name), avanzar()));
const txt = (t) => { const d = document.createElement('i'); d.textContent = t; return d.innerHTML; };
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const m = Object.keys(mal).filter((n) => !decir(n));
  avanzar();
  if (m.length) { form[m[0]].focus(); return; }
  const l = $$('[name=linea]:checked', form).map((x) => x.dataset.n);
  const ok = $('[data-ok]');
  ok.innerHTML = `<h2 tabindex="-1">Llegaste, ${txt(form.nombre.value.trim().split(' ')[0])}</h2><p>Consulta por ${l.length ? txt(l.join(', ')) : 'un servicio por definir'}. Te escribiríamos a <b>${txt(form.medio.value.trim())}</b>.</p><p>Es una muestra: en el sitio real, un contador leería tu mensaje y te respondería en horario de oficina.</p><button class="bt" type="button" data-otra>Hacer otra consulta</button>`;
  form.classList.add('enviado');
  ok.hidden = false;
  scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  $('h2', ok).focus({ preventScroll: true });
  if (!reduce) gsap.from(ok.children, { y: 24, opacity: 0, stagger: 0.08, duration: 0.45 });
});
form.addEventListener('click', (e) => {
  if (!e.target.closest('[data-otra]')) return;
  form.reset();
  form.classList.remove('enviado');
  $('[data-ok]').hidden = true;
  $$('.err', form).forEach((x) => (x.textContent = ''));
  avanzar();
});
avanzar(true);
new ResizeObserver(() => avanzar(true)).observe(form);
