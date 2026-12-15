// @ts-nocheck
const K = 'aliadotributarioeji-pedido';
let g = {}; try { g = JSON.parse(sessionStorage.getItem(K)) ?? {}; } catch { /* */ }
export const pedido = { servicios: new Set(g.servicios ?? []), plan: g.plan ?? '' };
const oyentes = [];
export const alCambiar = (fn) => { oyentes.push(fn); fn(); };
export const avisar = () => { try { sessionStorage.setItem(K, JSON.stringify({ servicios: [...pedido.servicios], plan: pedido.plan })); } catch { /* */ } oyentes.forEach((fn) => fn()); };
