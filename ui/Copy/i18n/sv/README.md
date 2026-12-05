# Komponent för enknapps-kopiering (med framgångsmeddelande och automatisk återställning)

Plattformöverskridande kopieringskontroll som körs med samma uppsättning funktionella primitiver både i Web och Lynx.

## Användningsexempel

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Parameterbeskrivning

- dom: Målnoden som ska monteras
- `textGet`：funktion som läser texten som ska kopieras när man klickar för att kopiera `() => string`
- Returvärde: `unmount()`-städningsfunktion, som avbryter händelse- och språkprenumerationer
