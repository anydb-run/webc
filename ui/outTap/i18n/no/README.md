# Lytte til klikk utenfor et element

Lytter etter klikk på siden. Når klikkmålet ikke befinner seg innenfor den angitte rotknuten, utløses en tilbakekallingsfunksjon. Egningsområdet inkluderer å lukke flytende paneler og nedtrekksmenyer.

## Nøkkelpunkter for integrering

Overfør rotenoden som skal beskyttes, og `fn(event)`. Klikk på rotenoden og i dens underordnede noder ignoreres. Når popup-laget stenges, kalles den returnerte frakoblingsfunksjonen. Når det åpnes på nytt, kobles det til på nytt, slik at et allerede skjult popup-lag ikke lenger reagerer på klikk.

## Brukseksempel

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parametere og returverdier

- `root`: Grenseknuten. Klikk innenfor denne utløser ikke tilbakekallingen
- `fn(event)`: Tilbakekallingsfunksjonen som utløses ved klikk utenfor området
- Returnerer en oppryddingsfunksjon for å fjerne den globale klikklytteren
