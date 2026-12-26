# math Conversión ligera de LaTeX a MathML nativo y carga de fuentes bajo demanda

Compila fórmulas LaTeX a MathML nativo usando únicamente JS. Comparte con [Markdown](../../../markdown/i18n/zh/README.md) la lógica de escaneo de caracteres, emparejamiento de paréntesis y escape de [scan](../../../scan/i18n/zh/README.md), sin dependencias de análisis de terceros.

## Puntos clave de integración

La llamada mínima `mathml(tex)` devuelve la cadena HTML de la fórmula en línea. Para que ocupe una línea completa, pasa `true` como segundo parámetro. En el navegador, usa `mathFontEnsure(url)` para cargar la fuente; en páginas estáticas, usa `mathHeadHtml(url)` para generar el contenido del encabezado.

## Uso

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// En la generación de sitios estáticos (SSG), las etiquetas del encabezado solo se inyectan en páginas con fórmulas según la configuración `site.nt.math.font`
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Características

- Analiza y genera cada expresión de nivel superior, conservando el código fuente de la fórmula dentro de `<annotation encoding="application/x-tex">`
- Admite superíndices y subíndices, fracciones, radicales, matrices, `cases`, `align`, letras griegas y operadores de cálculo
- Al importar el módulo, se carga dinámicamente `18s@0.2.26/m.css`. El sitio puede sobrescribir esta configuración mediante `math.font` en `site.nt`; las páginas sin fórmulas no generan carga adicional de fuentes ni scripts.

## Parámetros y exportaciones

- La exportación predeterminada `mathml(tex, block = false)`: `tex` es el código fuente LaTeX y, si `block` es verdadero, se añade `display="block"`. Devuelve una cadena con el MathML nativo.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: inyecta en el documento la hoja de estilos de la fuente y las reglas básicas de composición. Si falta `doc`, devuelve `false`. La primera inyección devuelve `true`; si ya existe o hay una hoja de estilos con el mismo contenido, devuelve `false`. Al pasar un `css_url` diferente, se actualiza la dirección del enlace existente.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: genera las cadenas `<link data-webc-math>` y `<style data-webc-math>` en línea para el encabezado de páginas estáticas.
- Se exportan las constantes `MATH_CSS`, `MATH_CSS_URL` y `MATH_FONT_FAMILY`, que proporcionan, respectivamente, las reglas básicas de composición, la dirección predeterminada de la fuente y el nombre de la familia tipográfica `m`.
