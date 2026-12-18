# math – lengvas LaTeX konvertavimas į natyvią MathML ir šriftų įkėlimas pagal poreikį

Be priklausomybių, grynuoju JS įgyvendintas LaTeX matematinių formulių analizatorius ir natyvios MathML kompiliatorius, su integruotu savarankiškai talpinamu „Latin Modern Math" WOFF2 šriftu bei šriftų įterpimo pagal poreikį įrankiu.

## Naudojimas

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Kliento pusėje pagal poreikį įterpiami @font-face ir tipografijos stiliai
mathFontEnsure()

// Statinių svetainių generavimas (SSG) – antraštės žymos įterpiamos tik puslapiuose, kuriuose yra formulių
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Savybės

- Leksinis analizavimas ir AST kompiliavimas generuoja natyvius `<math>`, `semantics` bei `<annotation encoding="application/x-tex">` elementus
- Palaikomi viršutiniai ir apatiniai indeksai, trupmenos, šaknys, matricos, `cases`, `align`, graikiškos raidės bei analizės operatoriai
- Savarankiškai talpinamas `font/math.woff2` („Latin Modern Math"), kartu su `ui/markdown` dinamiškai įkeliamas pagal poreikį; puslapiuose be formulių – jokių šriftų ar skriptų sąnaudų
