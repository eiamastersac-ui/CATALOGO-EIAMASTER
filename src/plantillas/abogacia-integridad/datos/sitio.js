export const base = '/plantillas/abogacia-integridad';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-integridad/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Íntegra',
  lema: 'Cumplimiento internacional',
  resumen: 'Diseñamos modelos de prevención, investigamos denuncias internas y defendemos empresas con operaciones en varios países.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú y a peruanos en el exterior',
  saludo: 'Hola, Íntegra. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "modelo",
    "t": "El modelo"
  },
  {
    "id": "perfil",
    "t": "Mide tu riesgo"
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
  "titulo": "¿Tu empresa trata con funcionarios o usa intermediarios?",
  "texto": "Son dos de las situaciones con más riesgo. Responde seis preguntas y mira tu perfil.",
  "boton": "Medir mi riesgo",
  "pagina": "perfil",
  "corto": "Mide tu riesgo"
};
