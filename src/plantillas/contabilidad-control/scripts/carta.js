// @ts-nocheck
 
import gsap from 'gsap';
import { $, $$, reduce } from './util.js';
const f = $('[data-form]'), ok = $('[data-listo]', f);
const regla = {
  nombre: (v) => v.trim().length > 1 || 'Escribe tu nombre.',
  tema: (v) => !!v || 'Elige un tema de la lista.',
  mensaje: (v) => v.trim().length > 9 || 'Cuéntanos un poco más, una frase basta.',
  correo: (v) => /^\S+@\S+\.\S{2,}$/.test(v.trim()) || 'Revisa el correo, algo falta.',
  ruc: (v) => !v.trim() || /^(10|15|17|20)\d{9}$/.test(v.trim()) || 'El RUC tiene 11 dígitos y empieza en 10, 15, 17 o 20.',
};
const pide = new URLSearchParams(location.search).get('tema');
if (pide && $(`option[value="${CSS.escape(pide)}"]`, f)) f.elements.tema.value = pide;
const prueba = (k) => { const r = regla[k](f.elements[k].value), i = f.elements[k]; i.setAttribute('aria-invalid', r !== true); $(`[data-e="${k}"]`, f).textContent = r === true ? '' : r; return r === true; };
Object.keys(regla).forEach((k) => { const i = f.elements[k]; i.addEventListener('input', () => { if (i.getAttribute('aria-invalid') === 'true') prueba(k); }); i.addEventListener('change', () => { if (i.value) prueba(k); }); });
f.addEventListener('submit', (e) => {
  e.preventDefault();
  const mal = Object.keys(regla).filter((k) => !prueba(k));
  if (mal.length) { ok.hidden = true; const i = f.elements[mal[0]]; i.focus({ preventScroll: true }); i.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }); if (!reduce) gsap.fromTo(mal.map((k) => f.elements[k].parentElement), { x: -8 }, { x: 0, duration: 0.5, ease: 'elastic.out(1,.35)', clearProps: 'all' }); return; }
  ok.textContent = `Gracias, ${f.elements.nombre.value.trim()}. En el sitio real, el contador leería tu consulta y te respondería a ${f.elements.correo.value.trim()}.`;
  ok.hidden = false; ok.focus({ preventScroll: true }); ok.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
  if (!reduce) gsap.from(ok, { y: 60, scale: 0.95, duration: 0.6, ease: 'expo.out', clearProps: 'all' });
});
if (!reduce) gsap.from($$('.frase > *', f), { y: 36, opacity: 0, duration: 0.7, stagger: 0.045, delay: 0.2, ease: 'expo.out', clearProps: 'all' });
