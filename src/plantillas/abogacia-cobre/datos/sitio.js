export const base = '/plantillas/abogacia-cobre';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-cobre/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Veta',
  lema: 'Inversión extranjera y minería',
  resumen: 'Asesoramos a inversionistas extranjeros en minería, energía e infraestructura en el Perú, desde la estructura hasta la operación.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú y a peruanos en el exterior',
  saludo: 'Hola, Veta. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "capas",
    "t": "Qué revisamos"
  },
  {
    "id": "acuerdos",
    "t": "Tu país y el Perú"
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
  "titulo": "¿Tu país tiene un acuerdo de inversión con el Perú?",
  "texto": "Puede darte protección adicional y otro foro para reclamar. Elige tu país y revisa.",
  "boton": "Ver acuerdos",
  "pagina": "acuerdos",
  "corto": "Acuerdos por país"
};
