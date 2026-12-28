# math: tionndadh LaTeX aotrom gu MathML dùthchasach is luchdachadh clò a rèir feuma

Le JS glan, tionndaidh foirmlean LaTeX gu MathML dùthchasach. Roinn loidsig sgrùdaidh charactaran, co-thaobhadh pharaigheidhean is dì-àiteachaidh le [Markdown](../../../markdown/i18n/zh/README.md) agus [scan](../../../scan/i18n/zh/README.md), gun eisimeileachd parsaidh treas-phàrtaidh.

## Prìomh phuingean aonachaidh

Gus gairm as lugha, `mathml(tex)` a' cur sreang HTML den fhoirmle ann an teacsa air ais. Ma tha feum air an fhoirmle air loidhne leatha fhèin, cuir `true` mar an dàrna paramadair. Air taobh a' bhrabhsair, faodar `mathFontEnsure(url)` a chleachdadh gus cruth-clò a luchdadh; air duilleagan statach, cleachd `mathHeadHtml(url)` gus susbaint a' chinn a chruthachadh.

## Cleachdadh

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Airson gineadh làrach statach (SSG), cha tèid leubail a chur dhan cheann ach air duilleagan anns a bheil foirmlean, a rèir rèiteachadh `site.nt math.font`
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Feartan

- Bris sìos agus cuir a-mach gach abairt aig an ìre as àirde fa leth, agus glèidh tùs an fhoirmle taobh a-staigh `<annotation encoding="application/x-tex">`
- Tha taic ann airson àrd- agus ìosal-sgrìobhainnean, co-mheasan, freumhan, maitrisichean, `cases`, `align`, litrichean Grèigeach is gnìomhaichean calculus
- Nuair a thèid am modail a thoirt a-steach, thèid `18s@0.2.26/m.css` a luchdadh gu dinimigeach gu fèin-obrachail. Faodaidh an làrach an rèiteachadh a sgrìobhadh thairis tro `math.font` ann an `site.nt`; air duilleagan gun fhoirmlean, gun chosgais cruth-clò no sgriobt sam.

## Paramadairean agus às-tharraingean

- Tha `mathml(tex, block = false)` air a thilgeil a-mach mar àbhaist: 's e tùs LaTeX a th' ann an `tex`, agus ma tha `block` fìor, thèid `display="block"` a chur ris. Thèid sreang MathML dùthchasach a thoirt air ais.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: cuiridh e clàr-stoidhle cruth-clò is riaghailtean bun-stoidhleachaidh dhan sgrìobhainn; ma tha `doc` a dhìth, thèid `false` a thoirt air ais. An toiseach a thèid a chur a-steach, thèid `true` a thoirt air ais; ma tha e ann mar-thà no ma tha stoidhle leis an aon susbaint ann, thèid `false` a thoirt air ais. Ma thèid `css_url` eadar-dhealaichte a ghabhail, thèid seòladh a' cheangail a th' ann mar-thà ùrachadh.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: cruthaichidh e an sreang `<link data-webc-math>` agus an `<style data-webc-math>` in-line a thathar a' cleachdadh ann an ceann duilleagan statach.
- Tha na seasmhaichean `MATH_CSS`, `MATH_CSS_URL` agus `MATH_FONT_FAMILY` air an tilgeil a-mach, a' toirt seachad riaghailtean bun-stoidhleachaidh, seòladh àbhaisteach a' chruth-clò agus ainm teaghlach a' chruth-clò `m`, fa leth.
