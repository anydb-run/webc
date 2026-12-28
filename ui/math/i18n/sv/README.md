# math Lättviktskonvertering från LaTeX till nativ MathML och fontladdning vid behov

Kompilerar LaTeX-formler till nativ MathML med ren JS. Delar teckenskanning, parentesmatchning och eskapingslogik med [Markdown](../../../markdown/i18n/zh/README.md) via [scan](../../../scan/i18n/zh/README.md), utan beroende på tredjepartsparser.

## Integrationspunkter

Minimananropet `mathml(tex)` returnerar en HTML-sträng för formel i löpande text. Skicka `true` som andra parameter om formeln ska stå på egen rad. I webbläsaren kan `mathFontEnsure(url)` användas för att ladda typsnitt, och `mathHeadHtml(url)` genererar sidhuvudinnehåll för statiska sidor.

## Användning

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Vid statisk sidgenerering (SSG) infogas sidhuvudstaggar endast på sidor med formler enligt konfigurationen site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Funktioner

- Analyserar och returnerar varje top-nivå-uttryck och bevarar formelns källkod i `<annotation encoding="application/x-tex">`
- Stöd för index och exponenter, bråk, rötter, matriser, `cases`, `align`, grekiska bokstäver samt operatorer för analys
- Vid import av modulen laddas `18s@0.2.26/m.css` automatiskt och dynamiskt. Webbplatsen kan skriva över konfigurationen via `site.nt`-egenskapen `math.font`. Sidor utan formler har noll kostnad för typsnitt och skript.

## Parametrar och export

- Standardexporten `mathml(tex, block = false)`: `tex` är LaTeX-källkoden, om `block` är sant läggs `display="block"` till. Returnerar en sträng med nativ MathML.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: Infogar en typsnittsstilblad och grundläggande typografiska regler i dokumentet. Returnerar `false` om `doc` saknas. Första infogningen returnerar `true`; returnerar `false` om stilen redan finns eller har samma innehåll. Ett annat `css_url` uppdaterar den befintliga länkadressen.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: Genererar strängarna `<link data-webc-math>` och den inbäddade `<style data-webc-math>` som används i sidhuvudet för statiska sidor.
- Exporterar konstanterna `MATH_CSS`, `MATH_CSS_URL` och `MATH_FONT_FAMILY` som tillhandahåller grundläggande typografiska regler, standardadressen till typsnittet respektive typsnittsfamiljnamnet `m`.
