# math – lichtgewicht LaTeX-naar-native-MathML-converter met lettertype-lading op aanvraag

Pure JS gebruikt om LaTeX-formules te compileren naar native MathML. Deelt de tekenscanning, haakjesmatching en escaping-logica van [scan](../../../scan/i18n/zh/README.md) met [Markdown](../../../markdown/i18n/zh/README.md), zonder externe parser-afhankelijkheden.

## Integratiepunten

De minimale aanroep `mathml(tex)` retourneert een HTML-string voor de inline-formule. Als de formule op een eigen regel moet staan, geeft u `true` als tweede parameter. Aan de browserkant kunt u `mathFontEnsure(url)` gebruiken om lettertypen te laden; voor statische pagina's gebruikt u `mathHeadHtml(url)` om de head-inhoud te genereren.

## Gebruik

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Bij statische sitegeneratie (SSG) worden head-tags alleen op pagina's met formules ingevoegd, conform de configuratie van site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Kenmerken

- Analyseert en geeft de top-level expressies één voor één uit, waarbij de broncode van de formule wordt behouden in `<annotation encoding="application/x-tex">`
- Ondersteunt exponenten en subscripten, breuken, wortels, matrices, `cases`, `align`, Griekse letters en calculus-operatoren
- Bij het importeren van de module wordt `18s@0.2.26/m.css` automatisch dynamisch geladen. De site kan dit overschrijven via `math.font` in `site.nt`; pagina's zonder formules hebben geen lettertype- of scriptoverhead

## Parameters en exports

- De standaardexport is `mathml(tex, block = false)`: `tex` is de LaTeX-broncode, en als `block` waar is, wordt `display="block"` toegevoegd. Er wordt een native MathML-string geretourneerd.
- `mathFontEnsure(css_url = '', doc = globalThis.document)` voegt een lettertype-stylesheet en basisopmaakregels toe aan het document. Als `doc` ontbreekt, wordt `false` geretourneerd. Bij de eerste injectie wordt `true` geretourneerd; als de stylesheet al bestaat of dezelfde inhoud heeft, wordt `false` geretourneerd. Een andere `css_url` werkt de bestaande link bij.
- `mathHeadHtml(css_url = MATH_CSS_URL)` genereert de `<link data-webc-math>` en de inline `<style data-webc-math>`-strings die in de head van statische pagina's worden gebruikt.
- De constanten `MATH_CSS`, `MATH_CSS_URL` en `MATH_FONT_FAMILY` worden geëxporteerd en bieden respectievelijk de basisopmaakregels, het standaardlettertypeadres en de lettertypefamilienaam `m`.
