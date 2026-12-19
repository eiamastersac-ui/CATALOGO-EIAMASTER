// @ts-nocheck
import { $, $$, gsap, opciones, pon, reduce, vida } from './base.js';
const hero = $('[data-hero]');
if (hero && !reduce) {
  // El aro cuenta las 48 horas, una marca por hora.
  const ls = $$('svg line', hero), hr = $('[data-hora]'), s = { h: 0 };
  const va = () => { const h = Math.floor(s.h); hr.textContent = h; ls.forEach((l, i) => l.classList.toggle('on', i < h)); };
  va(); vida(hero, gsap.timeline({ repeat: -1, repeatDelay: 1.2, onUpdate: va }).to(s, { h: 48.9, duration: 16, ease: 'none' }));
  gsap.from('.cir .fo', { scale: 0, duration: 1.1, ease: 'power4.out' });
  gsap.from('[data-ret]', { yPercent: 26, duration: 1.2, delay: .15, ease: 'power3.out' });
  gsap.from('.hero h1 span', { xPercent: -14, autoAlpha: 0, duration: .8, stagger: .12, delay: .25, ease: 'power4.out' });
  gsap.from('.hero .d > *', { y: 26, autoAlpha: 0, duration: .6, stagger: .1, delay: .7 });
  gsap.to('.cir', { yPercent: 16, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  $$('[data-der] li').forEach((l) => { l.classList.add('ya'); l.style.backgroundImage = 'linear-gradient(90deg, #00d26a calc(var(--k, 0) * 100%), #59615d calc(var(--k, 0) * 100%))'; l.style.backgroundSize = '100% 100%'; gsap.fromTo(l, { '--k': 0 }, { '--k': 1, ease: 'none', scrollTrigger: { trigger: l, start: 'top 84%', end: 'top 42%', scrub: .3 } }); });
  gsap.fromTo('[data-px]', { scale: 1.25, yPercent: -6 }, { scale: 1.05, yPercent: 5, ease: 'none', scrollTrigger: { trigger: '.fin', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.fin .q', { xPercent: -100, duration: .9, ease: 'power4.out', scrollTrigger: { trigger: '.fin', start: 'top 45%' } });
} else if (hero) $$('[data-der] li').forEach((l) => { l.style.color = '#00d26a'; });
if (!reduce && $('[data-eta]')) gsap.from($$('[data-eta] li'), { y: 50, autoAlpha: 0, duration: .6, stagger: .09, ease: 'power3.out' });
const det = $('[data-det]');
if (det) {
  const e = { donde: 'comisaria', caso: 'comun' }, h = $('[data-h]'), is = $$('.cu i', det);
  const L = { comisaria: ['Pide el nombre del efectivo a cargo y el número de acta.', 'Pregunta la hora exacta de la detención.', 'Lleva su documento, abrigo, agua y medicinas con receta.'], fiscalia: ['Anota el nombre del fiscal y el número de carpeta.', 'Pregunta a qué hora es la declaración y espera al abogado.', 'No entregues celulares ni claves sin una orden.'], nose: ['Llama a las comisarías de la zona y a la unidad especializada.', 'Anota quién lo vio por última vez y a qué hora.', 'Si nadie informa, se puede presentar un hábeas corpus.'] };
  const va = () => {
    const x = +h.value, largo = e.caso === 'largo', q = 48 - x; $('[data-o]').textContent = x;
    $('[data-q]').textContent = largo ? '15 días' : q > 0 ? `${q} h` : 'Venció'; is.forEach((i, k) => i.classList.toggle('on', largo ? false : k >= x));
    $('[data-m]').textContent = largo ? 'Es una excepción de la Constitución. El plazo se cuenta en días naturales y el juez puede intervenir antes.' : q > 0 ? 'Para que lo liberen o lo pongan a disposición del juzgado.' : 'Pasadas 48 horas hay que revisar el acta ahora mismo. Puede corresponder un hábeas corpus.';
    const l = [...L[e.donde], x < 2 ? 'Que no firme ni declare hasta que llegue el abogado.' : 'Pregunta si ya firmó o declaró algo, y pide copia.']; $('[data-l]').replaceChildren(...l.map((t) => Object.assign(document.createElement('li'), { textContent: t })));
    pon('consulta', `Detención en curso. Lugar: ${$('[data-g="donde"] [aria-pressed="true"]').textContent.toLowerCase()}. Horas: ${x}. Caso: ${$('[data-g="caso"] [aria-pressed="true"]').textContent.toLowerCase()}.`);
  };
  $$('[data-g]', det).forEach((g) => opciones(g, (v) => { e[g.dataset.g] = v; va(); })); h.addEventListener('input', va); va();
}
