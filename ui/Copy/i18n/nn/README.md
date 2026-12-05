# Ein-klikk-kopieringsknapp-komponent (med statusvarsel om suksess og automatisk tilbakestilling)

Plattformuavhengig kopieringskontroll som køyrer med same sett av funksjonelle primitive i Web og Lynx.

## Brukseksempel

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Parameterbeskriving

- `dom`: målnode for montering
- `textGet`: funksjon som les teksten som skal kopierast ved kopiingklikk `() => string`
- Returverdi: `unmount()`-ryddefunksjon som fjernar hendingar og språkabonnement
