# Parseri Markdown me makinë gjendjeshme pa shprehje rregullore

Parser dhe kompilator HTML për CommonMark / GFM / Frontmatter / Math Markdown, i implementuar me makinë gjendjeshme të pastër JS, kodi kryesor i analizimit pa asnjë shprehje rregullore, me filtrim të integruar sigurie HTML të izomorfik dhe import dinamik të `ui/math` për renderim formulash sipas nevojës.

## Përdorimi

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Renderim asinkron: ui/math dhe fontet WOFF2 ngarkohen dinamikisht vetëm kur zbulohen formula matematike
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Analizim dhe renderim sinkron
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Karakteristikat

- Makinë gjendjeshme pa shprehje rregullore, bazuar vetëm në karaktere, me përputhshmëri për shfletues, Node dhe Bun
- Mbështet Frontmatter (identifikon vetëm `tag`, `date`, `author`, `publish`; të gjitha mund të lënë jashtë; `tag: #a #b` ose shkrimi me lista, faqet me `publish: false` anashkalohen direkt gjatë ndërtimit, titulli merr vetëm H1-në e parë), tabela GFM, kuti kontrolli për detyra, blloqe citimi GitHub Alert, TOC me ankorime për titujt
- Filtrim XSS me makinë gjendjeshme të integruar të izomorfik (bllokon `javascript:`, `vbscript:`, `data:` jo-imazhe dhe etiketa/ngjarje të rrezikshme)
- Ndonat me automatikisht çmimin `$100` nga formulat brenda tekstit `$E=mc^2$` / `$$...$$`, duke importuar dinamikisht `../math/_.js` sipas nevojës
