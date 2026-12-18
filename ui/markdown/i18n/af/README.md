# Markdown nulreguliere-toestandsmasjien-ontleder

'n Suiwer JS-toestandsmasjien-ondersteunde CommonMark / GFM / Frontmatter / Math Markdown-ontleder en HTML-kompilator; die kernontledingskode bevat nul reguliere uitdrukkings, 'n ingeboude isomorfe HTML-veiligheidsfilter en dinamiese laai van `ui/math` vir formule-rendering.

## Gebruik

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Asynchrone rendering: laai slegs dinamies ui/math en WOFF2-lettertipes wanneer wiskundige formules bespeur word
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Sinchrone ontleeding en rendering
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Kenmerke

- 'n Nulreguliere, suiwer karaktergebaseerde toestandsmasjien; versoenbaar met blaaier, Node en Bun
- Ondersteun Frontmatter (ken slegs `tag`, `date`, `author` en `publish` aan; almal kan weggelaat word; `tag: #a #b` of lysformaat, bladsye met `publish: false` word tydens bou direk oorgeslaan, en slegs die eerste H1 word as die titel geneem), GFM-tabelle, taakmerkies, GitHub Alert-sitaatblokke en titelanker-TOC
- Ingeboude isomorfe toestandsmasjien-XSS-filter (keer `javascript:`, `vbscript:`, nie-beeld `data:`-skemas en gevaarlike tags/gebeurtenisse af)
- Maak outomaties onderskei tussen pryse soos `$100` en inline-formules soos `$E=mc^2$` / `$$...$$`, en laai `../math/_.js` dinamies wanneer nodig
