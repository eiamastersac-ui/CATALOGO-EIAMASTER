export const preguntas = {
  "titulo": "Lo que preguntan antes de ir a arbitraje",
  "entrada": "Respuestas generales según la Ley de Arbitraje peruana y la Convención de Nueva York.",
  "lista": [
    [
      "¿Puedo ir a arbitraje si mi contrato no lo menciona?",
      "Sí, si la otra parte acepta. El convenio arbitral puede firmarse después de que aparece el conflicto, pero debe constar por escrito. Por eso conviene pactarlo desde el contrato."
    ],
    [
      "¿Un laudo dictado en otro país vale en el Perú?",
      "Sí, después de que un juez peruano lo reconozca. El Decreto Legislativo 1071 aplica la Convención de Nueva York y otros tratados de los que el Perú es parte."
    ],
    [
      "¿El juez puede revisar si los árbitros se equivocaron?",
      "No revisa el fondo. Solo puede negar el reconocimiento por causales limitadas, por ejemplo, si una parte no fue notificada o si el convenio no era válido."
    ],
    [
      "¿Quién elige a los árbitros?",
      "Las partes. Con tres árbitros, lo usual es que cada parte nombre a uno y que ellos dos elijan a quien preside. Si no hay acuerdo, nombra la institución."
    ],
    [
      "¿En qué idioma se lleva el caso?",
      "En el que pacten. Si el contrato no lo dice, lo decide el tribunal arbitral."
    ]
  ]
};

export const contacto = {
  "titulo": "Cuéntanos qué dice el contrato",
  "entrada": "Revisamos la cláusula y te decimos qué camino queda abierto.",
  "formulario": "Consulta sobre un arbitraje",
  "asuntos": [
    "Iniciar un arbitraje",
    "Me demandaron",
    "Ejecutar un laudo",
    "Revisar una cláusula"
  ],
  "ejemplo": "Ejemplo: contrato de suministro con una empresa chilena, sede Lima, entrega incumplida en marzo.",
  "boton": "Preparar consulta"
};


export const sillas = [
  { t: 'El árbitro que nombras tú', d: 'Buscamos a alguien que conozca la industria y la ley aplicable, y verificamos que no tenga conflictos de interés.' },
  { t: 'Quien preside el tribunal', d: 'Lo eligen los dos árbitros o la institución. Dirige la audiencia y su voto decide si no hay mayoría.' },
  { t: 'El árbitro de la otra parte', d: 'Revisamos su declaración de independencia. Si hay una razón seria, presentamos la recusación.' },
];
export const etapas = [
  ['Solicitud', 'Se presenta el pedido de arbitraje con el contrato y el resumen del conflicto.'],
  ['Respuesta', 'La otra parte contesta y puede presentar sus propios reclamos.'],
  ['Tribunal', 'Se nombra a los árbitros y se fijan las reglas, el idioma y el calendario.'],
  ['Escritos y pruebas', 'Demanda, contestación, documentos, testigos y peritos.'],
  ['Audiencia', 'Las partes exponen y se interroga a testigos y peritos, en sala o por video.'],
  ['Laudo', 'El tribunal decide. Es definitivo y obliga a las partes desde que se notifica.'],
];
export const areas = [
  { t: 'Arbitraje comercial', d: 'Compraventa, suministro, distribución, construcción y acuerdos entre socios de distintos países.', p: ['Solicitud o respuesta', 'Estrategia de prueba', 'Audiencia'] },
  { t: 'Arbitraje de inversión', d: 'Controversias entre un inversionista extranjero y un Estado, según el tratado o el contrato que corresponda.', p: ['Revisión del tratado', 'Etapa de trato directo', 'Procedimiento ante el CIADI u otro foro'] },
  { t: 'Reconocimiento de laudos', d: 'Pedido ante el juez peruano para que un laudo extranjero tenga efecto en el país.', p: ['Revisión de causales', 'Solicitud judicial', 'Ejecución sobre bienes'] },
  { t: 'Medidas cautelares', d: 'Pedidos urgentes para que los bienes o las pruebas no desaparezcan mientras se resuelve el caso.', p: ['Árbitro de emergencia', 'Pedido al juez', 'Contracautela'] },
];
