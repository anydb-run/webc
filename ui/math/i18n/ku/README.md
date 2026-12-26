# math veguherînerê sivik ê LaTeX bo MathML-ê xwemalî û barkirina tîpan li gorî pêdiviyê

Bi JS-ê paqij, formûlên LaTeXê veguherîne MathML-ê xwezayî. Bi [Markdown](../../../markdown/i18n/zh/README.md) re mantiqa skankirina karakteran, hevpêkkirina parantezan û veşartina karakteran a [scan](../../../scan/i18n/zh/README.md) parve dike; tu girêdayîbûna analîzkerekî sêyemîn tune ye.

## Xalên girêdanê

Bi awayê herî kêm, `mathml(tex)` rêzika HTML-ê ya formûla di nav rêzê de vedigerîne. Heke formûl divê bi tenê rêzekê bigire, `true` wekî parametreya duyemîn derbas bikin. Li aliyê gerokê, dikarin `mathFontEnsure(url)` ji bo bar kirina tîpan bi kar bînin; ji bo rûpelên statîk, `mathHeadHtml(url)` naveroka serê rûpelê diafirîne.

## Awayê bikaranînê

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Di çêkirina malperên statîk (SSG) de, tenê li rûpelên ku formûlan dihewînin, li gorî konfîgurasyona site.nt math.font, etîketên serê rûpelê tên zêdekirin
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Taybetmendî

- Her ekspresyona asta herî bilind yek bi yek analîz bike û derxe; di nav `<annotation encoding="application/x-tex">` de koda çavkaniyê ya formûlê biparêze
- Piştgirî ji bo nîşaneyên jorîn û jêrîn, kesr, kok, matrîs, `cases`, `align`, tîpên Yewnanî û operatorên hesabkirina diferansiyel û integral
- Dema modul tê importkirin, `18s@0.2.26/m.css` bi awayekî xweber û dînamîk tê bar kirin. Malper dikare bi `math.font` a `site.nt` vê konfîgurasyonê biguherîne; rûpelên bê formûl tu lêçûna tîp û skriptê nîşan nadin

## Parametre û derxistin

- Derxistina bingehîn `mathml(tex, block = false)` e: `tex` koda çavkaniyê ya LaTeXê ye; heke `block` rast be, `display="block"` tê zêdekirin û rêzika MathML-ê ya xwezayî tê vegerandin.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: tabloya şêwazên tîpê û rêzikên bingehîn ên veavakirinê dixe nav belgeyê; heke `doc` tune be, `false` vedigerîne. Di derxistina yekem de `true` vedigerîne; heke berê hebûbe an jî tabloyeke şêwazê ya bi heman naverokê hebe, `false` vedigerîne. Heke `css_url`-eke cuda were derbas kirin, navnîşana girêdana heyî tê nûkirin.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: rêzika `<link data-webc-math>` û `<style data-webc-math>` ya navxweyî ji bo serê rûpelên statîk diafirîne.
- Konstanteyên `MATH_CSS`, `MATH_CSS_URL` û `MATH_FONT_FAMILY` tên derxistin; ew bi rêzê rêzikên bingehîn ên veavakirinê, navnîşana tîpa standard û navê malbata tîpê `m` peyda dikin.
