// @ts-nocheck
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, reduce, pedido } from './util.js';
import { igvVivo } from './igv.js';
gsap.registerPlugin(ScrollTrigger);

const ahora = new Date();
$('[data-ahora]').innerHTML = ahora.toLocaleDateString('es-PE') + '<br>' + ahora.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
function paralaje() {
  gsap.matchMedia().add('(min-width: 1100px)', () => {
    $$('[data-vel]').forEach((el) => gsap.to(el, { y: +el.dataset.vel, ease: 'none', scrollTrigger: { trigger: '.salida', start: 'top top', end: '+=900', scrub: 0.4 } }));
  });
}
if (!reduce) {
  ['.cinta-m', '.cinta-a', '.cinta-c'].forEach((s, i) => gsap.from(s, { y: (k, el) => -el.offsetHeight - 60, duration: 1.25 + i * 0.25, delay: 0.1 + i * 0.12, ease: `steps(${20 + i * 5})`, clearProps: 'transform', onComplete: i === 2 ? paralaje : undefined }));
}

const lector = $('[data-lector]');
const explica = $('[data-explica]');
lector.addEventListener('click', (e) => {
  const b = e.target.closest('[data-linea]');
  if (!b) return;
  $$('[data-linea]', lector).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  $$('[data-nota]', explica).forEach((n) => (n.hidden = n.dataset.nota !== b.dataset.linea));
  if (!reduce) gsap.fromTo(explica, { y: 70, clipPath: 'inset(0 0 100% 0)' }, { y: 0, clipPath: 'inset(0 0 0% 0)', duration: 0.55, ease: 'steps(12)', clearProps: 'all' });
  {
    const r = explica.getBoundingClientRect();
    if (r.bottom > innerHeight - 24) scrollBy({ top: Math.max(0, Math.min(r.bottom - innerHeight + 32, b.getBoundingClientRect().top - 120)), behavior: reduce ? 'auto' : 'smooth' });
  }
});

const bob = $('[data-bobina]');
const tira = $('[data-tira]');
const marcar = (id, si) => {
  const li = $(`[data-servicio="${id}"]`);
  const b = $('[data-cortar]', li);
  li.classList.toggle('cortado', si);
  b.setAttribute('aria-pressed', String(si));
  $('span', b).textContent = si ? 'En tu pedido. Quitar' : 'Cortar y agregar';
};
pedido.lista().forEach((id) => $(`[data-servicio="${id}"]`) && marcar(id, true));
tira.addEventListener('click', (e) => {
  const b = e.target.closest('[data-cortar]');
  if (!b) return;
  const si = pedido.alternar(b.dataset.cortar);
  marcar(b.dataset.cortar, si);
  if (!si || reduce) return;
  const de = b.closest('.cupon').getBoundingClientRect();
  const a = $$('[data-cuenta]').find((x) => x.offsetParent).getBoundingClientRect();
  const vuelo = document.createElement('div');
  vuelo.className = 'vuelo papel';
  vuelo.textContent = $('h3', b.closest('.cupon')).textContent;
  Object.assign(vuelo.style, { left: de.left + de.width / 2 - 100 + 'px', top: de.top + 60 + 'px' });
  $('.tpl-contabilidad-ticket').append(vuelo);
  gsap.timeline({ onComplete: () => vuelo.remove() })
    .to(vuelo, { y: -50, rotation: -8, duration: 0.25, ease: 'power2.out' })
    .to(vuelo, { x: a.left - (de.left + de.width / 2), y: a.top - de.top - 70, scale: 0.3, rotation: 14, duration: 0.6, ease: 'power2.in' });
});

const visor = $('.mesa');
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  const rollo = $('[data-rollo]');
  const largo = () => tira.scrollWidth - (innerWidth - rollo.offsetWidth * 0.42);
  bob.classList.add('viva');
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: bob, start: 'top top', end: () => '+=' + largo() * 1.05, pin: '.bobina-v', scrub: 0.5, invalidateOnRefresh: true, anticipatePin: 1 } });
  tl.to(tira, { x: () => -largo() }, 0)
    .to(rollo, { scaleX: 0.42, duration: 0.5 }, 0)
    .to('[data-espiral]', { rotation: -1080, transformOrigin: '50% 50%' }, 0)
    .fromTo('.rollo-c', { backgroundPositionX: '0px' }, { backgroundPositionX: '-900px' }, 0);
  const st = tl.scrollTrigger;
  const ir = (x, suave) => scrollTo({ top: st.start + Math.max(0, Math.min(1, x / largo())) * (st.end - st.start), behavior: suave ? 'smooth' : 'auto' });
  const paso = (d) => { const w = tira.children[0].offsetWidth; ir((Math.round((st.progress * largo()) / w) + d) * w, true); };
  const a = () => paso(-1);
  const s = () => paso(1);
  const foco = (e) => { const li = e.target.closest('.tira > li'); if (!li || !e.target.matches(':focus-visible')) return; visor.scrollLeft = 0; ir(li.offsetLeft); };
  $('[data-atras]').addEventListener('click', a);
  $('[data-sigue]').addEventListener('click', s);
  tira.addEventListener('focusin', foco);
  return () => { bob.classList.remove('viva'); $('[data-atras]').removeEventListener('click', a); $('[data-sigue]').removeEventListener('click', s); tira.removeEventListener('focusin', foco); };
});
if (reduce) [['[data-atras]', -1], ['[data-sigue]', 1]].forEach(([s, d]) => $(s).addEventListener('click', () => visor.scrollBy(d * tira.children[0].offsetWidth, 0)));

igvVivo($('[data-igv]'));

if (!reduce) {
  const papeles = $$('[data-cuelga]');
  papeles.forEach((p, i) => {
    const fin = i % 2 ? 1.2 : -1.2;
    gsap.set(p, { rotation: fin });
    p.addEventListener('pointerenter', (e) => {
      const r = p.getBoundingClientRect();
      gsap.timeline().to(p, { rotation: e.clientX < r.left + r.width / 2 ? -5 : 5, duration: 0.18, ease: 'power2.out', overwrite: true }).to(p, { rotation: fin, duration: 1.5, ease: 'elastic.out(1.2, 0.25)' });
    });
  });
  new IntersectionObserver((es, o) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    o.disconnect();
    gsap.from(papeles, { rotation: (i) => (i % 2 ? -14 : 14), duration: 1.6, stagger: 0.1, ease: 'elastic.out(1, 0.35)' });
  }), { threshold: 0.2 }).observe($('[data-riel]'));
}
new ResizeObserver(() => ScrollTrigger.refresh()).observe($('.salida'));
document.fonts?.ready.then(() => ScrollTrigger.refresh());
