export const base = '/plantillas/abogacia-apostilla';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-apostilla/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Apostilla',
  lema: 'Documentos para el exterior',
  resumen: 'Preparamos, apostillamos y traducimos documentos peruanos para otros países, y documentos extranjeros para el Perú.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú y a peruanos en el exterior',
  saludo: 'Hola, Apostilla. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "documentos",
    "t": "Documentos"
  },
  {
    "id": "ruta",
    "t": "Tu ruta"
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
  "titulo": "¿A qué país va tu documento?",
  "texto": "Según el destino necesita apostilla o legalización. Elige el país y mira los pasos en orden.",
  "boton": "Ver mi ruta",
  "pagina": "ruta",
  "corto": "¿A qué país va?"
};
