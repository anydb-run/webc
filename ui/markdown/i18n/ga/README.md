# Markdown: meaisín staid gan rialtáin – breithníomhóir Markdown

Breithníomhóir CommonMark / GFM / Frontmatter / Math Markdown agus compordóir HTML, curtha i gcrích le meaisín staid JS glan; gan aon rialtán sa chód breithnithe coimpléid, scagaire sábháilteachta HTML iseamorfach ionsuite, agus `ui/math` á thabhairt isteach go dinimiciúil de réir mar is gá chun cothromóidí a léiriú.

## Úsáid

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` agus `toHtml(md_text, opt)` roinneann na roghanna léirithe. Cruthaíonn gach glao ar `mdOptions()` sampla neamhspleách.

- Rialaíonn `setBreaks`, `setStripH1`, `setHeadingIds` agus `setExtBlank`, faoi seach, briseadh línte, baint theidil leibhéal 1, giniúint IDanna teidil agus oscailt naisc sheachtracha i bhfuinneog nua.
- Socraíonn `setPrefix(href_prefix, src_prefix = '')` tosainn naisc agus tosainn acmhainní in aon chomhpháirt amháin; má tá an tosainn acmhainní folamh, úsáidtear an tosainn naisc arís.
- Socraíonn `setHrefResolve(resolve)` feidhm shaincheaptha chun naisc a réiteach, a bhfuil an sín `resolve(raw, is_img)` aici; a ndéanann `is_img` idirdhealú idir seoltaí íomhánna. Má thugtar string neamhfholamh ar ais, tugtar tairbhe di; má thugtar luach folamh ar ais, déantar filleadh ar chomhcheangal na tosainne.
- Cuirtear `setMathRender(render)` feidhm léirithe cothromóidí isteach, a bhfuil an sín `render(tex, display)` aici; má tá `display` fíor, léirítear cothromóidí ar leibhéal bloic. Má fhágtear as, tugtar an MathML réamhshocraithe ar ais.
- Sonraíonn `setMathFont(url)` an chomhthaisce stíle cló a luchtófar le linn léirithe asioncronaigh; múchann string folamh an luchtú.
- Tugann `parse(md_text = '')` AST ar leibhéal bloic, `meta` agus `has_math` ar ais. Tugann `mdBrief(md_text = '')` `[title, body, meta]` ar ais. Tugann `render(md_text = '', opt?)` agus `toHtml(md_text = '', opt?)` `{ html, title, desc, toc_li, meta, has_math }` ar ais.

## Gnéithe

- Meaisín staid carachtair glan gan rialtáin, comhoiriúnach le brabhsálaithe, Node agus Bun
- Tacaíonn le Frontmatter (aithníonn sé `tag`, `date`, `author`, `publish` amháin, is féidir gach ceann a fhágáil ar lág; tacaíonn `tag` le `#a #b` nó le scríbhneacht liosta; earráin le `publish: false` léirmhínítear mar dheilbhrí i gcláir forbartha, agus caithtear orthu i dtógáil scaoilte; tógar an chéad H1 amháin mar theideal), le táblaí GFM, le boscaí díonta teagmha, le bloic iomráite GitHub Alert, le Cairt na nEarráin le héanclaí ceannlíní
- Scagaire XSS iseamorfach bunaithe ar mheaisín staid ionsuite (bacann sé ar `javascript:`, `vbscript:`, `data:` nach íomhánna, agus clibeanna/imeachtaí contúirteacha)
- Idirdhealann sé go huathoibríoch idir praghas `$100` agus cothromóidí líne inmheánacha `$E=mc^2$` / `$$...$$`, agus tugann sé `../math/_.js` isteach go dinimiciúil de réir mar is gá
