 
import { servicios } from './servicios.js';

export const base = '/plantillas/contabilidad-estudio';

export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);

export const media = (archivo) => `/media/contabilidad-estudio/${archivo}`;

export const marca = {
  nombre: 'Contabilidad',
  frase:
    'Estudio contable para empresas peruanas. Llevamos tu contabilidad, tus impuestos y tu planilla, y te lo enseñamos cada mañana en tu panel.',
  correo: 'contacto@contabilidad.test',
  telefono: '+51 1 000 0000 (número de muestra)',
   
  whatsapp: '51999000000',
  direccion: 'Av. de muestra 123, Miraflores, Lima',
  horario: 'Lunes a viernes, de 9:00 a 18:00',
};

const enlacesServicios = servicios.map((s) => ({ t: s.nombre, href: ruta(s.id) }));

export const nav = [
  { t: 'Inicio', href: ruta() },
  { t: 'Nosotros', href: ruta('nosotros') },
  { t: 'Servicios', href: ruta('servicios'), hijos: enlacesServicios },
  { t: 'Metodología', href: ruta('metodologia') },
  { t: 'Automatizaciones', href: ruta('automatizaciones') },
  { t: 'Sectores', href: ruta('sectores') },
  { t: 'Casos', href: ruta('casos-de-exito') },
  { t: 'Contacto', href: ruta('contacto'), boton: true },
];

export const pie = [
  { t: 'Servicios', enlaces: enlacesServicios },
  {
    t: 'Estudio',
    enlaces: [
      { t: 'Nosotros', href: ruta('nosotros') },
      { t: 'Equipo', href: ruta('equipo') },
      { t: 'Metodología', href: ruta('metodologia') },
      { t: 'Automatizaciones', href: ruta('automatizaciones') },
      { t: 'Sectores', href: ruta('sectores') },
      { t: 'Casos', href: ruta('casos-de-exito') },
      { t: 'Sistema demo', href: ruta('app') },
    ],
  },
];
