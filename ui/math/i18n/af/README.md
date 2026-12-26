# math: Ligte LaTeX-naar-inheemse-MathML-omskakeling met op-aanvraag-lettertelaai

Gebruik suiwer JS om LaTeX-formules na oorspronklike MathML te kompileer. Deel die karakter-onthulling, hakke-paarings en ontwykingslogika van [scan](../../../scan/i18n/zh/README.md) met [Markdown](../../../markdown/i18n/zh/README.md), sonder derdeparte-ontleedingsafhanklikhede.

## Integrasiepunte

Die minimalistiese oproep `mathml(tex)` gee 'n HTML-string vir die formules binne die reël terug. Om 'n selfstandige reël te beslaan, oor `true` as die tweede parameter. Op die bladsy kant kan `mathFontEnsure(url)` gebruik word om lettertipe te laai; vir statiese bladsye gebruik `mathHeadHtml(url)` om kop-inhoud te genereer.

## Gebruik

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Statiese webwerf-opwekking (SSG) voeg slegs op bladsies met formules die koptekens in, volgens die `site.nt math.font`-konfigurasie.
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Kenmerke

- Ontleed en lewer elke topvlak-uitdrukking afsonderlik, en behou die formule-bronkode binne `<annotation encoding="application/x-tex">`.
- Ondersteun bo- en onderskrifte, breuke, wortels, matrikse, `cases`, `align`, Griekse letters en kalkulusoperateurs
- Wanneer die module ingevoer word, word `18s@0.2.26/m.css` outomaties dinamies gelaai. Die webwerf kan die `math.font`-konfigurasie in `site.nt` oorskry; bladsies sonder formules het geen lettertipe- of skriptbelasting nie.

## Parameters en uitvoere

- Die standaarduitvoer is `mathml(tex, block = false)`: `tex` is die LaTeX-bronkode; wanneer `block` waar is, word `display="block"` bygevoeg, en 'n oorspronklike MathML-string word teruggegee.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: voeg die lettertipe-bladsyblad en basiese opsitregel reëls in die dokument in. Gee `false` terug as `doc` ontbreek. Die eerste invoeging gee `true` terug; as dit reeds bestaan of 'n styl met dieselfde inhoud reeds voorhand is, word `false` teruggegee. 'n Ander `css_url` byvoeg werk die bestaande skakeladres by.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: genereer die `<link data-webc-math>`- en die ingeslote `<style data-webc-math>`-strings wat in die kop van statiese bladsies gebruik word.
- Voer die konstantes `MATH_CSS`, `MATH_CSS_URL` en `MATH_FONT_FAMILY` uit, wat onderskeidelik die basiese opsitregel reëls, die verstek-lettertipe-adres en die lettertipe-familienaam `m` verskaf.
