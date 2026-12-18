# Skjelett for responsiv dokumentasjon og justert sideoppsett

Et responsivt rutesystem basert utelukkende på stil, som gjenbruker `Lg`-oppsettstokene for å tilby `.PageW`-rammer med maksimal bredde og justering, samt standarder for tredelt dokumentasjon (`.DocGrid`) og todelt presentasjon (`.Col2`).

## Bruksempel

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Beskrivelse av stilklasser

- `.PageW`：Gjenbruk `--w-max` (standardverdi `1360px`) og `--pad-x`, og hold den pixelnøyaktig justert med `.Nav` til venstre og høyre (sideninnhold som sidefelt trenger ikke lenger kompenseres med negativ margin)
- `.DocGrid`: De tre kolonnene fyller ut `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`), og på smale skjermer foldes `.Toc` til høyre automatisk sammen til én kolonne
- `.DocGrid.NoSide`: Tolønnelayout uten navigasjon til venstre.
- `.DocGrid.NoToc`: Når det ikke finnes noen innholdsfortegnelse til høyre, frigjøres høyre kolonne slik at hovedinnholdet kan bruke den gjenværende bredden (kan kombineres med `.WideSide` og `.NoSide`)
- `.DocGrid.WideSide`: Utvider venstre kolonne (med `--w-side-wide`, egnet for innholdsfortegnelser med tidslinjekort), og foldes sammen til én kolonne under `860px`
- `.Col2`: Beholder med to like brede kolonner (bruk sammen med underkolonnene `.Col`). Under `900px` foldes den sammen til én kolonne.
