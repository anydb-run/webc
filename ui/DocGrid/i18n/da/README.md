# Skelet til responsiv dokumentation og justeret sideopbygning

Et ren stilbaseret responsivt gittersystem, der genbruger `Lg`-layouttokens og leverer `.PageW`-rammen med maksimal bredde og justering samt standarder for tredelt dokumentation (`.DocGrid`) og todelt præsentation (`.Col2`).

## Brugseksempel

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Beskrivelse af stilklasser

- `.PageW`：genanvender `--w-max` (standardværdi `1360px`) og `--pad-x` og holder venstre- og højrejustering på pixelniveau med `.Nav` (sidedele og lignende behøver ikke længere kompenseres med negativ margin)
- `.DocGrid`: De tre kolonner fylder hele `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`). På smalle skærme foldes den højre `.Toc` automatisk sammen til én kolonne.
- `.DocGrid.NoSide`: To-kolonnelayout uden venstre navigationsbjælke
- `.DocGrid.NoToc`: Når der ikke er nogen sideindholdsfortegnelse til højre, frigøres den højre kolonne, så hovedindholdet kan udnytte den resterende bredde (kan kombineres med `.WideSide` og `.NoSide`).
- `.DocGrid.WideSide`: Udvider den venstre kolonne med `--w-side-wide` (velegnet til sideindholdsfortegnelse med tidslinjekort) og foldes til én kolonne ved skærmstørrelser under `860px`.
- `.Col2`: Container med to lige brede kolonner (bruges sammen med `.Col`-underkolonner), folder sammen til en enkelt kolonne under `900px`
