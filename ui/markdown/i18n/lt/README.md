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
- Palaikomas Frontmatter (atkuriama tik `tag`, `date`, `author` ir `publish` – visus galima praleisti; `tag: #a #b` arba sąrašo formatas, o puslapiai su `publish: false` kūrimo metu tiesiog praleidžiami, pavadinimui parenkamas tik pirmasis H1), GFM lenteles, užduočių žymimojo langelio langelius, GitHub Alert citatų blokus ir antraščių inkarų turinį (TOC)
- Integruotas izomorfus būsenų mašinos XSS filtras (blokuoja `javascript:`, `vbscript:`, ne paveikslėlių `data:` bei pavojingas žymas/įvykius)
- Automatiškai atskiria kainą `$100` nuo eilutinės formulės `$E=mc^2$` / `$$...$$`, prireikus dinamiškai importuoja `../math/_.js`
