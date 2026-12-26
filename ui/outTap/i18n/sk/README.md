# Počúvanie kliknutí mimo prvku

Počúva udalosti kliknutí na stránke a spúšťa spätné volanie, keď sa kliknutie nenachádza vnútri určeného koreňového uzla. Vhodné na zatváranie pop-upov a rozbaľovacích ponúk.

## Kľúčové body pripojenia

Odovzdajte koreňový uzol, ktorý má byť chránený, a `fn(event)`. Kliknutia v koreňovom uzle a v jeho poduzloch sa ignorujú. Pri zatvorení panela zavolajte vrátenú funkciu na odpojenie a po opätovnom otvorení znova pripojte, aby skrytý panel naďalej nereagoval na kliknutia.

## Príklad použitia

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parametre a návratové hodnoty

- `root`：uzol hranicového kontajnera; kliknutia vnútri nevyvolajú spätné volanie
- `fn(event)`：spätné volanie spustené pri kliknutí mimo oblasti
- Vráti funkciu na vyčistenie, ktorá odstráni globálne počúvanie kliknutí
