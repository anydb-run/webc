# math: conversão leve de LaTeX para MathML nativo e carregamento sob demanda de fontes

Compila fórmulas LaTeX em MathML nativo usando apenas JS puro. Compartilha com o [Markdown](../../../markdown/i18n/zh/README.md) a lógica de varredura de caracteres, correspondência de parênteses e escape do [scan](../../../scan/i18n/zh/README.md), sem dependências de terceiros para análise.

## Pontos de integração

A chamada mínima `mathml(tex)` retorna a string HTML da fórmula inline. Para ocupar uma linha exclusiva, passe `true` como segundo argumento. No navegador, use `mathFontEnsure(url)` para carregar a fonte; em páginas estáticas, use `mathHeadHtml(url)` para gerar o conteúdo do cabeçalho.

## Uso

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Em sites estáticos (SSG), as tags do cabeçalho são injetadas apenas em páginas com fórmulas, conforme a configuração `site.nt math.font`
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Recursos

- Analisa e emite cada expressão de nível superior individualmente, preservando o código-fonte da fórmula dentro de `<annotation encoding="application/x-tex">`
- Suporte a sobrescritos e subscritos, frações, raízes, matrizes, `cases`, `align`, letras gregas e operadores de cálculo
- Ao importar o módulo, `18s@0.2.26/m.css` é carregado dinamicamente de forma automática; o site pode sobrescrever a configuração por meio de `math.font` em `site.nt`. Páginas sem fórmulas não geram qualquer sobrecarga de fontes ou scripts.

## Parâmetros e exportações

- A exportação padrão é `mathml(tex, block = false)`: `tex` é o código-fonte LaTeX; quando `block` é verdadeiro, adiciona `display="block"`. Retorna a string MathML nativa.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: injeta no documento a folha de estilo da fonte e as regras básicas de formatação. Se `doc` não for fornecido, retorna `false`. A primeira injeção retorna `true`; se já existir ou se a folha de estilo já contiver o mesmo conteúdo, retorna `false`. Passar um `css_url` diferente atualiza o endereço do link existente.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: gera as strings `<link data-webc-math>` e `<style data-webc-math>` inline para uso no cabeçalho de páginas estáticas.
- Exporta as constantes `MATH_CSS`, `MATH_CSS_URL` e `MATH_FONT_FAMILY`, que fornecem respectivamente as regras básicas de formatação, o endereço padrão da fonte e o nome da família tipográfica `m`.
