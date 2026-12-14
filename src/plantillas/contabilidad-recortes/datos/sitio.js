 
export const base = '/plantillas/contabilidad-recortes';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/contabilidad-recortes/${archivo}`;
export const marca = {
  nombre: 'Retazo',
  correo: 'mesa@retazo.example',
   
  whatsapp: '51999000000',
  direccion: 'Av. de muestra 240, Barranco, Lima',
  horario: 'Lunes a viernes, de 9:00 a 18:00',
};
export const menu = [
  { id: '', t: 'Inicio' },
  { id: 'nosotros', t: 'Nosotros' },
  { id: 'servicios', t: 'Servicios' },
  { id: 'pizarra-de-gastos', t: 'Pizarra de gastos' },
  { id: 'casos-de-exito', t: 'Casos' },
  { id: 'contacto', t: 'Contacto' },
];
