# math: ľahký prekladač LaTeXu do natívneho MathML a dynamické načítavanie písem

Pomocou čistej JS kompilujeme vzorce LaTeX do natívneho MathML. Zdieľame s [Markdown](../../../markdown/i18n/zh/README.md) logiku skenovania znakov, párovania zátvoriek a eskapovania zo [scan](../../../scan/i18n/zh/README.md), bez externých analyzátorov.

## Kľúčové body integrácie

Minimálne volanie `mathml(tex)` vráti HTML reťazec inline vzorca. Ak má vzorec zaberat celý riadok, preveďte `true` ako druhý parameter. Na strane prehliadača možno použiť `mathFontEnsure(url)` na načítanie písma; pri statických stránkach `mathHeadHtml(url)` generuje obsah hlavičky.

## Použitie

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Pri generovaní statických stránok (SSG) sa hlavičkové štítky vkladajú len na stránkach s vzormi podľa konfigurácie site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Funkcie

- Analyzuje a vygeneruje jednotlivé výrazy na najvyššej úrovni, pričom zdrojový kód vzorca sa zachová v `<annotation encoding="application/x-tex">`
- Podpora horných a dolných indexov, zlomkov, odmocnín, matíc, prípadov `cases`, zarovnania `align`, gréckych písmen a operátorov diferenciálneho a integrálneho počtu
- Pri importovaní modulu sa automaticky dynamicky načíta `18s@0.2.26/m.css`. Lokalita konfiguráciu môže prepísať cez `math.font` v `site.nt`; stránky bez vzorcov majú nulové náklady na písmo aj skripty

## Parametre a exporty

- Predvolený export `mathml(tex, block = false)`: `tex` je zdrojový kód LaTeX, ak je `block` pravdivé, pridá sa `display="block"`. Vracia reťazec natívneho MathML.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: Vloží do dokumentu tabuľku štýlov písma a základné pravidlá typografie. Ak chýba `doc`, vráti `false`. Prvé vloženie vráti `true`; ak už existuje alebo je prítomná tabuľka štýlov s rovnakým obsahom, vráti `false`. Odoslanie iného `css_url` aktualizuje existujúcu adresu odkazu.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: Vygeneruje reťazce `<link data-webc-math>` a vnoreného `<style data-webc-math>` určené pre hlavičku statickej stránky.
- Exportované konštanty `MATH_CSS`, `MATH_CSS_URL` a `MATH_FONT_FAMILY` poskytujú postupne základné pravidlá typografie, predvolenú adresu písma a názov rodiny písem `m`.
