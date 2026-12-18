# Markdown — nulles regulāro izteikumu stāvokļu automāta Markdown parsētājs

CommonMark / GFM / Frontmatter / Math Markdown parsētājs un HTML kompilators, kas reālisēts ar tīru JS stāvokļu automātu; pamatā parsēšanas kodā nav regulāro izteikumu, iebūvēta izomorfiska HTML drošības filtrēšana un pēc vajadzības notiek dinamisks moduļa `ui/math` importēšana formulu renderēšanai.

## Lietošana

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Asinhrona renderēšana: modulis ui/math un WOFF2 fonti tiek dinamiski ielādēti tikai tad, ja tiek atpazītas matemātiskas formulas
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Sinhrona parsēšana un renderēšana
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Iespējas

- Nulles regulāro izteikumu tīrs simbolu stāvokļu automāts, kas saderīgs ar pārlūkprogrammām, Node un Bun
- Atbalsta Frontmatter (atpazīst tikai `tag`, `date`, `author` un `publish` — visus var izlaist; `tag: #a #b` vai saraksta formāts; lapas ar `publish: false` kompilēšanas laikā tiek pilnībā izlaistas; kā virsraksts tiek ņemts tikai pirmais H1), GFM tabulas, uzdevumu izvēles rūtiņas, GitHub Alert citējuma bloki un virsrakstu enkuri TOC.
- Iebūvēts izomorfiska stāvokļu automāta XSS filtrs (bloķē `javascript:`, `vbscript:`, neattēlu `data:` un bīstamus tagus/notikumus)
- Automātiski atšķir cenu `$100` no rindas formulas `$E=mc^2$` / `$$...$$` un pēc vajadzības dinamiski importē `../math/_.js`
