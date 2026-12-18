# Sgrùdaire Markdown: inneal-staid gun reul-chomharran

Sgrùdadh CommonMark / GFM / Frontmatter / Math Markdown agus coimpiutadh HTML le inneal-staid JS glan, gun reul-chomharran sa phrìomh chòd sgrùdaidh, le sgagair sàbhailteachd HTML co-ionann togte agus toirt a-steach dinimigeach `ui/math` airson foirmlean a thaisbeanadh mar a dh'fheumar.

## Cleachdadh

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Taisbeanadh asioncronach: cha tèid ui/math agus na clòichean WOFF2 a luchdadh gu dinimigeach ach nuair a lorgar foirmlean matamataigeach
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Sgrùdadh agus taisbeanadh sioncronach
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Feartan

- Inneal-staid charactaran glan gun reul-chomharran, co-chòrdail ri brabhsairean, Node agus Bun
- A’ toirt taic do Frontmatter (cha tèid ach `tag`, `date`, `author` agus `publish` aithneachadh; faodar iad uile fhàgail às; `tag: #a #b` no sgrìobhadh mar liosta; thèid duilleagan le `publish: false` an leigeil seachad gu tur rè togail, agus cha tèid ach a’ chiad H1 a ghabhail mar theideal), tablaidean GFM, bogsaichean-suidheachaidh gnìomhan, bloighean-iomradh GitHub Alert, agus TOC le puingean-sgrios do theisteanasan
- Sgagair XSS le inneal-staid co-ionann togte (a' cur bacadh air `javascript:`, `vbscript:`, `data:` nach eil nan dealbhan, agus tagaichean/tachartasan cunnartach)
- A' dèanamh eadar-dhealachadh fèin-obrachail eadar prìsean `$100` agus foirmlean lìn `$E=mc^2$` / `$$...$$`, agus a' toirt a-steach `../math/_.js` gu dinimigeach mar a dh'fheumar
