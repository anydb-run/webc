# En-klikk-kopieringsknapp-komponent（med suksessindikator og automatisk nullstilling）

Plattformuavhengig kopieringskontroll som kjører med samme sett av funksjonelle primanter på Web og Lynx.

## Brukseksempel

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Parameters

- `dom`: målknute for montering
- `textGet`: funksjon som leser ut teksten som skal kopieres ved klikk `() => string`
- Returverdi: `unmount()`-rydningsfunksjon, fjerner hendelser og språkabonnement
