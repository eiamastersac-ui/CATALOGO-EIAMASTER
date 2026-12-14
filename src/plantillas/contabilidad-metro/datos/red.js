

export const estaciones = {
  tipo: { n: 'Tipo de empresa', x: 80, y: 110, l: 'a', dias: 1, d: 'Elegimos E.I.R.L., S.A.C. o S.R.L. según cuántos socios son.' },
  nombre: { n: 'Reserva de nombre', x: 210, y: 110, l: 'b', dias: 2, d: 'Buscamos y reservamos el nombre en SUNARP.' },
  notaria: { n: 'Notaría', x: 330, y: 110, l: 'a', dias: 8, d: 'Minuta, escritura e inscripción en Registros Públicos.' },
  ruc: { n: 'RUC y Clave SOL', x: 430, y: 210, l: 'i', dias: 1, d: 'Activamos tu RUC, la Clave SOL y un usuario secundario para el estudio.' },
  regimen: { n: 'Régimen tributario', x: 600, y: 210, l: 'a', dias: 2, d: 'Comparamos NRUS, RER, MYPE Tributario y General con tus números.' },
  diagnostico: { n: 'Diagnóstico', x: 90, y: 330, l: 'a', dias: 2, d: 'Contamos periodos pendientes, multas posibles y notificaciones en tu buzón SOL.' },
  aldia: { n: 'Libros al día', x: 250, y: 330, l: 'b', dias: 10, d: 'Regularizamos los periodos atrasados, del más antiguo al más reciente.' },
  comprobantes: { n: 'Comprobantes', x: 430, y: 330, l: 'i2', dias: 2, d: 'Dejamos listas tus series de boletas y facturas electrónicas.' },
  notas: { n: 'Notas y bajas', x: 430, y: 435, l: 'i', dias: 1, d: 'Enseñamos a tu equipo a corregir una factura dentro del plazo.' },
  sire: { n: 'SIRE', x: 570, y: 330, l: 'b', dias: 2, d: 'Cruzamos compras y ventas con la propuesta de SUNAT.' },
  bancos: { n: 'Bancos', x: 700, y: 330, l: 'b', dias: 2, d: 'Conciliamos tus cuentas, incluida la de detracciones.' },
  cierre: { n: 'Cierre y declaración', x: 840, y: 330, l: 'bd', dias: 2, d: 'Cerramos el mes y preparamos el Formulario Virtual 621.', sunat: true },
  constancia: { n: 'Constancia', x: 970, y: 330, l: 'a', dias: 1, d: 'Pagas, guardamos la constancia y queda en tu carpeta.' },
  renta: { n: 'Renta anual', x: 1110, y: 330, l: 'b', dias: 10, d: 'Declaración jurada anual con su sustento, en el Formulario Virtual 710.' },
  trabajador: { n: 'Primer trabajador', x: 430, y: 540, l: 'i', dias: 2, d: 'Contrato, sueldo y régimen laboral definidos antes de que empiece.' },
  tregistro: { n: 'T-Registro', x: 570, y: 540, l: 'b', dias: 1, d: 'Alta en SUNAT el mismo día en que entra a trabajar.' },
  boletas: { n: 'Boletas de pago', x: 710, y: 540, l: 'b', dias: 2, d: 'Cálculo del sueldo, descuentos y aportes del mes.' },
  plame: { n: 'PLAME', x: 840, y: 440, l: 'd', dias: 1, d: 'Planilla mensual declarada en la misma fecha que tu IGV.' },
  analisis: { n: 'Análisis de cuentas', x: 940, y: 230, l: 'i', dias: 4, d: 'Revisamos cuenta por cuenta y corregimos lo que no cuadra.' },
  estados: { n: 'Estados firmados', x: 1110, y: 230, l: 'i3', dias: 4, d: 'Situación financiera y resultados, con notas y firma de contador colegiado.' },
  banco: { n: 'Reunión con el banco', x: 1110, y: 100, l: 'i', dias: 2, d: 'Vamos con los estados explicados y las preguntas previstas.' },
};
 
export const trazos = {
  A: ['diagnostico', 'aldia', 'comprobantes', 'sire', 'bancos', 'cierre'],
  B: ['ruc', 'regimen', [720, 210], 'cierre', 'constancia', 'renta'],
  C: ['trabajador', 'tregistro', 'boletas', [740, 540], 'plame', 'cierre'],
  D: ['ruc', 'comprobantes', 'notas', 'trabajador'],
  E: ['cierre', 'analisis', 'estados', 'banco'],
  F: ['tipo', 'nombre', 'notaria', 'ruc'],
};
 
export const origenes = [
  { id: 'abrir', t: 'Todavía no abro', d: 'Tengo la idea y quiero constituir la empresa', e: 'tipo' },
  { id: 'nueva', t: 'Ya tengo RUC', d: 'Estoy por emitir mis primeras boletas', e: 'ruc' },
  { id: 'marcha', t: 'Ya estoy vendiendo', d: 'Emito comprobantes y quiero ordenarme', e: 'comprobantes' },
  { id: 'atraso', t: 'Estoy atrasado', d: 'Debo libros o declaraciones a SUNAT', e: 'diagnostico' },
];
export const destinos = [
  { id: 'mes', t: 'Declarar al día', d: 'Cada mes presentado y con constancia', e: 'constancia' },
  { id: 'equipo', t: 'Contratar a alguien', d: 'Planilla en orden desde el primer día', e: 'plame' },
  { id: 'credito', t: 'Pedir un crédito', d: 'Estados financieros firmados para el banco', e: 'banco' },
  { id: 'anual', t: 'Cerrar el año', d: 'Renta anual presentada con sustento', e: 'renta' },
];
