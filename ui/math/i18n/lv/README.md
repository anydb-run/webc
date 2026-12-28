# math — viegls LaTeX uz natīvo MathML pārveidotājs un fontu ielāde pēc vajadzības

Tikai ar JS LaTeX formulas tiek kompilētas natīvajā MathML formātā. Raksturu skenēšanas, iekavu saskaņošanas un ekranēšanas loģika koplietota ar [Markdown](../../../markdown/i18n/zh/README.md) un [scan](../../../scan/i18n/zh/README.md), trešo pušu parsēšanas atkarības nav.

## Integrācijas pamatpunkti

Minimālajā izsaukumā `mathml(tex)` atgriež rindas formulas HTML virkni. Ja formula jānovieto atsevišķā rindā, kā otru parametru norādiet `true`. Pārlūkprogrammā varat izmantot `mathFontEnsure(url)`, lai ielādētu fontu, statiskām lapām — `mathHeadHtml(url)`, lai ģenerētu galvenes saturu.

## Lietošana

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Statiskās vietnes ģenerēšanā (SSG) galvenes tags tiek ievietots tikai lapās ar formulām atbilstoši konfigurācijai site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Iespējas

- Katru augstākā līmeņa izteiksmi atsevišķi parsē un izvada, formulas avotkodu saglabājot elementā `<annotation encoding="application/x-tex">`
- Atbalsta augšējos un apakšējos indeksus, brekus, sakņus, matricas, `cases`, `align`, grieķu burtus un matemātiskos operatorus
- Importējot moduli, automātiski tiek dinamiski ielādēts fails `18s@0.2.26/m.css`. Vietne var pārrakstīt šo konfigurāciju, izmantojot `site.nt` parametru `math.font`; lapās bez formulām fontu un skriptu resursu patēriņš ir nulls.

## Parametri un eksporta elementi

- Pēc noklusējuma eksportēts `mathml(tex, block = false)`: `tex` ir LaTeX avotkods, ja `block` ir `true`, tiek pievienots `display="block"`; funkcija atgriež natīva MathML virkni.
- `mathFontEnsure(css_url = '', doc = globalThis.document)` dokumentā ievieto fontu stilu lapu un pamata noformēšanas noteikumus; ja `doc` nav norādīts, atgriež `false`. Pirmajā ievietošanas reizē atgriež `true`, bet, ja stils jau pastāv vai tam ir identisks saturs, atgriež `false`. Norādot citu `css_url`, tiek atjaunināta esošā saites adrese.
- `mathHeadHtml(css_url = MATH_CSS_URL)` ģenerē statiskai lapai galvenē izmantojamo `<link data-webc-math>` un iekšējo `<style data-webc-math>` virkni.
- Eksportētas konstantes `MATH_CSS`, `MATH_CSS_URL` un `MATH_FONT_FAMILY`, kas attiecīgi nodrošina pamata noformēšanas noteikumus, fonta noklusējuma adresi un fontu saimes nosaukumu `m`.
