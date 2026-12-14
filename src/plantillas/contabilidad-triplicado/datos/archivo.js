 
const doc = (tipo, nombre, num, fecha, total, estado, quien) => ({ tipo, nombre, num, fecha, total, estado, quien });
export const meses = [
  { id: 'sep', t: 'Setiembre', docs: [
    doc('venta', 'Cliente Norte', 'F001-000461', '08 set', 5900, 'Declarada', 'Contador a cargo'),
    doc('venta', 'Cliente Sur', 'F001-000465', '19 set', 3540, 'Declarada', 'Contador a cargo'),
    doc('compra', 'Papelería Ejemplo', 'E001-000112', '11 set', 590, 'Declarada', 'Asistente contable'),
  ] },
  { id: 'oct', t: 'Octubre', docs: [
    doc('venta', 'Cliente Centro', 'F001-000470', '05 oct', 8260, 'Declarada', 'Contador a cargo'),
    doc('venta', 'Cliente Sur', 'F001-000474', '22 oct', 1180, 'Declarada', 'Contador a cargo'),
    doc('compra', 'Transporte Ejemplo', 'F002-000087', '14 oct', 944, 'Declarada', 'Asistente contable'),
    doc('compra', 'Ferretería Ejemplo', 'F001-000310', '27 oct', 2360, 'Declarada', 'Asistente contable'),
  ] },
  { id: 'nov', t: 'Noviembre', docs: [
    doc('venta', 'Cliente Norte', 'F001-000480', '03 nov', 2360, 'Conciliada', 'Contador a cargo'),
    doc('venta', 'Cliente Este', 'F001-000482', '07 nov', 10620, 'Conciliada', 'Contador a cargo'),
    doc('compra', 'Papelería Ejemplo', 'E001-000131', '12 nov', 590, 'Conciliada', 'Asistente contable'),
    doc('compra', 'Transporte Ejemplo', 'F002-000095', '20 nov', 1180, 'Falta la guía', 'Asistente contable'),
  ] },
];
