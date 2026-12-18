# Plaaslike persistente sleutel-waarde-lees- en skryfbediening

Beveiligde inkapseling van die blaaier se `localStorage`-string-lees- en skryfbediening, versoenbaar met SSR of omgewings sonder bergertoestemming.

## Gebruiksvoorbeelde

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Geëksporteerde koppelvlakke

- `storeRead(key)`: Lees ’n string-sleutelwaarde; gee ’n leë string terug as daar geen bergingomgewing is nie of as die waarde leeg is
- `storeWrite(key, val)`: Skryf ’n string-sleutelwaarde; slaan dit stilweg oor as `key` leeg is of die omgewing dit nie ondersteun nie
