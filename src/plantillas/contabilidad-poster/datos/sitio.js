 
export const base = '/plantillas/contabilidad-poster';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/contabilidad-poster/${archivo}`;

export const marca = {
  nombre: 'Cuadra',
  correo: 'hola@cuadra.example',
   
  whatsapp: '51999000000',
  telefono: '(01) 000 0018',
  direccion: 'Calle de muestra 180, Miraflores, Lima',
  horario: 'Lunes a viernes, de 9:00 a 18:00',
};

export const menu = [
  { id: '', t: 'Inicio' },
  { id: 'nosotros', t: 'Nosotros' },
  { id: 'servicios', t: 'Servicios' },
  { id: 'regimenes', t: 'Regímenes' },
  { id: 'casos-de-exito', t: 'Casos' },
  { id: 'contacto', t: 'Contacto' },
];

export const alt = {
  estados: 'Persona revisando gráficos financieros impresos',
  libros: 'Persona anotando sobre una pila de documentos',
  renta: 'Mano con lapicero usando una calculadora',
  calculo: 'Manos usando una calculadora',
  planilla: 'Persona frente a una hoja de cálculo en la pantalla',
  caja: 'Mano anotando en una libreta sobre un escritorio',
  factura: 'Mano sobre el teclado de una laptop',
  tributo: 'Mano usando una calculadora junto a una laptop',
  acuerdo: 'Dos personas se dan la mano',
  equipo: 'Equipo de trabajo reunido en una mesa',
  pila: 'Pila de documentos',
  papeles: 'Hombre cansado entre papeles de oficina',
  reunion: 'Reunión de trabajo frente a una pizarra',
};
