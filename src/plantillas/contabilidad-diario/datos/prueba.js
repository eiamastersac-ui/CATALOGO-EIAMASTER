 
export const columnas = ['Fecha', 'Comprobante', 'RUC', 'Base', 'IGV', 'Total'];
export const filas = [
  { c: ['03/11', 'F001-00214', '20123456786', '1,000.00', '180.00', '1,180.00'] },
  { c: ['09/11', 'F002-00871', '20123456786', '400.00', '62.00', '472.00'], mal: 4, si: '72.00', por: 'El 18% de 400 es 72. Con 62 pagarías IGV de más.' },
  { c: ['14/11', 'E001-00038', '1041234567', '250.00', '45.00', '295.00'], mal: 2, si: 'falta un dígito', por: 'Un RUC tiene 11 dígitos y este tiene 10. Así la factura no da crédito fiscal.' },
  { c: ['05/12', 'F001-01102', '20123456786', '600.00', '108.00', '708.00'], mal: 0, si: 'va en diciembre', por: 'Esta factura es de diciembre y el registro es de noviembre. Se pasa al mes siguiente.' },
  { c: ['21/11', 'F001-00214', '20123456786', '1,000.00', '180.00', '1,180.00'], mal: 1, si: 'repetida', por: 'La F001-00214 ya está en la primera fila. Dos veces la misma factura es un crédito que no existe.' },
];
