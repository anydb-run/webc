# math: lahka pretvorba LaTeXa v izvorni MathML in nalaganje pisav po potrebi

Z uporabo čistega JS-ja prevedemo formule LaTeX v izvorni MathML. Logiko skeniranja znakov, ujemanja oklepajev in eskalacije deli s [Markdownom](../../../markdown/i18n/zh/README.md) prek [scan](../../../scan/i18n/zh/README.md), brez odvisnosti od tujih parserjev.

## Ključne točke vključitve

Najmanjši klic `mathml(tex)` vrne HTML-niz za vstavljeno formulo. Če formula potrebuje lastno vrstico, kot drugi parameter prenesite `true`. Na strani brskalnika lahko za nalaganje pisav uporabite `mathFontEnsure(url)`, za statične strani pa z `mathHeadHtml(url)` ustvarite vsebino glave.

## Uporaba

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Pri generiranju statičnih strani (SSG) se oznake glave vstavijo samo na straneh s formulami, skladno s konfiguracijo site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Značilnosti

- Posamično analiziramo in izpišemo izraze najvišje ravni, pri čemer v `<annotation encoding="application/x-tex">` ohranimo izvorno kodo formule.
- Podpira nad- in podpisanje, ulomke, korene, matrike, `cases`, `align`, grške črke ter operaterje diferencialnega in integralnega računa
- Ob uvozu modula se samodejno dinamično naloži `18s@0.2.26/m.css`; spletna mesta lahko konfiguracijo prekrijejo z `math.font` v `site.nt`, strani brez formul pa nimajo nobene pisavne ali skriptne obremenitve.

## Parametri in izvozi

- Privzeti izvoz `mathml(tex, block = false)`: `tex` je izvorna koda LaTeX, `block` določa, ali naj se doda `display="block"`, funkcija vrne niz izvornega MathML-ja.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: v dokument vstavi preglednico slogov za pisave in osnovna pravila oblikovanja. Če `doc` ni podan, vrne `false`. Prva vstavitev vrne `true`, če pa je preglednica slogov že prisotna ali ima enako vsebino, vrne `false`. Z drugačnim `css_url` se posodobi obstoječa povezava.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: ustvari niza `<link data-webc-math>` in vstavljenega `<style data-webc-math>` za uporabo v glavi statične strani.
- Izvozijo se konstante `MATH_CSS`, `MATH_CSS_URL` in `MATH_FONT_FAMILY`, ki zagotavljajo osnovna pravila oblikovanja, privzeti naslov pisave oziroma družino pisav `m`.
