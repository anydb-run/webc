# Počúvanie kliknutí mimo prvku

Počúva udalosti kliknutí na stránke a spúšťa spätné volanie, keď sa kliknutie nenachádza vnútri určeného koreňového uzla. Vhodné na zatváranie pop-upov a rozbaľovacích ponúk.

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
