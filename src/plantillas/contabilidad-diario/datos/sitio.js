 
export const base = '/plantillas/contabilidad-diario';
 
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/contabilidad-diario/${archivo}`;

export const marca = {
  nombre: 'El Cierre',
  lema: 'Estudio contable en Lima',
  correo: 'redaccion@elcierre.example',
   
  whatsapp: '51999000000',
  direccion: 'Av. de muestra 850, San Isidro, Lima',
  horario: 'Lunes a viernes, de 9:00 a 18:00',
};

export const menu = [
  { id: '', t: 'Inicio', d: 'La portada con tu fecha' },
  { id: 'nosotros', t: 'Nosotros', d: 'Quién escribe, revisa y firma' },
  { id: 'servicios', t: 'Servicios', d: 'Seis secciones para tu empresa' },
  { id: 'casos-de-exito', t: 'Casos', d: 'Antes y después de un cierre' },
  { id: 'mercado', t: 'Mercado', d: 'Calendario tributario según tu RUC' },
  { id: 'contacto', t: 'Contacto', d: 'Cartas a la redacción' },
];
