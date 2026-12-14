// @ts-nocheck
 
import gsap from 'gsap';
import { $$, reduce } from './util.js';
export const abreCapa = (caja, i) => {
  const cs = $$(':scope > [data-capa]', caja), n = cs[i], v = cs.find((c) => c.classList.contains('on'));
  if (!n || n === v) return;
  cs.forEach((c) => { gsap.killTweensOf(c); c.classList.remove('entra', 'sale'); });
  v?.classList.replace('on', 'sale'); n.classList.add('on');
  caja.dispatchEvent(new CustomEvent('doce:cambio', { bubbles: true }));
  if (reduce) { v?.classList.remove('sale'); return; }
  n.classList.add('entra');
  gsap.fromTo(n, { '--dc-p': '0%' }, { '--dc-p': '100%', duration: 0.75, ease: 'power3.inOut', onComplete: () => { n.classList.remove('entra'); v?.classList.remove('sale'); gsap.set(n, { clearProps: '--dc-p' }); } });
};
