# Könnyű, kétoldalas virtuális átfedő görgetősáv-konténer

Elrejti az eredeti görgetősávot, majd szuszpenziós, húzható csúszkákat rajzol mindkét tengelyen, kompatibilisen a Web és a Lynx `scroll-view` elemével.

## Példahasználat

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Paraméterek és visszatérési értékek

- Külső, rögzített magasságú vagy szélességű gazdacsomópont
- `axis`: a görgetés iránya, `'v'` (függőleges) vagy `'h'` (vízszintes)
- cls: további stílusosztály neve
- Visszaadja a `[inner, unmount, sync]` értéket: a tartalomtároló, a megsemmisítő függvény és az újraszámító függvény.
