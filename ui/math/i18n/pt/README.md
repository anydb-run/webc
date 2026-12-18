# math: conversão leve de LaTeX para MathML nativo e carregamento sob demanda de fontes

Compilador de fórmulas matemáticas LaTeX para MathML nativo, em JS puro e sem dependências, com fonte Latin Modern Math WOFF2 auto-hospedada e ferramenta de injeção sob demanda integradas.

## Uso

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Injeção no cliente de @font-face e estilos de composição sob demanda
mathFontEnsure()

// Em geração de sites estáticos (SSG), a injeção de tags no cabeçalho ocorre apenas em páginas com fórmulas
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Recursos

- Compilação léxica e de AST que gera `<math>`, `semantics` e `<annotation encoding="application/x-tex">` nativos
- Suporte a sobrescritos e subscritos, frações, raízes, matrizes, `cases`, `align`, letras gregas e operadores de cálculo
- Fonte auto-hospedada em `font/math.woff2` (Latin Modern Math), carregada dinamicamente sob demanda junto com `ui/markdown`; páginas sem fórmulas não geram sobrecarga de fontes ou scripts
