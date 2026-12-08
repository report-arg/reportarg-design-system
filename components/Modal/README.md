# Modal / ConfirmModal

Vista del diálogo de confirmación con la nueva elevación. Reemplaza los 4 modales inline con `fixed inset-0` (`institucion/comunicados` ×2, `ComunicadoFeedCard`, `InformePdfPreviewModal`).

## Anatomía
Overlay `overlay` → panel `surface-raised` + `shadow-floating` + `radius-panel` (20px), padding 24px. Ícono del tono, título `text-heading` (18px/700), descripción `fg-secondary`, acciones a la derecha (en mobile ocupan el ancho y la primaria queda arriba).

## Reglas
- `z-overlay` (50) y `z-modal` (60): se terminan los `z-[10000]`.
- Escape, click en el fondo, foco atrapado y bloqueo de scroll (ya existen en `ConfirmModal`).
- Entrada con `duration-panel` (240ms) y sin animación con `prefers-reduced-motion`.
- La vista previa muestra el panel sin portal para poder verlo dentro de esta página.
