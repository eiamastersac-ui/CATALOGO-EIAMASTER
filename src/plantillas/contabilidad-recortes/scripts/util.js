// @ts-nocheck
/** @type {(s: string, c?: any) => any} */
export const $ = (s, c = document) => c.querySelector(s);
/** @type {(s: string, c?: any) => any[]} */
export const $$ = (s, c = document) => [...c.querySelectorAll(s)];
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const soles = (n, d = 2) => 'S/ ' + n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
export const memoria = {
  leer: (k, s = sessionStorage) => { try { return s.getItem(k); } catch { return null; } },
  poner: (k, v, s = sessionStorage) => { try { s.setItem(k, v); } catch {   } },
};
