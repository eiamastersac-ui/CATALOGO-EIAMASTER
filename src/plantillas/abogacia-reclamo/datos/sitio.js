export const base = '/plantillas/abogacia-reclamo';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-reclamo/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Reclamo',
  lema: 'Defensa del consumidor',
  resumen: 'Convertimos quejas sin respuesta en reclamos bien armados ante la empresa y ante INDECOPI.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú',
  saludo: 'Hola, Reclamo. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "redacta",
    "t": "Redacta tu reclamo"
  },
  {
    "id": "casos",
    "t": "Casos frecuentes"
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
  "titulo": "¿La empresa te dejó en visto?",
  "texto": "Responde cinco cosas y te armamos el texto para el Libro de Reclamaciones.",
  "boton": "Redactar mi reclamo",
  "pagina": "redacta",
  "corto": "Redacta tu reclamo"
};
