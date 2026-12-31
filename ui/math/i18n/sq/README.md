# math: Konvertim i lehtë LaTeX në MathML vendas me ngarkim të fonteve sipas kërkesës

Përdor JS të pastër për të kompuar formulat LaTeX në MathML natyror. Ndaban me [Markdown](../../../markdown/i18n/zh/README.md) logjikën e skanimit të karaktereve, çiftëzimit të kllapave dhe eskapimit të [scan](../../../scan/i18n/zh/README.md), pa varësi të palës së tretë për analizimin.

## Pika kryesore të integrimit

Thirrja minimale `mathml(tex)` kthen vargun HTML të formulës brenda rreshtit. Kur nevojitet një rresht i veçantë, kaloni `true` si parametrin e dytë. Në anën e shfletuesit mund të përdorni `mathFontEnsure(url)` për të ngarkuar tipografinë; për faqet statike, përdorni `mathHeadHtml(url)` për të gjeneruar përmbajtjen e kokës.

## Përdorimi

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Gjatë gjenerimit statik të faqes (SSG), etiketat e kokës injektohen vetëm në faqet që përmbajnë formula, sipas konfigurimit site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Karakteristikat

- Analizon dhe nxjedh një nga një shprehjet e nivelit më të lartë, duke ruajtur kodin burimor të formulës brenda `<annotation encoding="application/x-tex">`
- Mbështet eksponente dhe indekse, thyesa, rrënjë, matrica, `cases`, `align`, shkronja greke dhe operatorë të kalkulusit
- Gjatë importimit të modulit, `18s@0.2.26/m.css` ngarkohet automatikisht në mënyrë dinamike. Faqja mund ta mbulojë konfigurimin përmes `math.font` të `site.nt`; faqet pa formula nuk kanë barrë shtesë nga tipografia apo skriptet

## Parametrat dhe eksportet

- Eksporti parazgjedhës `mathml(tex, block = false)`: `tex` është kodi burimor LaTeX; kur `block` është i vërtetë, shtohet `display="block"` dhe kthehet vargu MathML natyror.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: Injekton në dokument fletën e stilit të tipografisë dhe rregullat bazë të renditjes; nëse `doc` mungon, kthen `false`. Injeksioni i parë kthen `true`; nëse elementi ekziston tashmë ose ka fletë stili me të njëjtën përmbajtje, kthen `false`. Kalimi i një `css_url` tjetër përditëson adresën e lidhjes ekzistuese.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: Gjeneron vargun `<link data-webc-math>` dhe `<style data-webc-math>` inline për kokën e faqes statike.
- Eksportohen konstantet `MATH_CSS`, `MATH_CSS_URL` dhe `MATH_FONT_FAMILY`, të cilat ofrojnë përkatësisht rregullat bazë të renditjes, adresën parazgjedhore të tipografisë dhe emrin e familjes së tipografisë `m`.
