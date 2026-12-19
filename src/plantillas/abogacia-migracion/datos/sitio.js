export const base = '/plantillas/abogacia-migracion';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-migracion/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Residencia',
  lema: 'Migración y nacionalidad',
  resumen: 'Tramitamos visas, residencia y nacionalidad peruana para personas, familias y empresas que contratan extranjeros.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú y a peruanos en el exterior',
  saludo: 'Hola, Residencia. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "tramites",
    "t": "Trámites"
  },
  {
    "id": "calidad",
    "t": "Encuentra tu vía"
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
  "titulo": "La nacionalidad tiene una nueva ley",
  "texto": "La Ley 32421 sube de dos a cinco años la residencia exigida para naturalizarse. Revisamos qué regla se aplica a tu caso.",
  "boton": "Ver preguntas",
  "pagina": "preguntas",
  "corto": "Nueva ley de nacionalidad"
};
