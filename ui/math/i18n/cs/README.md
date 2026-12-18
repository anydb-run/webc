# math: lehký převod LaTeXu do nativního MathML a dynamické načítání fontů na vyžádání

Kompilátor pro analýzu matematických vzorců v LaTeXu a jejich převod do nativního MathML, implementovaný čistě v JS bez závislostí. Obsahuje samo-hostovaný font Latin Modern Math ve formátu WOFF2 a nástroj pro dynamické vkládání na vyžádání.

## Použití

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Na straně klienta na vyžádání vložit @font-face a sazerní styly
mathFontEnsure()

// Při generování statických webů (SSG) vložit tagy do hlavičky pouze na stránkách obsahujících vzorce
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Vlastnosti

- Lexikální analýza a kompilace AST generují nativní prvky `<math>`, `semantics` a `<annotation encoding="application/x-tex">`
- Podpora horních a dolních indexů, zlomků, odmocnin, matic, `cases`, `align`, řeckých písmen a operátorů matematické analýzy
- Samo-hostovaný `font/math.woff2` (Latin Modern Math) se ve spojení s `ui/markdown` dynamicky načítá na vyžádání; stránky bez vzorců mají nulovou zátěž fontů i skriptů
