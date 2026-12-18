# Parser Markdown cu mașină de stări, fără expresii regulate

Parser CommonMark / GFM / Frontmatter / Math Markdown și compilator HTML, implementat printr-o mașină de stări pur JS. Codul de parsare principal nu folosește nicio expresie regulată, integrează un filtru de securitate HTML izomorf și importă dinamic, la nevoie, modulul `ui/math` pentru randarea ecuațiilor.

## Utilizare

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Randare asincronă: ui/math și fonturile WOFF2 se încarcă dinamic doar la detectarea ecuațiilor matematice
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Parsare și randare sincronă
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Caracteristici

- Mașină de stări pur, bazată pe caractere, fără expresii regulate, compatibilă cu browsere, Node și Bun
- Suportă Frontmatter (se recunosc doar `tag`, `date`, `author`, `publish`, toate putând fi omise; `tag: #a #b` sau formă de listă, paginile cu `publish: false` sunt omise direct la generare, titlul preia doar primul H1), tabele GFM, căsuțe de bifat pentru sarcini, blocuri de citare GitHub Alert, TOC cu ancore pentru titluri
- Filtru XSS izomorf integrat, bazat pe mașină de stări (interceptează `javascript:`, `vbscript:`, `data:` care nu sunt imagini și tag-uri/evenimente periculoase)
- Distinge automat între prețuri precum `$100` și ecuații inline precum `$E=mc^2$` / `$$...$$`, importând dinamic, la nevoie, `../math/_.js`
