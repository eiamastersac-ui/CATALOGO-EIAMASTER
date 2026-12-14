// @ts-nocheck
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { $, $$, reduce, soles } from './util.js';
gsap.registerPlugin(Flip);

const raiz = $('[data-clasificar]');
const mesa = $('.clasi-m', raiz);
const papeles = $$('.papel', mesa);
const NOMBRES = { listo: 'Listos para registrar', revisar: 'Los mira un contador', pedir: 'Falta pedir algo' };
const ORDEN = { estado: ['listo', 'revisar', 'pedir'], mes: ['Octubre', 'Noviembre'], tipo: ['Venta', 'Compra'] };
const FRASE = {
  estado: 'Siete pasan directo. Tres los mira un contador y en dos hay que pedirle algo al proveedor.',
  mes: 'Cada comprobante va al mes en que se emitió, aunque haya llegado tarde.',
  tipo: 'Ventas por un lado y compras por otro: de esa resta sale el IGV del mes.',
  '': 'Otra vez revueltos, como llegan en la vida real.',
};

if (!reduce) new IntersectionObserver((e, o) => {
  if (!e[0].isIntersecting) return;
  o.disconnect();
  setTimeout(() => $('[aria-pressed="true"]', raiz) || $('[data-por="estado"]', raiz).click(), 900);
}, { threshold: 0.55 }).observe(mesa);

raiz.addEventListener('click', (e) => {
  const b = e.target.closest('[data-por]');
  if (!b) return;
  const por = b.dataset.por;
  const antes = Flip.getState(papeles);
  $$('[data-por]', raiz).forEach((x) => { x.classList.toggle('bt-linea', x !== b); x.setAttribute('aria-pressed', String(x === b)); });
  mesa.replaceChildren();
  mesa.classList.toggle('orden', !!por);
  if (por) {
    for (const k of ORDEN[por]) {
      const suyos = papeles.filter((p) => p.dataset[por] === k);
      const bandeja = document.createElement('section');
      bandeja.className = 'bandeja';
      const total = suyos.reduce((s, p) => s + +p.dataset.monto, 0);
      bandeja.innerHTML = `<h3>${NOMBRES[k] ?? (por === 'tipo' ? k + 's' : k)}</h3><p class="num">${suyos.length} comprobantes, ${soles(total)}</p>`;
      bandeja.append(...suyos);
      mesa.append(bandeja);
    }
  } else mesa.append(...papeles);
  $('.pista', raiz).textContent = FRASE[por];
  if (reduce) return;
   
  const cajas = [mesa, ...$$('.bandeja', mesa)];
  const altos = cajas.map((x) => x.offsetHeight);
  cajas.forEach((x, i) => { x.style.minHeight = altos[i] + 'px'; });
  Flip.from(antes, { duration: 0.8, ease: 'power3.inOut', stagger: 0.025, absolute: true, nested: true, onComplete: () => cajas.forEach((x) => { x.style.minHeight = ''; }) });
});
