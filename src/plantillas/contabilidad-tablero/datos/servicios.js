 
export const servicios = [
  { id: 'contabilidad', n: 'Contabilidad mensual', clip: 'teclado', frase: 'Tus compras, ventas y bancos cuadrados antes del cierre.', x: 'Registramos cada comprobante, lo cruzamos con la propuesta del SIRE y conciliamos tus cuentas, incluida la de detracciones.', da: ['Registros de compras y ventas', 'Conciliación bancaria', 'Libros electrónicos', 'Cierre explicado en una página'] },
  { id: 'impuestos', n: 'Impuestos y SUNAT', clip: 'calculo', frase: 'IGV y renta declarados antes de tu fecha.', x: 'Te mostramos el borrador del Formulario Virtual 621 con días de margen y lo presentamos con tu visto bueno. Si llega una esquela, respondemos contigo.', da: ['Declaración mensual y anual', 'Control de detracciones y retenciones', 'Revisión semanal del Buzón SOL', 'Respuesta a esquelas y fiscalizaciones'] },
  { id: 'planillas', n: 'Planillas', clip: 'planilla', frase: 'Cada persona registrada desde su primer día.', x: 'Damos de alta en el T-Registro, calculamos la planilla y programamos CTS y gratificaciones para que no te tomen por sorpresa.', da: ['Altas, bajas y PLAME', 'Boletas de pago', 'CTS, gratificaciones y vacaciones', 'Carpeta ante una visita de SUNAFIL'] },
  { id: 'facturacion', n: 'Facturación electrónica', clip: 'facturas', frase: 'Lo que emites y lo que recibes, revisado.', x: 'Configuramos series y tipos de comprobante, y consultamos en SUNAT las facturas de tus proveedores antes de registrarlas.', da: ['Emisión por SEE-SOL, sistema propio u OSE', 'Validación de proveedores', 'Notas de crédito y bajas', 'Guías de remisión'] },
  { id: 'estados', n: 'Estados financieros', clip: 'balance', frase: 'Balances firmados que puedes explicarle al banco.', x: 'Analizamos cuenta por cuenta, preparamos los estados bajo NIIF y nos sentamos contigo a leerlos.', da: ['Situación financiera y resultados', 'Flujos de efectivo y patrimonio', 'Firma de contador colegiado', 'Presupuesto y flujo de caja'] },
  { id: 'constitucion', n: 'Constitución de empresas', clip: 'acuerdo', frase: 'De la idea al RUC, con el régimen bien elegido.', x: 'Comparamos E.I.R.L., S.A.C. y S.R.L., reservamos el nombre en SUNARP y coordinamos con la notaría hasta tener RUC y clave SOL.', da: ['Reserva de nombre e inscripción', 'RUC y clave SOL', 'Régimen tributario con proyección', 'Comprobantes listos para vender'] },
];

export const perfiles = [
  { t: 'Vendo sin trabajadores', s: ['contabilidad', 'impuestos'] },
  { t: 'Acabo de contratar', s: ['contabilidad', 'impuestos', 'planillas'] },
  { t: 'Me hacen detracción', s: ['impuestos', 'facturacion'] },
  { t: 'Voy a pedir un crédito', s: ['contabilidad', 'estados'] },
  { t: 'Todavía no tengo RUC', s: ['constitucion'] },
];
