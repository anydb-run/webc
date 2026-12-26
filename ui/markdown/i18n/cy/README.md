# markdown Dadansoddwr Markdown peiriant cyflwr dim reoleiddiau

Dadansoddwr a chodydd CommonMark / GFM / Frontmatter / Math Markdown i HTML, wedi'i weithredu fel peiriant cyflwr JS pur; dim reoleiddiau ar y cod craidd, gyda hidlo diogelwch HTML isomorfig mewnol ac mewnforio `ui/math` yn ddinamig pan fo angen i ddangos fformiwlâu.

## Defnydd

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` a `toHtml(md_text, opt)` yn rhannu'r un opsiynau ychwanegu. Mae pob galwad o `mdOptions()` yn creu enghraifft annibynnol.

- Mae `setBreaks`, `setStripH1`, `setHeadingIds` a `setExtBlank` yn rheoli, yn y drefn honno, toriadau llinell, dileu pennawod lefel un, cynhyrchu IDau pennawd ac agor dolenni allanol mewn ffenestr newydd.
- Mae `setPrefix(href_prefix, src_prefix = '')` yn gosod rhagflaenau dolenni ac adnoddau ar unwaith; pan fo'r rhagflaen adnodd yn wag, caiff y rhagflaen dolenni ei ailddefnyddio.
- Mae `setHrefResolve(resolve)` yn gosod ffwythiant datrys dolenni arasolig, gyda'r llofnod `resolve(raw, is_img)`, lle mae `is_img` yn gwahaniaethu cyfeiriadau delweddau. Pan gaiff ddiliniant nad yw'n wag ei ddyrchweld, defnyddir ef yn flaenllaw; pan gaiff gwerth gwag ei ddyrchweld, dychwelir at ychwanegu'r rhagflaen.
- Mae `setMathRender(render)` yn mewnosod ffwythiant ychwanegu fformiwlâu, gyda'r llofnod `render(tex, display)`, lle mae `display` yn golygu ychwanegu fformiwlâu ar lefel bloc pan fydd yn wir. Os caiff ei hepgor, dychwelir MathML rhagosodedig.
- Mae `setMathFont(url)` yn nodi'r arddull ffont a lwythir wrth ychwanegu yn anghydserol; pan fydd yn ddiliniant gwag, caiff y lwytho ei hanallu.
- Mae `parse(md_text = '')` yn dychwelyd AST ar lefel bloc, `meta` a `has_math`. Mae `mdBrief(md_text = '')` yn dychwelyd `[title, body, meta]`. Mae `render(md_text = '', opt?)` a `toHtml(md_text = '', opt?)` yn dychwelyd `{ html, title, desc, toc_li, meta, has_math }`.

## Nodweddion

- Peiriant cyflwr dim reoleiddiau sy'n defnyddio nodau yn unig, cydnaws â phorwyr, Node a Bun
- Cefnogir Frontmatter (dim ond `tag`, `date`, `author`, `publish` a adnabyddir; gellir gadael pob un yn absen; mae `tag` yn cefnogi `#a #b` neu fformat rhestr; tagir tudalennau fel `publish: false` fel drafodol mewn modd datblygu ac yn cael eu gorchwyldro wrth adeiladu cyhoeddi; dim ond y gyntaf H1 a ddefnyddir fel teitl), tablau GFM, blwch tascwn tasgau, blociau cyfeirio GitHub Alert, TOC anchoriau teitl
- Hidlo XSS peiriant cyflwr isomorfig mewnol (rhwystro `javascript:`, `vbscript:`, `data:` nad yw'n ddelw, a thagiau/digwyddiadau peryglus)
- Gwahaniaethu'n awtomatig rhwng pris `$100` a fformiwlâu llinell `$E=mc^2$` / `$$...$$`, gan fewnforio `../math/_.js` yn ddinamig pan fo angen
