// @ts-nocheck
 
import { due, grupo, habil, nextPeriod, today, MESL } from './sunat.js';
export const sumarHabiles = (d, n) => { const x = new Date(d); while (n > 0) { x.setDate(x.getDate() + 1); if (habil(x)) n--; } return x; };
const proxima = (pares) => { for (let a = today.getFullYear(); ; a++) for (const [m, d] of pares) { const f = new Date(a, m, d); if (f >= today) return f; } };
 
const quinto = () => { for (let m = 0; ; m++) { const f = sumarHabiles(new Date(today.getFullYear(), today.getMonth() + m, 0), 5); if (f >= today) return f; } };
export const declaracion = (digito) => { const g = grupo(digito); const p = nextPeriod(g); return p < 0 ? null : { fecha: due(p, g), mes: MESL[p] }; };
export const proximas = (digito) => {
  const d = declaracion(digito);
  return { afp: quinto(), grati: proxima([[6, 15], [11, 15]]), cts: proxima([[4, 15], [10, 15]]), igv: d?.fecha ?? null, plame: d?.fecha ?? null };
};
