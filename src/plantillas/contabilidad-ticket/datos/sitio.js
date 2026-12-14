 
export const base = '/plantillas/contabilidad-ticket';
 
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/contabilidad-ticket/${archivo}`;

export const marca = {
  nombre: 'Vuelto',
  lema: 'Contabilidad para negocios que cobran todos los días',
  correo: 'hola@vuelto.example',
   
  whatsapp: '51999000000',
  direccion: 'Av. de muestra 120, Lince, Lima',
  horario: 'Lunes a viernes, de 8:30 a 17:30',
};

export const menu = [
  { id: '', t: 'Inicio' },
  { id: 'nosotros', t: 'Nosotros' },
  { id: 'servicios', t: 'Servicios' },
  { id: 'casos-de-exito', t: 'Casos' },
  { id: 'caja', t: 'Caja con IGV' },
  { id: 'contacto', t: 'Contacto' },
];
