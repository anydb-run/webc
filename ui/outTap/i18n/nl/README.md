# Buitenklikluisteraar

Luistert naar klikgebeurtenissen op de pagina. Wanneer het klikdoel zich niet binnen het opgegeven root-knooppunt bevindt, wordt de callback geactiveerd. Geschikt voor het sluiten van zwevende lagen en vervolgkeuzemenu's.

## Gebruiksvoorbeeld

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parameters en retourwaarden

- `root`: het grenscontainerknooppunt; klikken in het element activeert de callback niet
- `fn(event)`: de callbackfunctie die wordt geactiveerd bij een klik in het buitenste gebied
- Retourneert een opruimfunctie om de globale klikluisteraar te verwijderen
