 
import { gsap } from 'gsap';

export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const $ = (s, c = document) => c.querySelector(s);
export const $$ = (s, c = document) => [...c.querySelectorAll(s)];
document.documentElement.classList.add('js');

export function tween(from, to, dur, cb, done) {
  if (reduce || dur <= 0) { cb(to); if (done) done(); return; }
  const n = { v: from };
  gsap.to(n, { v: to, duration: dur / 1000, ease: 'power3.out', onUpdate: () => cb(n.v), onComplete: done });
}
