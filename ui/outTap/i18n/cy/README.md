# Gwrando ar glicio y tu allan i elfennau

Gwrando ar ddigwyddiadau clicio'r dudalen; pan nad yw targed y clicio y tu mewn i'r nodyn gwreiddyn a benodwyd, caiff y ffwythiant adfer ei ysgogi, sy'n addas ar gyfer cau haenau arnofio a dewisfeydd islaw.

## Enghraifft o ddefnydd

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Paramedrau a gwerthoedd dychwelyd

- `root`: nod y cynhwysydd ffiniol; ni chaiff clicio y tu mewn iddo ysgogi'r ffwythiant adfer
- `fn(event)`: ffwythiant adfer a ysgogir pan gaiff clicio y tu allan i'r ardal
- Dychwela ffwythiant glanhau i dynnu'r gwrando clicio cyffredinol
