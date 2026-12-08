# Hoja de ruta

Cada fase cierra con `npm run lint`, `npm test -- --runInBand`, `npm run build` y revisión visual en 375, 768 y 1280px, en ambos temas.

## Fase 1 — Fundamentos

- `src/styles/tokens.css` con primitivos en `@theme` y semánticos (claro y oscuro) en `@theme inline`, importado primero en `globals.css`.
- Alias temporales de los nombres actuales (`--surface`, `--text-muted`, `--primary`…) para no romper nada.
- Radios explícitos (8/12/16, los que ya rigen) más los semánticos `radius-control`, `radius-card` y `radius-panel`.
- Escala tipográfica, z-index, duraciones y animaciones propias (reemplazan `animate-in`).
- Borrar lo que no se usa: `.estado-*`, `--status-*`, `.card-surface`, `.chip-filter`, `.badge-info`, el `body {}` y el placeholder `!important` de `brand.css`, `.inst-form-textarea`.
- Quitar `@heroui/*` y `@heroicons/react`.
- Habilitar el tema (detrás de un flag si así se decide).
- Actualizar `/identidad-visual` para que lea los tokens reales y muestre ambos temas con su contraste.

## Fase 2 — Primitivas

`cn()`, `Card`, `KpiCard`, `DataTable`, `FilterBar`, `PageSection`, `Tabs`, `Avatar`, `Drawer`, `Alert` y `ThemeToggle`. Modernizar `Button`, `Input`, `Textarea`, `Select`, `Combobox`, `Badge`, `ReclamoStatusBadge`, `Modal`, `ConfirmModal`, `EmptyState`, `HelpTooltip` y el `Toaster`.

**Ya hecho:** `Skeleton`, `FetchingContainer`, `ErrorStateBanner` y sus presets. En esta fase solo se pasan a tokens (`danger` en el banner, keyframe propio para la barra) y se reemplazan los 6 `animate-pulse` que quedan. Tests unitarios por primitiva.

## Fase 3 — Layouts

Un solo `AppShell` para los tres roles (sidebar de 256px, contenido de 1280px, drawer en mobile), con la navegación de cada rol definida en su `layout.js`. `AppNavbar` y `AdminNavbar` unificados (ya empezado: `AdminNavbar` compone `AppNavbar`) con espacios para búsqueda, ciudad, notificaciones y perfil (con `ThemeToggle`). Se retira `.home-*`.

## Fase 4 — Vista por vista

1. Inicio ciudadano y tarjetas del feed.
2. Nuevo reclamo y detalle ciudadano.
3. Detalle y bandeja institucional.
4. Comunicados institucionales (se retiran `.inst-*` y dos modales inline).
5. Administración: tablas a `DataTable`, indicadores a `KpiCard`, solicitudes a `Tabs`.
6. `/profile` (se retira `admin-dash.css`).
7. Informes: recharts con tema de tokens y nombres en español (`ReclamoTendenciaChart`, `CategoriaDistribucionChart`).
8. Auth y landing.

Al terminar se borran `home.css`, `brand.css`, `admin-dash.css`, los alias temporales y los `dark:` que queden. Los archivos de más de 300 líneas se dividen en subcomponentes en la misma pasada.
