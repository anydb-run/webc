# math – lett LaTeX-konvertering til nativ MathML og behovsbasert skriftinnlasting

Bruk rein JS til å kompilere LaTeX-formlar til opphavleg MathML. Deler teiknskanning, parentesparing og skunne-logikk frå [scan](../../../scan/i18n/zh/README.md) med [Markdown](../../../markdown/i18n/zh/README.md), utan avhengigheit av tredjepartsanalysatorar.

## Viktige punkt for integrering

Minste innkalling `mathml(tex)` gir attende ein HTML-streng for formel i tekstrøva. Send `true` som andre parameter dersom formelen skal stå på ei eiga linje. På klientsida kan du bruke `mathFontEnsure(url)` til å laste skrifttypen, og på statiske sider kan du bruke `mathHeadHtml(url)` til å generere hovudehaldet.

## Bruk

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Ved generering av statiske netstader (SSG) blir hovudtaggar berre setje inn på sider med formelar, i samsvar med konfigurasjonen `site.nt math.font`
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Funksjonar

- Analyser og vis ut toppekspressjonane ein etter ein, og hald formelkjeldekoden inne i `<annotation encoding="application/x-tex">`
- Støttar heva og senka indeksar, brøkar, røter, matriser, `cases`, `align`, greske bokstavar og operatorar innan differensial- og integralrekning
- Når modulen blir importert, blir `18s@0.2.26/m.css` automatisk lasta dynamisk. Netstaden kan overskrive konfigurasjonen med `math.font` i `site.nt`, og sider utan formelar har null overheng frå skrifttypar og skript

## Parametrar og eksportar

- Standardutgangen er `mathml(tex, block = false)`: `tex` er LaTeX-kjeldekoden, og dersom `block` er sant, blir `display="block"` lagt til. Metoden gir attende ein streng med opphavleg MathML.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: Set inn skrifttypeblad og grunnleggjande oppsettsreglar i dokumentet. Dersom `doc` manglar, returnerer metoden `false`. Den første innsettinga returnerer `true`; dersom stilen allereie finst eller har same innhald, returnerer metoden `false`. Ein annan `css_url` oppdaterer den eksisterande lenkja.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: Genererer `<link data-webc-math>`-taggen og den inline-embedde `<style data-webc-math>`-strengen som skal brukast i hovudet på statiske sider.
- Eksporterer konstantane `MATH_CSS`, `MATH_CSS_URL` og `MATH_FONT_FAMILY`, som høvesvis inneheld grunnleggjande oppsettsreglar, standardadressa til skrifttypen og skrifttypefamilienamnet `m`.
