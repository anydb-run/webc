# Billentyűzetes beviteli állapotok vizsgálata és akadálymentes aktiválás

Bekészít egy szerkeszthető beviteli elemek azonosítását, valamint az Enter / Space billentyűzettel történő aktiválás bekötését, hogy testreszabható gombok és globális gyorsbillentyűk használhatók legyenek.

## Használati példa

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Exportált interfészek

- `isEditable(el)`: Meghatározza, hogy a megadott elem `INPUT`, `TEXTAREA`, `SELECT` vagy szerkeszthető terület-e
- `onKeyTap(el, fn)`: Enter- és Space-billentyű aktiválást köt egy nem natív gomb elemhez, és visszaadja a bekötés feloldására szolgáló függvényt
