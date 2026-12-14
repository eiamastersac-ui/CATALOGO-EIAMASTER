// @ts-nocheck
 
import { $, $$ } from './util.js';
import { abreCapa } from './capas.js';
const sec = $('[data-oficio]'), arts = $$('[data-serv]', sec), capas = $('[data-capas]', sec), ps = $$('[data-perfil]', sec), res = $('[data-res]', sec);
sec.classList.add('viva-s');
const abre = (i) => {
  arts.forEach((a, k) => { const v = k === i; a.classList.toggle('abierta', v); $('button', a).setAttribute('aria-expanded', v); $('.plie', a).inert = !v; });
  if (i >= 0) abreCapa(capas, i);
};
abre(0);
arts.forEach((a, i) => {
  $('button', a).addEventListener('click', () => abre(a.classList.contains('abierta') ? -1 : i));
  $('h2', a).addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') abreCapa(capas, i); });
});
$('.lista', sec).addEventListener('pointerleave', () => { const i = arts.findIndex((a) => a.classList.contains('abierta')); if (i >= 0) abreCapa(capas, i); });
const base = res.textContent;
ps.forEach((b) => b.addEventListener('click', () => {
  const on = b.getAttribute('aria-pressed') === 'true', ids = on ? [] : b.dataset.perfil.split(' ');
  ps.forEach((x) => x.setAttribute('aria-pressed', x === b && !on));
  arts.forEach((a) => a.classList.toggle('toca', ids.includes(a.dataset.serv)));
  const n = ids.map((id) => $('h2 span', arts.find((a) => a.dataset.serv === id)).textContent);
  res.textContent = n.length ? `Lo habitual en tu caso: ${n.length > 1 ? `${n.slice(0, -1).join(', ')} y ${n.at(-1)}` : n[0]}.` : base;
  if (n.length) abre(arts.findIndex((a) => a.dataset.serv === ids[0]));
}));
