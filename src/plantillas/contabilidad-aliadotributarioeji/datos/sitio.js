export const base = '/plantillas/contabilidad-aliadotributarioeji';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/contabilidad-aliadotributarioeji/${archivo}`;

export const marca = {
  nombre: 'Aliado Tributario EJI',
  usuario: 'aliadotributarioeji',
  lema: 'Estudio contable y tributario',
  telefono: '+51 999 000 000',
  tel: '+51999000000',
  whatsapp: '51999000000',
  correo: 'contacto@example.com',
  // Vacía = el mapa muestra el Perú. Con la dirección exacta (calle, distrito y ciudad) el mapa se ubica solo.
  direccion: '',
  cobertura: 'Atendemos en todo el Perú',
  horario: 'Lunes a viernes de 9:00 a 18:00, sábados de 9:00 a 13:00',
};
export const wa = (texto) => `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;

export const paginas = [
  { id: '', t: 'Inicio' },
  { id: 'servicios', t: 'Servicios', d: 'Seis servicios: qué incluye cada uno y cada cuánto se hace.' },
  { id: 'como-trabajamos', t: 'Cómo trabajamos', d: 'Los cuatro pasos para dejar tu contabilidad al día en dos semanas.' },
  { id: 'vencimientos', t: 'Vencimientos', d: 'Tu fecha de SUNAT según el último dígito de tu RUC.' },
  { id: 'planes', t: 'Planes', d: 'El precio según tus comprobantes y trabajadores.' },
  { id: 'situaciones', t: 'Situaciones', d: 'Esquelas, atrasos, cambio de régimen y primer trabajador.' },
  { id: 'preguntas', t: 'Preguntas', d: 'Lo que suelen consultarnos antes de empezar.' },
  { id: 'contacto', t: 'Contacto', d: 'Agenda tu diagnóstico de 30 minutos.' },
];

export const alt = {
  reunion: 'Equipo de trabajo reunido en una mesa',
  firma: 'Persona con traje anotando sobre una pila de documentos',
  calculo: 'Mano usando una calculadora junto a una laptop',
  papeles: 'Hombre de oficina cansado entre montones de papeles',
  acuerdo: 'Dos personas se dan la mano',
};
