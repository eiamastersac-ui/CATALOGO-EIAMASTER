export const base = '/plantillas/abogacia-exequatur';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-exequatur/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Exequátur',
  lema: 'Sentencias extranjeras en el Perú',
  resumen: 'Tramitamos ante las cortes peruanas el reconocimiento de divorcios, herencias, deudas y otras decisiones dictadas en el extranjero.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú y a peruanos en el exterior',
  saludo: 'Hola, Exequátur. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "sentencias",
    "t": "Qué reconocemos"
  },
  {
    "id": "revision",
    "t": "Revisa tu caso"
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
  "titulo": "¿Te divorciaste en otro país?",
  "texto": "En el Perú puedes seguir figurando como casado. Responde seis preguntas y mira si tu sentencia está lista.",
  "boton": "Revisar mi caso",
  "pagina": "revision",
  "corto": "Revisa tu sentencia"
};
