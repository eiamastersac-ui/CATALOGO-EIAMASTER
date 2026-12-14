// @ts-nocheck
 
import { $, $$ } from './util.js';
import { abreCapa } from './capas.js';
const sec = $('[data-casa]'), bs = $$('[data-rol-b]', sec), rs = $$('[data-rol]', sec);
sec.classList.add('viva-c');
const elige = (i) => { bs.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); rs.forEach((r, k) => r.classList.toggle('on', k === i)); abreCapa($('[data-capas]', sec), i); };
bs.forEach((b, i) => {
  b.addEventListener('click', () => elige(i));
  b.addEventListener('keydown', (e) => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = (i + d + bs.length) % bs.length; bs[n].focus(); elige(n); });
});
