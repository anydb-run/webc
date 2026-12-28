# Lokale persistente key-value-lees- en schrijfacties

Beveiligde wrapper voor stringlezing en -schrijving in de browser-`localStorage`, compatibel met SSR of omgevingen zonder opslagtoestemming.

## Belangrijke punten voor integratie

Geef een niet-lege opslagsleutel en een waarde als string door. `storeRead(key)` geeft een lege string terug als er geen record is of als de opslag niet beschikbaar is. Wanneer gestructureerde gegevens moeten worden opgeslagen, kiest de aanroeper de coderingsmethode. Gebruik voor verschillende componenten onafhankelijke sleutels om te voorkomen dat elkaars voorkeuren worden overschreven.

## Gebruiksvoorbeeld

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Geëxporteerde interfaces

- `storeRead(key)`: Leest een string-kenwaarde; geeft een lege string terug als er geen opslagomgeving beschikbaar is of de waarde leeg is
- `storeWrite(key, val)`: Schrijft een string-kenwaarde; slaat stil over als `key` leeg is of de omgeving dit niet ondersteunt
