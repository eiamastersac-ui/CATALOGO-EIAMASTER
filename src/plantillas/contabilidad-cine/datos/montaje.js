

export const planos = [
  { id: 'juntar', clip: 'papeles', t: 'Juntar comprobantes', d: 'Se descargan ventas y compras del mes que terminó.', porque: 'sin comprobantes no hay nada que cruzar' },
  { id: 'banco', clip: 'frasco', t: 'Conciliar el banco', d: 'Cada movimiento encuentra su comprobante.', habiles: 7, porque: 'el banco muestra qué comprobantes faltan' },
  { id: 'sire', clip: 'graficos', t: 'Confirmar el SIRE', d: 'Se revisa la propuesta de ventas y compras de SUNAT y se corrige.', habiles: 5, porque: 'los registros deben estar completos antes de calcular' },
  { id: 'calculo', clip: 'tecla', t: 'Calcular IGV y renta', d: 'Se aplica el crédito fiscal y el saldo de detracciones.', habiles: 4, porque: 'el cálculo sale de los registros ya confirmados' },
  { id: 'revision', clip: 'sala', t: 'Revisar con otro contador', d: 'Una segunda persona repasa los números y te avisa el monto.', habiles: 3, porque: 'se revisa antes de presentar, no después' },
  { id: 'presentar', clip: 'firma', t: 'Presentar y pagar', d: 'Sale el Formulario Virtual 621.', habiles: 2, porque: 'solo se presenta lo que ya se revisó' },
  { id: 'archivar', clip: 'pila', t: 'Archivar la constancia', d: 'Se guarda el cargo y te llega el resumen del mes.', habiles: 1, porque: 'la constancia existe recién cuando se presentó' },
];
