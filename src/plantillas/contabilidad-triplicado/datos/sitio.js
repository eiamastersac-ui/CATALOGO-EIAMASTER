 
import { servicios } from './servicios.js';

export const base = '/plantillas/contabilidad-triplicado';

export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);

export const marca = {
  nombre: 'Triplicado',
  lema: 'Estudio contable en Lima',
  correo: 'hola@triplicado.example',
   
  whatsapp: '51999000000',
  direccion: 'Jr. de muestra, Jesús María, Lima',
  horario: 'Lunes a viernes, de 8:30 a 17:30',
};

export const archivadores = [
  { id: 'nosotros', clip: 'srv-planillas', t: 'Nosotros', color: 'naranja', d: 'Qué hacemos, qué no hacemos y quién firma cada documento.' },
  { id: 'servicios', clip: 'reel-contabilidad', t: 'Servicios', color: 'celeste', d: 'Seis servicios, cada uno con una herramienta para probarlo.', hijos: servicios.map((s) => ({ id: s.id, t: s.nombre, clip: s.clips[0] })) },
  { id: 'metodologia', clip: 'reel-libros', t: 'Metodología', color: 'amarillo', d: 'Un mes de trabajo, del día 1 al día 30.' },
  { id: 'automatizaciones', clip: 'reel-facturacion', t: 'Automatizaciones', color: 'menta', d: 'Pon a ordenar doce comprobantes y mira dónde cae cada uno.' },
  { id: 'sectores', clip: 'reel-tesoreria', t: 'Sectores', color: 'lima', d: 'Los temas tributarios que más se repiten en tu rubro.' },
  { id: 'casos-de-exito', clip: 'promo-sunat', t: 'Casos', color: 'rosa', d: 'Cuatro situaciones frecuentes y cómo se resuelven.' },
  { id: 'contacto', clip: 'srv-constitucion', t: 'Contacto', color: 'azul', d: 'Escribe tu consulta y quédate con tu copia.' },
];

export const colorDe = (id) =>
  archivadores.find((a) => a.id === id || a.hijos?.some((h) => h.id === id))?.color ?? 'naranja';
