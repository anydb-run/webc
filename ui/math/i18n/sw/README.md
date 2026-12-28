# math: Kigeuzi kidogo cha LaTeX hadi MathML asili na kupakia fonti kadiri inavyohitajika

Inatumia JS tupu kufunga fomula za LaTeX kuwa MathML asilia. Inashiriki na [Markdown](../../../markdown/i18n/zh/README.md) mantiki ya [scan](../../../scan/i18n/zh/README.md) ya kusanya herufi, uendano wa mapambo na uhamishaji, bila utegemezi wa uchanganuzi wa ndege ya tatu.

## Mambo muhimu ya kuunganisha

Uitaji mdogo zaidi `mathml(tex)` unrudisha mstari wa HTML wa fomula ya ndani. Ikiwa fomula inahitaji mstari wake pekee, pitisha `true` kama kigezo cha pili. Kwenye kivinjari unaweza kutumia `mathFontEnsure(url)` kupakia fonti; kwa kurasa tulivu tumia `mathHeadHtml(url)` kuzalisha maudhui ya kichwa.

## Matumizi

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Katika uzalishaji wa tovuti tulivu (SSG), lebo za kichwa huwekwa tu kwenye kurasa zenye fomula kulingana na usanidi wa site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Sifa

- Changanua na kutoa kila usemi wa kiwango cha juu, huku ukihifadhi msimbo chanzo wa fomula ndani ya `<annotation encoding="application/x-tex">`
- Husaidia alama za juu na chini, sehemu, mizizi, matriki, `cases`, `align`, herufi za Kigiriki na opereta za calculus
- Wakati wa kuingiza moduli, `18s@0.2.26/m.css` hupakiwa kiotomatiki. Tovuti inaweza kuubadilisha kwa kutumia `math.font` ya `site.nt`; kurasa zisizo na fomula hazina gharama ya fonti wala programu.

## Vigezo na vitoleo

- Chaguo-msingi ni `mathml(tex, block = false)`: `tex` ni msimbo chanzo wa LaTeX, na ikiwa `block` ni kweli `display="block"` huongezwa, na unrudisha mstari wa MathML asilia.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: Huingiza hoja za fonti na kanuni za msingi za mpangilio kwenye hati; ikiwa `doc` haipo `false` hurudishwa. Uingizaji wa kwanza unrudisha `true`, huku `false` ikirudishwa ikiwa tayari ipo au kuna hoja yenye maudhui yanayolingana. Ikiwa `css_url` tofauti inapitishwa, anwani ya kiungo kilichopo hujasasishwa.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: Huzalisha mstari wa `<link data-webc-math>` na `<style data-webc-math>` ya ndani unaotumiwa kwenye kichwa cha kurasa tulivu.
- Viistahili `MATH_CSS`, `MATH_CSS_URL` na `MATH_FONT_FAMILY` vinatolewa, vikitoa mtawalia kanuni za msingi za mpangilio, anwani ya chaguo-msingi ya fonti na jina la familia ya fonti `m`.
