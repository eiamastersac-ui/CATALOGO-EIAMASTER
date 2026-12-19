export const base = '/plantillas/abogacia-historia';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-historia/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Historia',
  lema: 'Responsabilidad médica',
  resumen: 'Reconstruimos lo que pasó en una atención médica y reclamamos cuando hubo una falla que se pudo evitar.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú',
  saludo: 'Hola, Historia. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "linea",
    "t": "Arma la línea de tiempo"
  },
  {
    "id": "pedir",
    "t": "Qué documentos pedir"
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
  "titulo": "¿Algo no cuadra en la atención?",
  "texto": "Ordena las horas que recuerdas. La línea muestra dónde falta una explicación.",
  "boton": "Armar la línea",
  "pagina": "linea",
  "corto": "Arma tu línea de tiempo"
};
