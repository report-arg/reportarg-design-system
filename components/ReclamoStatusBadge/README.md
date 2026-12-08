# ReclamoStatusBadge

Única representación visual del estado de un reclamo. Hoy ese color está definido en seis lugares distintos y no coinciden; con este componente, el badge, el marcador del mapa y la serie de los gráficos leen los mismos tokens `estado-*`.

| Estado | Token | Claro | Oscuro |
|---|---|---|---|
| Pendiente | `estado-pendiente-*` | 9.5:1 | 9.9:1 |
| En revisión | `estado-revision-*` | 8.1:1 | 9.5:1 |
| En proceso | `estado-proceso-*` | 6.4:1 | 10.2:1 |
| Resuelto | `estado-resuelto-*` | ≥6:1 | 9.0:1 |
| Cancelado | `estado-cancelado-*` | ≥7:1 | 8.9:1 |

## Reglas
- Los estados y transiciones no cambian: solo se unifica su color. Los labels y el orden de progreso siguen en `src/utils/reclamoStatus.js`, sin hex.
- No usar este badge para comunicados institucionales: tienen su propio estado (Publicado/Borrador) con `Badge`.
