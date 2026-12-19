export const base = '/plantillas/abogacia-clausula';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-clausula/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Cláusula',
  lema: 'Contratos internacionales',
  resumen: 'Redactamos y revisamos contratos de compraventa, distribución, servicios y licencias entre empresas de distintos países.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú y a peruanos en el exterior',
  saludo: 'Hola, Cláusula. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "contratos",
    "t": "Contratos"
  },
  {
    "id": "incoterms",
    "t": "Incoterms"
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
  "titulo": "¿Hasta dónde responde quien vende?",
  "texto": "Con un Incoterm, tres letras deciden costos y riesgo. Elige una regla y mira el tramo de cada parte.",
  "boton": "Comparar Incoterms",
  "pagina": "incoterms",
  "corto": "Comparar Incoterms"
};
