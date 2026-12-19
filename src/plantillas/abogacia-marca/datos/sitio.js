export const base = '/plantillas/abogacia-marca';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-marca/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Signo',
  lema: 'Marcas y propiedad intelectual',
  resumen: 'Registramos y defendemos marcas peruanas en otros países, y marcas extranjeras en el Perú.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú y a peruanos en el exterior',
  saludo: 'Hola, Signo. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "registro",
    "t": "Registro y defensa"
  },
  {
    "id": "prioridad",
    "t": "Tu plazo"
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
  "titulo": "Registrar primero aquí te da seis meses afuera",
  "texto": "Es el plazo de prioridad para pedir la misma marca en otros países. Calcula hasta cuándo tienes.",
  "boton": "Calcular mi plazo",
  "pagina": "prioridad",
  "corto": "Calcula tus seis meses"
};
