# Modo oscuro

Los tokens de color de este sistema ya traen el tema **Oscuro**: podés verlo con el selector de tema de la página o con el componente `ThemeToggle`.

## Cómo está hoy

- No hay interruptor de tema: nada en el código llama a `useTheme`, y `forcedTheme="light"` desactiva `next-themes`.
- La paleta `.dark` actual usa `#3B82F6`, el azul genérico de Tailwind, en vez del azul institucional. Con ese azul, el texto blanco de los botones primarios da **3.68:1**, en hover **2.54:1**, y el badge primario **2.82:1**.
- `surface-subtle` es el mismo color que `surface`, el sidebar no se distingue del fondo y el texto secundario y el atenuado casi no difieren.
- 329 clases `dark:` en 62 archivos: el **96%** son colores de alerta (rojo, ámbar, verde, celeste) escritos a mano.
- No reaccionan al tema: `/profile` (estilos inline), gráficos, marcadores y tiles del mapa, toasts, logos (`/logo-dark.svg` existe pero no se usa) y unos 39 + 37 colores fijos en `home.css` y `brand.css`.

## Qué cambia con la propuesta

1. **El azul de acción sigue siendo `#005CE6`** en oscuro (blanco encima 5.72:1). Cuando el azul es texto o enlace, pasa a `brand-300` (9.7:1).
2. **Fondo azul noche `#0B1220`** y texto `#E6EDF7`, no blanco puro: menos encandilamiento.
3. **La elevación la dan superficies más claras + bordes**; las sombras casi desaparecen.
4. **Con tokens semánticos casi todos los `dark:` desaparecen**: `bg-danger-subtle text-danger` funciona igual en ambos temas. Regla: no se escribe `dark:` en las vistas; solo se permite en `components/ui/`, con un comentario que lo justifique.

## Checklist de implementación

**Infraestructura**
- Tema claro y oscuro en un solo `tokens.css`; se borra el `.dark` actual.
- `layout.js`: sin `forcedTheme`, `defaultTheme` a decidir (Sistema o Claro), `storageKey="reportarg-theme"`.
- `viewport.themeColor` para claro y oscuro (barra del navegador en mobile).
- Quitar el `::placeholder { … !important }` global.
- Quitar HeroUI para que el script anti-parpadeo de `next-themes` corra antes del primer pintado.

**Primitivas y servicios**
- `ThemeToggle` nuevo (Claro / Oscuro / Sistema), dentro del menú de perfil de los tres roles y en `/profile`.
- Todas las primitivas de `ui/` solo con tokens.
- `ReclamoStatusBadge`, marcadores del mapa y gráficos con los mismos tokens `estado-*`.
- `Toaster` con `theme` y clases por token.
- Logo: variante oscura según el tema.
- Tema de gráficos que lea los tokens y se recalcule al cambiar de tema.

**Vistas**
- Primero las que tienen más colores fijos: `/profile` (reescritura), detalle de reclamo institucional, `ReclamoTimeline`, comunicados, solicitudes, usuarios, auth.
- **Mapas**: filtro CSS sobre los tiles (gratis, altera los colores del mapa base) o un proveedor de tiles oscuros (se ve mejor, suma dependencia externa). Pendiente de decisión.
- **Quedan claros a propósito**: la vista previa del PDF de informes (representa una hoja impresa) y los botones de inicio de sesión con Google y Facebook (colores de terceros).
- **Landing y auth**: pendiente decidir si participan del tema.

**Verificación**
- Test del `ThemeToggle` (clase en `<html>` y persistencia).
- Test automático de contraste que recorra los pares de tokens en ambos temas.
- Revisión manual en 375, 768 y 1280px con Claro, Oscuro y Sistema; recarga dura sin parpadeo.

## Esfuerzo

El modo oscuro no es un proyecto aparte: si la migración se hace con tokens semánticos, el oscuro es un bloque de unas 40 variables más un interruptor. Lo que hoy lo encarece son los `dark:` escritos a mano y los colores fijos, y la migración los elimina igual.
