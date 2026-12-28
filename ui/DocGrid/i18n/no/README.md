# Skjelett for responsiv dokumentasjon og justert sideoppsett

Et responsivt rutesystem basert utelukkende på stil, som gjenbruker `Lg`-oppsettstokene for å tilby `.PageW`-rammer med maksimal bredde og justering, samt standarder for tredelt dokumentasjon (`.DocGrid`) og todelt presentasjon (`.Col2`).

## Viktige punkter for integrering

Importer stilen ved inngangen til siden, og plasser de eksisterende nodene i rekkefølgen venstresidefelt, hovedinnhold og innholdsfortegnelse. Hvis det ikke finnes noen innholdsfortegnelse, legger du til `NoToc` på beholderen; hvis det ikke finnes noe sidefelt, legger du til `NoSide`. Brytepunkter håndteres av CSS, og siden trenger ikke å registrere noen lytter for vindustørrelse.

## Bruksempel

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Beskrivelse av stilklasser

- `.PageW`：Gjenbruk `--w-max` (standardverdi `1360px`) og `--pad-x`, og hold den pixelnøyaktig justert med `.Nav` til venstre og høyre (sideninnhold som sidefelt trenger ikke lenger kompenseres med negativ margin)
- `.DocGrid` sørger for at hovedinnholdet fyller den gjenværende bredden mellom de to sidefeltene. Sidefeltet er på høyt `236px`, innholdsfortegnelsen på høyt `216px`, begrenget til henholdsvis `34%` og `24%` av beholderens bredde. Når vinduets bredde ikke overstiger `1100px`, skjules `.Toc` på høyre side. Når bredden ikke overstiger `760px`, foldes layouten sammen til ett felt.
- `.DocGrid.NoSide`: Tolønnelayout uten navigasjon til venstre.
- `.DocGrid.NoToc`: Når det ikke finnes noen innholdsfortegnelse til høyre, frigjøres høyre kolonne slik at hovedinnholdet kan bruke den gjenværende bredden (kan kombineres med `.WideSide` og `.NoSide`)
- `.DocGrid.WideSide` øker sidefeltets maksimale bredde til `252px`, noe som passer for tidslinjekort. Når vinduets bredde ikke overstiger `1180px`, skjules innholdsfortegnelsen. Når bredden ikke overstiger `860px`, foldes layouten sammen til ett felt.
- `.Col2` bruker Flex til å gjøre de to underkolonnene `.Col` like brede. Når vinduets bredde ikke overstiger `900px`, vises kolonnene under hverandre.
