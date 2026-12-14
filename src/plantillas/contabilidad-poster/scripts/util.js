// @ts-nocheck
export const $ = (s, c = document) => c.querySelector(s);
export const $$ = (s, c = document) => [...c.querySelectorAll(s)];
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const soles = (n) => 'S/ ' + Math.round(n).toLocaleString('en-US');
