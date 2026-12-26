# math: kerge LaTeX-i teisendamine loomulikuks MathML-iks ja vajaduse järgi fontide laadimine

Kasutades puhta JS-i, kompileerib LaTeXi valemid loomulikuks MathML-iks. Jagab [Markdown](../../../markdown/i18n/zh/README.md)-ga [scan](../../../scan/i18n/zh/README.md)-i märgiskäsitluse, sulgude sobitamise ja põgenemismärkide loogikat, ilma kolmandate osapoolte parsimissõltuvusteta.

## Integreerimispunktid

Minimaalne kutse `mathml(tex)` tagastab reisisese valemi HTML-stringi. Kui valem peab hõlbama kogu rea, edastage teise parameetrina `true`. Brauseripoolselt saab vante laadida funktsiooniga `mathFontEnsure(url)`, staatiliste lehtede jaoks genereerib `mathHeadHtml(url)` päise sisu.

## Kasutamine

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Staatilise saidi genereerimisel (SSG) süstitakse päisesildid ainult valemitega lehtedele vastavalt seadistusele site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Omadused

- Analüüsib ja väljastab iga tipp-taseme avaldist eraldi, säilitades valemiallikakoodi elemendis `<annotation encoding="application/x-tex">`
- Tugitab ülal- ja allindekseid, murdeid, juuri, maatrikseid, `cases`-i, `align`-i, kreeka tähti ning diferentsiaal- ja integraalarvutuse operaatoreid
- Mooduli impordimisel laaditakse automaatselt dünaamiliselt `18s@0.2.26/m.css`. Saidi saab selle seadistuse üle kirjutada parameetriga `site.nt` → `math.font`; valemiteeta lehtedel puudub fontide ja skriptide koormus.

## Parameetrid ja väljastused

- Vaikeväljastus on `mathml(tex, block = false)`: `tex` on LaTeXi allikakood, kui `block` on tõene, lisatakse `display="block"` ning tagastatakse loomuliku MathML-i string.
- `mathFontEnsure(css_url = '', doc = globalThis.document)` süstitab dokumenti fondi stiililehe ja põhiline paigutuseeskirjad. Kui `doc` puudub, tagastatakse `false`. Esimesel süstimisel tagastatakse `true`, kui stiil on juba olemas või sisaldab sama sisu, tagastatakse `false`. Erineva `css_url` edastamine uuendab olemasolevat lingi aadressi.
- `mathHeadHtml(css_url = MATH_CSS_URL)` genereerib staatilise lehe päises kasutatava `<link data-webc-math>` ja sissepäetava `<style data-webc-math>` stringi.
- Väljastatakse konstandid `MATH_CSS`, `MATH_CSS_URL` ja `MATH_FONT_FAMILY`, mis pakuvad vastavalt põhilisi paigutuseeskirju, vaikimisi fondi aadressi ja fondi perekonnanime `m`.
