// @ts-nocheck
import gsap from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { $, $$, reduce } from './util.js';
gsap.registerPlugin(MotionPathPlugin);
const tabs = $$('[data-aviso-l]');
let tl;
const correr = (s) => {
  tl?.kill();
  const p = $('[data-desvio]', s);
  const t = $('[data-destren]', s);
  const n = p.getTotalLength();
  const dp = $$('[data-dp]', s);
  const li = $$('.des-p li', s);
  if (reduce) { gsap.set(t, { x: 1160, y: 80 }); [...dp, ...li].forEach((d) => d.classList.add('on')); return; }
  [...dp, ...li].forEach((d) => d.classList.remove('on'));
  gsap.set(p, { strokeDasharray: n, strokeDashoffset: n });
  const enc = (i) => () => { dp[i].classList.add('on'); li[i].classList.add('on'); };
  tl = gsap.timeline({ delay: 0.3 })
    .fromTo(t, { x: 40, y: 80, rotation: 0 }, { x: 320, duration: 0.9, ease: 'power2.inOut' })
    .to(t, { x: 306, duration: 0.15, yoyo: true, repeat: 1 })
    .addLabel('d')
    .to(p, { strokeDashoffset: 0, duration: 2.4, ease: 'none' }, 'd')
    .to(t, { motionPath: { path: p, align: undefined, autoRotate: true }, duration: 2.4, ease: 'none' }, 'd')
    .call(enc(0), null, 'd+=0.72').call(enc(1), null, 'd+=1.2').call(enc(2), null, 'd+=1.68')
    .to(t, { x: 1150, rotation: 0, duration: 0.8, ease: 'power2.out' });
};
const ver = (id, mueve) => {
  const s = document.getElementById(id);
  if (!s?.matches('[data-des]')) return;
  tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.avisoL === id)));
  $$('[data-des]').forEach((d) => (d.hidden = d !== s));
  correr(s);
  if (mueve && innerWidth <= 900) scrollTo({ top: scrollY + s.getBoundingClientRect().top - 80, behavior: reduce ? 'auto' : 'smooth' });
};
tabs.forEach((t, i) => {
  t.addEventListener('click', () => ver(t.dataset.avisoL, true));
  t.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); ver(n.dataset.avisoL); });
});
document.addEventListener('click', (e) => { const b = e.target.closest('[data-otra]'); if (b) { const s = b.closest('[data-des]'); if (innerWidth <= 900) s.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); correr(s); } });
ver(location.hash.slice(1) || tabs[0].dataset.avisoL);
