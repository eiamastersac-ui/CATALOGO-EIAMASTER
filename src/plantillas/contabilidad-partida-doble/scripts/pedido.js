 
export const pedido = { servicios: new Set(), plan: '' };
const oyentes = [];
export const alCambiar = (fn) => { oyentes.push(fn); fn(); };
export const avisar = () => oyentes.forEach((fn) => fn());
