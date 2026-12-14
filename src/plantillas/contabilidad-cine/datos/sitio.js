 
export const base = '/plantillas/contabilidad-cine';
export const ruta = (pagina = '') => (pagina ? `${base}/${pagina}/` : `${base}/`);
export const media = (archivo) => `/media/contabilidad-cine/${archivo}`;

export const marca = {
  nombre: 'Corte Final',
  lema: 'Estudio contable en Lima',
  correo: 'hola@cortefinal.example',
   
  whatsapp: '51999000000',
  direccion: 'Jr. de muestra 1080, Magdalena, Lima',
  horario: 'Lunes a viernes, de 9:00 a 18:00',
};
export const menu = [
  { id: '', t: 'Inicio', clip: 'sala' },
  { id: 'nosotros', t: 'Nosotros', clip: 'equipo' },
  { id: 'servicios', t: 'Servicios', clip: 'graficos' },
  { id: 'mesa-de-montaje', t: 'Ordena tu cierre', clip: 'pila' },
  { id: 'casos-de-exito', t: 'Casos', clip: 'papeles' },
  { id: 'contacto', t: 'Contacto', clip: 'firma' },
];

export const capitulos = [
  { id: 'papeles', dias: 'Días 1 al 3', titulo: 'Los papeles', prop: '4:3', cortes: ['papeles', 'busca', 'pila'], subs: ['Facturas en el correo, boletas en el auto, recibos en un cajón.', 'Nosotros descargamos tus comprobantes desde SUNAT y te pedimos solo los que faltan.'] },
  { id: 'banco', dias: 'Días 4 al 7', titulo: 'El banco', prop: '1.85:1', cortes: ['frasco', 'monedas', 'recibos'], subs: ['Cada abono y cada cargo tiene que encontrar su comprobante.', 'Los que se quedan solos te los preguntamos por WhatsApp, en una sola lista.'] },
  { id: 'calculo', dias: 'Días 8 al 10', titulo: 'El cálculo', prop: '9:16', cortes: ['dedos', 'renta', 'senala'], subs: ['IGV de ventas menos IGV de compras. Luego, el pago a cuenta de la renta.', 'Te avisamos el monto antes de declarar, para que no te sorprenda.'] },
  { id: 'revision', dias: 'Día 11', titulo: 'La revisión', prop: '2.39:1', cortes: ['sala', 'reporte', 'equipo'], subs: ['Una persona prepara y otra distinta revisa.', 'Si un número no cuadra, se vuelve a empezar.'] },
  { id: 'final', dias: 'Antes de tu vencimiento', titulo: 'El final', prop: 'Pantalla completa', cortes: ['firma', 'graficos', 'firma'], subs: ['Declaración presentada y constancia guardada.', 'Recibes una hoja con lo que vendiste, lo que gastaste y lo que pagaste.'] },
];
