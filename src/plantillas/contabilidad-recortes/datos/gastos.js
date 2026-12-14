

export const regimenes = [
  { id: 'general', t: 'General o MYPE', d: 'Pagas renta sobre lo que ganas: el gasto sustentado te la baja.' },
  { id: 'rer', t: 'Especial (RER)', d: 'Pagas 1.5 % de lo que vendes: el gasto no baja tu renta, el crédito del IGV sí cuenta.' },
  { id: 'rus', t: 'Nuevo RUS', d: 'Pagas una cuota fija: no usas ni gasto ni crédito fiscal. Igual conviene guardar los papeles.' },
];
const no = (porque, haz) => ({ g: 'no', c: 'no', porque, haz });
export const gastos = [
  { id: 'luz', t: 'Recibo de luz', m: 240, color: 'amar', v: [
    { t: 'A nombre de la empresa', g: 'si', c: 'si', porque: 'El recibo de luz vale como comprobante de pago y trae el IGV separado.', haz: 'Pide que el recibo salga con tu RUC y razón social.' },
    { t: 'A nombre del dueño del local', g: 'cond', c: 'cond', porque: 'Sirve si el contrato de alquiler dice que tú pagas la luz y las firmas están legalizadas ante notario.', haz: 'Revisa tu contrato antes de anotarlo.' },
  ] },
  { id: 'pasaje', t: 'Pasaje a Arequipa', m: 180, color: 'azul', v: [
    { t: 'En bus', g: 'si', c: 'no', porque: 'El boleto sustenta el viaje de trabajo, pero el transporte público en bus está exonerado del IGV: no hay crédito que tomar.', haz: 'Guarda también algo que muestre el motivo del viaje.' },
    { t: 'En avión', g: 'si', c: 'si', porque: 'El pasaje aéreo nacional está gravado con IGV y el boleto lleva tu RUC.', haz: 'Compra el pasaje con el RUC de la empresa.' },
  ] },
  { id: 'laptop', t: 'Laptop', m: 3200, color: 'rosa', v: [
    { t: 'Con factura', g: 'cond', c: 'si', parte: 0.25, porque: 'Cuesta más de un cuarto de UIT (S/ 1,375), así que es un activo: va a gasto por partes, hasta 25 % por año. El IGV sí se usa completo.', haz: 'Desde S/ 2,000 paga por el banco. En efectivo pierdes el gasto y el crédito.' },
    { t: 'Con boleta', ...no('La boleta de venta de una tienda de régimen general no sustenta gasto ni crédito fiscal.', 'Pide factura antes de pagar: después no siempre la cambian.') },
  ] },
  { id: 'almuerzo', t: 'Almuerzo', m: 160, color: 'papel', v: [
    { t: 'Con un cliente', g: 'cond', c: 'cond', porque: 'Con factura es gasto de representación. Tiene tope: 0.5 % de tus ingresos del año, sin pasar de 40 UIT. El crédito sigue el mismo tope.', haz: 'Anota detrás de la factura con quién fue y para qué.' },
    { t: 'Con la familia', ...no('Es un gasto personal. Aunque tenga factura, no ayuda a generar la renta del negocio.', 'Págalo de tu bolsillo, no de la caja.') },
  ] },
  { id: 'mercado', t: 'Boleta de mercado', m: 95, color: 'amar', v: [
    { t: 'Puesto del Nuevo RUS', g: 'cond', c: 'no', porque: 'Las boletas de vendedores del Nuevo RUS se aceptan como gasto hasta 6 % de tus compras con factura, sin pasar de 200 UIT al año. Crédito fiscal no dan.', haz: 'Pide que la boleta lleve tu RUC y consulta el régimen del vendedor.' },
    { t: 'Tienda de otro régimen', ...no('Si el vendedor puede darte factura, su boleta no te sirve ni para gasto ni para crédito.', 'Pídele factura.') },
  ] },
  { id: 'taxi', t: 'Taxi del vendedor', m: 35, color: 'rosa', v: [
    { t: 'Con planilla de movilidad', g: 'cond', c: 'no', porque: 'La planilla de movilidad firmada sustenta hasta 4 % del sueldo mínimo por trabajador y por día: S/ 45.20. No lleva IGV.', haz: 'Anota fecha, trabajador, motivo, recorrido y monto.' },
    { t: 'Sin ningún papel', ...no('Sin comprobante ni planilla de movilidad no hay sustento.', 'Abre una planilla de movilidad hoy: es una hoja.') },
  ] },
  { id: 'honorarios', t: 'Diseñadora del logo', m: 900, color: 'azul', v: [
    { t: 'Recibo por honorarios', g: 'si', c: 'no', porque: 'El recibo electrónico sustenta el gasto cuando lo pagas. Los servicios de cuarta categoría no llevan IGV.', haz: 'Si pasa de S/ 1,500, revisa la retención de 8 %.' },
    { t: 'Solo el depósito', ...no('El voucher prueba que pagaste, pero no reemplaza al comprobante.', 'Pídele el recibo por honorarios electrónico.') },
  ] },
  { id: 'alquiler', t: 'Alquiler del local', m: 1500, color: 'papel', v: [
    { t: 'De una persona', g: 'si', c: 'no', porque: 'El recibo de arrendamiento que sale cuando el dueño paga su impuesto sustenta el gasto. No lleva IGV.', haz: 'Pídele cada mes el recibo del Formulario 1683.' },
    { t: 'De una empresa', g: 'si', c: 'si', porque: 'Una empresa te factura el alquiler con IGV: sirve para las dos cosas.', haz: 'Si supera el monto mínimo, aplica la detracción antes de usar el crédito.' },
  ] },
  { id: 'gasolina', t: 'Gasolina', m: 200, color: 'rosa', v: [
    { t: 'Camioneta de reparto', g: 'si', c: 'si', porque: 'El vehículo trabaja para el negocio y la factura sale a tu RUC.', haz: 'Pide que pongan la placa en la factura.' },
    { t: 'Auto de la familia', ...no('El auto no es del negocio ni trabaja para él.', 'Sepáralo de la caja de la empresa.') },
  ] },
  { id: 'multa', t: 'Multa de tránsito', m: 440, color: 'amar', v: [
    { t: 'Papeleta pagada', ...no('Las multas e intereses que aplica el Estado no son gasto deducible, aunque las pague la empresa.', 'Regístrala igual: se repara al cerrar el año.') },
  ] },
];
const IGV = 0.18;
 
export function evalua(gasto, variante, regimen) {
  const v = gasto.v[variante], conIgv = v.c !== 'no', baseImp = conIgv ? gasto.m / (1 + IGV) : gasto.m;
  const r = { g: v.g, c: v.c, porque: v.porque, haz: v.haz, montoG: v.g === 'no' ? 0 : baseImp * (v.parte ?? 1), montoC: conIgv ? gasto.m - baseImp : 0 };
  if (regimen === 'rer') { r.montoG = 0; if (r.g !== 'no') { r.g = 'no'; r.porque += ' En el Régimen Especial el gasto no baja tu renta.'; } }
  if (regimen === 'rus') { r.montoG = 0; r.montoC = 0; r.g = 'no'; r.c = 'no'; r.porque = 'En el Nuevo RUS pagas una cuota fija: este papel no te baja la renta ni el IGV.'; r.haz = 'Guárdalo para saber cuánto gastas y por si cambias de régimen.'; }
  return r;
}
