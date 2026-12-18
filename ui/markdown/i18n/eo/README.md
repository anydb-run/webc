# markdown nulregula staŝmaŝina Markdown-analilo

Per pura JS-staŝmaŝino realigitaj CommonMark / GFM / Frontmatter / Math Markdown-analilo kaj HTML-kompililo; la kerna analokodo sen ajna regula esprimo, kun enkonstruita izomorfia sekura HTML-filtrilo kaj laŭbeza dinamika enportado de `ui/math` por rendersi formulojn.

## Uzo

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Asinkrona rendersiĝo: dinamike ŝarĝas ui/math kaj WOFF2-tiparojn nur kiam matematikaj formuloj estas detektitaj
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Sinkrona analizo kaj rendersiĝo
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Trajtoj

- Nulregula, pura signostara staŝmaŝino, kongrua kun retumiloj, Node kaj Bun
- Subtenas Frontmatter (rekonas nur `tag`, `date`, `author` kaj `publish`; ĉiuj povas esti preterlasitaj; `tag: #a #b` aŭ listforma skribo; paĝoj kun `publish: false` estas rekte preterlasitaj dum konstruado; la titolo prenas nur la unuan H1), GFM-tabulojn, taskajn kontrolkukojn, GitHub Alert-citblokojn kaj TOC-on de titolaj ankroj.
- Enkonstruita izomorfia staŝmaŝina XSS-filtrilo (interceptas `javascript:`, `vbscript:`, nebildajn `data:` kaj danĝerajn etikedojn/eventojn)
- Aŭtomate distingas prezon `$100` de enliniaj formuloj `$E=mc^2$` / `$$...$$`, kaj laŭbezone dinamike enportas `../math/_.js`
