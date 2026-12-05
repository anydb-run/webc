# Komponente ng button para sa one-click na pagkopya (may tagumpay na status prompt at awtomatikong pag-reset)

Isang cross-platform na kontrol para sa pagkopya, na tumatakbo sa Web at Lynx gamit ang parehong set ng mga functional primitive.

## Halimbawa ng paggamit

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Mga paliwanag sa parameter

- `dom`: Ang target na node kung saan ikakabit
- `textGet`: Isang function na `() => string` para basahin ang text na kokopyahin kapag pinindot
- Return value: `unmount()` na cleanup function, na sumisira sa mga event at language subscription
