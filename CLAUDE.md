# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Reglas del usuario

- **Nunca hacer `git commit` ni `git push`.** El usuario commitea a mano; deja los cambios en el working tree y resume qué cambió.
- Todo el código, comentarios, nombres de archivos y textos de UI están en español; mantener ese idioma.

## Comandos

```bash
npm install
npm run dev            # http://localhost:4321 (Astro 7 lo deja como proceso aparte; detener con `npx astro dev stop`)
npm run build          # SSG a dist/ — es la verificación principal: falla si una ficha no cumple el esquema
npm run preview
npx astro check        # chequeo de tipos (.astro/.ts); no hay linter ni tests
npm run nueva-plantilla -- --id mi-plantilla --titulo "Mi Plantilla" --categoria servicios [--desc "..."] [--destacada]
```

## Arquitectura

Showroom 100% estático en Astro (sin frameworks de UI, sin fetch en runtime). Dos mundos separados:

1. **Portal/catálogo** (`src/pages/index.astro`, `src/components/catalogo/`, `src/layouts/CatalogoLayout.astro`, `src/styles/`): lista todas las plantillas con buscador.
2. **Plantillas** (`src/plantillas/<id>/`): cada una es un sitio independiente renderizado con `PlantillaLayout.astro`, que a propósito NO importa CSS del portal.

### Auto-registro (no hay lista central)

- `src/content.config.ts` define la colección `plantillas` con un glob loader sobre `src/plantillas/*/ficha.json`; el `id` es el nombre de la carpeta. `_boilerplate/` (base que copia `nueva-plantilla`) no se registra porque solo tiene `ficha.example.json`.
- `src/pages/plantillas/[id].astro` genera la home de cada plantilla cargando `src/plantillas/<id>/Plantilla.astro` vía `import.meta.glob` (error de build si falta).
- `src/pages/plantillas/[id]/[...ruta].astro` genera sub-páginas: cada `src/plantillas/<id>/paginas/<x>.astro` → `/plantillas/<id>/<x>/`. Esas páginas pueden exportar `titulo`/`descripcion`. Ojo: Astro eleva `getStaticPaths` sobre el frontmatter, así que dentro de ella todo debe ir inline.
- Agregar una plantilla = crear la carpeta con `ficha.json` + `Plantilla.astro`; aparece sola en catálogo, filtros y rutas.

### Estructura típica de una plantilla

`ficha.json` (metadatos), `Plantilla.astro` (compone secciones), `estilos.css` y/o `estilos/`, `secciones/`, `componentes/`, `datos/` (contenido en JS), `scripts/` (JS de cliente, p. ej. GSAP en las de contabilidad), `paginas/` (multipágina). Assets en `public/media/<id>/`; miniatura en `public/previews/<id>.jpg|webp` (si falta, se usa `_placeholder.svg`); `previewVideo` opcional se reproduce al hover.

### Aislamiento de estilos

Los tokens/estilos de cada plantilla van bajo su contenedor `.tpl-<id>`, nunca en `:root`; `@property` y `@keyframes` son globales aunque estén dentro de una plantilla, así que necesitan nombre con prefijo propio; los `<style>` de los `.astro` quedan scopeados por Astro. El reset global de documento vive solo en `PlantillaLayout.astro`. No compartir CSS entre plantillas ni entre portal y plantillas.

### `ficha.json`

Campos (ver esquema en `src/content.config.ts`): `titulo`, `categoria` (kebab-case fino), `descripcion`, `thumbnail`, opcionales `previewVideo`, `tags`, `paleta`, `destacada`, `nuevo` (insignia "Nuevo"), `estilo` (`simple|formal|moderno`), `rubro`, `inspiradoEn`, `orden` (menor = antes).

### Buscador del catálogo

- `src/lib/rubros.ts` agrupa las categorías finas en rubros amplios (`RUBROS`); `rubroDe()` usa `ficha.rubro` si existe, si no el mapa, y si no "Otros". **Al crear una categoría nueva, añadirla a `RUBROS`.**
- `TarjetaPlantilla.astro` emite `data-*` (rubro, estilo, texto normalizado sin tildes, título, orden, nuevo); `BarraFiltros.astro` filtra/ordena en el cliente sobre ese HTML (texto, rubro, estilo, orden) y sincroniza el estado con la URL (`?q=&rubro=&estilo=&orden=`). El filtro de estilo solo se muestra si alguna ficha declara `estilo`.

## Origen de plantillas

Las plantillas de contabilidad (`contabilidad-*`) se importaron desde un proyecto hermano con la misma base (`C:\Users\enigm\Desktop\web contable v2\toda las plantillas`); al traer más, copiar `src/plantillas/<id>`, `public/media/<id>` y `public/previews/<id>.*`, y agregar al `package.json` las dependencias que usen (fuentes `@fontsource*`, `gsap`).

`contabilidad-aliadotributarioeji` reemplazó a `contabilidad-partida-doble` (una sola página): es la misma plantilla dividida en ocho páginas y adaptada a un cliente real. La original sigue en el historial de git y en el proyecto hermano.
