# Lytter til klik uden for et element

Lytter efter klik på siden. Når klikmålet ikke befinder sig inde i den angivne rodnodde, udløses callback-funktionen. Velegnet til at lukke flydende lag og rullemenuer.

## Brugs eksempel

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parametre og returværdier

- `root`: Grænsebeholder-noden. Klik inde i nodden udløser ikke callback-funktionen.
- `fn(event)`: Callback-funktionen, der udløses ved klik i det ydre område.
- Returnerer en oprydningsfunktion til at fjerne den globale kliklytter.
