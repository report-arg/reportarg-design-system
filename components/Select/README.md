# Select

Selector desplegable accesible: botón con `aria-haspopup="listbox"`, lista con `role="listbox"`, navegación con flechas, Enter, Espacio y Escape, cierre al hacer click afuera.

## Reglas
- Misma altura (40px), radio y borde que `Input`, para que los filtros queden alineados en una `FilterBar`.
- Menú en `surface-raised` + `shadow-raised` + `radius-card`, `z-dropdown` (40).
- Opción seleccionada: `surface-selected` + `primary-fg` + ícono check (no depende solo del color).
- Animación de apertura con `duration-fast` (180ms); las clases `animate-in` actuales no existen en el build.
- Las opciones de categoría vienen del backend: nunca hardcodear IDs ni nombres.
