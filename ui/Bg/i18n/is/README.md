# Sléttur silkitraktur mjúkur ljósbakgrunnsdukur

Veitir vefsíðunni í heild samræmdan ljósgráhvítan silkitraktan mjúkan ljósbakgrunn og endurstillingu á grunnuppsetningu; hægt er að endurnýta `.Bg` í sjálfstæðum duka-rúmum.

## Aðgangsráðstefnur

Í aðgangspunkti forritsins er nóg að innflytja `import './ui/Bg/_.js'` einu sinni til að beita bakgrunni og letreglum á allri síðunni. Fyrir staðbundna íhluti er flokkurinn `Bg` notaður. Engin festingarafturköll né afburðarhandföng eru til staðar.

## Dæmi um notkun

```js
const canvas = $div('Bg')
```

## Lýsing á stíl

- Í `@layer base` er samkvæmt stillt glóbal óseríflettri breytileg leturgerð `t` fyrir `html, :host`, slétta rúllun og fínstilling leturgerðar, til að koma í veg fyrir yfirskrift á staðbundu forgangseinkenni íhluta
- Á `html, body` er sjálfkrafa stilltur fastur sjónsviðsbakgrunnur `svg/bg.svg` og aðalrökt `var(--c-ink, #111)`
- Fyrir `code, kbd, samp, pre` og aðgerðarflokkinn `.Mono` (þar á meðal `.Mono > input` / `.Mono > textarea`) er samkvæmt stillt jafnbreidd leturgerð `c`, og `font-family: inherit` er virkjað fyrir formarekstur
- Stílflokkurinn `.Bg` má beint nota til að fylla bakgrunn staðbundinna svæða
