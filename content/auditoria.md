# Auditoría: lo que encontramos

Medido sobre el código actual del frontend. Cada hallazgo indica dónde está, para poder verificarlo.

## Los hallazgos principales

| # | Hallazgo | Dónde | Por qué importa |
|---|---|---|---|
| 1 | La app entera, landing incluida, se arma solo en el navegador. | `src/app/layout.js:39` → `DynamicHeroProvider` usa `ssr: false` y envuelve todo. El HTML compilado de `/` llega vacío. | Primer pintado más lento, landing invisible para buscadores. HeroUI solo se usa para ese `RouterProvider`. |
| 2 | `brand.css` cambia los radios de Tailwind sin que se note. | `src/styles/brand.css:51-54` | `rounded-lg` termina igual a `rounded-2xl` (16px) y `rounded-md` igual a `rounded-xl` (12px): cuatro nombres para dos radios. |
| 3 | Tres "fuentes de verdad" de color que se contradicen. | `globals.css`, `brand.css`, `brandTokens.js` | El fondo real es `#EDF5FD`, pero el catálogo documenta `#F8FAFC`. `text-muted` tiene dos valores. |
| 4 | El color de estado de reclamo está definido en seis lugares. | `globals.css`, `home.css`, `reclamoStatus.js`, `StatusBadge.jsx`, `MapaReclamos.jsx`, `DashboardStatusDistribution.jsx` | "Pendiente" es gris en unos y ámbar en el dashboard; "En proceso" es ámbar en unos y celeste en otros. |
| 5 | Los colores de alerta documentados no cumplen AA. | `brandTokens.js:29-69` | Warning 3.07:1, success 3.58:1, info 3.84:1. El botón de éxito: 3.77:1. |
| 6 | Tipografía sin escala. | 180 `text-[11px]`, 92 `text-[10px]`, 6 de 8–9px; 9 `font-black` | Ilegible en mobile, jerarquía plana, negrita sintética. |
| 7 | Animaciones que no existen. | 27 usos de `animate-in`/`fade-in-0`/`zoom-in-95` en 14 archivos | El plugin que las define no está instalado: menús y modales aparecen sin transición. |
| 8 | Dos shells paralelos. | `AppShell` (CSS `.home-*`, 240px, 1152px) y `AdminShell` (Tailwind, 256px, 1280px) | Ancho, ritmo y comportamiento mobile distintos por rol. |
| 9 | `/profile` está fuera del sistema. | `src/app/profile/page.js` | Todo con estilos inline, fuente Inter en vez de Manrope, 48 colores ajenos a la marca. |

## Controles y patrones duplicados

| Qué | Cantidad | Reemplazo |
|---|---|---|
| `<button>` nativos fuera de `ui/` | 108 | `Button` |
| `<input>` / `<textarea>` nativos | 22 / 4 | `Input`, `Textarea` |
| Tablas hechas a mano | 7 | `DataTable` |
| Tarjetas de indicadores distintas | 6 | `KpiCard` |
| Barras de filtros | 7 | `FilterBar` |
| Modales inline `fixed inset-0` | 4 | `Modal` / `ConfirmModal` |
| `animate-pulse` sueltos | 6 (eran 10) | `Skeleton` y sus presets, ya implementados |
| Valores de `z-index` distintos | 15 | 6 tokens `z-*` |
| Pestañas sin roles ARIA | 1 (solicitudes) | `Tabs` |
| Cards KPI clickeables con `<div onClick>` | 5 (ReclamoStatsCards) | `KpiCard selectable` (`<button aria-pressed>`) |

## Cambios recientes en develop

| Qué entró | Estado frente a esta propuesta |
|---|---|
| `Skeleton`, `FetchingBar`, `FetchingContainer`, `ErrorStateBanner` y 9 presets (`SkeletonPresets.jsx`), con `loading.js` y `error.js` por rol y guía en `docs/skeletons_y_estados_de_carga.md` | Cubre la primitiva `Skeleton` de la Fase 2. Quedan cuatro ajustes de tokens (barra que no se anima, `rose-*` en vez de `danger`, color del bloque, 6 `animate-pulse` restantes): ver la página del componente Skeleton. |
| `HelpTooltip` (botón "?" con popover) | Nueva primitiva. El texto usa `text-[11px]`, debajo del mínimo de la escala: pasa a `text-caption` (13px). Le faltan `aria-describedby`/`aria-controls` entre el botón y el popover. |
| `AdminNavbar` ahora compone `AppNavbar` | Avance de la unificación de navbars de la Fase 3; los shells siguen siendo dos. |

## CSS legacy

| Archivo | Estado | Destino |
|---|---|---|
| `styles/home.css` (1.055 líneas) | `.home-*` solo en el shell; `.inst-*` solo en comunicados y el editor; comentarios huérfanos. | Se elimina al migrar shell y comunicados. |
| `styles/brand.css` | `.card-surface`, `.chip-filter`, `.badge-info` sin uso; `.btn-primary-report` en 6 lugares (incluido `EmptyState`). | Los tokens pasan a `tokens.css`; las clases se borran. |
| `app/globals.css` | `.estado-*` y `--status-*` sin uso. | Se borran. |
| `styles/admin-dash.css` | En realidad son estilos de perfil. | Se elimina al rehacer `/profile`. |
| `styles/landing.css`, `auth.css` | En uso, con tokens propios. | Se migran a tokens al final. |

## Librerías

| Librería | Uso real | Propuesta |
|---|---|---|
| `@heroui/react`, `@heroui/styles` | Solo un `RouterProvider`. | Eliminar (recupera el render en servidor). |
| `@heroicons/react` | 0 imports. | Eliminar. |
| `lucide-react` | 114 archivos. | Mantener, con tamaños por regla. |
| `motion` | Landing y auth. | Mantener acotado; la app usa transiciones CSS. |
| `recharts` | 2 gráficos de informes; el dashboard dibuja SVG a mano. | Unificar en recharts con un tema que lea los tokens. |
| `sonner` | 22 archivos, sin estilos propios. | Configurar con tokens y tema. |
| `clsx` + `tailwind-merge` | Instalados, sin usar en las primitivas. | Helper `cn()` en todas las primitivas. |
