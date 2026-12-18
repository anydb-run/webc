# markdown Dadansoddwr Markdown peiriant cyflwr dim reoleiddiau

Dadansoddwr a chodydd CommonMark / GFM / Frontmatter / Math Markdown i HTML, wedi'i weithredu fel peiriant cyflwr JS pur; dim reoleiddiau ar y cod craidd, gyda hidlo diogelwch HTML isomorfig mewnol ac mewnforio `ui/math` yn ddinamig pan fo angen i ddangos fformiwlâu.

## Defnydd

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Rhwymo anghydffurfiol: dim ond pan ddarganfyddir fformiwlâu mathemategol y llwythir ui/math a'r ffontiau WOFF2'n ddinamig
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Dadansoddi a rhwymo'n gydgyffurfiol
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Nodweddion

- Peiriant cyflwr dim reoleiddiau sy'n defnyddio nodau yn unig, cydnaws â phorwyr, Node a Bun
- Cefnogir Frontmatter (dim ond adnabod `tag`, `date`, `author`, `publish`, gall pob un gael ei heithrio; `tag: #a #b` neu fformat rhestr, bydd tudalennau â `publish: false` yn cael eu neilltuo'n uniongyrchol wrth adeiladu, a dim ond y H1 cyntaf a ddefnyddir fel teitl), tablau GFM, blwchau ticio tasgau, blociau dyfyniad GitHub Alert, a TOC â angorion teitl
- Hidlo XSS peiriant cyflwr isomorfig mewnol (rhwystro `javascript:`, `vbscript:`, `data:` nad yw'n ddelw, a thagiau/digwyddiadau peryglus)
- Gwahaniaethu'n awtomatig rhwng pris `$100` a fformiwlâu llinell `$E=mc^2$` / `$$...$$`, gan fewnforio `../math/_.js` yn ddinamig pan fo angen
