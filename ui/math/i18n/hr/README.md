# math lagani pretvarač LaTeXa u izvorni MathML i učitavanje fontova po potrebi

Kompilira LaTeX formule u izvorni MathML pomoću čistog JS-a. Dijeli logiku skeniranja znakova, uparivanja zagradki i eskapiranja s [Markdownom](../../../markdown/i18n/zh/README.md) i [skenerom](../../../scan/i18n/zh/README.md), bez vanjskih ovisnosti o parserima.

## Ključne točke integracije

Minimalni poziv `mathml(tex)` vraća HTML niz s ugrađenom (inline) formulom. Kada formula treba zauzimati cijeli redak, kao drugi argument proslijedite `true`. U pregledniku se font može učitati pomoću `mathFontEnsure(url)`, a za statičke stranice sadržaj zaglavlja generira se s `mathHeadHtml(url)`.

## Upotreba

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Pri generiranju statičkih stranica (SSG) oznake se u zaglavlje ubacuju samo na stranicama s formulama, prema konfiguraciji site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Značajke

- Gornje razine izraza analiziraju se i izbacuju pojedinačno, a izvorni kod formule ostaje očuvan unutar `<annotation encoding="application/x-tex">`
- Podržava eksponente i indekse, razlomke, korijene, matrice, `cases`, `align`, grčka slova i operatore matematičke analize
- Uvođenje modula automatski dinamički učitava `18s@0.2.26/m.css`. Stranica može konfiguraciju zamijeniti putem `math.font` unutar `site.nt`, a stranice bez formula nemaju nikakav trošak fontova ni skripti

## Parametri i izvozi

- Zadani izvoz `mathml(tex, block = false)`: `tex` je izvorni LaTeX kod, a ako je `block` istinito dodaje se `display="block"`; vraća se niz izvornog MathML-a.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: u dokument ubacuje tablicu stilova fonta i osnovna pravila oblikovanja. Ako `doc` nedostaje, vraća `false`. Prvo ubacivanje vraća `true`, a ako se stil već nalazi ili već postoji stil s istim sadržajem, vraća `false`. Prijenos drukčijeg `css_url` ažurira postojeću adresu poveznice.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: generira nizove `<link data-webc-math>` i ugrađenog `<style data-webc-math>` za zaglavlje statičkih stranica.
- Izvoze se konstante `MATH_CSS`, `MATH_CSS_URL` i `MATH_FONT_FAMILY`, koje redom pružaju osnovna pravila oblikovanja, zadanu adresu fonta i naziv fontovske obitelji `m`.
