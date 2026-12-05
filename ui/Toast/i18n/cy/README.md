# Bariau neges ysgafn sticio (yn cefnogi cyflyrau arferol a gwall)

Arddangos bariau neges arnofio yn sticio ar ben dde'r sgrin, y gellir eu cau â llaw neu sy'n diflannu'n awtomatig, yn gydnaws â Web a Lynx.

## Enghraifft ddefnydd

```js
import { toast, toastErr } from './Toast/_.js'

toast('Newidiadau wedi eu cadw', 3)
toastErr('Methiant cais rhwydwaith')
```

## Paramedrau ac allforio

- `toast(msg_or_render, timeout_s = 5, dom, cls)`：Dangos y bar neges a dychwelyd ffwythiant `close()` i ei gau; pan fo `timeout_s = 0`, nid yw'n cael ei gau'n awtomatig
- `toastErr(msg_or_render, timeout_s = 5, dom)`：Dangos bar neges mewn arddull gwall goch
- Allfori rhagosodedig yr un fath â `toast`
