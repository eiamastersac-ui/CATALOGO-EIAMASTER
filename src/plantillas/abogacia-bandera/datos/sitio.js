export const base = '/plantillas/abogacia-bandera';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-bandera/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Bandera',
  lema: 'Derecho marítimo y comercio exterior',
  resumen: 'Atendemos a navieras, exportadores, importadores y aseguradoras en los puertos del Perú.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú y a peruanos en el exterior',
  saludo: 'Hola, Bandera. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "senales",
    "t": "Servicios"
  },
  {
    "id": "sobrestadia",
    "t": "Calcula la sobrestadía"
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
  "titulo": "¿Tu contenedor sigue en el puerto?",
  "texto": "Cada día después de los días libres suma un cobro. Mueve los controles y mira cuánto llevas.",
  "boton": "Calcular sobrestadía",
  "pagina": "sobrestadia",
  "corto": "Calcula la sobrestadía"
};
