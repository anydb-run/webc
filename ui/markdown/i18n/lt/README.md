# „Markdown" nulinių reguliariųjų išraiškų būsenų mašinos „Markdown" analizatorius

Grynai JS būsenų mašinos pagrindu sukurtas CommonMark / GFM / Frontmatter / Math „Markdown" analizatorius ir HTML kompiliatorius. Pagrindinis analizavimo kodas nenaudoja reguliariųjų išraiškų, turi integruotą izomorfinį HTML saugos filtrą ir prireikus dinamiškai importuoja `ui/math` formulių atvaizdavimui.

## Naudojimas

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Asinchroninis atvaizdavimas: „ui/math" ir WOFF2 šriftai dinamiškai įkeliami tik aptikus matematinių formulių
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Sinchroninis analizavimas ir atvaizdavimas
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Savybės

- Nulinės reguliariųjų išraiškų, tik simboliu grindžiama būsenų mašina, suderinama su naršyklėmis, Node ir Bun
- Palaiko Frontmatter, GFM lenteles, užduočių patikrinimo langelius, „GitHub Alert" citatų blokus, antraščių inkarus ir TOC
- Integruotas izomorfus būsenų mašinos XSS filtras (blokuoja `javascript:`, `vbscript:`, ne paveikslėlių `data:` bei pavojingas žymas/įvykius)
- Automatiškai atskiria kainą `$100` nuo eilutinės formulės `$E=mc^2$` / `$$...$$`, prireikus dinamiškai importuoja `../math/_.js`
