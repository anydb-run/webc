# Lytta til klikk utanfor element

Lyttar til klikkehendingar på sida, og når klikkmalet ikkje er innanfor den oppgjevne rotknuten, blir callbacken utløyst; eignar seg til å lukke flytande lag og nedtrekksmenyar.

## Nøkkelpunkt ved tilkopling

Pass inn rotknuten som skal vernast, og `fn(event)`. Klikk på rotknuten og i underknutane hans blir ignorerte. Når popup-laget blir lukka, kallar du den returnerte avkoplingsfunksjonen. Når det blir opna på nytt, kople du det på nytt, slik at eit popup-lag som allereie er skjult, ikkje framleis reagerer på klikk.

## Bruksempel

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parametrar og returverdi

- `root`：Grenseknuten for behaldaren; klikk innanfor utløyser ikkje callbacken
- `fn(event)`：Callbackfunksjonen som blir utløyst ved klikk utanfor området
- Returnerer ein oppryddingsfunksjon for å fjerne den globale klikklyttinga
