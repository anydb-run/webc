# Sgrùdaire Markdown: inneal-staid gun reul-chomharran

Sgrùdadh CommonMark / GFM / Frontmatter / Math Markdown agus coimpiutadh HTML le inneal-staid JS glan, gun reul-chomharran sa phrìomh chòd sgrùdaidh, le sgagair sàbhailteachd HTML co-ionann togte agus toirt a-steach dinimigeach `ui/math` airson foirmlean a thaisbeanadh mar a dh'fheumar.

## Cleachdadh

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` agus `toHtml(md_text, opt)` a' roinn nan roghainnean rènderachaidh. Cruthaichear instance fa leth gach turas a thèid `mdOptions()` a ghairm.

- `setBreaks`, `setStripH1`, `setHeadingIds` agus `setExtBlank` fa leth a' smachd a chur air briseadh-loidhne, toirt air falbh cinn-sgrìobhainn ìre 1, gineadh IDan cinn-sgrìobhainn agus fosgladh ceanglaichean taobh a-muigh ann an uinneag ùr.
- `setPrefix(href_prefix, src_prefix = '')` a' socrachadh ro-làimh-cheanglaichean airson ceanglaichean agus goireasan aig an aon àm; ma tha an ro-làimh-cheangal goireasan falamh, thathar a' cleachdadh ro-làimh-cheangal nan ceanglaichean a-rithist.
- `setHrefResolve(resolve)` a' socrachadh gnìomh sgrùdaidh ceanglaichean a dh'aois, le comharra `resolve(raw, is_img)`; cleachdar `is_img` airson seòlaidhean ìomhaighean aithneachadh. Ma thilleas e sreath nach eil falamh, thèid a chleachdadh an toiseach; ma thilleas e luach falamh, thèid tilleadh airson an ro-làimh-cheangal a chur ri chèile.
- `setMathRender(render)` a' cur a-steach gnìomh rènderachaidh co-aontaran, le comharra `render(tex, display)`; ma tha `display` fìor, rèndraichear co-aontaran le ìre-bhloca. Ma thèid a fhàgail às, thèid MathML àbhaisteach a thilleadh.
- `setMathFont(url)` a' ainmeachadh an stoidhle-clò a thèid a luchdadh rè rènderachadh asioncronach; ma tha an sreath falamh, thèid luchdachadh a chur dheth.
- `parse(md_text = '')` a' tilleadh AST le ìre-bhloca, `meta` agus `has_math`. `mdBrief(md_text = '')` a' tilleadh `[title, body, meta]`. `render(md_text = '', opt?)` agus `toHtml(md_text = '', opt?)` a' tilleadh `{ html, title, desc, toc_li, meta, has_math }`.

## Feartan

- Inneal-staid charactaran glan gun reul-chomharran, co-chòrdail ri brabhsairean, Node agus Bun
- Tha taic aig Frontmatter (cha tèid ach `tag`, `date`, `author` agus `publish` aithneachadh; faodar iad uile fhàgail às; tha `tag` a’ gabhail ri `#a #b` no ri sgrìobhadh liosta; thèid duilleag le `publish: false` a ro-shealltainn mar dhràft ann am modh leasachaidh ach a leigeil seachad nuair a thèid a cur air bhog; cha tèid ach a’ chiad H1 a ghabhail mar theideal), tablaidean GFM, bogsaichean-suidheachaidh gnothaichean, bloighean-iomradh GitHub Alert agus TOC le puingean-sgrios do theisteanasan
- Sgagair XSS le inneal-staid co-ionann togte (a' cur bacadh air `javascript:`, `vbscript:`, `data:` nach eil nan dealbhan, agus tagaichean/tachartasan cunnartach)
- A' dèanamh eadar-dhealachadh fèin-obrachail eadar prìsean `$100` agus foirmlean lìn `$E=mc^2$` / `$$...$$`, agus a' toirt a-steach `../math/_.js` gu dinimigeach mar a dh'fheumar
