/**
 * Rubros del buscador del catalogo.
 *
 * Las fichas usan categorias muy finas (salud-dental, barberia-premium...).
 * Para que el usuario no tenga que elegir entre 50 botones, cada categoria
 * se agrupa en un rubro amplio. Una ficha puede forzar el suyo con `rubro`.
 * Categoria sin mapear -> "Otros" (sale igual en el catalogo, nunca se pierde).
 */
export const RUBROS: Record<string, string[]> = {
  Contabilidad: ['contabilidad'],
  'Salud y clínicas': ['salud-dental', 'clinica-multiespecialidad', 'fisioterapia-rehabilitacion'],
  'Legal y notarías': ['servicios-profesionales', 'notaria', 'abogacia'],
  'Moda y tiendas': [
    'moda', 'moda-departamental', 'deportivo', 'retail', 'multivertical',
    'ecommerce', 'electronica', 'jugueteria', 'floreria',
  ],
  Supermercados: ['supermercado', 'supermercado-organico', 'salud-natural'],
  'Belleza y barbería': ['cosmetica', 'barberia', 'barberia-premium', 'reservas-belleza'],
  Automotriz: ['automotriz', 'taller-automotriz', 'mantenimiento-automotriz', 'llantas-neumaticos'],
  'Hogar y servicios': [
    'servicios-hogar', 'servicios-generales', 'cerrajeria', 'cerrajeria-seguridad', 'transporte',
  ],
  'Comida y ocio': ['gastronomia', 'restaurante-criollo', 'pasteleria', 'discoteca-nightclub'],
  'Deporte y fitness': ['fitness', 'escuela-futbol'],
  Mascotas: ['mascotas', 'mascotas-accesorios'],
  Inmobiliaria: ['inmobiliaria'],
};

const porCategoria = new Map<string, string>();
for (const [rubro, cats] of Object.entries(RUBROS)) {
  for (const c of cats) porCategoria.set(c, rubro);
}

export function rubroDe(ficha: { categoria: string; rubro?: string }): string {
  return ficha.rubro ?? porCategoria.get(ficha.categoria) ?? 'Otros';
}

/** Minusculas y sin tildes, para buscar "clinica" y encontrar "clínica". */
export function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}
