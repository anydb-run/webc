# Markdown: erregularrik gabeko egoera-makinazko analisatzailea

JS hutsezko egoera-makina bidez CommonMark / GFM / Frontmatter / Math Markdown formatuak aztertu eta HTML bihurtzen dituen konpilatzailea; funtsezko analisi-kodeak ez du erregularrik erabiltzen, HTMLaren filtratze seguru homogeneoa barne hartzen du, eta behar denean `ui/math` dinamikoki inportatzen du formulak errendatzeko.

## Erabilera

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Errendatze asinkronoa: formula matematikoak detektatzean bakarrik kargatzen ditu dinamikoki ui/math eta WOFF2 letra-tipoa
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Azterketa eta errendatze sinkronoa
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Ezaugarriak

- Erregularrik gabeko karaktere-bidezko egoera-makina; nabigatzaileekin, Node-rekin eta Bun-rekin bateragarria
- Frontmatter, GFM taulak, egiteko-arkuak, GitHub Alert erreferentzia-blokeak eta izenburuen TOC estekak onartzen ditu
- Barneko egoera-makina homogeneoak XSS filtratzea egiten du (`javascript:`, `vbscript:`, irudiak ez diren `data:`, eta etiketa/ekitaldi arriskutsuak blokeatuz)
- Autonomikoki bereizten ditu `$100` prezioak eta `$E=mc^2$` / `$$...$$` formula linealekoak; behar denean, `../math/_.js` dinamikoki inportatzen du
