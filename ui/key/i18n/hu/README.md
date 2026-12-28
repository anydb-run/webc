# Billentyűzetes beviteli állapotok vizsgálata és akadálymentes aktiválás

Bekészít egy szerkeszthető beviteli elemek azonosítását, valamint az Enter / Space billentyűzettel történő aktiválás bekötését, hogy testreszabható gombok és globális gyorsbillentyűk használhatók legyenek.

## Beépítési tudnivalók

Amikor billentyűzetes aktiválást épít be egy egyéni vezérlőhöz, az `onKeyTap(el, fn)` függvénnyel kösse le az Enter- és a szóközbillentyűt; a leválasztáskor hívja meg az általuk visszaadott leválasztó függvényt. A natív gomboknak már megvan a billentyűzetes aktiválási viselkedésük. Az oldalszintű gyorsbillentyűknél az `isEditable(event.target)` függvénnyel először zárhatja ki a szövegbeviteli mezőket.

## Használati példa

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Exportált interfészek

- `isEditable(el)`: Meghatározza, hogy a megadott elem `INPUT`, `TEXTAREA`, `SELECT` vagy szerkeszthető terület-e
- `onKeyTap(el, fn)`: Enter- és Space-billentyű aktiválást köt egy nem natív gomb elemhez, és visszaadja a bekötés feloldására szolgáló függvényt

## Listák, rácsok és lapfülek

- A `verticalStep(event)` felfelé nyomva `-1`-et, lefelé nyomva `1`-et ad vissza.
- A `horizontalStep(event, root?)` az olvasási irány alapján kezeli a bal- és jobb iránybillentyűket. Alapértelmezés szerint a dokumentum irányát használja; ha tartályt ad meg, a tartály tényleges elrendezési irányát követi.
- Mindkét függvény kizárólag az adott iránybillentyű alapértelmezett viselkedését akadályozza meg. Egyéb billentyűk, IME-bemutatóban lévő billentyűnyomások, valamint már kezelt események esetén `0`-t adnak vissza.
- A `cycleIndex(index, delta, size)` `1` vagy `-1` lépésközzel ciklikusan halad a lista végpontjai között. Ha nincs kiválasztott elem, az első vagy az utolsó elemtől indul; üres lista esetén `-1`-et ad vissza.
