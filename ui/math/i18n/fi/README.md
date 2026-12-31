# math: kevyt LaTeX → natiivi MathML -muunnos ja fonttien tilauskohtainen lataus

Kääntää LaTeX-kaavat natiiviksi MathML:ksi puhtaalla JS:llä. Jakaa [scan](../../../scan/i18n/zh/README.md):n merkkiskannauksen, hakasulkujen parituksen ja escape-logiikan [Markdown](../../../markdown/i18n/zh/README.md):n kanssa; kolmannen osapuolen parseririippuvuutta ei ole.

## Integroinnin keskeiset kohdat

Minimaalinen kutsu `mathml(tex)` palauttaa rivin sisäisen kaavan HTML-merkkijonon. Jos kaava tarvitsee oman rivin, siirrä toiseksi parametrina `true`. Selaimessa voidaan käyttää `mathFontEnsure(url)` fontin lataamiseen, ja staattisilla sivuilla `mathHeadHtml(url)` generoi head-osion.

## Käyttö

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Staattisen sivuston generoinnissa (SSG) head-osion merkit lisätään vain kaavoja sisältäville sivuille site.nt:n math.font-asetuksen mukaisesti
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Ominaisuudet

- Käsittele ja tulosta ylimmän tason lausekkeet yksitellen; säilytä kaavan lähdekoodi `<annotation encoding="application/x-tex">`-elementissä
- Tukee ylä- ja alaindeksejä, murtolausekkeita, juurilausekkeita, matriiseja, `cases`- ja `align`-rakenteita, kreikkalaisia kirjaimia sekä differentiaali- ja integraalilaskennan operaattoreita
- Moduulin tuonnin yhteydessä `18s@0.2.26/m.css` ladataan automaattisesti dynaamisesti. Sivuston `math.font`-asetus `site.nt`-konfiguraatiossa voi korvata oletuksen; kaavoja sisältämättömät sivut eivät aiheuta fontti- tai skriptikustannuksia

## Parametrit ja viennit

- Oletusvientinä on `mathml(tex, block = false)`: `tex` on LaTeX-lähdekoodi, ja jos `block` on totta, lisätään `display="block"`. Funktio palauttaa natiivin MathML-merkkijonon.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: lisää dokumenttiin fonttityylitaulukon ja perusasettelusäännöt. Jos `doc` puuttuu, palauttaa `false`. Ensimmäisellä lisäyksellä palauttaa `true`; jos olemassa oleva tai saman sisältöinen tyyli on jo paikallaan, palauttaa `false`. Eri `css_url` päivittää olemassa olevan linkin osoitteen.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: generoi staattiselle sivulle head-osioon tarkoitetut `<link data-webc-math>`-elementin ja inline-`<style data-webc-math>`-merkkijonon.
- Vientienä ovat vakiot `MATH_CSS`, `MATH_CSS_URL` ja `MATH_FONT_FAMILY`, jotka tarjoavat vastaavasti perusasettelusäännöt, oletusfontin osoitteen ja fonttiperekun nimen `m`.
