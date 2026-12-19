export const base = '/plantillas/abogacia-protesto';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-protesto/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Protesto',
  lema: 'Cobranzas y títulos valores',
  resumen: 'Cobramos letras, pagarés, facturas y cheques impagos, y preparamos documentos que sirvan si el cliente no paga.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú',
  saludo: 'Hola, Protesto. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "plazos",
    "t": "Calcula tus plazos"
  },
  {
    "id": "cobro",
    "t": "Cómo cobramos"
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
  "titulo": "¿Tienes una letra vencida?",
  "texto": "Tienes 15 días desde el vencimiento para protestarla. Pon la fecha y mira cuándo acaba.",
  "boton": "Calcular mis plazos",
  "pagina": "plazos",
  "corto": "Calcula tus plazos"
};
