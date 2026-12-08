# DataTable

Tabla declarativa con estados de carga, error y vacío, scroll horizontal y modo tarjetas en mobile. Reemplaza las 7 tablas escritas a mano (`UsuarioTable` 655 líneas, `InstitucionTable` 566, `ReclamoTable`, `CiudadTable`, `InstitucionReclamoTable`, `CategoriaPanel`, solicitudes).

## Props clave
`columns` (`header`, `key` o `render`, `align`), `rows`, `caption` (accesible), `loading`, `error`, `emptyTitle`, `emptyDescription`, `mobileCards`.

## Anatomía
Encabezado `surface-sunken` + `text-micro` en mayúsculas, 40px; filas de 52px separadas por `divider`; hover `surface-hover`; primera columna en `fg` semibold.

## Reglas
- < 640px: cada fila se convierte en una tarjeta (sin desborde horizontal ni acciones recortadas).
- `error` muestra `Alert` con "Reintentar"; nunca una tabla vacía.
- Las acciones por fila usan `Button size="sm"`.
