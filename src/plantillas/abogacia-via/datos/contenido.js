export const preguntas = {
  "titulo": "Preguntas en la sala de espera",
  "entrada": "Respuestas generales sobre accidentes de tránsito en el Perú.",
  "lista": [
    [
      "¿El SOAT cubre aunque el conductor tenga la culpa?",
      "Sí. Cubre a ocupantes y peatones sin esperar a que se decida quién fue responsable."
    ],
    [
      "¿Y si el vehículo no tenía SOAT o se fugó?",
      "Existe un fondo de compensación para víctimas de vehículos no identificados y se puede ir contra el responsable y el propietario."
    ],
    [
      "¿Puedo pedir algo más que el SOAT?",
      "Sí. Lo que dejaste de ganar, el daño moral y los gastos que el seguro no cubre se reclaman al responsable."
    ],
    [
      "¿Conviene firmar un acuerdo el mismo día?",
      "No lo hagas sin saber el diagnóstico completo. Hay lesiones que aparecen después."
    ],
    [
      "¿Qué papeles guardo?",
      "Copia de la denuncia, informe médico, recetas, boletas, fotos y los datos del vehículo."
    ]
  ]
};

export const contacto = {
  "titulo": "Cuéntanos qué pasó",
  "entrada": "Fecha, lugar y cómo está la persona herida. Con eso empezamos.",
  "formulario": "Sobre el accidente",
  "asuntos": [
    "Hay heridos",
    "Fallecimiento",
    "El seguro no responde",
    "Me culpan a mí"
  ],
  "ejemplo": "Ejemplo: me atropelló una moto en la Panamericana Norte. Me operaron y no puedo trabajar.",
  "boton": "Preparar consulta"
};


// Coberturas del SOAT por persona: nombre, UIT, marcada al inicio en la herramienta.
/** @type {[string, number, boolean][]} */
export const coberturas = [
  ['Atención médica', 5, true],
  ['Invalidez permanente', 4, false],
  ['Fallecimiento', 4, false],
  ['Incapacidad temporal', 1, true],
  ['Sepelio', 1, false],
];
export const UIT = 5500; // Valor de 2026. Cambia cada enero.
// Momento, qué hacer, detalle y encuadre de la foto (escala, x, y).
/** @type {[string, string, string, [number, number, number]][]} */
export const momentos = [
  ['Primeros minutos', 'Atiende a los heridos', 'Bomberos 116, SAMU 106, Policía 105. No muevas a nadie si no hay peligro.', [1.02, 50, 50]],
  ['Ese mismo día', 'Deja constancia', 'Fotos de los daños, la posición y las señales. Denuncia en la comisaría de la zona y copia del parte.', [1.9, 22, 44]],
  ['Esa semana', 'Activa el seguro', 'El SOAT paga la atención por persona. No tienes que esperar a que se decida la culpa.', [2.1, 52, 60]],
  ['Después del alta', 'Reclama lo que falta', 'Días sin trabajar, secuelas, daño moral. Con acuerdo escrito o con demanda.', [1.5, 86, 26]],
];
export const casos = [
  ['Peatones', 'Atropellos en cruces, paraderos y bermas. Pedimos cámaras antes de que se borren.'],
  ['Pasajeros', 'Buses, combis, taxis y aplicativos. La empresa y el propietario también responden.'],
  ['Motociclistas', 'Lesiones que dejan sin ingresos a quien vive de su moto o del reparto.'],
  ['Conductores', 'Defensa cuando te culpan sin una pericia seria.'],
  ['Familias', 'Indemnización, sepelio y acompañamiento en el proceso penal.'],
];
