export const base = '/plantillas/abogacia-via';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-via/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Vía',
  lema: 'Accidentes de tránsito',
  resumen: 'Acompañamos a víctimas y familias desde la atención médica hasta la indemnización por un accidente de tránsito.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú',
  saludo: 'Hola, Vía. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "soat",
    "t": "Qué cubre el SOAT"
  },
  {
    "id": "casos",
    "t": "A quién ayudamos"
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
  "titulo": "¿Te dijeron que el SOAT ya no alcanza?",
  "texto": "Marca lo que pasó y mira hasta cuánto cubre por persona en 2026.",
  "boton": "Ver coberturas",
  "pagina": "soat",
  "corto": "Qué cubre el SOAT"
};
