 
export const servicios = [
  { id: 'libros', n: 'Contabilidad mensual', t: 'El mes se cierra dentro del mes siguiente', clip: 'firma', alto: false, alt: 'Persona con terno firma una pila alta de documentos', pie: 'Cada documento se registra y se archiva con su sustento.',
    c: ['Descargamos tus compras y ventas del SIRE con un usuario secundario, así que no tienes que enviarnos fotos de facturas.', 'Después unimos cada movimiento del banco con su documento. Lo que no encuentra pareja va a una lista corta que resolvemos contigo.', 'Al final recibes un reporte de dos páginas: qué vendiste, qué gastaste y qué falta sustentar.'],
    da: ['Extractos del banco', 'Usuario secundario SOL'], re: ['Libros electrónicos al día', 'Reporte mensual'] },
  { id: 'impuestos', n: 'Impuestos y SUNAT', t: 'El monto se sabe antes de que venza', clip: 'montana', alto: false, alt: 'Hombre en camisa rodeado de una montaña de papeles', pie: 'Así se ve un vencimiento sin preparar.',
    c: ['Calculamos tu IGV y tu pago a cuenta varios días antes de la fecha. Sabes cuánto separar y por qué.', 'Un segundo contador contrasta el Formulario Virtual 621 con el sustento antes de enviarlo.', 'Si llega una esquela o una carta inductiva, la leemos contigo y preparamos la respuesta dentro del plazo.'],
    da: ['Comprobantes del mes', 'Notificaciones del buzón SOL'], re: ['FV 621 y su constancia', 'Renta anual sustentada'] },
  { id: 'planillas', n: 'Planillas', t: 'Tu gente cobra bien y queda registrada', clip: 'cuaderno', alto: false, alt: 'Señora con lentes saca cuentas sobre varios recibos', pie: 'Boleta por boleta, con sus descuentos explicados.',
    c: ['Damos de alta a cada trabajador en el T-Registro desde su primer día y revisamos si a tu empresa le conviene el REMYPE.', 'Calculamos sueldo, horas extra, ONP o AFP y entregamos las boletas listas para firmar.', 'CTS en mayo y noviembre, gratificaciones en julio y diciembre. Te avisamos el monto con un mes de anticipación.'],
    da: ['Contratos y asistencias', 'Cuentas de tus trabajadores'], re: ['Boletas de pago', 'PLAME y AFPnet'] },
  { id: 'estados', n: 'Estados financieros', t: 'Números firmados que un banco acepta leer', clip: 'graficos', alto: true, alt: 'Mano con lapicero sobre gráficos impresos junto a una calculadora', pie: 'Cada cifra se puede rastrear hasta su documento.',
    c: ['Armamos tu estado de situación financiera y tu estado de resultados bajo el marco NIIF que corresponde a tu tamaño.', 'Revisamos cuenta por cuenta. Lo que no tiene sustento se corrige antes de imprimir.', 'Los firma un contador público colegiado y te los explicamos antes de tu reunión con el banco.'],
    da: ['Contabilidad anterior', 'Inventario y préstamos'], re: ['Estados firmados con notas', 'Una reunión para leerlos'] },
  { id: 'facturacion', n: 'Facturación electrónica', t: 'Una serie bien hecha evita notas de crédito', clip: 'facturas', alto: false, alt: 'Persona revisa facturas impresas con una laptop al lado', pie: 'Validamos lo que emites y lo que recibes.',
    c: ['Elegimos entre el sistema gratuito de SUNAT, tu propio programa o un operador, según cuántas ventas haces al día.', 'Dejamos listas tus series de boletas, facturas, notas y guías de remisión, y emitimos contigo las primeras.', 'Cada factura que recibes se consulta ante SUNAT antes de usar su crédito fiscal.'],
    da: ['Tu forma de vender', 'Logo y datos del negocio'], re: ['Series configuradas', 'Facturas validadas'] },
  { id: 'constitucion', n: 'Constituir tu empresa', t: 'De la idea al RUC, en el orden correcto', clip: 'acuerdo', alto: false, alt: 'Dos personas se dan la mano en una sala de reuniones', pie: 'El tipo de empresa se decide antes de ir a la notaría.',
    c: ['E.I.R.L. si eres uno. S.A.C. o S.R.L. si son dos o más. Lo definimos según quién pone el dinero y quién decide.', 'Reservamos el nombre en SUNARP, revisamos la minuta y seguimos la inscripción.', 'Con el RUC activo elegimos tu régimen y dejamos listos los comprobantes para tu primera venta.'],
    da: ['Documentos de los socios', 'Tres nombres posibles'], re: ['Empresa inscrita y RUC', 'Régimen elegido contigo'] },
];
 
export const pliegos = servicios.filter((s) => ['libros', 'impuestos', 'planillas', 'estados'].includes(s.id));
