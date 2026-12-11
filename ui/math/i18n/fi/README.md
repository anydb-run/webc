# math: kevyt LaTeX → natiivi MathML -muunnos ja fonttien tilauskohtainen lataus

Riippuvuuksittoman, puhtaan JS-toteutuksen LaTeX-matematiikan kaavojen analysoija ja natiivin MathML-kääntäjä, joka sisältää omatoimisesti isännöidyn Latin Modern Math -WOFF2-fontin sekä tilauskohtaisen ruiskutustyökalun.

## Käyttö

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Asiakaspään @font-face- ja typografialuomien tilauskohtainen ruiskutus
mathFontEnsure()

// Staattisen sivuston generoinnissa (SSG) päättunnisteet ruiskutetaan vain kaavoja sisältäville sivuille
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Ominaisuudet

- Sanastotarkastus ja AST-käännös tuottavat natiivit `<math>`, `semantics` ja `<annotation encoding="application/x-tex">` -elementit
- Tukee ylä- ja alaindeksejä, murtolausekkeita, juurilausekkeita, matriiseja, `cases`- ja `align`-rakenteita, kreikkalaisia kirjaimia sekä differentiaali- ja integraalilaskennan operaattoreita
- Omatoimisesti isännöity `font/math.woff2` (Latin Modern Math), joka ladataan dynaamisesti tilauskohtaisesti `ui/markdown`-moduulin avulla; sivut ilman kaavoja eivät aiheuta fontti- tai skriptikustannuksia
