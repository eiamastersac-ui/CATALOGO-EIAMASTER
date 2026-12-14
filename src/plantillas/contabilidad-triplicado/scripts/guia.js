// @ts-nocheck
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { servicios } from '../datos/servicios.js';
import { ruta } from '../datos/sitio.js';
import { $, $$, reduce } from './util.js';
gsap.registerPlugin(Flip);

const raiz = $('[data-guia]');
const form = $('form', raiz);
const lista = $('.arma-l', raiz);
const carpeta = $('.arma', raiz);
const vaciar = $('.arma-b button', raiz);
const enviar = $('.arma-b a', raiz);
const COLOR = {
  'contabilidad-mensual': 'blanco', 'asesoria-tributaria': 'amarillo', planillas: 'menta',
  'facturacion-electronica': 'naranja', 'estados-financieros': 'lima', 'constitucion-de-empresas': 'rosa',
};

function elegir({ tipo, gente, apuro }) {
  const r = [];
  const pon = (id, porque) => r.some((x) => x.id === id) || r.push({ id, porque });
  if (!tipo && !gente && !apuro) return r;
  if (apuro === 'esquela') pon('asesoria-tributaria', 'La esquela tiene plazo. Vemos qué observa SUNAT y reunimos el sustento.');
  if (tipo === 'idea') pon('constitucion-de-empresas', 'Para facturar como empresa necesitas inscribirla y sacar el RUC.');
  if (apuro === 'banco') pon('estados-financieros', 'Los bancos suelen pedirlos firmados por un contador colegiado.');
  if (apuro === 'factura') pon('facturacion-electronica', 'Revisamos tus series y lo observado antes de volver a emitir.');
  if (gente === 'si') pon('planillas', 'Hay PLAME cada mes, además de CTS y gratificaciones.');
  if (tipo === 'nueva') pon('asesoria-tributaria', 'Revisamos tu régimen antes de las primeras declaraciones.');
  pon('contabilidad-mensual', tipo === 'marcha' ? 'Con el banco conciliado cada mes, los problemas aparecen a tiempo.' : 'Tener los libros al día cuesta menos que regularizarlos.');
  return r.slice(0, 4);
}

const hojas = new Map();
function hoja({ id }) {
  if (!hojas.has(id)) {
    const li = document.createElement('li');
    li.dataset.id = id;
    li.className = `hoja-${COLOR[id]}`;
    li.innerHTML = `<a href="${ruta(id)}"><b class="num"></b><span><strong>${servicios.find((s) => s.id === id).nombre}</strong><small></small></span></a>`;
    hojas.set(id, li);
  }
  return hojas.get(id);
}

function pintar(boton) {
  const datos = Object.fromEntries(new FormData(form));
  const r = elegir(datos);
  const antes = [...lista.children];
  const quedan = r.map(hoja);
  gsap.killTweensOf([...antes, ...quedan]);
  gsap.set([...antes, ...quedan], { clearProps: 'transform,opacity,visibility' });
  const estado = Flip.getState(antes);

  if (!reduce) {
    const marco = lista.getBoundingClientRect();
    antes.filter((h) => !quedan.includes(h)).forEach((h, i) => {
      const c = h.getBoundingClientRect();
      const copia = h.cloneNode(true);
      copia.setAttribute('aria-hidden', 'true');
      copia.inert = true;
      Object.assign(copia.style, { position: 'absolute', left: c.left - marco.left + 'px', top: c.top - marco.top + 'px', width: c.width + 'px', margin: 0, zIndex: 9 });
      lista.parentElement.append(copia);
      gsap.to(copia, { y: 320, rotation: i % 2 ? -14 : 14, autoAlpha: 0, duration: 0.6, ease: 'power2.in', onComplete: () => copia.remove() });
    });
  }
  const nuevas = quedan.filter((h) => !antes.includes(h));
  lista.replaceChildren(...quedan);
  r.forEach((x, i) => { $('b', quedan[i]).textContent = i + 1; $('small', quedan[i]).textContent = x.porque; });

  if (!reduce) {
    Flip.from(estado, { targets: quedan.filter((h) => antes.includes(h)), duration: 0.55, ease: 'power3.inOut' });
     
    const de = boton?.getBoundingClientRect();
    nuevas.forEach((h, i) => {
      const a = h.getBoundingClientRect();
      gsap.fromTo(h,
        { x: de ? de.left + de.width / 2 - a.left - a.width / 2 : 0, y: de ? de.top - a.top : -80, scale: 0.35, rotation: -12 },
        { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.75, delay: i * 0.1, ease: 'back.out(1.15)', clearProps: 'transform' });
    });
    if (nuevas.length) gsap.fromTo(carpeta, { y: 0 }, { y: 7, duration: 0.12, delay: 0.42, yoyo: true, repeat: 1, ease: 'power1.inOut' });
  }
  const n = Object.keys(datos).length;
  carpeta.classList.toggle('llena', r.length > 0);
  $('.arma-et', raiz).textContent = !n ? 'Tu archivo está vacío' : n < 3 ? `Tu archivo: ${n} de 3 respuestas` : `Tu archivo está listo: ${r.length} ${r.length === 1 ? 'servicio' : 'servicios'}`;
  vaciar.hidden = !n;
  enviar.href = raiz.dataset.contacto + (r.length ? `?servicio=${r[0].id}` : '');
  if (n === 3 && boton && innerWidth < 900) carpeta.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
}
form.addEventListener('change', (e) => pintar(e.target.nextElementSibling));
form.addEventListener('submit', (e) => e.preventDefault());
vaciar.addEventListener('click', () => { form.reset(); pintar(); $('input', form).focus({ preventScroll: true }); });
 
addEventListener('pageshow', () => $$('input:checked', form).length && !lista.children.length && pintar());
