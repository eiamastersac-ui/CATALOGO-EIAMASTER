export const base = '/plantillas/abogacia-crianza';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-crianza/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Crianza',
  lema: 'Pensión de alimentos',
  resumen: 'Ayudamos a pedir, fijar, aumentar o cumplir una pensión de alimentos con cuentas claras y papeles en orden.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú',
  saludo: 'Hola, Crianza. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "cuentas",
    "t": "Arma tus cuentas"
  },
  {
    "id": "proceso",
    "t": "Cómo es el proceso"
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
  "titulo": "¿Cuánto cuesta criar a tu hijo al mes?",
  "texto": "Arma la cuenta por rubros y llévala lista a la primera consulta.",
  "boton": "Armar mis cuentas",
  "pagina": "cuentas",
  "corto": "Arma tus cuentas"
};
