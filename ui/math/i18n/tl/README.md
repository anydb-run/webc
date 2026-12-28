# math: Magaan na LaTeX-to-native MathML converter at on-demand font loading

Gamit ang purong JS, i-compile ang mga LaTeX formula upang maging native na MathML. Ibinabahagi nito ang character scanning, parenthesis matching, at escape logic ng [Markdown](../../../markdown/i18n/zh/README.md) at [scan](../../../scan/i18n/zh/README.md), nang walang third-party parsing dependency.

## Mga Tuntunin sa Pag-integrate

Ang pinakamaliit na tawag, `mathml(tex)`, ay nagbabalik ng HTML string para sa inline formula. Kung kailangan manatili sa sariling linya, ipasa ang `true` bilang pangalawang parameter. Sa browser side, maaaring gamitin ang `mathFontEnsure(url)` para mag-load ng font; para sa static pages, gamitin ang `mathHeadHtml(url)` para bumuo ng header content.

## Paggamit

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Para sa Static Site Generation (SSG), ang mga header tag ay i-inject lamang sa mga pahinang may formula ayon sa configuration na site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Mga Tampok

- I-parse at i-output ang bawat top-level expression nang mag-isa, habang pinapanatili ang source code ng formula sa loob ng `<annotation encoding="application/x-tex">`
- Sinusuportahan ang superscript/subscript, fraction, root, matrix, `cases`, `align`, Greek letters, at mga operator sa calculus
- Kapag in-import ang module, awtomatikong i-load nang dinamiko ang `18s@0.2.26/m.css`. Maaaring i-overwrite ng site ang configuration gamit ang `math.font` sa `site.nt`; ang mga pahinang walang formula ay walang font o script overhead

## Mga Parameter at Export

- Ang default export, `mathml(tex, block = false)`: ang `tex` ay ang LaTeX source code, at kung `true` ang `block`, idadagdag ang `display="block"`. Nagbabalik ito ng native MathML string.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: Nag-i-inject ng font stylesheet at mga pangunahing typing rules sa dokumento. Kung walang `doc`, magbabalik ng `false`. Sa unang pag-inject, magbabalik ng `true`; kung umiiral na o mayroon nang umiiral na style na may parehong nilalaman, magbabalik ng `false`. Kung ibang `css_url` ang ipapasa, ia-update nito ang umiiral na address ng link.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: Bumubuo ng string ng `<link data-webc-math>` at inline na `<style data-webc-math>` na ginagamit sa header ng mga static pages.
- I-export ang mga constant na `MATH_CSS`, `MATH_CSS_URL`, at `MATH_FONT_FAMILY`, na nagbibigay ng mga pangunahing typing rules, default na font address, at pangalan ng font family na `m`, ayon sa pagkakasunod-sunod.
