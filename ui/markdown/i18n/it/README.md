# Parser Markdown a stati senza espressioni regolari

Parser e compilatore HTML per CommonMark / GFM / Frontmatter / Math Markdown implementati con una macchina a stati in JS puro. Il codice di parsing principale non contiene espressioni regolari, integra un filtro di sicurezza HTML isomorfo e importa dinamicamente `ui/math` per il rendering delle formule quando necessario.

## Utilizzo

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Rendering asincrono: carica dinamicamente ui/math e i font WOFF2 solo quando vengono rilevate formule matematiche
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Parsing e rendering sincroni
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Caratteristiche

- Macchina a stati basata su caratteri senza espressioni regolari, compatibile con browser, Node e Bun
- Supporto per Frontmatter (riconosce solo `tag`, `date`, `author` e `publish`, tutti opzionali; per `tag: #a #b` o in formato elenco, le pagine con `publish: false` vengono saltate durante la build; per il titolo viene preso solo il primo H1), tabelle GFM, checkbox per task, blocchi di citazione GitHub Alert e TOC con ancoraggi ai titoli.
- Filtro XSS isomorfo integrato tramite macchina a stati (intercetta `javascript:`, `vbscript:`, `data:` non relativi a immagini e tag/eventi pericolosi)
- Distingue automaticamente tra prezzi come `$100` e formule inline come `$E=mc^2$` / `$$...$$`, importando dinamicamente `../math/_.js` quando necessario
