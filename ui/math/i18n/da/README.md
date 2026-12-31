# math Letvægts LaTeX-til-MathML-konvertering og dynamisk indlæsning af skrifttyper

Bruger ren JS til at kompilere LaTeX-formler til native MathML. Deler tegns-scanning, parentesmatchning og escape-logik fra [scan](../../../scan/i18n/zh/README.md) med [Markdown](../../../markdown/i18n/zh/README.md), uden afhængighed af tredjepartsparser.

## Integrationspunkter

Det minimale kald `mathml(tex)` returnerer en HTML-streng for en inline-formel. Overfør `true` som andet parameter, hvis formlen skal stå alene på en linje. På browsersiden kan `mathFontEnsure(url)` bruges til at indlæse skrifttyper, mens statiske sider bruger `mathHeadHtml(url)` til at generere head-indhold.

## Brug

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Ved statisk sidegenerering (SSG) indsættes head-tags kun på sider med formler i henhold til site.nt math.font-konfigurationen
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Funktioner

- Analyserer og udskriver topniveauudtryk enkeltvis og bevarer formelkilden i `<annotation encoding="application/x-tex">`
- Understøtter super- og subskription, brøker, rødder, matricer, `cases`, `align`, græske bogstaver og operatorer fra matematisk analyse
- Indlæser automatisk og dynamisk `18s@0.2.26/m.css` ved module-import. Siden kan overskrive konfigurationen via `site.nt`s `math.font`, og sider uden formler medfører nul skrifttype- og scriptomkostninger.

## Parametre og eksport

- Standardeksporten er `mathml(tex, block = false)`: `tex` er LaTeX-kilden, og hvis `block` er sand, tilføjes `display="block"`. Returnerer en native MathML-streng.
- `mathFontEnsure(css_url = '', doc = globalThis.document)` indsætter en skrifttype-stylesheet og grundlæggende opsætningsregler i dokumentet. Hvis `doc` mangler, returneres `false`. Første indsering returnerer `true`; hvis stilen allerede findes eller indeholder samme indhold, returneres `false`. En anden `css_url` opdaterer den eksisterende linkadresse.
- `mathHeadHtml(css_url = MATH_CSS_URL)` genererer `<link data-webc-math>`- og den inline `<style data-webc-math>`-streng, der bruges i head-sektionen på statiske sider.
- Konstanterne `MATH_CSS`, `MATH_CSS_URL` og `MATH_FONT_FAMILY` eksporteres og leverer henholdsvis grundlæggende opsætningsregler, standardadressen til skrifttypen og skrifttypefamilienavnet `m`.
