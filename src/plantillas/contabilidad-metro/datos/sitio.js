 
export const base = '/plantillas/contabilidad-metro';
 
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/contabilidad-metro/${archivo}`;

export const marca = {
  nombre: 'Trasbordo',
  lema: 'Estudio contable en Lima',
  correo: 'hola@trasbordo.example',
   
  whatsapp: '51999000000',
  direccion: 'Jr. de muestra 340, Magdalena, Lima',
  horario: 'Lunes a viernes, de 8:30 a 17:30',
};

export const menu = [
  { id: '', t: 'Inicio' },
  { id: 'nosotros', t: 'Nosotros' },
  { id: 'servicios', t: 'Servicios' },
  { id: 'casos-de-exito', t: 'Casos' },
  { id: 'ruta', t: 'Planifica tu ruta' },
  { id: 'contacto', t: 'Contacto' },
];
