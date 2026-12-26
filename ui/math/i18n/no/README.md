# math – lett LaTeX-omforming til nativ MathML og skriftlastning ved behov

Bruk ren JS til å kompilere LaTeX-formler til nativ MathML. Deler tegnskanning, parentesmatching og eskapelogikk med [Markdown](../../../markdown/i18n/zh/README.md) via [scan](../../../scan/i18n/zh/README.md), uten avhengighet til tredjepartsparser.

## Integrasjonspunkter

Minste anrop `mathml(tex)` returnerer en HTML-streng for en inline-formel. Når formelen skal oppta en hel linje, sendes `true` som andre parameter. I nettleseren kan `mathFontEnsure(url)` brukes til å laste skrifttyper, mens statiske sider bruker `mathHeadHtml(url)` til å generere hodeinnhold.

## Bruk

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Statisk nettstedsgenerering (SSG) injiserer hodetagger kun på sider med formler, i henhold til konfigurasjonen site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Funksjoner

- Analyserer og skriver ut hvert toppnivåuttrykk for seg, og beholder formelkilden i `<annotation encoding="application/x-tex">`
- Støtter super- og subindisering, brøker, røtter, matriser, `cases`, `align`, greske bokstaver og kalkyloperatorer
- Ved import av modulen lastes `18s@0.2.26/m.css` automatisk og dynamisk. Nettstedet kan overskrive konfigurasjonen via `math.font` i `site.nt`. Sider uten formler har ingen skrifttype- eller skriptkostnad

## Parametere og eksport

- Standardutgang `mathml(tex, block = false)`: `tex` er LaTeX-kilden, og når `block` er sant legges `display="block"` til. Returnerer en streng med nativ MathML.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: Injiserer skrifttype-ark og grunnleggende typografiske regler i dokumentet. Returnerer `false` hvis `doc` mangler. Første injeksjon returnerer `true`; hvis den allerede finnes eller et stylesheet med samme innhold er til stede, returneres `false`. En annen `css_url` oppdaterer den eksisterende lenken.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: Genererer `<link data-webc-math>` og inline `<style data-webc-math>`-strengen som brukes i hodeområdet på statiske sider.
- Eksporterte konstanter `MATH_CSS`, `MATH_CSS_URL` og `MATH_FONT_FAMILY` gir henholdsvis grunnleggende typografiske regler, standardadresse til skrifttypen og skrifttypefamilienavnet `m`.
