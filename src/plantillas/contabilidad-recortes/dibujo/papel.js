 
function azar(s) { let x = s * 7919 + 13; return () => { x = (x * 16807) % 2147483647; return x / 2147483647; }; }
export function rasga(semilla = 1, lados = 'tb', hondo = 13, n = 24) {
  const r = azar(semilla), p = [], d = (l) => (lados.includes(l) ? (2 + r() * hondo).toFixed(1) : 0);
  const k = (i) => ((i / n) * 100 + (i && i < n ? (r() - 0.5) * (60 / n) : 0)).toFixed(2);
  for (let i = 0; i <= n; i++) p.push(`${k(i)}% ${d('t')}px`);
  for (let i = 1; i < n; i++) p.push(`calc(100% - ${d('r')}px) ${k(i)}%`);
  for (let i = n; i >= 0; i--) p.push(`${k(i)}% calc(100% - ${d('b')}px)`);
  for (let i = n - 1; i > 0; i--) p.push(`${d('l')}px ${k(i)}%`);
  return `polygon(${p.join(',')})`;
}
 
export function tijera(semilla = 1, m = 3) {
  const r = azar(semilla), v = () => (r() * m).toFixed(2);
  return `polygon(${v()}% ${v()}%, ${50 + r() * 10}% ${(r() * m * 0.5).toFixed(2)}%, ${100 - v()}% ${v()}%, ${100 - v()}% ${100 - v()}%, ${40 + r() * 10}% ${(100 - r() * m * 0.5).toFixed(2)}%, ${v()}% ${100 - v()}%)`;
}
