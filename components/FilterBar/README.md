# FilterBar

Layout responsive de búsqueda + filtros + acciones. Los `*FilterBar` de dominio (`ReclamoFilterBar`, `InstitucionFilterBar`, `UsuarioFilterBar`, `CategoriaFilterBar`, `CiudadFilterBar`, `InstitucionReclamoFilterBar` de 376 líneas) solo declaran sus campos.

## Reglas
- Todos los controles miden 40px: quedan alineados por la base.
- La búsqueda ocupa el doble de ancho; los filtros se apilan en mobile y los botones ocupan el ancho completo.
- "Limpiar" (ghost) siempre visible cuando hay filtros activos.
- `role="search"` con `aria-label`.
- La validación de rangos de fecha sigue en la vista; FilterBar solo distribuye.
