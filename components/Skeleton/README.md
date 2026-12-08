# Skeleton y estados de carga

**Implementado en el frontend** (`src/components/ui/Skeleton.jsx` y `SkeletonPresets.jsx`). La guía de uso vive en `docs/skeletons_y_estados_de_carga.md` del repositorio del frontend; esta página muestra cómo encaja con los tokens.

## Primitivos
| Componente | Props | Uso |
|---|---|---|
| `Skeleton` | `variant`: `text` · `circular` · `rectangular` · `rounded` (default), `width`, `height`, `className` | Bloque base. `aria-hidden`, pulso que se detiene con `prefers-reduced-motion`. |
| `FetchingBar` | `active` | Barra de 2px para actualizaciones en segundo plano. |
| `FetchingContainer` | `isFetching` | Al filtrar, buscar o paginar: conserva los datos, los atenúa (`opacity .6`) y muestra la barra arriba. |
| `ErrorStateBanner` | `title`, `message`, `onRetry` | Error recuperable con "Reintentar". |

## Presets
`KpiGridSkeleton`, `TableSkeleton` (con cards en mobile), `ReclamoCardSkeleton`, `FeedCardSkeleton`, `ComunicadoGridSkeleton`, `ReclamoDetailSkeleton`, `NotificationListSkeleton`, `ChartCardSkeleton`, `FormCardSkeleton`. Cada uno replica la geometría de su vista; una vista con otra geometría suma su preset en vez de escribir `animate-pulse` inline.

## Reglas
- Skeleton solo en la carga inicial (sin datos previos). Con datos en pantalla, `FetchingContainer`.
- Carga, error y vacío son tres estados distintos: nunca mostrar "no hay datos" si la API falló.
- El shell (sidebar, navbar, bottom nav) se pinta siempre; la carga vive en el área de contenido.

## Ajustes pendientes para el sistema de tokens
Encontrados al revisar la implementación; ninguno bloquea su uso.

1. **La barra de `FetchingBar` no se mueve.** Usa `animate-[shimmer_…]`, pero `@keyframes shimmer` (en `home.css`) anima `background-position` y la barra tiene un color sólido. Propuesta: un keyframe propio que desplace con `transform: translateX` (como en la vista previa de esta página) y llevarlo a `tokens.css`.
2. **`ErrorStateBanner` usa la paleta `rose-*` de Tailwind** en vez de los tokens `danger`, `danger-subtle` y `danger-border`. En la Fase 1 pasa a esos tokens (o a `Alert tone="danger"`), y así toma el modo oscuro sin `dark:`.
3. **Color del bloque:** `bg-border-subtle/75 dark:bg-surface-elevated/80`. Con los tokens semánticos alcanza una sola clase que cambia con el tema (en esta vista previa: `border` al 75%).
4. **Quedan 6 `animate-pulse` sueltos:** 4 en el fallback de `app/ciudadano/layout.js` y 1 en cada `StatsCards` de ciudades e instituciones (pasan a `Skeleton` o a un preset). El punto "en vivo" de `app/ciudadano/page.js` es un indicador, no un skeleton: está bien que siga.
