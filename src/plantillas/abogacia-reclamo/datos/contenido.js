export const preguntas = {
  "titulo": "Antes de reclamar",
  "entrada": "Respuestas generales según el Código de Protección y Defensa del Consumidor.",
  "lista": [
    [
      "¿Cuánto tiempo tiene la empresa para responder?",
      "Quince días hábiles desde que registras el reclamo en el Libro de Reclamaciones. El plazo no se puede prorrogar."
    ],
    [
      "¿Reclamo y queja son lo mismo?",
      "No. Reclamo es por el producto o servicio. Queja es por la atención que recibiste."
    ],
    [
      "¿Las tiendas por internet también tienen libro?",
      "Sí. Deben tener un Libro de Reclamaciones virtual, visible en su página."
    ],
    [
      "¿Y si no responden o me dicen que no?",
      "Puedes acudir a INDECOPI para buscar una conciliación o presentar una denuncia."
    ],
    [
      "¿Necesito la boleta?",
      "Ayuda mucho, pero también sirven el correo de compra, el estado de cuenta, fotos y mensajes."
    ]
  ]
};

export const contacto = {
  "titulo": "Reenvíanos la conversación",
  "entrada": "Los mensajes con la empresa son la mejor prueba. Cuéntanos qué pasó y qué esperas.",
  "formulario": "Tu reclamo",
  "asuntos": [
    "Producto",
    "Servicio",
    "Banco o seguro",
    "Viaje o evento"
  ],
  "ejemplo": "Ejemplo: compré una lavadora por internet, llegó con un golpe y la tienda no contesta hace un mes.",
  "boton": "Preparar consulta"
};


// [quién, texto, día]. Conversación de ejemplo.
export const chat = [
  ['yo', 'Hola. La lavadora llegó con un golpe.', 'Lunes'],
  ['el', 'Hola. Estamos derivando tu caso.', 'Lunes'],
  ['yo', '¿Alguna novedad?', 'Jueves'],
  ['el', 'Tu caso está en revisión.', 'Viernes'],
  ['yo', 'Ya pasaron tres semanas.', 'Hoy'],
];
export const frases = [
  ['Me cobraron dos veces', 'r'], ['El vendedor me gritó', 'q'], ['El equipo llegó roto', 'r'], ['Esperé una hora sin que me atiendan', 'q'], ['Cancelaron mi vuelo y no devuelven', 'r'], ['Me ignoraron por cómo estaba vestido', 'q'],
];
export const casos = [
  ['Producto con falla', 'Reparación, cambio o devolución, según el caso.', 'Boleta, fotos, garantía'],
  ['Compra por internet', 'No llegó, llegó otra cosa o la tienda desapareció.', 'Correo de compra, chat, estado de cuenta'],
  ['Banco y tarjetas', 'Cargos que no reconoces, seguros que no pediste, cobros de más.', 'Estado de cuenta, número de reclamo'],
  ['Vuelos y viajes', 'Retrasos, cancelaciones y equipaje perdido.', 'Pasaje, comprobantes de gastos'],
  ['Colegios', 'Cuotas no informadas, retención de documentos, cobros indebidos.', 'Contrato, comunicados'],
  ['Seguros', 'Coberturas negadas o respuestas que no llegan.', 'Póliza, carta de rechazo'],
];
