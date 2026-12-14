// @ts-nocheck
 
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, reduce } from './util.js';
const li = $$('[data-gente] > ul > li');
li.forEach((x) => $('button', x).addEventListener('click', () => {
  const abrir = !x.classList.contains('es');
  li.forEach((y) => { const v = y === x && abrir; y.classList.toggle('es', v); $('button', y).setAttribute('aria-expanded', v); $('.abre-p', y).inert = !v; });
  setTimeout(() => {
    ScrollTrigger.refresh();
    const y = x.getBoundingClientRect().top;
    if (abrir && y < 76) scrollBy({ top: y - 76, behavior: reduce ? 'auto' : 'smooth' });
  }, 650);
}));
li.forEach((x) => { $('.abre-p', x).inert = !x.classList.contains('es'); });
