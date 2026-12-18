# Markdown-parser: reguliere-vrije toestandsmachine

Een in pure JS geïmplementeerde toestandsmachine voor het parsen van CommonMark / GFM / Frontmatter / Math Markdown en het compileren naar HTML. De kern van de parser bevat geen enkele reguliere expressie, heeft een ingebouwde isomorfe HTML-beveiligingsfilter en importeert dynamisch `ui/math` om formules te renderen wanneer dat nodig is.

## Gebruik

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Asynchrone rendering: laadt dynamisch ui/math en WOFF2-lettertypen pas wanneer er wiskundige formules worden gedetecteerd
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Synchrone parsing en rendering
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Kenmerken

- Een reguliere-vrije, puur op tekens werkende toestandsmachine, compatibel met browsers, Node en Bun
- Ondersteuning voor Frontmatter (alleen `tag`, `date`, `author` en `publish` worden herkend; alle velden zijn optioneel; `tag: #a #b` of lijstnotatie; pagina's met `publish: false` worden tijdens het bouwen overgeslagen; alleen de eerste H1 wordt als titel gebruikt), GFM-tabellen, taakvinkvakjes, GitHub Alert-citaatblokken en TOC's met ankers voor koppen
- Ingebouwde isomorfe XSS-filtering via toestandsmachine (blokkeert `javascript:`, `vbscript:`, niet-afbeelding `data:`-URI's en gevaarlijke tags/events)
- Maakt automatisch onderscheid tussen prijzen als `$100` en inline formules als `$E=mc^2$` / `$$...$$`, en importeert dynamisch `../math/_.js` wanneer dat nodig is
