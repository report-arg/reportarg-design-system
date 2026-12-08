# Decisiones

## Tomadas

- **Radios**: 12 / 16 / 20px (`radius-control`, `radius-card`, `radius-panel`). Conserva la personalidad redondeada actual.
- **Densidad**: controles de 40px por defecto (32 chico, 44 grande) y cuerpo de 15px.
- **Modo oscuro**: se implementa con tokens semánticos (ver la sección Modo oscuro).

## Abiertas

| # | Decisión | Opciones | Propuesta |
|---|---|---|---|
| 1 | Fondo de la app (claro) | `#EDF5FD` (actual, más azulado) · `#F8FAFC` (documentado, neutro) · `#F4F8FC` (intermedio) | `#F4F8FC` (es el que se ve en esta página) |
| 2 | Cuándo habilitar el modo oscuro | Para todos al terminar los fundamentos · detrás de un flag hasta migrar todas las vistas | Flag hasta terminar la migración |
| 3 | Tema por defecto | Sistema (sigue al dispositivo) · Claro | Sistema |
| 4 | Landing y auth en oscuro | Participan del tema · siempre claras | A definir |
| 5 | Mapas en oscuro | Filtro CSS sobre los tiles · proveedor de tiles oscuros | Filtro CSS (sin dependencias nuevas) |
| 6 | Hover del primario en oscuro | Aclarar a `brand-500` (4.03:1) · mantener `#005CE6` y marcar con un anillo | A definir (esta página muestra `brand-500`) |
| 7 | HeroUI | Quitarlo en los fundamentos · dejarlo para otra tarea | Quitarlo (recupera el render en servidor y evita el parpadeo de tema) |
| 8 | Primitivas de la Fase 2 | Las 12 propuestas · mínimo de 5 (`Card`, `KpiCard`, `DataTable`, `FilterBar`, `ThemeToggle`); `Skeleton` ya está implementado | A definir según tiempos |

Para opinar sobre una decisión, abrí un issue en este repositorio con el número de la decisión.
