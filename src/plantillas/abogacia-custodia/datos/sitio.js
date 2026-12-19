export const base = '/plantillas/abogacia-custodia';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-custodia/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Dos Hogares',
  lema: 'Familia internacional',
  resumen: 'Resolvemos custodia, visitas, alimentos y restitución cuando los padres viven en países distintos.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú y a peruanos en el exterior',
  saludo: 'Hola, Dos Hogares. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "casos",
    "t": "Casos"
  },
  {
    "id": "horarios",
    "t": "Horas en común"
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
  "titulo": "¿Se llevaron a tu hijo a otro país sin tu permiso?",
  "texto": "Hay un convenio internacional para pedir su retorno, y conviene actuar antes de que pase un año.",
  "boton": "Ver qué hacer",
  "pagina": "casos",
  "corto": "Si se llevaron a tu hijo"
};
