# Lytta til klikk utanfor element

Lyttar til klikkehendingar på sida, og når klikkmalet ikkje er innanfor den oppgjevne rotknuten, blir callbacken utløyst; eignar seg til å lukke flytande lag og nedtrekksmenyar.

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
