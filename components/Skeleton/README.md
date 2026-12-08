# Skeleton

Placeholder de carga con la forma del contenido final. Reemplaza los 10 `animate-pulse` sueltos y el `@keyframes shimmer` huérfano de `home.css`.

## Variantes
- bloque (`width`, `height`), `circle` (avatares) y `text` (`lines`).
- Composiciones listas: `KpiCard loading`, `DataTable loading`.

## Reglas
- Fondo `surface-sunken` con brillo `surface-hover`: funciona en ambos temas.
- `aria-hidden`; el contenedor anuncia la carga (`aria-busy`).
- Se detiene con `prefers-reduced-motion`.
- Carga, error y vacío son tres estados distintos: nunca mostrar "no hay datos" si la API falló.
