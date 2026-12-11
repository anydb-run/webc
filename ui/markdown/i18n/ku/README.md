# Analîzkerek Markdown a rewşemaşîna sifir-regex

Analîzkerek CommonMark / GFM / Frontmatter / Math Markdown û kompîlerek HTML-ê ku bi rewşemaşîna saf JS tê pêkanîn; di koda bingehîn a analîzê de sifir regex e, parzûna ewlehiya HTML-ê ya îzomorffîk di hundir de heye û li gorî pêdiviyê `ui/math` bi awayekî dînamîk tê importkirin da ku formûlan nîşan bide.

## Bikaranîn

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Nîşandana asînkron: tenê dema formûlên matematîkî tên dîtin, ui/math û tîpên WOFF2 bi awayekî dînamîk tên barkirin
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Analîz û nîşandana senkron
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Taybetmendî

- Rewşemaşîna karakterên saf bê regex, li gerokan, Node û Bun re lihevhatî
- Piştgirî ji Frontmatter, tabloyên GFM, qûtikên hilbijartinê yên erkan, bloka referansê ya GitHub Alert û TOC-ya ankora sernav re
- Parzûna XSS-ê ya rewşemaşîna îzomorffîk a hundirîn (astengkirina `javascript:`, `vbscript:`, `data:`-yên ne-wêne û etîket/çîroksaziyan xeternak)
- Bi xweber di navbera bihayê `$100` û formûlên navxetî `$E=mc^2$` / `$$...$$` de cudahiyê dike û li gorî pêdiviyê `../math/_.js` bi awayekî dînamîk import dike
