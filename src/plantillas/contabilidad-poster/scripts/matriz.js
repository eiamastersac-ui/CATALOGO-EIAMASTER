// @ts-nocheck
import gsap from 'gsap';
import { $, $$, reduce } from './util.js';
const m = $('[data-matriz]'), fs = $$('[data-t]', m), lee = $('[data-lee]'), quien = $$('[data-p]', m).map((t) => t.textContent);
const ve = (i) => {
  fs.forEach((f, k) => { f.classList.toggle('on', k === i); $('button', f).setAttribute('aria-pressed', k === i); });
  const c = $$('td', fs[i]), h = c.findIndex((x) => x.classList.contains('h')), r = c.findIndex((x) => x.classList.contains('r'));
  $$('[data-p]', m).forEach((t, k) => t.classList.toggle('on', k === h || k === r));
  lee.innerHTML = `<b>${$('button', fs[i]).textContent}.</b> Hace: ${quien[h].toLowerCase()}.${r >= 0 ? ` Revisa: ${quien[r].toLowerCase()}.` : ' Va directo contigo.'}`;
  if (!reduce) gsap.fromTo(c.filter((x) => x.className), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.45, stagger: 0.08, ease: 'power3.out', clearProps: 'clipPath' });
};
fs.forEach((f, i) => f.addEventListener('click', () => ve(i)));
ve(0);
