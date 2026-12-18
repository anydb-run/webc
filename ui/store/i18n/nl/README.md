# Lokale persistente key-value-lees- en schrijfacties

Beveiligde wrapper voor stringlezing en -schrijving in de browser-`localStorage`, compatibel met SSR of omgevingen zonder opslagtoestemming.

## Gebruiksvoorbeeld

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Geëxporteerde interfaces

- `storeRead(key)`: Leest een string-kenwaarde; geeft een lege string terug als er geen opslagomgeving beschikbaar is of de waarde leeg is
- `storeWrite(key, val)`: Schrijft een string-kenwaarde; slaat stil over als `key` leeg is of de omgeving dit niet ondersteunt
