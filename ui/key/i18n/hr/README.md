# Provjera stanja tipkovničkog unosa i pokretanje pristupačnosti

Omogućuje određivanje uredivih elemenata za unos te povezivanje aktivacije tipkama Enter / Space, namijenjeno prilagođenim gumbima i globalnim tipkovničkim prečacima.

## Primjer upotrebe

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Izvozena sučelja

- `isEditable(el)`: provjerava je li čvor `INPUT`, `TEXTAREA`, `SELECT` ili uredivo područje
- `onKeyTap(el, fn)`: povezuje čvor koji nije izvorni gumb s pokretanjem tipkama `Enter` i `Space` te vraća funkciju za raskid veze
