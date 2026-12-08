# KpiCard

Indicador numérico. Reemplaza seis implementaciones distintas (`informes/KpiCard`, `DashboardKpis`, `ReclamoStatsCards`, `CategoriaStatsCards`, `CiudadStatsCards`, `InstitucionStatsCards`); los `*StatsCards` pasan a ser composiciones de este componente.

## Anatomía
Eyebrow `text-micro` en mayúsculas → valor `text-kpi` (28px/800, `tabular-nums`) → helper `text-caption`. Ícono opcional en un cuadro de 32px con el tono.

## Variantes
- `tone`: `primary`, `success`, `warning`, `danger` (solo tiñe el ícono; el número queda en `fg`).
- `selectable` / `onSelect`: se renderiza como `<button aria-pressed>`, accesible por teclado (hoy son `<div onClick>`).
- `href`: link a la vista filtrada.
- `loading`: skeleton del tamaño del número, no un spinner dentro del valor.

## Reglas
- Peso 800 solo en el valor. Nunca `font-black` (Manrope está cargada hasta 800).
- Un error de API se muestra con `Alert`, nunca como 0.
