# Animacion ngarkimi vetëm me CSS

Komponentë e lehtë e animacionit ngarkues në formë unaze, e realizuar vetëm me stile dhe e bazuar në tokenët e dizajnit `Lg`; si parazgjedhje përdor një gamë ngjyrash gri neutrale dhe të përmbajtur (mund të mbishkruhet përmes `--c-load`), përshtatet automatikisht me cilësimet për reduktimin e lëvizjes dhe nuk eksporton asnjë kod JS në kohë ekzekutimi.

## Shembuj përdorimi

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Shpjegim i klasave të stileve

- `.Load`: tregues ngarkimi në formë unaze me përmasa parazgjedhëse `24x24px`
- `.Load.Sm`: tregues kompakt me përmasa `16x16px`, i përshtatshëm për brenda rreshtit ose për butona
- `.Load.Big`: tregues ngarkimi i dukshëm me përmasa `36x36px`
- `.LoadBox`: kontejner vendmbajtës i qendërzuar (lartësi minimale e parazgjedhur `120px`), që përdoret zakonisht si vendmbajtës përpara montimit të përmbajtjes asinkrone
