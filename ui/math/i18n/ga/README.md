# math: LaTeX éadrom a thiontú go MathML dúchasach agus clónna a luchtú de réir mar is gá

Comhthraithítear foirmlí LaTeX go MathML dúchasach le JS glan. Comhroinntear loighic scanála carachtar, péireála lúibhíní agus díthéascachta [Markdown](../../../markdown/i18n/zh/README.md) le [scan](../../../scan/i18n/zh/README.md), gan spleáchas ar pháirtí tríú aonaid.

## Príomhphointí nascachta

An glao is lú, `mathml(tex)`, a thugann string HTML den fhoirmle inlíne ar ais. Má theastaíonn líne neamhspleách, cuir `true` mar an dara paraiméadar. Ar thaobh an bhrabhsálaí, féadfar `mathFontEnsure(url)` a úsáid chun clónna a luchtú; i leathanaigh statacha, úsáidtear `mathHeadHtml(url)` chun ábhar cheann a ghiniúint.

## Úsáid

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// I gcás giniúint shuíomh statach (SSG), ní chuirtear clibeanna cheann isteach ach i leathanaigh ina bhfuil foirmlí, de réir socruithe site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Gnéithe

- Dénítear anailís ar gach slonn barrleibhéil go seachtuil agus aschuirtear é, agus coinnítear foinse na foirmlí laistigh de `<annotation encoding="application/x-tex">`
- Tacaíonn sé le hardscribhinní agus íoscríbhinní, codáin, fréamhacha, maitríseanna, `cases`, `align`, litreacha Gréagacha agus oibreoirí difreálacha
- Ag modúl á tháscadh, luchtófar `18s@0.2.26/m.css` go dinimiciúil go huathoibríoch. Is féidir le suíomh an socraíocht a shárú trí `math.font` i `site.nt`; ar leathanaigh gan fhoirmlí, níl aon chostais chlón ná scripead ann.

## Paraiméadair agus aschuir

- Aschur réamhshocraithe: `mathml(tex, block = false)` — is foinse LaTeX é `tex`; nuair a bhíonn `block` fíor, cuirtear `display="block"` leis, agus tugtar string MathML dúchasach ar ais.
- `mathFontEnsure(css_url = '', doc = globalThis.document)` — cuirtear leabhar stíle cló agus riail leagan amach bhunúsach isteach sa doiciméad; mura soláthraítear `doc`, tugtar `false` ar ais. Tugtar `true` ar ais ar an gcéad infheistíocht; má tá sé ann cheana nó má tá stíl chomhchosúil ann cheana, tugtar `false` ar ais. Nuair a chuirtear `css_url` éagsúil isteach, nuashonraítear seoladh an naisc atá ann cheana.
- `mathHeadHtml(css_url = MATH_CSS_URL)` — gineann sé string `<link data-webc-math>` agus string `<style data-webc-math>` inlíne le húsáid i gceann leathanaigh stataigh.
- Aschuirtear na tairisigh `MATH_CSS`, `MATH_CSS_URL` agus `MATH_FONT_FAMILY`, lena soláthraítear, faoi seach, riail leagan amach bhunúsach, seoladh réamhshocraithe an chló agus ainm an teaglaigh chló `m`.
