# Lyssna på klick utanför element

Lyssnar på klickhändelser på sidan och anropar en callback när klickmålet inte befinner sig inom den angivna rot-noden. Lämpligt för att dölja flytande lager och rullgardinsmenyer.

## Exempel på användning

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parametrar och returvärden

- `root`: Behållarnoden som utgör gränsen. Klick inuti den utlöser inte callbacken.
- `fn(event)`: Callback-funktionen som anropas när ett klick sker utanför området.
- Returnerar en städ-funktion för att ta bort den globala klicklyssnaren.
