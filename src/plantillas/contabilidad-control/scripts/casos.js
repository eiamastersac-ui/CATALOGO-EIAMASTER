// @ts-nocheck
 
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, reduce } from './util.js';
const sec = $('[data-casos]'), bs = $$('.temas button', sec), ar = $$('article', sec);
const ver = (k, mueve = true) => {
  bs.forEach((b, i) => b.setAttribute('aria-pressed', i === k));
  ar.forEach((a, i) => { a.hidden = i !== k; });
  $('ol', ar[k]).scrollLeft = 0;
  if (mueve && !reduce) {
    gsap.fromTo($('h2', ar[k]), { x: 80, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: 'expo.out', clearProps: 'all' });
    gsap.fromTo($$('li', ar[k]), { y: 110, scale: 0.82, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.75, stagger: 0.09, ease: 'expo.out', clearProps: 'all' });
  }
  ScrollTrigger.refresh();
};
bs.forEach((b, i) => b.addEventListener('click', () => ver(i)));
ver(0);
