// @ts-nocheck
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, reduce } from './util.js';
import { componer, guardar, leer, noticia } from './titular.js';
gsap.registerPlugin(ScrollTrigger);

const h1 = $('[data-titular]');
const bajada = $('[data-bajada]');
const elegir = (d, quieto) => {
  const n = noticia(d);
  $$('[data-digito]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.digito === String(d))));
  guardar(String(d));
  if (!n) { componer(h1, 'El cronograma del próximo año todavía no está cargado'); return; }
  if (quieto) h1.textContent = n.titulo; else componer(h1, n.titulo);
  bajada.textContent = n.bajada;
  if (!reduce && !quieto) gsap.from(bajada, { opacity: 0, y: 10, delay: 0.5, duration: 0.4 });
};
$$('[data-digito]').forEach((b) => b.addEventListener('click', () => elegir(b.dataset.digito)));
if (leer() !== null) elegir(leer(), true);

const pliego = $('[data-pliego]');
const dobles = $$('[data-doble]', pliego);
const N = dobles.length;
const botones = $$('[data-a]', pliego);
let actual = 0;
const marcar = (i) => {
  actual = i;
  botones.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
  $('[data-mueve="-1"]', pliego).disabled = i === 0;
  $('[data-mueve="1"]', pliego).disabled = i === N - 1;
  if (!reduce) dobles.forEach((d, k) => (d.inert = k !== i));
};
let st;
const mover = (j) => {
  const i = Math.max(0, Math.min(N - 1, j));
  if (reduce) { dobles[i].scrollIntoView({ block: 'center' }); marcar(i); return; }
  scrollTo({ top: st.start + ((st.end - st.start) * i) / (N - 1), behavior: 'smooth' });
};
if (!reduce) {
  pliego.classList.add('vivo');
  const izq = dobles.map((d) => $('[data-izq]', d));
  const der = dobles.map((d) => $('[data-der]', d));
  gsap.set(der, { zIndex: (i) => N - i, transformOrigin: '0% 50%', transformPerspective: 2400 });
  gsap.set(izq, { zIndex: (i) => i + 1, transformOrigin: '100% 50%', transformPerspective: 2400 });
  gsap.set(izq.slice(1), { rotationY: 90, visibility: 'hidden' });
  const tl = gsap.timeline({ defaults: { ease: 'none' } });
  for (let i = 0; i < N - 1; i++) {
    tl.to(der[i], { rotationY: -90, '--s': 0.5, duration: 0.5, ease: 'power1.in' }, i)
      .set(der[i], { visibility: 'hidden' }, i + 0.5)
      .set(izq[i + 1], { visibility: 'visible' }, i + 0.5)
      .fromTo(izq[i + 1], { rotationY: 90, '--s': 0.5 }, { rotationY: 0, '--s': 0, duration: 0.5, ease: 'power1.out', immediateRender: false }, i + 0.5);
  }
  st = ScrollTrigger.create({
    trigger: pliego, start: () => `top ${$('.tira').offsetHeight}px`, end: () => '+=' + innerHeight * 0.75 * (N - 1), pin: true, scrub: 0.5, animation: tl, invalidateOnRefresh: true,
    snap: { snapTo: 1 / (N - 1), duration: { min: 0.25, max: 0.6 }, delay: 0.08, inertia: false, ease: 'power2.out' },
    onUpdate: (s) => { const i = Math.round(s.progress * (N - 1)); if (i !== actual) marcar(i); },
  });
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
marcar(0);
botones.forEach((b, i) => b.addEventListener('click', () => mover(i)));
$$('[data-mueve]', pliego).forEach((b) => b.addEventListener('click', () => mover(actual + +b.dataset.mueve)));

const v = $('#ventas');
const c = $('#compras');
const soles = (n) => (n < 0 ? '-' : '') + 'S/ ' + Math.abs(Math.round(n)).toLocaleString('en-US');
const calcular = () => {
  const ve = +v.value;
  const co = +c.value;
  const igv = Math.round(((ve - co) * 18) / 118);
  const renta = Math.round((ve / 1.18) * 0.01);
  const pago = Math.max(0, igv);
  const tuyo = ve - co - pago - renta;
  $('[data-o-v]').textContent = soles(ve);
  $('[data-o-c]').textContent = soles(co);
  const r = { compras: co, igv: pago, renta, tuyo };
  const t = Math.max(1, co + pago + renta + Math.max(0, tuyo));
  for (const [k, n] of Object.entries(r)) {
    $(`[data-r="${k}"]`).textContent = soles(n);
    $(`[data-b="${k}"]`).style.width = (Math.max(0, n) / t) * 100 + '%';
  }
  $('[data-info-n]').textContent = igv < 0 ? `Compraste más de lo que vendiste: no pagas IGV y guardas ${soles(-igv)} de crédito fiscal para el próximo mes.` : 'Cálculo de referencia para el Régimen MYPE Tributario, con ingresos del año de hasta 300 UIT y todas las compras con derecho a crédito fiscal.';
  [v, c].forEach((x) => x.style.setProperty('--p', (x.value / x.max) * 100 + '%'));
};
[v, c].forEach((x) => x.addEventListener('input', calcular));
calcular();

const marcados = new Set();
const enlace = $('[data-clas-a]');
const destino = enlace.getAttribute('href');
$$('[data-aviso-c]').forEach((b) => b.addEventListener('click', () => {
  const si = b.getAttribute('aria-pressed') !== 'true';
  b.setAttribute('aria-pressed', String(si));
  if (si) marcados.add(b.dataset.avisoC); else marcados.delete(b.dataset.avisoC);
  const n = marcados.size;
  $('[data-clas-n]').textContent = n ? `Consultar por ${n === 1 ? 'el aviso marcado' : `los ${n} avisos marcados`}` : 'Escribir a la redacción';
  enlace.setAttribute('href', n ? `${destino}?avisos=${[...marcados].join(',')}` : destino);
}));
