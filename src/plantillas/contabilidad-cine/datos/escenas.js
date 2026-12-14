 
export const escenas = [
  { id: 'esquela', t: 'La carta de SUNAT', lugar: 'Tienda de repuestos', clip: 'papeles', servicio: 'impuestos', lineas: [
    ['Dueño', 'Me llegó una esquela: dicen que declaré menos ventas de las que facturé.', 'papeles'],
    ['Contadora', 'Pásamela hoy mismo. Lo primero es ver el plazo para responder.', 'teclado'],
    ['Contadora', 'Comparamos tu SIRE con lo declarado: faltaban dos facturas y sobraba una nota de crédito.', 'senala'],
    ['Dueño', '¿Y ahora qué hacemos?', 'recibos'],
    ['Contadora', 'Rectificamos, vemos si aplica la gradualidad de la multa y dejamos el cargo archivado.', 'firma'],
  ] },
  { id: 'detracciones', t: 'La cuenta olvidada', lugar: 'Empresa de transporte', clip: 'frasco', servicio: 'contabilidad', lineas: [
    ['Gerenta', 'En el Banco de la Nación hay un saldo de detracciones que no entiendo.', 'frasco'],
    ['Contador', 'Es dinero tuyo, con un uso limitado: pagar tributos.', 'monedas'],
    ['Contador', 'Cruzamos cada depósito con su factura y usamos el saldo para el IGV del mes.', 'tecla'],
    ['Gerenta', '¿Puedo retirar lo que sobra?', 'equipo'],
    ['Contador', 'Se puede pedir la liberación en ciertas fechas y si cumples los requisitos. Lo dejamos en calendario.', 'graficos'],
  ] },
  { id: 'banco', t: 'El préstamo', lugar: 'Taller de confecciones', clip: 'graficos', servicio: 'estados', lineas: [
    ['Dueña', 'El banco me pide estados financieros y yo solo tengo mis declaraciones.', 'recibos'],
    ['Contadora', 'Se pueden armar. Necesito saldos de bancos, inventario y préstamos.', 'busca'],
    ['Contadora', 'Lo que no tiene sustento se corrige y queda escrito por qué.', 'cuaderno'],
    ['Dueña', '¿Y si me preguntan algo en la reunión?', 'sala'],
    ['Contadora', 'Repasamos juntas cada línea antes de que vayas. Y van firmados.', 'firma'],
  ] },
  { id: 'primer', t: 'El primer trabajador', lugar: 'Cafetería por abrir', clip: 'equipo', servicio: 'planillas', lineas: [
    ['Socio', 'El lunes entra una persona a trabajar. ¿Qué tengo que presentar?', 'equipo'],
    ['Contador', 'El alta en el T-Registro va antes de que empiece, no después.', 'pantalla'],
    ['Contador', 'También vemos si conviene inscribirte en el REMYPE.', 'reporte'],
    ['Socio', '¿Cuánto me cuesta en total?', 'monedas'],
    ['Contador', 'Sueldo, EsSalud y beneficios. Te damos el monto antes de que firmes el contrato.', 'numeros'],
  ] },
];
