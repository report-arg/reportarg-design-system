# Alert

Mensaje dentro de la página que explica una situación. Reemplaza `AuthErrorAlert`, `DashboardAttentionBanner` y las alertas con `bg-rose-50 border-rose-200` sueltas.

## Tonos
`info`, `success`, `warning`, `danger`; ícono + título + texto, cada uno con su terna de tokens (≥4.8:1 en claro).

## Reglas
- `danger` usa `role="alert"`; el resto `role="status"`.
- El texto dice qué pasó y cómo seguir; el color nunca es la única señal (siempre hay ícono y título).
- Para confirmar una acción sin interrumpir, usar un toast (sonner configurado con estos tokens).
