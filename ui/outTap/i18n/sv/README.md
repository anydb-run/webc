# Lyssna på klick utanför element

Lyssnar på klickhändelser på sidan och anropar en callback när klickmålet inte befinner sig inom den angivna rot-noden. Lämpligt för att dölja flytande lager och rullgardinsmenyer.

## Viktiga anslutningspunkter

Skicka in rotnoden som ska skyddas och `fn(event)`. Klick på rotnoden och dess underordnade noder ignoreras. När pop-up-lagret stängs anropas den returnerade bortkopplingsfunktionen, och när det öppnas igen bindes den på nytt för att undvika att ett redan dolt pop-up-lager fortsätter att reagera på klick.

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
