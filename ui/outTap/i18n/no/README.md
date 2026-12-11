# Lytte til klikk utenfor et element

Lytter etter klikk på siden. Når klikkmålet ikke befinner seg innenfor den angitte rotknuten, utløses en tilbakekallingsfunksjon. Egningsområdet inkluderer å lukke flytende paneler og nedtrekksmenyer.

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
