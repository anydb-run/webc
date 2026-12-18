# math conversión lixeira de LaTeX a MathML nativo e carga de fontes sob demanda

Analizador de fórmulas matemáticas LaTeX e compilador de MathML nativo, implementado en JS puro e sen dependencias, con fontes Latin Modern Math WOFF2 autoalojadas e ferramentas de inxección sob demanda integradas.

## Uso

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Inxección sob demanda no cliente de @font-face e estilos de composición
mathFontEnsure()

// Na xeración de sitios estáticos (SSG), as etiquetas só se inxectan no cabeceiro das páxinas que conteñen fórmulas
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Características

- A compilación léxica e de AST xera saída nativa con `<math>`, `semantics` e `<annotation encoding="application/x-tex">`
- Compatibilidade con sobrescritos e subíndices, fraccións, raíces, matrices, `cases`, `align`, letras gregas e operadores de cálculo
- `font/math.woff2` autoalojada (Latin Modern Math), cargada dinamicamente sob demanda xunto con `ui/markdown`; as páxinas sen fórmulas non teñen carga de fontes nin de scripts
