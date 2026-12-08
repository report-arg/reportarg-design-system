# ThemeToggle

Selector Claro / Oscuro / Sistema. Componente nuevo: hoy no existe ningún interruptor y `forcedTheme="light"` anula `next-themes`.

## Reglas
- `role="radiogroup"` con tres `role="radio"`; íconos Lucide `Sun`, `Moon`, `Monitor` siempre acompañados de texto.
- En la app usa `useTheme()` de `next-themes`; hasta que el componente monta muestra un placeholder del mismo tamaño (el tema es `undefined` en el servidor).
- Vive dentro del menú de perfil del navbar (los tres roles) y en `/profile`.
- Persistencia en `localStorage` (`reportarg-theme`); `next-themes` ya aplica `color-scheme`.
