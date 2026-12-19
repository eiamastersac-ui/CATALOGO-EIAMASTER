export const base = '/plantillas/abogacia-laudo';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/abogacia-laudo/${archivo}`;

// Datos de la firma: cámbialos aquí y se actualizan en todas las páginas.
export const marca = {
  nombre: 'Laudo',
  lema: 'Arbitraje internacional',
  resumen: 'Representamos a empresas peruanas y extranjeras en arbitrajes comerciales y de inversión, y en la ejecución del laudo.',
  correo: 'contacto@example.com',
  whatsapp: '', // Ejemplo: '51987654321'. Vacío = WhatsApp pide elegir el contacto.
  direccion: '', // Vacía = el mapa muestra el Perú.
  horario: 'Lunes a viernes de 9:00 a 18:00',
  cobertura: 'Atendemos en todo el Perú y a peruanos en el exterior',
  saludo: 'Hola, Laudo. Quiero hacer una consulta.',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  {
    "id": "",
    "t": "Inicio"
  },
  {
    "id": "areas",
    "t": "Qué llevamos"
  },
  {
    "id": "convenio",
    "t": "Arma tu cláusula"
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
  "titulo": "¿Tu contrato dice cómo se resuelve un conflicto?",
  "texto": "Elige sede, idioma y número de árbitros, y llévate el texto base de la cláusula.",
  "boton": "Armar la cláusula",
  "pagina": "convenio",
  "corto": "Arma tu cláusula"
};
