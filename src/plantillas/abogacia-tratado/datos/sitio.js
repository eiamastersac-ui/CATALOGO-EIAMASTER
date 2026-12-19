export const base = '/plantillas/abogacia-tratado';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-tratado/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Tratado',
  lema: 'Derecho internacional público',
  resumen: 'Asesoramos a entidades públicas, gremios, universidades y organismos en tratados, convenios y relaciones con Estados.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú y a peruanos en el exterior',
  saludo: 'Hola, Tratado. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "practica",
    "t": "Práctica"
  },
  {
    "id": "aprobacion",
    "t": "¿Quién lo aprueba?"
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
  "titulo": "¿Tu convenio necesita pasar por el Congreso?",
  "texto": "La Constitución separa los tratados que aprueba el Congreso de los que ratifica el Presidente. Responde y mira cuál es el camino.",
  "boton": "Ver el camino",
  "pagina": "aprobacion",
  "corto": "¿Congreso o Presidente?"
};
