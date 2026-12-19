export const base = '/plantillas/abogacia-quebrada';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-quebrada/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Quebrada',
  lema: 'Comunidades, tierra y agua',
  resumen: 'Acompañamos a comunidades campesinas y nativas en titulación, agua, consulta previa y acuerdos con empresas.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú',
  saludo: 'Hola, Quebrada. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "etapas",
    "t": "Consulta previa"
  },
  {
    "id": "temas",
    "t": "Qué defendemos"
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
  "titulo": "¿Llegó un proyecto a su comunidad?",
  "texto": "Elija la etapa en la que están y vea qué toca pedir.",
  "boton": "Ver las etapas",
  "pagina": "etapas",
  "corto": "Etapas de la consulta"
};
