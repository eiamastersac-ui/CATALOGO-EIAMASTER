

export const UIT = 5500;
export const actividades = [
  { id: 'tienda', t: 'Tienda o bodega' },
  { id: 'restaurante', t: 'Restaurante' },
  { id: 'taller', t: 'Taller o producción' },
  { id: 'consultoria', t: 'Consultoría profesional' },
  { id: 'carga', t: 'Transporte de carga, 2 TM o más' },
  { id: 'agencia', t: 'Agencia de viajes o publicidad' },
];
const fuera = ['consultoria', 'carga', 'agencia'];
export const regimenes = [
  { id: 'nrus', n: 'Nuevo RUS', tope: 96000, topeT: 'S/ 96,000 al año', como: 'Cuota fija de S/ 20 o S/ 50 al mes. Ya incluye el IGV.', declara: 'Pagas la cuota cada mes' },
  { id: 'rer', n: 'Régimen Especial', tope: 525000, topeT: 'S/ 525,000 al año', como: '1.5 % de los ingresos netos de cada mes. Sin declaración anual de renta.', declara: 'Declaras cada mes' },
  { id: 'rmt', n: 'MYPE Tributario', tope: 1700 * UIT, topeT: '1,700 UIT, S/ 9,350,000', como: '10 % de la ganancia hasta 15 UIT y 29.5 % por lo que pase.', declara: 'Cada mes y una vez al año' },
  { id: 'general', n: 'Régimen General', tope: Infinity, topeT: 'Sin tope', como: '29.5 % de la ganancia.', declara: 'Cada mes y una vez al año' },
];
 
export const compara = (d) => {
  const gana = d.ventas * d.margen / 100;
  return regimenes.map((r) => {
    const m = [];
    if (d.ventas > r.tope) m.push(`Pasas el tope de ${r.topeT}.`);
    if (r.id === 'nrus') {
      if (d.empresa) m.push('Es solo para personas naturales.');
      if (d.factura) m.push('No permite emitir facturas.');
      if (fuera.includes(d.actividad)) m.push('Tu actividad no está permitida.');
    }
    if (r.id === 'rer' && fuera.includes(d.actividad)) m.push('Tu actividad está excluida.');
    const renta = r.id === 'nrus' ? (d.ventas / 12 <= 5000 ? 20 : 50) * 12
      : r.id === 'rer' ? d.ventas * 0.015
      : r.id === 'rmt' ? Math.min(gana, 15 * UIT) * 0.1 + Math.max(0, gana - 15 * UIT) * 0.295
      : gana * 0.295;
    return { id: r.id, motivos: m, renta };
  });
};
