 
export const servicios = [
  { id: 'contabilidad', n: 'Contabilidad mensual', corto: 'Contabilidad', clip: 'libros', frase: 'Cada comprobante en su sitio antes del cierre.', da: ['Registro de compras y ventas', 'Conciliación de bancos y detracciones', 'Propuesta del SIRE revisada', 'Cierre del mes en una página'] },
  { id: 'impuestos', n: 'Impuestos y SUNAT', corto: 'Impuestos', clip: 'renta', frase: 'IGV y renta declarados con margen, no el último día.', da: ['Borrador del Formulario Virtual 621', 'Declaración anual', 'Revisión semanal del Buzón SOL', 'Respuesta a esquelas'] },
  { id: 'planillas', n: 'Planillas', corto: 'Planillas', clip: 'planilla', frase: 'Altas, boletas y beneficios en su fecha.', da: ['T-Registro y PLAME', 'Boletas de pago', 'CTS y gratificaciones', 'Liquidaciones'] },
  { id: 'facturacion', n: 'Facturación electrónica', corto: 'Facturación', clip: 'factura', frase: 'Lo que emites y lo que recibes, validado.', da: ['Series y sistema de emisión', 'Validación de proveedores', 'Notas de crédito y bajas', 'Guías de remisión'] },
  { id: 'estados', n: 'Estados financieros', corto: 'Estados', clip: 'estados', frase: 'Un balance firmado que puedes explicar al banco.', da: ['Análisis de cuentas', 'Situación financiera y resultados', 'Firma de contador colegiado', 'Flujo de caja proyectado'] },
  { id: 'constitucion', n: 'Constitución de empresas', corto: 'Constitución', clip: 'acuerdo', frase: 'Nombre, notaría, SUNARP y RUC en orden.', da: ['Comparación de E.I.R.L., S.A.C. y S.R.L.', 'Reserva de nombre', 'RUC y clave SOL', 'Elección de régimen'] },
];
 
export const situaciones = [
  { t: 'Vendo solo', va: 'contabilidad' },
  { t: 'Tengo trabajadores', va: 'planillas' },
  { t: 'Les vendo a empresas', va: 'facturacion' },
  { t: 'Me escribió SUNAT', va: 'impuestos' },
  { t: 'Pediré un crédito', va: 'estados' },
  { t: 'Aún no tengo RUC', va: 'constitucion' },
];
