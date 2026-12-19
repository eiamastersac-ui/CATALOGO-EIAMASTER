export const preguntas = {
  "titulo": "Antes de firmar",
  "entrada": "Respuestas generales sobre compra y saneamiento de inmuebles en el Perú.",
  "lista": [
    [
      "¿Dónde veo quién es el dueño?",
      "En la partida registral del inmueble, en SUNARP. Ahí figuran los dueños, las hipotecas, los embargos y otras cargas."
    ],
    [
      "¿La minuta ya me hace propietario?",
      "El contrato te da derechos, pero para estar protegido frente a otros conviene elevarlo a escritura pública e inscribirlo."
    ],
    [
      "¿Quién paga la alcabala?",
      "El comprador. Es el 3 % sobre el valor que pasa de 10 UIT."
    ],
    [
      "¿Puedo comprar si el dueño falleció?",
      "Sí, pero antes debe inscribirse la sucesión y tienen que firmar todos los herederos."
    ],
    [
      "¿Y si la construcción no está inscrita?",
      "Se puede regularizar con una declaratoria de fábrica. Conviene definir en el contrato quién lo hace y quién lo paga."
    ]
  ]
};

export const contacto = {
  "titulo": "Mándanos la dirección",
  "entrada": "Con la dirección o el número de partida podemos decirte qué falta revisar.",
  "formulario": "Sobre el inmueble",
  "asuntos": [
    "Voy a comprar",
    "Voy a vender",
    "Sanear o inscribir",
    "Tengo un problema"
  ],
  "ejemplo": "Ejemplo: departamento en Trujillo, me piden separar esta semana. Tiene una hipoteca.",
  "boton": "Preparar consulta"
};


// Lotes marcados sobre la foto aérea, en porcentaje: x, y, ancho, alto. Casos de muestra.
export const lotes = [
  { c: [72, 14.2, 6.2, 8.6], t: 'Casa', e: 'Hipoteca vigente', q: 'El banco debe firmar el levantamiento.' },
  { c: [80.3, 31.6, 11, 10.4], t: 'Terreno', e: 'Posesión sin inscribir', q: 'Quien lo vende no figura como dueño.' },
  { c: [67.2, 45.6, 11.4, 13.6], t: 'Local', e: 'Embargo anotado', q: 'La deuda viaja con el inmueble.' },
  { c: [71.2, 78.4, 4, 6], t: 'Casa', e: 'Dueño fallecido', q: 'Falta inscribir la sucesión.' },
  { c: [56, 15.5, 6.2, 6.6], t: 'Departamentos', e: 'Sin cargas', q: 'Listo para pasar a contrato.' },
];
// Partida registral de ejemplo.
export const asientos = [
  ['1987', 'Independización', 'El lote sale de un terreno mayor y recibe partida propia.'],
  ['1996', 'Compraventa', 'Pasa a nombre de una pareja de esposos.'],
  ['2009', 'Hipoteca', 'A favor de un banco, por veinte años.'],
  ['2018', 'Levantamiento', 'El banco libera la hipoteca.'],
  ['2023', 'Aquí falta algo', 'Uno de los dueños falleció. La partida todavía no lo dice y la venta la ofrece solo uno.'],
];
export const listas = {
  depa: ['Departamento', ['Partida del departamento', 'Partida de la cochera y el depósito', 'Identidad y estado civil de los dueños', 'Hipotecas y embargos', 'Deuda de mantenimiento', 'Predial y arbitrios al día', 'Reglamento interno']],
  casa: ['Casa', ['Partida registral', 'Construcción inscrita', 'Identidad y estado civil de los dueños', 'Hipotecas y embargos', 'Predial y arbitrios al día', 'Servicios a nombre de quién', 'Quién vive ahora ahí']],
  terreno: ['Terreno', ['Partida registral', 'Plano con coordenadas', 'Zonificación', 'Quién lo ocupa', 'Linderos con los vecinos', 'Riesgos y restos arqueológicos', 'Acceso a vía pública']],
  planos: ['En planos', ['Partida del terreno a nombre de la inmobiliaria', 'Licencia de edificación', 'Fecha de entrega y penalidad', 'Cuenta donde depositas', 'Memoria de acabados', 'Proyectos anteriores de la empresa']],
};
