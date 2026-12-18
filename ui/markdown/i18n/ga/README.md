# Markdown: meaisín staid gan rialtáin – breithníomhóir Markdown

Breithníomhóir CommonMark / GFM / Frontmatter / Math Markdown agus compordóir HTML, curtha i gcrích le meaisín staid JS glan; gan aon rialtán sa chód breithnithe coimpléid, scagaire sábháilteachta HTML iseamorfach ionsuite, agus `ui/math` á thabhairt isteach go dinimiciúil de réir mar is gá chun cothromóidí a léiriú.

## Úsáid

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Léiriú asioncronach: ní lódáiltear ui/math ná clónna WOFF2 go dinimiciúil ach amháin nuair a aimsítear cothromóidí matamaitice
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Breithniú agus léiriú sioncronach
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Gnéithe

- Meaisín staid carachtair glan gan rialtáin, comhoiriúnach le brabhsálaithe, Node agus Bun
- Tacaíonn sé le Frontmatter (ní aithnítear ach `tag`, `date`, `author`, `publish`; is féidir iad go léir a fhágáil ar lár; `tag: #a #b` nó foirm liosta, agus caitheann sé leathanach ina bhfuil `publish: false` amach le linn tógála; ní ghlactar ach leis an gcéad H1 mar theideal), táblaí GFM, boscaí seiceála tascanna, bloic luaite GitHub Alert, agus TOC le naisc ancrá do theidil
- Scagaire XSS iseamorfach bunaithe ar mheaisín staid ionsuite (bacann sé ar `javascript:`, `vbscript:`, `data:` nach íomhánna, agus clibeanna/imeachtaí contúirteacha)
- Idirdhealann sé go huathoibríoch idir praghas `$100` agus cothromóidí líne inmheánacha `$E=mc^2$` / `$$...$$`, agus tugann sé `../math/_.js` isteach go dinimiciúil de réir mar is gá
