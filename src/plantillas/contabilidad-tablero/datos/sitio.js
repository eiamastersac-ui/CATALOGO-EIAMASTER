 
export const base = '/plantillas/contabilidad-tablero';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/contabilidad-tablero/${archivo}`;

export const marca = {
  nombre: 'Doce Casillas',
  lema: 'Estudio contable en Lima',
  correo: 'hola@docecasillas.example',
   
  whatsapp: '51999000000',
  telefono: '(01) 000 0012',
  direccion: 'Jr. de muestra 12, Pueblo Libre, Lima',
  horario: 'Lunes a viernes, de 9:00 a 18:00',
};

export const menu = [
  { id: '', t: 'Inicio' },
  { id: 'nosotros', t: 'Nosotros' },
  { id: 'servicios', t: 'Servicios' },
  { id: 'casos-de-exito', t: 'Casos' },
  { id: 'partida', t: 'Simula tu año' },
  { id: 'contacto', t: 'Contacto' },
];

export const alt = {
  oficina: 'Reunión de trabajo frente a una pizarra con gráficos',
  acuerdo: 'Dos personas se dan la mano',
  libros: 'Persona con traje anotando sobre una pila de documentos',
  calculo: 'Mano usando una calculadora al lado de una laptop',
  balance: 'Persona revisando gráficos de barras impresos junto a una tableta',
  monedas: 'Frasco de vidrio lleno de monedas',
  recibos: 'Señora con lentes revisando sus recibos',
  caja: 'Mano sobre una libreta en un escritorio',
  esquela: 'Hombre de oficina cansado entre montones de papeles',
  facturas: 'Dos personas revisando reportes impresos con una laptop',
  cuentas: 'Mano señalando un reporte junto a una calculadora',
  planilla: 'Persona frente a una hoja de cálculo en la pantalla',
  equipo: 'Equipo de trabajo reunido en una mesa',
  registro: 'Manos ordenando una pila de comprobantes',
  teclado: 'Mano sobre una calculadora de escritorio',
  renta: 'Mano con lapicero usando una calculadora',
};
