

import { SUNAT, MESL } from './sunat.js';
export const anio = [
  { m: 'Enero', a: 'Ene', clip: 'acuerdo', t: 'Se elige el régimen', f: 'Con la declaración de enero', x: 'Es la única ventana del año para pasar a un régimen menor, si cumples los topes.', pres: 'Comparación de regímenes con tus ventas.', das: 'Tu proyección de ventas y compras.' },
  { m: 'Febrero', a: 'Feb', clip: 'libros', t: 'Se cuadra el inventario', f: 'Con lo contado al 31 de diciembre', x: 'Lo que quedó en almacén define cuánto costó lo que vendiste.', pres: 'Costo de ventas y registro de inventario.', das: 'El conteo de tu almacén.' },
  { m: 'Marzo', a: 'Mar', clip: 'calculo', t: 'Empieza la renta anual', f: 'Cronograma de marzo y abril', x: 'Las empresas más grandes declaran primero. Las cuentas del año ya deben estar cerradas.', pres: 'Formulario Virtual 710 y su sustento.', das: 'Contratos y gastos que falten.' },
  { m: 'Abril', a: 'Abr', clip: 'balance', t: 'Se revisan las cuentas', f: 'Antes de tu declaración anual', x: 'Los gastos sin sustento se retiran ahora, no cuando SUNAT los observa.', pres: 'Lista de gastos que no se sostienen.', das: 'Los comprobantes que encontremos en falta.' },
  { m: 'Mayo', a: 'May', clip: 'monedas', t: 'Primer depósito de CTS', f: 'Hasta el 15 de mayo', x: 'Va a la entidad que eligió cada trabajador.', pres: 'Cálculo y constancia por persona.', das: 'El depósito desde tu cuenta.' },
  { m: 'Junio', a: 'Jun', clip: 'recibos', t: 'Renta anual de las MYPE', f: 'Entre mayo y junio, según tu RUC', x: 'Las micro y pequeñas empresas tienen su propio cronograma.', pres: 'Declaración anual y saldo por pagar.', das: 'Tu visto bueno al borrador.' },
  { m: 'Julio', a: 'Jul', clip: 'caja', t: 'Gratificación de julio', f: 'Hasta el 15 de julio', x: 'Si la guardaste de a pocos cada mes, no golpea tu caja.', pres: 'Planilla y boletas de gratificación.', das: 'Altas, bajas y faltas del semestre.' },
  { m: 'Agosto', a: 'Ago', clip: 'esquela', t: 'Puede llegar una esquela', f: 'Revisión semanal del Buzón SOL', x: 'Lo que llega ahí cuenta como notificado aunque no lo abras.', pres: 'Respuesta con sustento, dentro del plazo.', das: 'Los documentos que pida el aviso.' },
  { m: 'Setiembre', a: 'Set', clip: 'facturas', t: 'Proveedores en regla', f: 'Antes de registrar cada compra', x: 'Una factura observada te quita crédito fiscal.', pres: 'Validación de cada factura en SUNAT.', das: 'Guías, pagos y contratos de respaldo.' },
  { m: 'Octubre', a: 'Oct', clip: 'cuentas', t: 'Proyección de cierre', f: 'Con tres meses por delante', x: 'Todavía se puede corregir el pago a cuenta o planear una compra.', pres: 'Estimado de renta del año.', das: 'Tus planes de compra y contratación.' },
  { m: 'Noviembre', a: 'Nov', clip: 'planilla', t: 'Segundo depósito de CTS', f: 'Hasta el 15 de noviembre', x: 'Cada trabajador recibe su liquidación del depósito.', pres: 'Cálculo y hoja de liquidación.', das: 'El depósito desde tu cuenta.' },
  { m: 'Diciembre', a: 'Dic', clip: 'equipo', t: 'Gratificación y cierre', f: 'Gratificación hasta el 15 de diciembre', x: 'A fin de mes se cuenta el inventario y el año queda listo para cerrarse.', pres: 'Boletas, cierre y calendario del año siguiente.', das: 'Fecha y responsable del inventario.' },
];
 
export const rango = (i) => (i ? `Declaración mensual de ${MESL[i - 1]}: del ${SUNAT[i - 1][0]} al ${SUNAT[i - 1][5]} de ${MESL[i]}.` : 'Declaración mensual de diciembre: según el cronograma del año anterior.');
