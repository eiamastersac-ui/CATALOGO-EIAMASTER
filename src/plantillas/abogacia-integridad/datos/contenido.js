export const preguntas = {
  "titulo": "Preguntas del directorio",
  "entrada": "Respuestas generales según la Ley 30424 y su reglamento.",
  "lista": [
    [
      "¿Una empresa puede ser sancionada en el Perú por un delito?",
      "Sí. La Ley 30424 regula la responsabilidad de las personas jurídicas. La Ley 31740 amplió los delitos que incluye."
    ],
    [
      "¿El modelo de prevención es obligatorio?",
      "Es voluntario. Pero uno adecuado, implementado antes del hecho, puede eximir a la empresa de responsabilidad o reducir la sanción, según el caso."
    ],
    [
      "¿Basta con tener un manual?",
      "No. Se revisa si funciona: responsable con autonomía, riesgos evaluados, canal de denuncias, capacitación y seguimiento."
    ],
    [
      "¿Nos pueden investigar en otro país por hechos en el Perú?",
      "Puede ocurrir si la empresa cotiza, opera o usa el sistema financiero de ese país. Revisamos qué leyes extranjeras la alcanzan."
    ],
    [
      "¿Una empresa pequeña también lo necesita?",
      "Puede aplicar un modelo más simple, según su tamaño y sus riesgos."
    ]
  ]
};

export const contacto = {
  "titulo": "Hablemos con reserva",
  "entrada": "Si hay una denuncia en curso, no envíes documentos por aquí. Deja tus datos y acordamos un medio seguro.",
  "formulario": "Datos de la empresa",
  "asuntos": [
    "Crear un modelo",
    "Revisar el que tenemos",
    "Investigación interna",
    "Debida diligencia"
  ],
  "ejemplo": "Ejemplo: constructora con 200 trabajadores que postula a obras públicas.",
  "boton": "Preparar consulta"
};


export const areas = [
  { n: 'Directorio', x: 50, y: 10, r: 'Decide sin dejar registro', m: 'Actas con sustento y reporte directo del encargado de prevención.' },
  { n: 'Compras', x: 17, y: 43, r: 'Proveedores vinculados a un empleado', m: 'Declaración de conflictos y tres cotizaciones comparables.' },
  { n: 'Ventas', x: 50, y: 43, r: 'Regalos e invitaciones a clientes', m: 'Topes, registro y aprobación previa.' },
  { n: 'Obras', x: 83, y: 43, r: 'Trato diario con inspectores', m: 'Dos personas por reunión y constancia escrita.' },
  { n: 'Agente en el exterior', x: 30, y: 82, r: 'Comisiones que nadie puede explicar', m: 'Debida diligencia, contrato y pago contra entregables.' },
  { n: 'Filial', x: 70, y: 82, r: 'Aplica otras reglas', m: 'Una sola política, con anexos por país.' },
];
// Caso de muestra para seguir el recorrido de un pago.
export const rastro = [
  ['Pedido', 'Ventas solicita un agente para otro país.'],
  ['Contrato', 'Se firma sin revisar quién es el dueño.'],
  ['Factura', 'Dice “gestiones varias”. Nadie pidió detalle.'],
  ['Pago', 'Sale a una cuenta en un tercer país.'],
];
export const elementos = [
  ['Encargado de prevención', 'Lo designa el máximo órgano de la empresa y actúa con autonomía.'],
  ['Riesgos evaluados', 'Se identifican por área y se decide cómo reducirlos.'],
  ['Canal de denuncias', 'Permite avisar sin miedo, con protección frente a represalias.'],
  ['Difusión y capacitación', 'Cada puesto conoce las reglas que le tocan.'],
  ['Evaluación continua', 'El modelo se prueba, se mide y se corrige.'],
];
