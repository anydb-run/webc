# math: malpeza konvertado de LaTeX al natura MathML kaj laŭbezona ŝargado de tiparoj

Per pura JS kompiliu LaTeX-formulojn al natura MathML. Ĝi kunuzas la ĉaraktan skanadon, parencajn parigojn kaj eskaplogikon de [scan](../../../scan/i18n/zh/README.md) kun [Markdown](../../../markdown/i18n/zh/README.md), sen dependeco de eksteraj analiziloj.

## Ĉefaj punktoj de integriĝo

La minimuma voko `mathml(tex)` redonas HTML-ĉenon de enlinia formulo. Por postuli apartan linion, transdonu `true` kiel la duan parametron. Ĉe la retumila flanko oni povas uzi `mathFontEnsure(url)` por ŝargi la tiparon; por statikaj paĝoj, uzu `mathHeadHtml(url)` por generi la enhavon de la kapo.

## Uzo

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Por statika paĝgenerado (SSG), la kapaj etikedoj estas enmetitaj nur en paĝoj enhavantaj formulojn, laŭ la agordo site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Trajtoj

- Analizu kaj eligu unu post alia la suprajn esprimojn, konservante la fontkodon de la formulo en `<annotation encoding="application/x-tex">`
- Subtenas suprajn kaj malsuprajn indicojn, frakciojn, radikojn, matricojn, `cases`, `align`, grekajn literojn kaj kalkulkalkulajn operatorojn
- Dum importado de moduloj, `18s@0.2.26/m.css` estas aŭtomate dinamike ŝargata. La retejo povas superagi ĝin per `math.font` en `site.nt`; paĝoj sen formuloj havas nulan kroman ŝarĝon de tiparo kaj skriptoj

## Parametroj kaj eksportoj

- La defaŭlta eksportado estas `mathml(tex, block = false)`: `tex` estas la LaTeX-fontkodo; se `block` estas vera, aldoniĝas `display="block"`; la funkcio redonas ĉenon de natura MathML.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: enmetas tiparan stiltabulon kaj bazajn aranĝoregulojn en la dokumenton; se `doc` mankas, ĝi redonas `false`. La unua enmeto redonas `true`; se ĝi jam ekzistas aŭ enhavas la saman enhavon, ĝi redonas `false`. Transdono de malsama `css_url` ĝisdatigas la ekzistantan ligilon.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: generas la `<link data-webc-math>` kaj la enlinian `<style data-webc-math>` por uzo en la kapo de statikaj paĝoj.
- Eksportas la konstantojn `MATH_CSS`, `MATH_CSS_URL` kaj `MATH_FONT_FAMILY`, kiuj respektive provizas la bazajn aranĝoregulojn, la defaŭltan adreson de la tiparo kaj la tiparan familinomon `m`.
