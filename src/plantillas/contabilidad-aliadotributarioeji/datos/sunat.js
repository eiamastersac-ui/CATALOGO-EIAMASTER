 
export const MES = ['ene','feb','mar','abr','may','jun','jul','ago','set','oct','nov','dic'];
export const MESL = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','setiembre','octubre','noviembre','diciembre'];
export const DIA = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
export const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
export const money = n => n.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
export const int = n => Math.round(n).toLocaleString('en-US');
export const now = new Date();
export const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
export const fShort = d => d.getDate() + ' ' + MES[d.getMonth()];
export const fLong = d => DIA[d.getDay()] + ' ' + fShort(d);
export const fFull = d => fShort(d) + ' ' + d.getFullYear();
export const daysTo = d => Math.round((d - today) / 864e5);
export const faltan = n => n === 0 ? 'Vence hoy' : n === 1 ? 'Falta 1 día' : 'Faltan ' + n + ' días';

export const SUNAT = [
  [16,17,18,19,20,23,24],[16,17,18,19,20,23,24],[17,20,21,22,23,24,27],[18,19,20,21,22,25,26],
  [15,16,17,18,19,22,23],[15,16,17,20,21,22,24],[18,19,20,21,24,25,26],[15,16,17,18,21,22,23],
  [16,19,20,21,22,23,26],[16,17,18,19,20,23,24],[17,18,21,22,23,24,28],[18,19,20,21,22,25,26]
];
export const GRUPOS = ['0','1','2 y 3','4 y 5','6 y 7','8 y 9','buenos contribuyentes'];
export const due = (p, g) => new Date(2026, p + 1, SUNAT[p][g]);
export const grupo = d => d < 2 ? d : Math.floor(d / 2) + 1;
export const nextPeriod = g => { for (let p = 0; p < 12; p++) if (due(p, g) >= today) return p; return -1; };
 
export const FERIADOS = new Set(['1-1','5-1','6-7','6-29','7-23','7-28','7-29','8-6','8-30','10-8','11-1','12-8','12-9','12-25','2026-4-2','2026-4-3']);
export const habil = x => x.getDay() !== 0 && x.getDay() !== 6 &&
  !FERIADOS.has((x.getMonth() + 1) + '-' + x.getDate()) && !FERIADOS.has(x.getFullYear() + '-' + (x.getMonth() + 1) + '-' + x.getDate());
export const bizBefore = (d, n) => { const x = new Date(d); while (n > 0) { x.setDate(x.getDate() - 1); if (habil(x)) n--; } return x; };
