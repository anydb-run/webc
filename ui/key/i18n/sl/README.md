# Preverjanje stanja tipkovničnih vnosov in sprožanje dostopnosti

Omogoča ugotavljanje ureljivih vnosnih elementov in povezovanje tipkovnične aktivacije s tipkama Enter / Space za uporabo z lastnimi gumbi in globalnimi bližnjicami.

## Primer uporabe

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Izvoženi vmesniki

- `isEditable(el)`：ugotovi, ali je vozlišče tipa `INPUT`, `TEXTAREA`, `SELECT` ali ureljivo območje
- `onKeyTap(el, fn)`: za vozlišča, ki niso nativni gumbi, poveže sprožitev s tipkama `Enter` in `Space` ter vrne funkcijo za preklic povezave
