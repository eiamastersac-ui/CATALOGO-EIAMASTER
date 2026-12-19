// @ts-nocheck
import { $, $$, fecha, gsap, opciones, pon, reduce, vida } from './base.js';
import { tareas } from '../datos/contenido.js';
const hero = $('[data-hero]');
if (hero) {
  const per = $('[data-per]'), is = $$('[data-loc] img'), rot = $('[data-rot]'), ab = innerWidth < 821 ? 74 : 66; let k = 0; per.style.setProperty('--h', ab);
  if (!reduce) {
    // Baja la persiana, cambia el local y vuelve a subir.
    const cambia = () => { k = (k + 1) % is.length; is.forEach((x, i) => x.classList.toggle('on', i === k)); rot.textContent = is[k].dataset.t; };
    const tl = gsap.timeline({ repeat: -1 }).to({}, { duration: 2.6 }).to(per, { '--h': 103, duration: .75, ease: 'power3.in' }).add(cambia).to(per, { '--h': ab, duration: 1.15, ease: 'power3.out' }, '+=.18');
    gsap.fromTo(per, { '--h': 103 }, { '--h': ab, duration: 1.3, ease: 'power3.out', onComplete: () => vida(hero, tl) });
    vida(hero, gsap.fromTo($$('[data-loc] img'), { scale: 1.12 }, { scale: 1, duration: 9, ease: 'none', repeat: -1, yoyo: true }));
    gsap.to(per, { yPercent: -70, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    $$('[data-pla] > div').forEach((d, i) => gsap.fromTo(d, { '--h': 100 }, { '--h': 8, ease: 'none', scrollTrigger: { trigger: '[data-pla]', start: i ? 'top 60%' : 'top 75%', end: i ? 'top -12%' : 'top 35%', scrub: .4 } }));
    gsap.fromTo('[data-px]', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.cie', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  }
  const soc = $('[data-soc]'); opciones($('.ops', soc), (v) => { $$('li', soc).forEach((l) => l.classList.toggle('on', l.dataset.k === v)); pon('consulta', `Formar empresa. Somos: ${$('[aria-pressed="true"]', soc).textContent.toLowerCase()}.`); });
}
if (!reduce && $('[data-tb]')) gsap.from($$('[data-tb] tr'), { y: 36, autoAlpha: 0, duration: .5, stagger: .07, ease: 'power3.out' });
const li = $('[data-lista]');
if (li) {
  const ul = $('[data-ul]'), per = $('[data-per2]'), dia = $('[data-dia]'); let r = 'bajo';
  const va = () => {
    const cs = $$('input', ul), n = cs.filter((c) => c.checked).length, p = Math.round(n / cs.length * 100), f = cs.filter((c) => !c.checked).map((c) => c.value);
    per.style.setProperty('--h', 100 - p * .86); $('[data-n]').textContent = p + '%'; let t = f.length ? `Sigue: ${f[0].toLowerCase()}.` : 'Todo listo para abrir.';
    if (dia.value) { const d = new Date(dia.value + 'T12:00'); let q = r === 'bajo' ? 2 : 8; while (q) { d.setDate(d.getDate() - 1); if (d.getDay() % 6) q--; } t += ` Presenta la solicitud a más tardar el ${fecha(d)}, sin contar feriados.`; }
    $('[data-m]').textContent = t; pon('consulta', `Abrir local, riesgo ${r === 'bajo' ? 'bajo o medio' : 'alto o muy alto'}. Avance: ${p}%.${f.length ? '\nFalta:\n' + f.map((x) => '- ' + x).join('\n') : ''}`);
  };
  const pinta = (v) => { r = v; ul.replaceChildren(...tareas[v].map((t) => { const l = document.createElement('li'), b = document.createElement('label'), i = document.createElement('input'); i.type = 'checkbox'; i.value = t; b.append(i, t); l.append(b); return l; })); va(); };
  opciones($('.ops', li), pinta); ul.addEventListener('change', va); dia.addEventListener('input', va); pinta('bajo');
}
