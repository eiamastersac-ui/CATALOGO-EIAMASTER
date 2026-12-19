export const base = '/plantillas/abogacia-persiana';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-persiana/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Persiana',
  lema: 'Derecho para negocios',
  resumen: 'Constituimos tu empresa, sacamos la licencia y dejamos tus contratos listos para abrir el local.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú',
  saludo: 'Hola, Persiana. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "abrir",
    "t": "Lista para abrir"
  },
  {
    "id": "formas",
    "t": "Qué empresa formar"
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
  "titulo": "¿Qué te falta para abrir?",
  "texto": "Marca lo que ya tienes. La persiana sube contigo.",
  "boton": "Ver mi lista",
  "pagina": "abrir",
  "corto": "Qué me falta para abrir"
};
