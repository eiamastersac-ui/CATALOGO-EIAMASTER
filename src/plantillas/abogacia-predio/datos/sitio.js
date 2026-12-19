export const base = '/plantillas/abogacia-predio';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-predio/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Predio',
  lema: 'Derecho inmobiliario',
  resumen: 'Revisamos partidas, contratos y cargas antes de que compres, vendas o regularices un inmueble en el Perú.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú',
  saludo: 'Hola, Predio. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "revision",
    "t": "Qué revisar"
  },
  {
    "id": "alcabala",
    "t": "Calcula la alcabala"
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
  "titulo": "¿Vas a dar una separación?",
  "texto": "Mira primero qué debes revisar. Toma dos minutos y puede ahorrarte la compra equivocada.",
  "boton": "Ver la lista",
  "pagina": "revision",
  "corto": "Qué revisar antes de pagar"
};
