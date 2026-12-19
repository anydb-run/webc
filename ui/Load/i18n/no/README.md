# Ren CSS-lasteanimasjon

Kun å importere `Load` separat viser en ringformet lasteanimasjon. Hvis siden allerede har importert `Lg`, viderefører komponenten fargepaletten og glassbakgrunnen fra den. Du kan også angi ringens farge med `--c-load`. Komponentene tilpasser seg automatisk systeminnstillingen for reduserte bevegelseseffekter, og de eksporteres uten JS-kjøretid.

## Sentrale integreringspunkter

Plasser `Load`-noden i området som venter. Når forespørselen starter, setter du `aria-busy` på beholderen, og når den er ferdig, fjerner du indikatoren og gjenoppretter tilstanden. Bruk `Load Sm` i knapper, og sett samtidig den native `disabled`-egenskapen. Det er anropssiden som bestemmer når den gjenopptas.

## Bruksempel

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Beskrivelse av stilklasser

- `.Load`: Standard ringformet lasteanviser på `24x24px`
- `.Load.Sm`: Kompakt indikator på `16x16px` for linjebruk eller knappstørrelse
- `.Load.Big`: Iøynefallende lasteanviser på `36x36px`
- `.LoadBox` viser lasteanimasjonen sentrert i innholdsområdet, med en standard minimumshøyde på `120px`.
- `.LoadBox.LoadFloat` viser lasteanimasjonen sentrert i visningsvinduet. Dette passer for fasen hvor popup-kode ennå ikke er lastet ned og det ikke finnes noen popup-beholder på siden. Den blokkerer ikke klikk.
