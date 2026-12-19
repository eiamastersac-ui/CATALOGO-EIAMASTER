export const base = '/plantillas/abogacia-jornada';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-jornada/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Jornada',
  lema: 'Derecho laboral',
  resumen: 'Defendemos a trabajadores y asesoramos a empresas en horas extra, despidos, liquidaciones y planillas.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú',
  saludo: 'Hola, Jornada. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "casos",
    "t": "Qué llevamos"
  },
  {
    "id": "calcula",
    "t": "Calcula tus horas"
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
  "titulo": "¿Sales después de tu hora?",
  "texto": "Pon tu sueldo y las horas de más. Mira cuánto deberían sumar en el mes.",
  "boton": "Calcular mis horas extra",
  "pagina": "calcula",
  "corto": "Calcula tus horas extra"
};
