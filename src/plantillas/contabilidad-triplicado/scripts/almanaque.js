// @ts-nocheck
import { gsap } from 'gsap';
import { DIA, cap, daysTo, due, faltan, fLong, grupo, MESL, nextPeriod } from '../datos/sunat.js';
import { $, $$, reduce } from './util.js';

for (const raiz of $$('[data-almanaque]')) {
  const hoja = $('.alm-hoja', raiz);
  raiz.addEventListener('change', (e) => {
    const g = grupo(+e.target.value);
    const p = nextPeriod(g);
    if (p < 0) { $('[data-txt]', raiz).textContent = 'Faltan cargar las fechas del siguiente año.'; return; }
    const f = due(p, g);
    if (!reduce) {
       
      const vieja = hoja.cloneNode(true);
      vieja.removeAttribute('aria-live');
      vieja.setAttribute('aria-hidden', 'true');
      vieja.classList.add('alm-cae');
      hoja.after(vieja);
      gsap.to(vieja, { y: 260, x: 50, rotation: 16, autoAlpha: 0, duration: 0.75, ease: 'power2.in', onComplete: () => vieja.remove() });
    }
    $('[data-mes]', raiz).textContent = `${cap(MESL[f.getMonth()])} ${f.getFullYear()}`;
    $('[data-dia]', raiz).textContent = f.getDate();
    $('[data-txt]', raiz).textContent = `${cap(DIA[f.getDay()])}. Declaración de ${MESL[p]}. ${faltan(daysTo(f))}.`;
    const sig = [p + 1, p + 2].filter((x) => x < 12);
    $('[data-sig]', raiz).innerHTML = sig.length
      ? sig.map((x) => `<li><span>Declaración de ${MESL[x]}</span><b>${cap(fLong(due(x, g)))}</b></li>`).join('')
      : '';
  });
}
