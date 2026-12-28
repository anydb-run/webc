# Helyi tartós kulcs-érték-pár olvasása és írása

A böngésző `localStorage` karakterlánc-olvasásának és -írásának biztonságos csomagolása, SSR-rel vagy tárolási engedély nélküli környezetekkel kompatibilis.

## Csatlakozási fő pontok

Egy nem üres tárolási kulcsot és értékstringet kell átadni. A `storeRead(key)` üres stringet ad vissza, ha nincs rekord, vagy a tároló nem érhető el. Strukturált adatok mentése esetén a hívó fél választja meg a kódolási módot. A különböző komponensek külön kulcsokat használjanak, hogy ne írják felül egymás beállításait.

## Használati példa

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Exportált interfészek

- `storeRead(key)`: Karakterlánc kulcs-érték-pár olvasása; tárolási környezet hiányában vagy üres érték esetén üres karakterláncot ad vissza
- `storeWrite(key, val)`: Karakterlánc kulcs-érték-pár írása; ha a `key` üres, vagy a környezet nem támogatja, némán átugorja a műveletet
