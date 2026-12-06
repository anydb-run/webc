# math Conversión ligera de LaTeX a MathML nativo y carga de fuentes bajo demanda

Compilador de fórmulas matemáticas LaTeX y MathML nativo, implementado en JS puro y sin dependencias; incluye fuente WOFF2 de Latin Modern Math autoalojada y herramientas de inyección bajo demanda.

## Uso

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Inyección bajo demanda de @font-face y estilos tipográficos en el cliente
mathFontEnsure()

// En la generación de sitios estáticos (SSG) solo se inyectan etiquetas de cabecera en páginas con fórmulas
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Características

- La compilación léxica y del AST produce `<math>` nativo, `semantics` y `<annotation encoding="application/x-tex">`
- Admite superíndices y subíndices, fracciones, radicales, matrices, `cases`, `align`, letras griegas y operadores de cálculo
- Fuente autoalojada `font/math.woff2` (Latin Modern Math) con carga dinámica bajo demanda vía `ui/markdown`; las páginas sin fórmulas no incurren en ninguna sobrecarga de fuentes ni scripts
