# Analîzkerek Markdown a rewşemaşîna sifir-regex

Analîzkerek CommonMark / GFM / Frontmatter / Math Markdown û kompîlerek HTML-ê ku bi rewşemaşîna saf JS tê pêkanîn; di koda bingehîn a analîzê de sifir regex e, parzûna ewlehiya HTML-ê ya îzomorffîk di hundir de heye û li gorî pêdiviyê `ui/math` bi awayekî dînamîk tê importkirin da ku formûlan nîşan bide.

## Bikaranîn

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` û `toHtml(md_text, opt)` heman vebijarkên renderkirinê parve dikin. Her carê ku `mdOptions()` tê daxwazkirin, instanceyek serbixwe tê çêkirin.

- `setBreaks`, `setStripH1`, `setHeadingIds` û `setExtBlank` bi rêz ve kontrola guhêzîna rêzan, jêbirina sernavên H1, çêkirina ID-yên sernavan û vekirina girêdanên derve di pencereyeke nû de dikin.
- `setPrefix(href_prefix, src_prefix = '')` di carekê de pêşgirên girêdan û çavkanîyan saz dike; dema pêşgira çavkaniyan vala be, pêşgira girêdanê tê dînewerkirin.
- `setHrefResolve(resolve)` fonksiyoneke kesane ya çareserkirina navnîşanên girêdanan saz dike, îmzeya wê `resolve(raw, is_img)` e, `is_img` navnîşanên wêneyan cuda dike. Dema zincîreke nevala tê vegerandin, bi pêşxistina wê tê bikaranîn; dema nirxekî vala tê vegerandin, dîsa li hevbeşkirina pêşgiranê vedigere.
- `setMathRender(render)` fonksiyona renderkirina formulan têxe, îmzeya wê `render(tex, display)` e, dema `display` rast be formûlên blokî têne renderkirin. Dema neyê diyarkirin, MathML-a bingehîn tê vegerandin.
- `setMathFont(url)` şêwazeke fontê ya ku di renderkirina asînkron de tê barkirin diyar dike; zincîreke vala barkirini radike.
- `parse(md_text = '')` AST-ya blokî, `meta` û `has_math` vedigerîne. `mdBrief(md_text = '')` `[title, body, meta]` vedigerîne. `render(md_text = '', opt?)` û `toHtml(md_text = '', opt?)` `{ html, title, desc, toc_li, meta, has_math }` vedigerînin.

## Taybetmendî

- Rewşemaşîna karakterên saf bê regex, li gerokan, Node û Bun re lihevhatî
- پشتگیری Frontmatter (tenê `tag`, `date`, `author`, `publish` nas dike; hemû dikarin bên wekheştin; `tag` rêbaza `#a #b` an lîste destûr dide; pelên bi `publish: false` nîşankirî di moda pêşxistinê de wek rêçik pêşdîtin, di sazkirina weşandinê de tên paşguhkirin; sernav tenê H1-a yekem digire), tabloyên GFM, qutîyên kar, blokên îqtîsê GitHub Alert, TOC-a ankereyên sernav
- Parzûna XSS-ê ya rewşemaşîna îzomorffîk a hundirîn (astengkirina `javascript:`, `vbscript:`, `data:`-yên ne-wêne û etîket/çîroksaziyan xeternak)
- Bi xweber di navbera bihayê `$100` û formûlên navxetî `$E=mc^2$` / `$$...$$` de cudahiyê dike û li gorî pêdiviyê `../math/_.js` bi awayekî dînamîk import dike
