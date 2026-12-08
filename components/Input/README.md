# Input

Campo de texto con label visible, ayuda antes del error y error que explica cómo resolverlo. Reemplaza los 22 `<input>` y 4 `<textarea>` nativos y las clases `.inst-form-input`.

## Anatomía
Label (`text-label`, 14px/600) → control (40px, `radius-control`, borde `border-input` 3.47:1) → helper (`text-caption`, `fg-muted`) o error (`danger`).

## Estados
- **foco**: borde `focus-ring` + halo `primary-subtle` de 3px.
- **error**: `aria-invalid="true"`, borde `danger`, mensaje con `aria-describedby`.
- **deshabilitado**: fondo `surface-sunken`, texto `fg-disabled`.

## Reglas
- En mobile (< 640px) el texto sube a 16px para evitar el zoom automático de iOS.
- Placeholder con el token `placeholder`, nunca con `!important` global.
- Conservar lo escrito si el envío falla.
