// @ts-nocheck
import gsap from 'gsap';
import { fShort, today } from '../datos/sunat.js';
import { servicios } from '../datos/servicios.js';
import { avisos } from '../datos/avisos.js';
import { $, $$, reduce } from './util.js';
import { guardar, noticia } from './titular.js';
const form = $('[data-form]');
const q = new URLSearchParams(location.search);
const sec = (q.get('secciones') ?? '').split(',').map((id) => servicios.find((s) => s.id === id)?.n).filter(Boolean);
const av = (q.get('avisos') ?? '').split(',').map((id) => avisos.find((a) => a.id === id)).filter(Boolean);
if (sec.length) form.mensaje.value = `Quiero una propuesta para: ${sec.join(', ')}.`;
if (av.length) form.mensaje.value = `Me pasa lo de ${av.length > 1 ? 'estos avisos' : 'este aviso'}: ${av.map((a) => `${a.f} ${a.t}`).join(' ')}`;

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
  if (n === 'ruc' && !t && form.ruc.value) { e.classList.add('ok'); e.textContent = 'RUC correcto. Tu fecha ya está en la carta.'; }
  return !t;
};
const carta = () => {
  const m = form.mensaje.value.trim();
  $('[data-l-t]').textContent = m ? (m.split(/(?<=[.?!])\s/)[0].slice(0, 60).replace(/[.,]$/, '') + (m.split(/(?<=[.?!])\s/)[0].length > 61 ? '...' : '')) : 'Así se imprimirá tu carta';
  $('[data-l-m]').textContent = m || 'Escribe y mira cómo se compone la columna.';
  $('[data-l-f]').textContent = form.nombre.value.trim() || 'Tu nombre';
  const r = $('[data-l-r]');
  const n = form.ruc.value && rucValido(form.ruc.value) ? noticia(form.ruc.value[10]) : null;
  r.hidden = !n;
  if (n) { r.textContent = `Nota de la redacción: ${n.titulo.charAt(0).toLowerCase() + n.titulo.slice(1)}.`; guardar(form.ruc.value[10]); }
};
form.addEventListener('input', (e) => {
  const n = e.target.name;
  if (n === 'ruc') { form.ruc.value = form.ruc.value.replace(/\D/g, ''); decir('ruc'); } else if (form[n].getAttribute('aria-invalid') === 'true') decir(n);
  carta();
});
form.addEventListener('focusout', (e) => mal[e.target.name] && e.target.value && decir(e.target.name));
$('[data-s-d]').textContent = fShort(today);
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const m = Object.keys(mal).filter((n) => !decir(n));
  if (m.length) { form[m[0]].focus(); return; }
  const n = document.createElement('div');
  n.className = 'enviada';
  n.innerHTML = '<h2 tabindex="-1">Carta recibida y sellada</h2><p>En el sitio real, un contador la leería y te respondería en horario de oficina. Esta es una muestra y no se envió nada.</p><button class="bt claro" type="button">Escribir otra carta</button>';
  $$(':scope > *', form).forEach((x) => (x.hidden = true));
  form.append(n);
  const s = $('[data-sello]');
  s.classList.add('puesto');
  $('[data-impresa]').scrollIntoView({ block: innerWidth <= 900 ? 'start' : 'nearest', behavior: reduce ? 'auto' : 'smooth' });
  $('h2', n).focus({ preventScroll: true });
  if (!reduce) { gsap.fromTo(s, { scale: 2.4, opacity: 0, rotation: 10 }, { scale: 1, opacity: 1, rotation: -11, duration: 0.35, delay: 0.5, ease: 'power4.in' }); gsap.fromTo('.imp-c', { y: 0 }, { y: 5, duration: 0.07, delay: 0.84, yoyo: true, repeat: 1 }); }
  $('button', n).addEventListener('click', () => { n.remove(); form.reset(); $$(':scope > *', form).forEach((x) => (x.hidden = false)); $$('.err', form).forEach((x) => (x.textContent = '')); s.classList.remove('puesto'); carta(); form.nombre.focus(); });
});
carta();
