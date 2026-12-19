export const preguntas = {
  "titulo": "Antes de firmar con una empresa extranjera",
  "entrada": "Respuestas generales para contratos comerciales.",
  "lista": [
    [
      "¿Qué ley se aplica si no lo dijimos?",
      "Se determina con las reglas de derecho internacional privado. En compraventa de mercaderías puede aplicarse la Convención de Viena de 1980, de la que el Perú es parte."
    ],
    [
      "¿Puedo excluir la Convención de Viena?",
      "Sí. Las partes pueden excluirla, pero conviene decirlo de forma expresa en el contrato."
    ],
    [
      "¿Un contrato en inglés es válido en el Perú?",
      "Sí. Para usarlo en un proceso judicial se necesitará una traducción. Si hay dos versiones, el contrato debe decir cuál prevalece."
    ],
    [
      "¿Sirve firmar con firma electrónica?",
      "En la mayoría de contratos comerciales, sí. Hay actos que exigen escritura pública u otra formalidad."
    ],
    [
      "¿El Incoterm decide cuándo paso a ser dueño?",
      "No. Reparte costos, riesgos y trámites. La propiedad se regula en otra cláusula."
    ]
  ]
};

export const contacto = {
  "titulo": "Mándanos el borrador",
  "entrada": "Nos basta saber qué se compra o se vende, entre qué países y cuándo quieren firmar.",
  "formulario": "Datos del contrato",
  "asuntos": [
    "Revisar un borrador",
    "Redactar desde cero",
    "Renegociar",
    "Hay un incumplimiento"
  ],
  "ejemplo": "Ejemplo: distribución exclusiva de alimentos en Ecuador por tres años. El borrador está en inglés.",
  "boton": "Preparar consulta"
};


export const lineas = [
  { a: 'El Vendedor entregará la mercadería ', mal: 'lo antes posible', bien: 'a más tardar el 30 de abril, FOB Callao, Incoterms 2020', f: '.', p: 'Una fecha y un lugar se pueden probar. “Lo antes posible”, no.' },
  { a: 'El Comprador pagará ', mal: 'en un plazo razonable', bien: 'dentro de los 30 días de emitida la factura', f: '.', p: 'Cada país entiende distinto lo razonable.' },
  { a: 'Si hay demora, el Vendedor ', mal: 'responderá por los daños', bien: 'pagará 0.5 % del precio por semana, con tope de 10 %', f: '.', p: 'Un monto pactado evita discutir cuánto se perdió.' },
  { a: 'Las diferencias se verán ', mal: 'ante los jueces competentes', bien: 'en arbitraje, con sede en Lima y en español', f: '.', p: 'Sin sede ni idioma, la primera pelea es por dónde pelear.' },
];
export const contratos = [
  ['Compraventa internacional', 'Entrega, inspección, garantía y pago de mercaderías.', 'Quién responde si la carga llega tarde'],
  ['Distribución y agencia', 'Territorio, exclusividad, metas y salida.', 'Qué pasa con los clientes al terminar'],
  ['Servicios y tecnología', 'Alcance, niveles de servicio, datos e impuestos.', 'De quién es lo que se crea'],
  ['Licencias y franquicias', 'Uso de marca, regalías y control de calidad.', 'Cómo se audita lo vendido'],
  ['Alianzas entre empresas', 'Aportes, decisiones y reparto de resultados.', 'Cómo se sale si no funciona'],
];
export const tramos = ['Almacén', 'Traslado al puerto', 'Aduana de salida', 'Carga a bordo', 'Viaje principal', 'Puerto de destino', 'Aduana de entrada', 'Entrega final'];
// v = tramos a cargo del vendedor (costo); r = tramos en que el vendedor asume el riesgo.
export const reglas = {
  EXW: { n: 'En fábrica', v: [0], r: [0], d: 'El vendedor pone la mercadería a disposición en su local. El comprador se encarga de todo lo demás.' },
  FCA: { n: 'Franco transportista', v: [0, 1, 2], r: [0, 1, 2], d: 'El vendedor entrega al transportista en el lugar acordado y despacha la exportación. Aquí, en el terminal del puerto.' },
  FOB: { n: 'Franco a bordo', v: [0, 1, 2, 3], r: [0, 1, 2, 3], d: 'El riesgo pasa al comprador cuando la mercadería está a bordo. Solo para transporte marítimo o fluvial.' },
  CIF: { n: 'Costo, seguro y flete', v: [0, 1, 2, 3, 4], r: [0, 1, 2, 3], d: 'El vendedor paga flete y seguro hasta destino, pero el riesgo pasa al comprador al cargar a bordo.' },
  DAP: { n: 'Entregado en lugar', v: [0, 1, 2, 3, 4, 5, 7], r: [0, 1, 2, 3, 4, 5, 7], d: 'El vendedor lleva la mercadería hasta el lugar convenido, lista para descargar. La importación la paga el comprador.' },
  DDP: { n: 'Entregado con derechos pagados', v: [0, 1, 2, 3, 4, 5, 6, 7], r: [0, 1, 2, 3, 4, 5, 6, 7], d: 'El vendedor asume todo, incluso la importación y sus impuestos.' },
};
