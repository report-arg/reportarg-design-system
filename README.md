# ReportARG — Design System

Propuesta de design system para el frontend de ReportARG: tokens de color (tema claro y oscuro), escala tipográfica, espaciado y forma, componentes con vista previa en vivo, logos, y la auditoría y hoja de ruta que la fundamentan.

**Ver el sitio:** https://report-arg.github.io/reportarg-design-system/

> Es una propuesta para revisar en equipo: todavía no está aplicada en el frontend. Los datos de los ejemplos son muestras ilustrativas.

## Estructura

| Ruta | Contenido |
|---|---|
| `tokens.json` | Fuente de verdad de los tokens (colores por tema, tipografía, espaciado, radios, sombras, alturas, capas, duraciones). |
| `assets/tokens.css` | Generado desde `tokens.json`. No se edita a mano. |
| `components/bundle.js`, `bundle.css`, `index.d.ts` | Implementación de referencia de las primitivas (React 18, sin build) y sus tipos. |
| `components/<Componente>/README.md` | Guía de uso de cada componente. |
| `assets/previews.js` | Vistas previas que muestra el sitio. |
| `content/*.md` | Inicio, auditoría, modo oscuro, hoja de ruta y decisiones. |
| `logos/` | Logos oficiales copiados del frontend. |
| `index.html`, `assets/app.js`, `assets/site.css` | El sitio de documentación. |

## Cambiar un token

1. Editá `tokens.json`.
2. Regenerá el CSS:

   ```bash
   python3 scripts/build-tokens.py
   ```

3. Revisá el sitio en local y subí los cambios.

## Ver en local

El sitio carga archivos con `fetch`, así que necesita un servidor (abrir `index.html` con doble click no alcanza):

```bash
python3 -m http.server 8000
```

Y abrí http://localhost:8000.

## Opinar sobre la propuesta

Las decisiones abiertas están en la sección **Decisiones** del sitio. Para opinar, abrí un issue con el número de la decisión.
