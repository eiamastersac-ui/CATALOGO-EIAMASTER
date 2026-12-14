 
export const etapas = [
  { cuando: '1 al 5', t: 'Llegan tus comprobantes', clip: 'busca', x: 'Bajamos desde SUNAT lo que emitiste y lo que te facturaron. Tú no mandas fotos ni sobres con papeles.' },
  { cuando: '6 al 9', t: 'Cruzamos con el banco', clip: 'monedas', x: 'Cada depósito se une con su factura, también los de detracciones. Lo que queda suelto te lo preguntamos en una sola lista.' },
  { cuando: '10 al 14', t: 'Ves el borrador', clip: 'balance', x: 'Te mostramos cuánto sale de IGV y de renta, con tiempo para juntar el pago o corregir.' },
  { cuando: 'Tu fecha', t: 'Declaramos el 621', clip: 'archivo', x: 'Presentamos con tu visto bueno antes del día que le toca a tu RUC y guardamos la constancia.' },
  { cuando: 'Fin de mes', t: 'Planilla y lectura', clip: 'equipo', x: 'Boletas y aportes listos para pagar. Después nos sentamos contigo a leer el resultado del mes.' },
];

const RENTA = { rer: 0.015, rmt: 0.01, general: 0.015 };
 
const COMPLETO = (2 / 12) * 1.09 + (1 + 1 / 6) / 12;
const LABORAL = { micro: 0, pequena: COMPLETO / 2, completo: COMPLETO };
export const calcula = ({ ventas, compras, planilla, otros = 0, regimen = 'rmt', laboral = 'pequena' }) => {
  const igv = (ventas - compras) * 0.18;
  const essalud = planilla * 0.09;
  const cargas = essalud + planilla * LABORAL[laboral];
  return { igv, essalud, cargas, renta: ventas * RENTA[regimen], tasa: RENTA[regimen] * 100, queda: ventas - compras - planilla - otros - cargas };
};
