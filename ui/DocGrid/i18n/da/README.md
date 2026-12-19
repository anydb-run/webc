# Skelet til responsiv dokumentation og justeret sideopbygning

Et ren stilbaseret responsivt gittersystem, der genbruger `Lg`-layouttokens og leverer `.PageW`-rammen med maksimal bredde og justering samt standarder for tredelt dokumentation (`.DocGrid`) og todelt præsentation (`.Col2`).

## Vigtige punkter ved integrering

Importér stilen ved sidens indgangspunkt, og placer de eksisterende noder i rækkefølgen venstre sidepanel, hovedindhold og indholdsfortegnelse. Hvis der ingen indholdsfortegnelse er, tilføjes `NoToc` til beholderen; hvis der ingen sidepanel er, tilføjes `NoSide`. Skift mellem breakpoints håndteres af CSS, så siden skal ikke registrere en lytter til vinduets størrelse.

## Brugseksempel

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Beskrivelse af stilklasser

- `.PageW`：genanvender `--w-max` (standardværdi `1360px`) og `--pad-x` og holder venstre- og højrejustering på pixelniveau med `.Nav` (sidedele og lignende behøver ikke længere kompenseres med negativ margin)
- `.DocGrid` får hovedindholdet til at fylde den resterende bredde mellem de to sidepaneler. Sidepanelet er som bredst `236px`, og indholdsfortegnelsen er som bredst `216px`; de er henholdsvis begrænset til `34%` og `24%` af beholderens bredde. Når viewport-bredden ikke overstiger `1100px`, skjules den højre `.Toc`; når den ikke overstiger `760px`, samles layoutet i én kolonne.
- `.DocGrid.NoSide`: To-kolonnelayout uden venstre navigationsbjælke
- `.DocGrid.NoToc`: Når der ikke er nogen sideindholdsfortegnelse til højre, frigøres den højre kolonne, så hovedindholdet kan udnytte den resterende bredde (kan kombineres med `.WideSide` og `.NoSide`).
- `.DocGrid.WideSide` øger sidepanelets maksimale bredde til `252px`, hvilket er velegnet til tidslinjekort. Når viewport-bredden ikke overstiger `1180px`, skjules indholdsfortegnelsen; når den ikke overstiger `860px`, samles layoutet i én kolonne.
- `.Col2` bruger Flex til at gøre de to `.Col`-underkolonner lige brede. Når viewport-bredden ikke overstiger `900px`, placeres de to kolonner over og under hinanden.
