# math: kerge LaTeX-i teisendamine loomulikuks MathML-iks ja vajaduse järgi fontide laadimine

Nullsõltuvustega, puhtalt JS-is rakendatud LaTeX-i matemaatiliste valemite analüüsija ja loomuliku MathML-i kompileerija, millel on sisseehitatud isehostitud Latin Modern Math WOFF2-font ning vajaduse järgi sisestamise tööriist.

## Kasutamine

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Kliendipoolselt vajaduse järgi @font-face ja tüübistamise stiilide lisamine
mathFontEnsure()

// Staatilise saidi genereerimisel (SSG) lisatakse päisemärgendid ainult valemitega lehtedele
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Omadused

- Lexikaalne ja AST-i kompileerimine annab tulemuseks loomuliku `<math>`, `semantics` ning `<annotation encoding="application/x-tex">`
- Tugitab ülal- ja allindekseid, murdeid, juuri, maatrikseid, `cases`-i, `align`-i, kreeka tähti ning diferentsiaal- ja integraalarvutuse operaatoreid
- Isehostitud `font/math.woff2` (Latin Modern Math), mis koos `ui/markdown`-iga laaditakse vajaduse järgi dünaamiliselt; valemitevabadel lehtedel puuduvad fontide ja skriptide lisakulud
