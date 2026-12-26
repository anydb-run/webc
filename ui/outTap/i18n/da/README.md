# Lytter til klik uden for et element

Lytter efter klik på siden. Når klikmålet ikke befinder sig inde i den angivne rodnodde, udløses callback-funktionen. Velegnet til at lukke flydende lag og rullemenuer.

## Nøglepunkter for integrering

Overfør den rodnod, der skal beskyttes, samt `fn(event)`. Klik på rodnoden og dens underknuder ignoreres. Når popup-laget lukkes, kaldes den returnerede frakoblingsfunktion; ved genåbning bindes den igen for at undgå, at et allerede skjult popup-lag fortsat reagerer på klik.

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
