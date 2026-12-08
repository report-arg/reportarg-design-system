# Button

Única forma de crear acciones: reemplaza los 108 `<button>` sueltos y las clases `.btn-primary-report`, `.inst-btn-*`, `.btn-primary/secondary/ghost`.

## Variantes
- **primary**: una sola por grupo, para lo que la pantalla existe ("Reportar un problema", "Guardar cambios"). Fondo `primary`, texto `on-primary` (5.72:1 en ambos temas).
- **secondary**: acompaña a la primaria ("Cancelar", "Ver detalle"). Borde `border-strong`.
- **ghost**: acciones terciarias y de toolbar ("Limpiar filtros").
- **danger** / **danger-soft**: destructivas; siempre con `ConfirmModal`.
- **success**: resolver o aprobar. Usa `success-solid` (#047857), no emerald-600.

## Tamaños (alturas fijas, compartidas con Input y Select)
| size | altura | texto | uso |
|---|---|---|---|
| sm | 32px | 13px | filas de tabla, toolbars |
| md | 40px | 14px semibold | por defecto |
| lg | 44px | 14px semibold | CTA principal, mobile |
| icon | 40×40 | — | siempre con `aria-label` |

## Reglas
- Verbo primero y en sentencia: "Guardar cambios", no "GUARDAR".
- `loading` deshabilita el botón y evita envíos duplicados; `loadingText` opcional.
- `href` renderiza un `Link` con los mismos estilos.
- Foco: anillo `focus-ring` de 2px con 2px de separación.
