# Avatar

Foto o iniciales de una persona o institución. Base única para `UsuarioAvatar`, `InstitucionAvatar` y `.home-avatar`, que quedan como wrappers finos.

## Reglas
- Tamaños 32 / 40 / 56px. Personas: círculo; instituciones: `radius-control`.
- Iniciales en `primary-fg` sobre `primary-subtle` (≥5:1 en ambos temas).
- `role="img"` + `aria-label` con el nombre; la imagen interna lleva `alt=""`.
- Los nombres de la muestra son ilustrativos.
