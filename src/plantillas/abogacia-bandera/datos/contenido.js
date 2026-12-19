export const preguntas = {
  "titulo": "Preguntas desde el muelle",
  "entrada": "Respuestas generales. El conocimiento de embarque y el contrato pueden fijar reglas propias.",
  "lista": [
    [
      "¿Qué hago si la carga llegó dañada?",
      "Toma fotos, deja constancia en la recepción y avisa por escrito al transportista y al seguro de inmediato. Los plazos de reclamo son cortos."
    ],
    [
      "¿Se puede impedir que una nave zarpe?",
      "Un juez puede ordenar el embargo preventivo de la nave si hay un crédito marítimo. Se necesita actuar mientras está en aguas peruanas."
    ],
    [
      "¿Quién paga la sobrestadía?",
      "Por lo general, quien figura como responsable en el conocimiento de embarque. Hay que revisar las condiciones y la causa de la demora."
    ],
    [
      "¿Qué es la avería gruesa?",
      "Un gasto o daño hecho a propósito para salvar la nave y la carga, que se reparte entre todos los interesados."
    ],
    [
      "¿Atienden fuera del Callao?",
      "Sí. Coordinamos con agentes y peritos en los demás puertos del país."
    ]
  ]
};

export const contacto = {
  "titulo": "Dinos la nave y el puerto",
  "entrada": "Si la nave está por zarpar, escríbelo primero. El tiempo cambia lo que se puede hacer.",
  "formulario": "Datos del embarque",
  "asuntos": [
    "Carga dañada",
    "Embargo de nave",
    "Sobrestadía",
    "Aduanas"
  ],
  "ejemplo": "Ejemplo: 2 contenedores con fruta, llegada al Callao el lunes, cadena de frío interrumpida.",
  "boton": "Preparar consulta"
};


// Banderas reales del Código Internacional de Señales, dibujadas con sus colores.
export const senales = [
  { l: 'L', s: 'Detenga su buque de inmediato', t: 'Embargo de naves', d: 'Pedimos o levantamos la medida que impide zarpar mientras se garantiza una deuda.' },
  { l: 'U', s: 'Se dirige usted hacia un peligro', t: 'Carga dañada o perdida', d: 'Reclamos contra el transportista y el seguro, con peritaje desde la descarga.' },
  { l: 'Q', s: 'Mi buque está sano y pido libre plática', t: 'Aduanas y puerto', d: 'Despacho, observaciones, multas y mercancía retenida.' },
  { l: 'K', s: 'Deseo comunicarme con usted', t: 'Contratos de transporte', d: 'Fletamento, conocimiento de embarque y contratos con operadores logísticos.' },
];
