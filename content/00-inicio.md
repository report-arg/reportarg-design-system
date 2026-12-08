# ReportARG

**Propuesta de design system para el frontend de ReportARG.** Es una referencia para revisar en equipo antes de implementar: todavía no está aplicada en el código. Los textos, números y nombres de los ejemplos son **muestras ilustrativas**.

ReportARG conecta a la ciudadanía con las instituciones de su ciudad. La interfaz tiene que transmitir **confianza institucional** y **cercanía**: azul de marca para actuar, superficies claras y ordenadas para leer, y estados de reclamo que se entienden sin depender del color.

Toma como estándar la limpieza de los SaaS actuales (jerarquía tipográfica clara, densidad cómoda, una sola acción primaria por grupo) sin perder la identidad propia: el azul institucional `#005CE6`, la tipografía Manrope y las formas redondeadas.

## Cómo leer este sistema

- **Colores**: dos capas. Primitivos de marca (`brand-50…950`), iguales en ambos temas, y **tokens semánticos** (`bg`, `surface`, `fg`, `primary`, `danger`, `estado-*`…) que cambian entre tema claro y oscuro. Las vistas usan solo semánticos. Usá el selector de tema de la página para ver los dos.
- **Tipografía**: diez estilos con nombre (`text-display` … `text-micro`). Cada uno define tamaño, interlineado, peso y tracking en una sola clase.
- **Espaciado, radios, sombras, alturas, capas y duraciones**: escalas cerradas. Si un valor no está acá, no se usa.
- **Componentes**: cada uno tiene una vista previa en vivo y su guía (menú Componentes). Reemplazan controles nativos, CSS legacy y duplicados que hoy existen en el código.
- Secciones siguientes: **Auditoría** (qué encontramos), **Modo oscuro**, **Hoja de ruta** y **Decisiones**.

## Principios

1. **Una acción primaria por grupo.** El resto es secundaria o ghost.
2. **El color acompaña, no reemplaza.** Todo estado lleva texto, ícono o forma además del color.
3. **Contraste AA verificado en ambos temas.** Texto ≥ 4.5:1; bordes de control, foco e íconos ≥ 3:1. Cada token dice su ratio.
4. **Nada por debajo de 12px.** 15px para leer, 14px para operar, 13px para metadatos.
5. **Tokens, no valores sueltos.** Ningún hex en una vista; ningún `dark:` fuera de `components/ui/`.
6. **Responsive por defecto.** Sin desbordes horizontales: las tablas pasan a tarjetas, los filtros se apilan, las acciones ocupan el ancho en mobile.
7. **Carga, error y vacío son tres estados distintos.** Un error de API nunca se muestra como "no hay datos".

## Color

| Rol | Tokens | Regla |
|---|---|---|
| Fondo y superficies | `bg`, `surface`, `surface-sunken`, `surface-raised`, `surface-hover`, `surface-selected` | `surface` para cards; `sunken` para encabezados de tabla; `raised` para menús y modales. |
| Texto | `fg`, `fg-secondary`, `fg-muted`, `fg-disabled`, `placeholder` | `fg-muted` es el mínimo legible (6.8:1 o más). `fg-disabled` solo en controles deshabilitados. |
| Bordes | `border`, `border-strong`, `border-input`, `divider` | Los inputs usan `border-input` (≥ 3.4:1); los bordes de card son decorativos. |
| Acción | `primary`, `primary-hover`, `primary-active`, `primary-fg`, `primary-subtle`, `focus-ring`, `on-primary` | El botón primario es `#005CE6` en **ambos** temas. Cuando el azul es texto, usar `primary-fg`. |
| Feedback | `success`, `warning`, `danger`, `info` + `-subtle`, `-border`, `-solid` | Reemplazan la paleta cruda (`rose`, `amber`, `emerald`, `sky`). |
| Estado de reclamo | `estado-{pendiente,revision,proceso,resuelto,cancelado}-{fg,bg}` | Una sola fuente para badge, marcador de mapa y gráficos. |
| Navegación | `nav-bg`, `nav-fg`, `nav-fg-muted`, `nav-hover`, `nav-active-fg` | El sidebar es un contexto de marca oscuro en ambos temas, no "modo oscuro". |
| Comunicados | `surface-official` | Solo comunicados institucionales; nunca para reclamos ciudadanos. |

El fondo claro (`bg`) está en **#F4F8FC** como valor intermedio y **queda pendiente de decisión** (alternativas: `#EDF5FD`, el actual, o `#F8FAFC`, el documentado hoy).

## Tipografía

Manrope (Google Fonts), pesos 400–800. Reglas de peso: **800** solo para KPIs y display · **700** títulos de página, sección y modal · **600** labels, botones, títulos de card y eyebrows · **500** navegación, badges y metadatos · **400** cuerpo. `font-black` (900) queda prohibido: no está cargado y el navegador lo engrosa artificialmente.

| Hoy | Pasa a |
|---|---|
| `text-[8px]`, `text-[9px]`, `text-[10px]` | `text-micro` (12px) |
| `text-[11px]` | `text-caption` (13px) o `text-micro` si es un eyebrow |
| `text-xs` | `text-caption` o `text-label` según el rol |
| `text-sm` | `text-body-sm` |
| `text-2xl font-black` / `font-extrabold` | `text-kpi` |

## Espaciado y forma

- **Ritmo** (base 4px): 8–12px dentro de un grupo, 16–24px entre componentes, 32–48px entre secciones.
- **Radios** (perfil elegido 12/16/20): `radius-control` 12px para botones e inputs, `radius-card` 16px para cards y tablas, `radius-panel` 20px para modales y drawers, `radius-full` para badges y avatares.
- **Alturas de control**: `control-sm` 32px, `control-md` 40px (por defecto), `control-lg` 44px (CTA y mobile). Button, Input y Select comparten la tabla.
- **Elevación**: `shadow-card` en reposo, `shadow-raised` para hover y menús, `shadow-floating` para modales y toasts.
- **Contenedor**: solo el shell define `container-max` (1280px) y `sidebar-width` (256px); las vistas no fijan anchos.

## Iconografía

- **Lucide** para acciones universales: 16px dentro de controles sm/md, 18px en lg y 20px en navegación. Trazo 2.
- **Íconos propios** (`src/components/brand/icons`) solo para lo distintivo de ReportARG: isotipo, pines de reclamo y oficial, categorías.
- Ícono decorativo: `aria-hidden`. Botón que solo tiene ícono: `aria-label` obligatorio.
- Sin emojis en la interfaz. `@heroicons/react` se elimina porque no se usa.

## Movimiento

`duration-fast` (180ms) para hover, foco y dropdowns; `duration-panel` (240ms) para modales y drawers. Todo respeta `prefers-reduced-motion`. Las clases `animate-in`, `fade-in-0` y `zoom-in-95` que hoy aparecen en el código no generan CSS: se reemplazan por animaciones propias con estos tokens.

## Voz en la interfaz

- Verbos en las acciones: "Reportar un problema", "Guardar cambios".
- Los errores dicen qué pasó y cómo seguir: "No pudimos guardar los cambios. Tus datos siguen en el formulario."
- Los vacíos explican el siguiente paso.
- No se mencionan identificadores internos ni etapas de desarrollo en textos visibles.
- Reclamos ciudadanos y comunicados institucionales nunca comparten acciones ni estados.
