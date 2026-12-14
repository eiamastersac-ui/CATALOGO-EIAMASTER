 
export const base = '/plantillas/contabilidad-control';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/contabilidad-control/${archivo}`;

export const marca = {
  nombre: 'Canal 621',
  lema: 'Estudio contable en Lima',
  correo: 'hola@canal621.example',
  telefono: '(01) 000 0621',
   
  whatsapp: '51999000000',
  direccion: 'Av. de muestra 621, Lince, Lima',
  horario: 'Lunes a viernes, de 8:30 a 17:30',
};

export const menu = [
  { id: '', t: 'Inicio' },
  { id: 'nosotros', t: 'Nosotros' },
  { id: 'servicios', t: 'Servicios' },
  { id: 'casos-de-exito', t: 'Casos' },
  { id: 'mesa', t: 'Calcula tu mes' },
  { id: 'contacto', t: 'Contacto' },
];

export const alt = {
  oficina: 'Reunión de trabajo frente a una pizarra con gráficos',
  libros: 'Manos usando una calculadora junto a gráficos impresos',
  planilla: 'Persona revisando una hoja de cálculo en la computadora',
  estados: 'Persona comparando gráficos impresos junto a una tableta',
  facturas: 'Persona de camisa clara frente a reportes impresos',
  impuestos: 'Mano usando una calculadora al lado de una laptop',
  empresas: 'Dos personas se dan la mano en una oficina',
  desorden: 'Hombre de oficina agotado entre montones de papeles',
  equipo: 'Cuatro personas trabajando alrededor de una mesa',
  renta: 'Persona haciendo cuentas con una calculadora',
  senora: 'Mujer con lentes revisando recibos en su mesa',
  archivo: 'Persona de traje anotando sobre una pila de documentos',
  balance: 'Mano señalando un balance impreso junto a una calculadora',
  busca: 'Manos buscando entre una pila de papeles',
  calculo: 'Calculadora blanca sobre una mesa de madera',
  monedas: 'Mano tomando notas en un cuaderno',
  teclado: 'Mano escribiendo en el teclado de una laptop',
  director: 'Contador de traje oscuro con una tableta en la mano',
  senor: 'Hombre con camisa y corbata, cansado, con la mano en la cara',
};
