 
export const casos = [
  { breve: 'Esquela', nombre: 'Llegó una esquela por el IGV', pasos: [
    { clip: 'desorden', t: 'Así llega', x: 'Las ventas declaradas no coinciden con los comprobantes que SUNAT tiene registrados. Hay un plazo corriendo.' },
    { clip: 'libros', t: 'Comparamos', x: 'Ponemos lado a lado la declaración, el registro de ventas y la información del SIRE.' },
    { clip: 'impuestos', t: 'Separamos', x: 'Un error de digitación, una nota de crédito y una venta omitida se arreglan de forma distinta.' },
    { clip: 'estados', t: 'Queda así', x: 'Respuesta presentada dentro del plazo, o rectificatoria si faltó declarar, y un cruce mensual para que no se repita.' }] },
  { breve: 'Detracción', nombre: 'Hay saldo en detracciones y nadie lo usa', pasos: [
    { clip: 'monedas', t: 'Así llega', x: 'Tus clientes depositan en el Banco de la Nación y el saldo solo crece mientras pagas impuestos con otra plata.' },
    { clip: 'facturas', t: 'Cruzamos', x: 'Cada constancia de depósito se une con su factura.' },
    { clip: 'renta', t: 'Usamos', x: 'El saldo sirve para pagar tributos: IGV, renta, EsSalud y multas.' },
    { clip: 'equipo', t: 'Queda así', x: 'Cuenta conciliada y, si cumples los requisitos, solicitud de libre disposición en las fechas que fija SUNAT.' }] },
  { breve: 'Banco', nombre: 'El banco pide balances que no existen', pasos: [
    { clip: 'oficina', t: 'Así llega', x: 'La empresa declara todos los meses, pero nunca armó sus estados financieros y hay reunión por un crédito.' },
    { clip: 'libros', t: 'Reconstruimos', x: 'Armamos saldos desde bancos, comprobantes, inventario y préstamos.' },
    { clip: 'estados', t: 'Corregimos', x: 'Lo que no tiene sustento se documenta o se ajusta. Los criterios quedan escritos.' },
    { clip: 'empresas', t: 'Queda así', x: 'Estados firmados por un contador colegiado, y tú preparado para explicar cada línea.' }] },
  { breve: 'Planilla', nombre: 'El primer trabajador entra el lunes', pasos: [
    { clip: 'empresas', t: 'Así llega', x: 'Nunca hubo planilla. No está claro qué se presenta ni cuánto cuesta de verdad.' },
    { clip: 'equipo', t: 'Revisamos', x: 'Vemos si conviene inscribirse en el REMYPE y qué beneficios corresponden.' },
    { clip: 'facturas', t: 'Registramos', x: 'Contrato y alta en el T-Registro antes de que empiece a trabajar.' },
    { clip: 'planilla', t: 'Queda así', x: 'Primera boleta calculada, PLAME programado y un costo mensual conocido.' }] },
];
