export const preguntas = {
  "titulo": "Preguntas de asamblea",
  "entrada": "Respuestas generales según la Constitución y la Ley 29785.",
  "lista": [
    [
      "¿Qué es la consulta previa?",
      "Es el derecho de los pueblos indígenas u originarios a ser consultados antes de una medida del Estado que pueda afectar sus derechos colectivos."
    ],
    [
      "¿Quién hace la consulta?",
      "El Estado, a través de la entidad que va a aprobar la medida. No la hace la empresa."
    ],
    [
      "¿Cuánto dura?",
      "Las etapas de publicidad, información, evaluación interna y diálogo tienen un máximo de 120 días calendario."
    ],
    [
      "¿La tierra comunal se puede perder por el paso del tiempo?",
      "La Constitución dice que la propiedad de sus tierras es imprescriptible, salvo en caso de abandono."
    ],
    [
      "¿Podemos negociar directo con una empresa?",
      "Sí, con acuerdo de asamblea y todo por escrito. Conviene revisar el contrato antes de la votación."
    ]
  ]
};

export const contacto = {
  "titulo": "Hablemos con la directiva",
  "entrada": "Diga el nombre de la comunidad, el distrito y qué está pasando. Podemos coordinar una reunión.",
  "formulario": "La comunidad",
  "asuntos": [
    "Consulta previa",
    "Tierras",
    "Agua",
    "Acuerdo con empresa"
  ],
  "ejemplo": "Ejemplo: somos una comunidad de Ayacucho. Nos dicen que viene una obra y no nos han explicado nada.",
  "boton": "Preparar consulta"
};


// Artículo 8 de la Ley 29785. [etapa, qué pasa, quién la conduce, qué pedir, dentro de los 120 días]
export const etapas = [
  ['Identificar la medida', 'El Estado define qué ley, permiso o plan se va a consultar.', 'Entidad del Estado', 'Copia de la propuesta completa, no un resumen.', false],
  ['Identificar a los pueblos', 'Se determina a quiénes puede afectar.', 'Entidad del Estado', 'Que figure su comunidad. Si no está, se solicita por escrito.', false],
  ['Publicidad', 'Se entrega la propuesta y el plan de consulta.', 'Entidad del Estado', 'Documentos en su lengua y con cargo de entrega.', true],
  ['Información', 'Se explica la medida, sus motivos e impactos.', 'Entidad del Estado', 'Reuniones en la comunidad y un asesor propio.', true],
  ['Evaluación interna', 'La comunidad conversa sola, sin el Estado ni la empresa.', 'La comunidad', 'Tiempo suficiente y un acta con sus acuerdos.', true],
  ['Diálogo', 'Estado y comunidad buscan un acuerdo.', 'Las dos partes', 'Intérprete, acta firmada y compromisos con fecha.', true],
  ['Decisión', 'El Estado decide y debe explicar sus motivos.', 'Entidad del Estado', 'Decisión por escrito y cómo se cumplirá lo acordado.', false],
];
export const temas = [
  ['Tierra', 'f2.jpg', 'Mujer y niña con ropa andina caminando por una ladera con alpacas', 'Reconocimiento, titulación, linderos e inscripción. También defensa frente a invasiones y ventas sin asamblea.'],
  ['Agua', 'f1.jpg', 'Laguna turquesa entre montañas rocosas', 'Derechos de uso, licencias, canales y afectación de fuentes. Pedimos información a la autoridad del agua.'],
  ['Consulta', 'f4.jpg', 'Casas de totora junto al agua en el lago Titicaca', 'Seguimiento de las siete etapas y demanda cuando el Estado no consulta.'],
  ['Acuerdos', 'f3.jpg', 'Río verde que cruza un valle con montañas al fondo', 'Servidumbres, compensaciones y convenios con plazos, montos y garantías claras.'],
];
