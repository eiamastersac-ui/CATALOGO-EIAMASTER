export const base = '/plantillas/abogacia-amparo';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-amparo/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Amparo',
  lema: 'Derecho constitucional',
  resumen: 'Presentamos amparos, hábeas corpus, hábeas data y demandas de cumplimiento cuando un derecho fundamental está en riesgo.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú',
  saludo: 'Hola, Amparo. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "garantia",
    "t": "Qué garantía va"
  },
  {
    "id": "como",
    "t": "Cómo se presenta"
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
  "titulo": "¿Sabes cuánto tiempo tienes?",
  "texto": "El amparo tiene un plazo de 60 días hábiles. Pon la fecha y mira cuándo vence.",
  "boton": "Calcular mi plazo",
  "pagina": "garantia",
  "corto": "Calcula tu plazo"
};
