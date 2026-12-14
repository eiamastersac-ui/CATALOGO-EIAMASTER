// @ts-nocheck
export const $ = (s, c = document) => c.querySelector(s);
export const $$ = (s, c = document) => [...c.querySelectorAll(s)];
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const soles = (n) => (Math.round(n) < 0 ? '-' : '') + 'S/ ' + Math.round(Math.abs(n)).toLocaleString('en-US');
export const raiz = document.querySelector('.tpl-contabilidad-control');
raiz.classList.add('con-js');
