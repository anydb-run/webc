# math conversión lixeira de LaTeX a MathML nativo e carga de fontes sob demanda

Compila fórmulas LaTeX en MathML nativo con JS puro. Comparte con [Markdown](../../../markdown/i18n/zh/README.md) a lóxica de escaneo de caracteres, emparellamento de parénteses e escape de [scan](../../../scan/i18n/zh/README.md), sen dependencias de terceiros para a análise.

## Puntos clave da integración

A chamada mínima `mathml(tex)` devolve unha cadea HTML da fórmula en liña. Para ocupar unha liña completa, pásase `true` como segundo parámetro. No navegador, pode usarse `mathFontEnsure(url)` para cargar a fonte; nas páxinas estáticas, úsase `mathHeadHtml(url)` para xerar o contido do cabeceiro.

## Uso

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Na xeración de sitios estáticos (SSG), só se inxectan as etiquetas do cabeceiro nas páxinas con fórmulas, segundo a configuración site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Características

- Analiza e emite as expresións de nivel superior unha a unha, preservando o código fonte da fórmula dentro de `<annotation encoding="application/x-tex">`
- Compatibilidade con sobrescritos e subíndices, fraccións, raíces, matrices, `cases`, `align`, letras gregas e operadores de cálculo
- Ao importar o módulo, cargase de forma automática e dinámica `18s@0.2.26/m.css`. O sitio pode sobrescribir a configuración a través de `math.font` en `site.nt`; as páxinas sen fórmulas non teñen ningunha carga adicional de fontes nin de scripts

## Parámetros e exportacións

- A exportación predeterminada é `mathml(tex, block = false)`: `tex` é o código fonte LaTeX e, se `block` é verdadeiro, se engade `display="block"`; devólvese unha cadea MathML nativa.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: inxecta no documento a folla de estilos da fonte e as regras básicas de composición; se falta `doc`, devolve `false`. A primeira inxección devolve `true`; se xa existe ou hai unha folla de estilos con ese mesmo contido, devolve `false`. Se se pasa un `css_url` diferente, actualízase a dirección da ligazón existente.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: xera as cadeas `<link data-webc-math>` e `<style data-webc-math>` en liña para o cabeceiro das páxinas estáticas.
- Exportan as constantes `MATH_CSS`, `MATH_CSS_URL` e `MATH_FONT_FAMILY`, que, respectivamente, proporcionan as regras básicas de composición, a dirección predeterminada da fonte e o nome da familia tipográfica `m`.
