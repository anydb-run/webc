# math könnyűsúlyú LaTeX-ből natív MathML-be alakító és igény szerinti betűtípus-betöltés

Tiszta JS-sel fordítja a LaTeX-képleteket natív MathML-re. Megosztja a [Markdown](../../../markdown/i18n/zh/README.md) és a [scan](../../../scan/i18n/zh/README.md) karakterolvasási, zárójelpárosítási és escape-logikáját, külső elemzőfüggőségek nélkül.

## Beépítési pontok

A minimális `mathml(tex)` hívás soron belüli képlet HTML-karakterláncát adja vissza. Ha a képlet külön sorban jelenjen meg, a második paraméterként adja át a `true` értéket. Böngészőben a `mathFontEnsure(url)` betölti a betűtípust, statikus oldalakon a `mathHeadHtml(url)` generálja a fejlécs tartalmát.

## Használat

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Statikus oldalgenerálás (SSG) esetén a fejléccímkéket csak a képleteket tartalmazó oldalakon injektálja a site.nt math.font konfiguráció szerint
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Jellemzők

- Egyenként elemzi és kimeneteli a legfelső szintű kifejezéseket, miközben az `<annotation encoding="application/x-tex">` elemekben megőrzi a képlet forráskódját
- Támogatja a fel- és alindexeket, törtöket, gyököket, mátrixokat, a `cases` és `align` környezeteket, a görög betűket és a differenciál- illetve integrálszámítási operátorokat
- A modul importálásakor automatikusan és dinamikusan betölti a `18s@0.2.26/m.css` fájlt. Az oldal a `site.nt` `math.font` beállításával felülírhatja a konfigurációt; a képlet nélküli oldalakon nincs betűtípus- és szkriptterhelés

## Paraméterek és exportok

- Alapértelmezett export: `mathml(tex, block = false)`: a `tex` a LaTeX-forráskód, ha a `block` igaz, hozzáadja a `display="block"` attribútumot, és natív MathML-karakterláncot ad vissza.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: betűtípus-stíluslapot és alapvető tördelési szabályokat injektál a dokumentumba. Ha hiányzik a `doc`, `false` értéket ad vissza. Az első injektálás `true` értéket eredményez; ha már létezik, vagy ugyanazt a tartalmat tartalmazza, `false` lesz az eredmény. Különböző `css_url` átadása esetén a már meglévő hivatkozás címe frissül.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: a statikus oldalak fejléce számára használatos `<link data-webc-math>` és inline `<style data-webc-math>` karakterláncokat állítja elő.
- Exportálja a `MATH_CSS`, a `MATH_CSS_URL` és a `MATH_FONT_FAMILY` konstansokat, amelyek rendre az alapvető tördelési szabályokat, az alapértelmezett betűtípus-címet és az `m` betűtípus-család nevét adják meg.
