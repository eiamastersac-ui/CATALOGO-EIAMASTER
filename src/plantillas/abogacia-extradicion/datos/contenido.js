export const preguntas = {
  "titulo": "Lo urgente, respondido primero",
  "entrada": "Información general según el Código Procesal Penal peruano. Cada tratado puede fijar reglas distintas.",
  "lista": [
    [
      "¿Qué debo hacer en las primeras horas?",
      "Pide un abogado, avisa a tu consulado si eres extranjero y no firmes documentos que no entiendas. Tienes derecho a un intérprete."
    ],
    [
      "¿Quién decide una extradición en el Perú?",
      "La Sala Penal de la Corte Suprema emite una resolución consultiva. Después decide el Gobierno, mediante resolución suprema con acuerdo del Consejo de Ministros."
    ],
    [
      "¿Pueden negarla?",
      "Sí. Por ejemplo, si el hecho no es delito en ambos países, si el delito ya prescribió o si hay motivos políticos o de discriminación."
    ],
    [
      "¿Cuánto puede durar la detención?",
      "Si el otro país no presenta la solicitud formal en 60 días, la detención cesa. Con la solicitud presentada, la situación se discute ante el juez."
    ],
    [
      "¿Es lo mismo una alerta roja que una orden de captura?",
      "No. Es un aviso entre policías para ubicar a una persona. Sus efectos dependen de la ley de cada país."
    ]
  ]
};

export const contacto = {
  "titulo": "Cuéntanos qué pasó y dónde",
  "entrada": "Si hay una persona detenida, escribe también por WhatsApp e indica la comisaría o el lugar.",
  "formulario": "Consulta penal",
  "asuntos": [
    "Persona detenida",
    "Pedido de extradición",
    "Alerta internacional",
    "Proceso en otro país"
  ],
  "ejemplo": "Ejemplo: mi hermano fue detenido ayer en el aeropuerto por un pedido de España.",
  "boton": "Preparar consulta"
};


export const caminos = {
  pasiva: { t: 'Otro país pide a una persona que está en el Perú', p: [['Detención', 'La policía detiene y pone a la persona ante el juez.'], ['Audiencia', 'El juez controla la detención. Aquí se pide la libertad o una medida menos grave.'], ['Corte Suprema', 'La Sala Penal revisa el pedido y emite su resolución consultiva.'], ['Gobierno', 'Decide con acuerdo del Consejo de Ministros. Si la Corte opina en contra, no puede conceder la extradición.']] },
  activa: { t: 'El Perú pide a una persona que está en otro país', p: [['Pedido del juez', 'El juez o la sala peruana solicita la extradición.'], ['Corte Suprema', 'La Sala Penal decide si el pedido procede.'], ['Gobierno', 'Lo aprueba y lo envía por la vía diplomática.'], ['El otro país', 'Sus autoridades resuelven según su ley y el tratado. Coordinamos con la defensa local.']] },
};
export const defensas = [
  ['Oposición a la extradición', 'Revisamos doble incriminación, prescripción, pena posible y trato en el país que la pide.'],
  ['Libertad durante el trámite', 'Presentamos arraigo, domicilio y garantías para pedir comparecencia en lugar de detención.'],
  ['Alertas internacionales', 'Pedimos acceso a la información registrada y, si corresponde, su corrección o eliminación.'],
  ['Cooperación judicial', 'Respondemos pedidos de pruebas, declaraciones y embargos que llegan de otro país.'],
  ['Traslado de condenados', 'Tramitamos que la pena se cumpla en el país de origen cuando hay tratado.'],
];
