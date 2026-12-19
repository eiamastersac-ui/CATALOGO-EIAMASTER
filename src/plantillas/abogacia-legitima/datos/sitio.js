export const base = '/plantillas/abogacia-legitima';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-legitima/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Legítima',
  lema: 'Herencias y testamentos',
  resumen: 'Ordenamos testamentos, sucesiones intestadas y particiones para que la familia sepa qué le toca a cada uno.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú',
  saludo: 'Hola, Legítima. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "reparto",
    "t": "Calcula el reparto"
  },
  {
    "id": "tramites",
    "t": "Trámites"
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
  "titulo": "¿Cuánto le toca a cada heredero?",
  "texto": "Elige cómo está formada la familia y mira el reparto que fija la ley.",
  "boton": "Calcular el reparto",
  "pagina": "reparto",
  "corto": "Calcula el reparto"
};
