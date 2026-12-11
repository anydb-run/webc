# Helyi tartós kulcs-érték-pár olvasása és írása

A böngésző `localStorage` karakterlánc-olvasásának és -írásának biztonságos csomagolása, SSR-rel vagy tárolási engedély nélküli környezetekkel kompatibilis.

## Használati példa

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Exportált interfészek

- `storeRead(key)`: Karakterlánc kulcs-érték-pár olvasása; tárolási környezet hiányában vagy üres érték esetén üres karakterláncot ad vissza
- `storeWrite(key, val)`: Karakterlánc kulcs-érték-pár írása; ha a `key` üres, vagy a környezet nem támogatja, némán átugorja a műveletet
