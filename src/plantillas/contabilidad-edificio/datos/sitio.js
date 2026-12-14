 
export const base = '/plantillas/contabilidad-edificio';
 
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/contabilidad-edificio/${archivo}`;

export const marca = {
  nombre: 'Cinco Pisos',
  lema: 'Estudio contable en Lima',
  correo: 'hola@cincopisos.example',
   
  whatsapp: '51999000000',
  direccion: 'Av. de muestra 555, Lince, Lima',
  horario: 'Lunes a viernes, de 8:30 a 18:00',
};

export const menu = [
  { id: '', t: 'Inicio' },
  { id: 'nosotros', t: 'Nosotros' },
  { id: 'servicios', t: 'Servicios' },
  { id: 'arma-tu-equipo', t: 'Arma tu equipo' },
  { id: 'casos-de-exito', t: 'Casos' },
  { id: 'contacto', t: 'Contacto' },
];

export const niveles = [
  { n: 5, area: 'Gerencia', titular: 'Decides con los números del mes', d: 'Revisamos tus estados financieros contigo. Sabes cuánto ganaste, cuánto debes y qué puedes gastar.', clip: 'estados', alt: 'Persona revisando gráficos impresos junto a una tableta', ir: 'nosotros', boton: 'Conocer al equipo' },
  { n: 4, area: 'Planillas', titular: 'Cada trabajador con su boleta y sus beneficios', d: 'PLAME, boletas, CTS y gratificaciones. Antes de contratar ya sabes cuánto te va a costar.', clip: 'equipo', alt: 'Cuatro personas trabajando alrededor de una mesa', ir: 'arma-tu-equipo', boton: 'Calcular una planilla' },
  { n: 3, area: 'Impuestos', titular: 'Declaramos antes del vencimiento', d: 'Preparamos tu IGV y tu renta con días de margen y un contador colegiado los revisa. Si llega una esquela, la respondemos contigo.', clip: 'cuentas', alt: 'Mano sobre una calculadora junto a gráficos impresos', ir: 'servicios', boton: 'Ver los servicios' },
  { n: 2, area: 'Archivo', titular: 'Cada documento aparece cuando lo piden', d: 'Facturas, contratos y constancias quedan digitalizados por periodo, listos para SUNAT o para el banco.', clip: 'archivo', alt: 'Manos buscando una hoja en una pila de documentos', ir: 'casos-de-exito', boton: 'Ver casos frecuentes' },
  { n: 1, area: 'Recepción', titular: 'Todo empieza con una conversación', d: 'Traes tu última declaración o solo la duda. Te decimos qué está bien, qué falta y quién lo verá.', clip: '', alt: '', ir: 'contacto', boton: 'Escribir al estudio' },
];
