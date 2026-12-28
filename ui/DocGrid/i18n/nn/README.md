# Skjelett for responsiv dokumentasjon og justert sideoppsett

Eit rein-stil responsivt rutesystem som gjenbrukar `Lg`-oppsettsmarkørar og gjev `.PageW`-rammer for justert maksimal breidd, tre-kolonnes dokumentoppsett (`.DocGrid`) og to-kolonnes presentasjon (`.Col2`).

## Viktige punkt ved integrering

Importer stilen ved inngangen til sida, og plasser dei eksisterande nodane i rekkjefølgja venstresidefelt, hovudinnhald og innhaldsliste. Dersom det ikkje finst nokon innhaldsliste, legg du `NoToc` til behaldaren; dersom det ikkje finst noko sidefelt, legg du `NoSide` til. Brytarskifte hanterast av CSS, og sida treng ikkje registrere nokon lyttar for vindusstorleik.

## Brukareksempel

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Forklaring av stilklassar

- `.PageW`：gjenbruk `--w-max` (standard `1360px`) og `--pad-x`, og hald pixelnøyaktig justering til høgre og venstre med `.Nav` (sidefelt og anna innhald treng ikkje lenger negativ margin-kompensasjon)
- `.DocGrid` får hovudinnhaldet til å ta opp den resterande breidda mellom dei to sidefelta. Det breiaste sidefeltet er `236px`, og det breiaste innhaldsfeltet er `216px`; dei er i tillegg avgrensa til høvesvis `34%` og `24%` av breidda på behaldaren. Når skjermbreidda ikkje overstig `1100px`, blir `.Toc` på høgre side skjult, og når ho ikkje overstig `760px`, blir layouten samla til eitt felt.
- `.DocGrid.NoSide`: Topplett oppsett når det ikkje er noko navigeringsfelt til venstre.
- `.DocGrid.NoToc`: Når det ikkje finst noko innhaldsregister til høgre, blir den høgre kolonnen frigjord slik at hovudteksten kan nytte restebreidda (kan kombinerast med `.WideSide` og `.NoSide`)
- `.DocGrid.WideSide` aukar den maksimale breidda på sidefeltet til `252px`, noko som eignar seg for tidslinjekort. Når skjermbreidda ikkje overstig `1180px`, blir innhaldslista skjult, og når ho ikkje overstig `860px`, blir layouten samla til eitt felt.
- `.Col2` brukar Flex til å gi dei to underkolonnane `.Col` same breidd. Når skjermbreidda ikkje overstig `900px`, blir kolonnane stilte over og under kvarandre.
