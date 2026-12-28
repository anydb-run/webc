# math – lengvas LaTeX konvertavimas į natyvią MathML ir šriftų įkėlimas pagal poreikį

Naudodami gryną JS, LaTeX formules kompiiliuojamos į natūralųjį MathML. [Markdown](../../../markdown/i18n/zh/README.md) ir [scan](../../../scan/i18n/zh/README.md) moduliai bendrai naudoja simbolių skenavimo, skliaustų poravimo ir escape logiką; trečiųjų šalių analizavimo priklausomybių nėra.

## Pritaikymo pagrindai

Minimalus kvietimas `mathml(tex)` grąžina eilutinės formulės HTML eilutę. Jei formulė turi būti atskiroje eilutėje, antrąjį parametrą perduokite `true`. Naršyklės pusėje šriftams įkelti galima naudoti `mathFontEnsure(url)`, o statiniuose puslapiuose galvos dalį generuoja `mathHeadHtml(url)`.

## Naudojimas

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Statinių svetainių generavimas (SSG) galvos žymas įterpia tik puslapiuose, kuriuose yra formulių, pagal site.nt math.font konfigūraciją
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Savybės

- Kiekviena viršutinio lygio išraiška išskaičiuojama ir išvedama atskirai; formulių šaltinis išsaugomas `<annotation encoding="application/x-tex">` žymėje
- Palaikomi viršutiniai ir apatiniai indeksai, trupmenos, šaknys, matricos, `cases`, `align`, graikiškos raidės bei analizės operatoriai
- Importuojant modulį automatiškai dinamiškai įkeliamas `18s@0.2.26/m.css`; svetainė konfigūraciją gali pakeisti per `site.nt` parametrą `math.font`; puslapiuose be formulių šrifto ir skriptų sąnaudos lygios nuliui

## Parametrai ir eksportai

- Numatytasis eksportas `mathml(tex, block = false)`: `tex` – tai LaTeX šaltinis, kai `block` yra tiesa, pridedamas `display="block"`, grąžinama natūralaus MathML eilutė.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: dokumentui įterpiama šrifto stilių lentelė ir pagrindinės išvaizdos taisyklės; nepateikus `doc` grąžinama `false`. Pirmasis įterpimas grąžina `true`, jei stilius jau egzistuoja arba turi tokį patį turinį – grąžinama `false`. Pateikus kitą `css_url`, atnaujinama jau esanti nuorodos adresas.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: sugeneruoja statiniam puslapiui galvoje naudojamą `<link data-webc-math>` ir įterptą `<style data-webc-math>` eilutę.
- Eksportuojamos konstantos `MATH_CSS`, `MATH_CSS_URL` ir `MATH_FONT_FAMILY`, atitinkamai pateikiančios pagrindines išvaizdos taisykles, numatytą šrifto adresą ir šrifto šeimos pavadinimą `m`.
