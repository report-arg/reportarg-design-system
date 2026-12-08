# Card

Contenedor de una unidad de contenido. Reemplaza las decenas de `rounded-2xl border bg-surface shadow-xs p-*` escritos a mano y la clase `.card-surface` (definida y sin uso).

## Anatomía
`surface` + borde `border` + `shadow-card` + `radius-card` (16px). Padding 16px en mobile y 20px desde 640px; encabezado separado del cuerpo por 16px.

## Variantes
- **default**: reclamos, formularios, bloques de detalle.
- **official**: comunicados institucionales (`surface-official` + `info-border`). Nunca para reclamos ciudadanos.
- **interactive** / `href`: la card completa es el enlace; nada de `<div onClick>`.

## Reglas
- Título `text-heading-sm` (16px/600), descripción `fg-muted`, metadatos `text-caption`.
- Las vistas no fijan anchos: el grid y el shell deciden.
