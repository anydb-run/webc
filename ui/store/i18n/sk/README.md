# Lokálne trvalé čítanie a zápis kľúč-hodnota

Bezpečne obaľuje čítanie a zápis reťazcov v prehliadačovom `localStorage`, kompatibilné s SSR alebo prostrediami bez oprávnení na ukladanie.

## Príklad použitia

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Exportované rozhrania

- `storeRead(key)`: Prečíta hodnotu reťazca podľa kľúča, v prostredí bez ukladania alebo pri prázdnej hodnote vráti prázdny reťazec
- `storeWrite(key, val)`: Zapíše hodnotu reťazca podľa kľúča, ak je `key` prázdny alebo prostredie operáciu nepodporuje, ticho ju preskočí
