# AppShell

Shell único para ciudadano, institución y administración: sidebar de 256px en `nav-bg` (contexto de marca oscuro en ambos temas), contenido con `max-w` de 1280px y padding 16/24/32px. Reemplaza `AppShell` (CSS `.home-*`, 240px, `max-w-6xl`) + `AdminShell` (256px, `max-w-7xl`) y unifica `AppNavbar`/`AdminNavbar`.

## Reglas
- La navegación de cada rol se define en el `layout.js` del rol: sin flags por rol dentro del shell.
- Item activo: `aria-current="page"`, `nav-active-fg` + fondo `nav-hover` + peso 600.
- En mobile el sidebar pasa a `Drawer` (foco atrapado, Escape) y aparece el bottom nav.
- En tema oscuro el sidebar se separa del fondo con `border`.
