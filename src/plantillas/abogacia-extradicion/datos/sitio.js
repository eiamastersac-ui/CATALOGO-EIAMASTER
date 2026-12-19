export const base = '/plantillas/abogacia-extradicion';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-extradicion/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Extradición',
  lema: 'Defensa penal internacional',
  resumen: 'Defendemos a personas con pedidos de extradición, alertas internacionales y procesos penales en más de un país.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú y a peruanos en el exterior',
  saludo: 'Hola, Extradición. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "defensa",
    "t": "Defensa"
  },
  {
    "id": "plazo",
    "t": "Calcula el plazo"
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
  "titulo": "¿Detuvieron a un familiar por un pedido extranjero?",
  "texto": "El otro país tiene 60 días para presentar la solicitud formal. Calcula la fecha límite.",
  "boton": "Calcular el plazo",
  "pagina": "plazo",
  "corto": "Calcula los 60 días"
};
