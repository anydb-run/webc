# math: trosi LaTeX ysgafn i MathML brodorol a llwytho ffontiau ar alw

Mae'n defnyddio JS pur i gyfieithu fformiwlâu LaTeX yn MathML brodorol. Mae'n rhannu rhesymeg sganio nodau, paru croesau ac ymddangosiad [scan](../../../scan/i18n/zh/README.md) gyda [Markdown](../../../markdown/i18n/zh/README.md), heb ddibyniaeth ar ddehonglydd trydydd parti.

## Pwyntiau integreiddio

Mae'r galwad lleiaf `mathml(tex)` yn dychwelyd llinell HTML ar gyfer fformiwlâu llinol. Os oes angen i'r fformiwlw bennu ei linell ei hun, paswch `true` fel yr ail baramedr. Ar y porwr, gellir defnyddio `mathFontEnsure(url)` i lwytho'r ffont; ar gyfer tudalennau statig, defnyddiwch `mathHeadHtml(url)` i gynhyrchu cynnwys y pen.

## Defnydd

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Ar gyfer cynhyrchu gwefan statig (SSG), dim ond ar dudalennau sy'n cynnwys fformiwlâu y caiff tagiau'r pen eu chwistrellu yn ôl cyfluniad site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Nodweddion

- Dadansoddir a phrintir mynegiadau haen uchaf un wrth un, gan gadw cod ffynhonnell y fformiwla o fewn `<annotation encoding="application/x-tex">`
- Yn cefnogi uwch- ac isysgrifau, ffracsiynau, gwreiddiau, matricsau, `cases`, `align`, llythrennau Groegaidd a gweithredyddion cyfrandeg
- Ar unwaith ag mewnforio modwl, mae `18s@0.2.26/m.css` yn cael ei lwytho'n ddeinamig yn awtomatig. Gall y safle oruchwylu'r cyfluniad trwy `math.font` yn `site.nt`; ni fydd tudalennau heb fformiwlâu yn talu unrhyw gost ffont na sgript

## Paramedrau ac allforiadau

- Yr allforiad rhagosol yw `mathml(tex, block = false)`: mae `tex` yn god ffynhonnell LaTeX, ac os yw `block` yn gwir, ychwanegir `display="block"`; mae'n dychwelyd llinell MathML brodorol.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: mae'n chwistrellu arddulliau ffont a rheolau lluniadu sylfaenol i'r ddogfen; os yw `doc` ar goll, mae'n dychwelyd `false`. Os yw'n cael ei chwistrellu am y tro cyntaf, mae'n dychwelyd `true`; os yw eisoes yn bodoli neu'n cynnwys yr un arddull, mae'n dychwelyd `false`. Os pasir `css_url` gwahanol, mae'n diweddaru cyfeiriad y cysylltiad presennol.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: mae'n cynhyrchu llinellau `<link data-webc-math>` a `<style data-webc-math>` mewnlin ar gyfer pen tudalennau statig.
- Mae'n allforio'r cysonion `MATH_CSS`, `MATH_CSS_URL` a `MATH_FONT_FAMILY`, sy'n darparu rheolau lluniadu sylfaenol, cyfeiriad y ffont rhagosol a enw'r teulu ffont `m` yn y drefn honno.
