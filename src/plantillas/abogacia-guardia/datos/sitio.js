export const base = '/plantillas/abogacia-guardia';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-guardia/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Guardia',
  lema: 'Defensa penal',
  resumen: 'Defensa desde la comisaría hasta el juicio: detenciones, investigaciones fiscales y audiencias.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú',
  saludo: 'Hola, Guardia. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "detenido",
    "t": "Detuvieron a alguien"
  },
  {
    "id": "etapas",
    "t": "Etapas del caso"
  },
  {
    "id": "preguntas",
    "t": "Preguntas"
  },
  {
    "id": "contacto",
    "t": "Contacto"
  }
];

export const aviso = {
  "titulo": "¿Acaban de detener a un familiar?",
  "texto": "Marca dónde está y cuántas horas lleva. Te decimos qué pedir y qué llevar.",
  "boton": "Ver qué hacer ahora",
  "pagina": "detenido",
  "corto": "Detuvieron a alguien"
};
