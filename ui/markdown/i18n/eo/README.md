# markdown nulregula staŝmaŝina Markdown-analilo

Per pura JS-staŝmaŝino realigitaj CommonMark / GFM / Frontmatter / Math Markdown-analilo kaj HTML-kompililo; la kerna analokodo sen ajna regula esprimo, kun enkonstruita izomorfia sekura HTML-filtrilo kaj laŭbeza dinamika enportado de `ui/math` por rendersi formulojn.

## Uzo

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` kaj `toHtml(md_text, opt)` komumas rendecajn opciojn. Ĉiu voko de `mdOptions()` kreas sendependan ekzemplaron.

- `setBreaks`, `setStripH1`, `setHeadingIds` kaj `setExtBlank` respektive regas linifinaĵojn, forigon de unuarangaj titoloj, generadon de titol-IDoj kaj malfermadon de eksteraj ligiloj en nova fenestro.
- `setPrefix(href_prefix, src_prefix = '')` unufoje agordas la antaŭprefiksojn por ligiloj kaj por rimedoj; kiam la rimeda antaŭprefikso estas malplena, oni repuzas la ligilan antaŭprefikson.
- `setHrefResolve(resolve)` agordas propran ligilan analizon, kies subskribo estas `resolve(raw, is_img)`, kie `is_img` distingas bildajn adresojn. Se ĝi liveras ne-malan ĉenon, tiu estas uzata priorite; se ĝi liveras malenan valoron, oni revenas al kunmeto de antaŭprefiksoj.
- `setMathRender(render)` enmetas formulan rendecan funkcion, kies subskribo estas `render(tex, display)`, kie `display` indikas blokan formulon kiam vera. Se preterlasita, oni liveras la defaŭltan MathML.
- `setMathFont(url)` specifas la tiparan stilan folion ŝarĝotan dum asinkrona rendecado; malplena ĉeno malŝaltas la ŝarĝadon.
- `parse(md_text = '')` liveras la blokan AST-on, `meta` kaj `has_math`. `mdBrief(md_text = '')` liveras `[title, body, meta]`. `render(md_text = '', opt?)` kaj `toHtml(md_text = '', opt?)` liveras `{ html, title, desc, toc_li, meta, has_math }`.

## Trajtoj

- Nulregula, pura signostara staŝmaŝino, kongrua kun retumiloj, Node kaj Bun
- Subtenas Frontmatter (nur rekonas `tag`, `date`, `author`, `publish`, ĉiuj el kiuj estas forlaseblaj; `tag` subtenas `#a #b` aŭ listan skribmanieron; paĝoj markitaj kiel `publish: false` previzatas kiel draftoj en la dezvolva reĝimo kaj omatas dum la eldonada konstruo; la titolo prenas nur la unuan H1), GFM-tabelojn, taskajn kradkadrojn, GitHub Alert-citablojn, ankorajn TOC-titulojn
- Enkonstruita izomorfia staŝmaŝina XSS-filtrilo (interceptas `javascript:`, `vbscript:`, nebildajn `data:` kaj danĝerajn etikedojn/eventojn)
- Aŭtomate distingas prezon `$100` de enliniaj formuloj `$E=mc^2$` / `$$...$$`, kaj laŭbezone dinamike enportas `../math/_.js`
