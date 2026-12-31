# math léttvigt LaTeX-umbreyting í upprunalegt MathML og letröðunarhleðsla að þörfum

Nota hreint JS til að þýða LaTeX-formúlur í upprunalegt MathML. Deilir stafaskönnun, svigrúnasamsvörun og flýitækni við [Markdown](../../../markdown/i18n/zh/README.md) í [scan](../../../scan/i18n/zh/README.md), án þriðja aðila greiningartækja.

## Tengingaratriði

Lágmarksanropið `mathml(tex)` skilar HTML-strengu fyrir formúlu í texta. Til að formúlan sé á eigin línu skal senda `true` sem annan stuðul. Á vafrasíðu má nota `mathFontEnsure(url)` til að hlaða leturgerðum en á kyrrum síðum notast við `mathHeadHtml(url)` til að búa til hausmál.

## Notkun

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Við kyrra síðugerð (SSG) er aðeins settur inn hausmerkingur á síðum með formúlum samkvæmt stillingunni site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Eiginleikar

- Greinir og skilar hverri ystu formúlu fyrir sig og varðveitir formúlukóðann innan `<annotation encoding="application/x-tex">`
- Styður ofan- og neðanvísur, brot, rætur, fylki, `cases`, `align`, grískar stafir og reikniritstækki
- Við innflutning eininga er `18s@0.2.26/m.css` sjálfkrafa hlaðið með dynamískri hleðslu. Vefsíðin getur yfirskipt stillingu með `math.font` í `site.nt` og síður án formúlna hafa neinn leturgerðar- eða skriptakostnað.

## Stuðlar og útflutningur

- Sjálfgefinn útflutningur er `mathml(tex, block = false)`: `tex` er LaTeX-frumkóði, ef `block` er satt er `display="block"` búið til og upprunalegur MathML-strengur skilaður.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: Setur leturgerðarstílskjal og grunnuppsetningarreglur inn í skjalið. Ef `doc` vantar er skilað `false`. Fyrsta innsending skilar `true`; ef stílskjal er þegar til staðar eða ef stíll með sömu innihaldi er þegar til er skilað `false`. Ef annað `css_url` er sent er núverandi tengil uppfærður.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: Býr til `<link data-webc-math>` og innfellda `<style data-webc-math>` fyrir haus kyrrra síðna.
- Flytur út fastana `MATH_CSS`, `MATH_CSS_URL` og `MATH_FONT_FAMILY` sem veita aðalatriðum grunnuppsetningarreglur, sjálfgefna leturgerðarheild og leturgerðarnafnið `m`.
