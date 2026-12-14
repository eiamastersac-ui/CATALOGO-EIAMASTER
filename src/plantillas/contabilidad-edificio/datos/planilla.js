

export const RMV = 1130;
export function costo({ sueldo, hijos }, reg) {
  if (reg === 'micro') return { sueldo, af: 0, salud: 15, grati: 0, cts: 0 };
  const af = reg === 'general' && hijos ? RMV * 0.1 : 0;
  const base = sueldo + af;
  const gra = reg === 'general' ? base : base / 2;
  const ctsAnual = (base + gra / 6) * (reg === 'general' ? 1 : 0.5);
  return { sueldo, af, salud: Math.max(base, RMV) * 0.09, grati: gra * 1.09, cts: ctsAnual / 2 };
}
 
export const partes = (cs) => {
  const t = (f) => cs.reduce((a, c) => a + f(c), 0);
  return { sueldo: t((c) => c.sueldo), af: t((c) => c.af), salud: t((c) => c.salud), gra: t((c) => (c.grati * 2) / 12), cts: t((c) => (c.cts * 2) / 12) };
};
