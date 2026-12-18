# Legado kaj skribo de loke persistaj ŝlosil-valoroj

Sekure enkapsulas la legadon kaj skribadon de kordoj en la retumila `localStorage`, kongrue al SSR aŭ medioj sen konservaj permesoj.

## Ekzemploj de uzo

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Eksportitaj interfacoj

- `storeRead(key)`：Legas ŝlosil-valoron kiel kordon; sen konservila medio aŭ se la valoro estas malplena, revenas malplenan kordon
- `storeWrite(key, val)`：Skribas ŝlosil-valoron kiel kordon; se `key` estas malplena aŭ la medio ne subtenas, silente preterlasas
