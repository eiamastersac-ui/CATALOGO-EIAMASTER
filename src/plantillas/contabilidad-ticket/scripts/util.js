// @ts-nocheck
export const $ = (s, c = document) => c.querySelector(s);
export const $$ = (s, c = document) => [...c.querySelectorAll(s)];
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const num = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const soles = (n) => 'S/ ' + num(n);
const leer = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const CLAVE = 'vuelto-pedido';
export const pedido = {
  lista: () => leer(CLAVE) ?? [],
  alternar(id) {
    const l = this.lista();
    const n = l.includes(id) ? l.filter((x) => x !== id) : [...l, id];
    try { localStorage.setItem(CLAVE, JSON.stringify(n)); } catch {   }
    dispatchEvent(new CustomEvent('vuelto:pedido', { detail: n }));
    return n.includes(id);
  },
};
