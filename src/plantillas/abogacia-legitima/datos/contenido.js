export const preguntas = {
  "titulo": "Preguntas en la mesa familiar",
  "entrada": "Respuestas generales según el Código Civil peruano.",
  "lista": [
    [
      "¿Puedo dejarle todo a una sola persona?",
      "Si tienes hijos, otros descendientes o cónyuge, solo puedes disponer libremente de hasta un tercio. Si solo tienes padres u otros ascendientes, hasta la mitad."
    ],
    [
      "¿El esposo o la esposa hereda?",
      "Sí. Si hay hijos, recibe una parte igual a la de un hijo. Eso es aparte de su mitad de los bienes comunes."
    ],
    [
      "¿Y si no éramos casados?",
      "El integrante sobreviviente de una unión de hecho reconocida también hereda. Primero hay que tenerla inscrita o declarada."
    ],
    [
      "¿Los hijos fuera del matrimonio heredan igual?",
      "Sí. Todos los hijos tienen los mismos derechos sucesorios."
    ],
    [
      "¿Qué pasa si no hay testamento?",
      "Se tramita una sucesión intestada, ante notario o juez, y la ley dice quiénes heredan."
    ]
  ]
};

export const contacto = {
  "titulo": "Conversemos con calma",
  "entrada": "Sabemos que suele ser un momento difícil. Cuéntanos quiénes son los herederos y qué bienes hay.",
  "formulario": "Sobre la familia",
  "asuntos": [
    "Hacer un testamento",
    "No hubo testamento",
    "Repartir bienes",
    "Hay un conflicto"
  ],
  "ejemplo": "Ejemplo: mi papá falleció sin testamento. Somos tres hermanos y mi mamá. Hay una casa en Arequipa.",
  "boton": "Preparar consulta"
};


/** @type {[string, string[]][]} */
export const familias = [
  ['Cónyuge y dos hijos', ['Cónyuge', 'Hija', 'Hijo']],
  ['Cuatro hijos', ['Hija', 'Hijo', 'Hija', 'Hijo']],
  ['Cónyuge y los dos padres', ['Cónyuge', 'Madre', 'Padre']],
  ['Cónyuge, sin hijos ni padres', ['Cónyuge']],
  ['Cónyuge y cuatro hijos', ['Cónyuge', 'Hija', 'Hijo', 'Hija', 'Hijo']],
];
/** @type {[string, string, string, string, string[]][]} */
export const tramites = [
  ['Testamento', 'f2.jpg', 'Puerta de madera en una casa de pared rosada', 'Por escritura pública, cerrado u ológrafo. Lo redactamos para que respete la legítima y no se pueda discutir.', ['Documento de identidad', 'Lista de bienes', 'Dos testigos, si es por escritura pública']],
  ['Sucesión intestada', 'f4.jpg', 'Corredor de una casona con puertas celestes y columnas de piedra', 'Cuando no hubo testamento. Puede ir por notario si todos están de acuerdo.', ['Partida de defunción', 'Partidas de matrimonio y de los hijos', 'Datos de los bienes']],
  ['División y partición', 'f1.jpg', 'Fachadas de colores con balcones de hierro', 'La casa deja de ser de todos a la vez. Se adjudica, se vende o se compensa.', ['Sucesión inscrita', 'Partida registral de cada bien', 'Acuerdo o demanda']],
  ['Impugnaciones', 'f3.jpg', 'Varias manos de distintas edades apoyadas unas sobre otras', 'Testamentos que dejaron fuera a un heredero, donaciones excesivas o bienes ocultos.', ['Testamento o acta', 'Pruebas del parentesco', 'Movimientos de los bienes']],
];
