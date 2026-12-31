# Gwrando ar glicio y tu allan i elfennau

Gwrando ar ddigwyddiadau clicio'r dudalen; pan nad yw targed y clicio y tu mewn i'r nodyn gwreiddyn a benodwyd, caiff y ffwythiant adfer ei ysgogi, sy'n addas ar gyfer cau haenau arnofio a dewisfeydd islaw.

## Pwyntiau cysylltu

Cyflwynwch y nod craidd sydd angen ei ddiogelu a `fn(event)`. Bydd cliciau yn y nod craidd a'i nodau isod yn cael eu hanwybyddu. Pan fydd yr haen bop-up yn cau, galwch y ffwythiant dadgysylltu a ddychwelir; pan fydd yn agor eto, cysylltwch eto er mwyn osgoi i haen bop-up sydd eisoes wedi'i cuddio barhau i ymateb i gliciau.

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
