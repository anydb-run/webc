# Skjelett for responsiv dokumentasjon og justert sideoppsett

Eit rein-stil responsivt rutesystem som gjenbrukar `Lg`-oppsettsmarkørar og gjev `.PageW`-rammer for justert maksimal breidd, tre-kolonnes dokumentoppsett (`.DocGrid`) og to-kolonnes presentasjon (`.Col2`).

## Brukareksempel

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Forklaring av stilklassar

- `.PageW`：gjenbruk `--w-max` (standard `1360px`) og `--pad-x`, og hald pixelnøyaktig justering til høgre og venstre med `.Nav` (sidefelt og anna innhald treng ikkje lenger negativ margin-kompensasjon)
- `.DocGrid`: Dei tre kolonnane fyller heile breidda av `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`). På smale skjermar blir `.Toc` til høgre automatisk bretta saman og heile layouten blir til éi kolonne
- `.DocGrid.NoSide`: Topplett oppsett når det ikkje er noko navigeringsfelt til venstre.
- `.DocGrid.NoToc`: Når det ikkje finst noko innhaldsregister til høgre, blir den høgre kolonnen frigjord slik at hovudteksten kan nytte restebreidda (kan kombinerast med `.WideSide` og `.NoSide`)
- `.DocGrid.WideSide`: Gjer venstre kolonne breiare (`--w-side-wide`, høveleg for innhaldsregister med tidslinjekort). Under `860px` blir layouten bretta saman til éi kolonne
- `.Col2`: Behaldar med to like breie kolonnar (brukast saman med underkolonnar av typen `.Col`). Under `900px` blir han bretta saman til éi kolonne.
