# Plaaslike persistente sleutel-waarde-lees- en skryfbediening

Beveiligde inkapseling van die blaaier se `localStorage`-string-lees- en skryfbediening, versoenbaar met SSR of omgewings sonder bergertoestemming.

## Integrasie-sleutelpunte

Gee 'n nie-leë stoor-sleutel en 'n waarde-string in. `storeRead(key)` gee 'n leë string terug wanneer daar geen rekord bestaan nie of die stoor nie beskikbaar is nie. Wanneer gestruktureerde data opgeslaan moet word, kies die aanroeper die koderingsmetode. Verskillende komponente gebruik onafhanklike sleutels om te voorkom dat elkeen se voorkeure oorskryf word.

## Gebruiksvoorbeelde

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Geëksporteerde koppelvlakke

- `storeRead(key)`: Lees ’n string-sleutelwaarde; gee ’n leë string terug as daar geen bergingomgewing is nie of as die waarde leeg is
- `storeWrite(key, val)`: Skryf ’n string-sleutelwaarde; slaan dit stilweg oor as `key` leeg is of die omgewing dit nie ondersteun nie
