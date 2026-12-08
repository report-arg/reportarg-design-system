# Badge

Etiqueta no interactiva de una o dos palabras: roles, tipo de contenido, estado de cuenta o comunicado. Para el estado de un reclamo usar `ReclamoStatusBadge`.

## Variantes
`neutral`, `primary`, `info`, `success`, `warning`, `danger`. Cada una usa su terna `*-subtle` / texto / `*-border`, con ≥4.8:1 en claro y ≥7.9:1 en oscuro.

## Reglas
- Peso 500, tamaño 13px (sm: 12px). Nunca 9, 10 u 11px.
- Siempre píldora (`radius-full`).
- `dot` acompaña al texto; el color nunca es la única señal.
- No usar paleta cruda (`bg-rose-50 dark:bg-rose-950/60…`): con tokens el mismo badge funciona en ambos temas sin `dark:`.
