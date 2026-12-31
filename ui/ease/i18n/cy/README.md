# Cynnydd animeiddio a llyfnu

Cyfrifwch glyffiau, safleoedd a thryloywder ar yr un llinell amser. Dim ond mewnforio'r ffwythiannau yn ôl yr angen sydd raid; nid oes angen cynfas na dyfais graffeg.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- Mae `clamp(x)` yn cyfyngu gwerth i 0 hyd 1. Galw `smooth(x)` ar werth yn yr amrediad hwn i arafu'r newid ar y ddau ben.
- Mae `progress(x, start, end)` yn dychwelyd cynnydd llinellol wedi'i gyfyngu i 0 hyd 1. Mae'r un paramedrau gan `ramp`, ond mae'n dychwelyd cynnydd llyfn. Trwy gyfnewid y gwerthoedd dechrau a diwedd, gellir chwarae yn ôl. Pan fydd y ddau'n gyfartal, mae'r cynnydd yn newid yn syth o 0 i 1 ar yr amser hwnnw.
- `press(x, start, end, power = 2.2)` Dychwylir cynnydd gwasgu hygyraddiedig pwer, gyda dechrau meddal a gosod cyflym ar y diwedd. Po fwyaf yw `power`, y pryd yw'r tarriant cyn y cyffwrdd.
- `settle(t, damping = 18, freq = 34)` Dychwylir pwl effaith sinoidal gwrthioredig ar ôl moment cyffwrdd. Pan fo `t <= 0`, dychwylir 0, addas ar gyfer gosod gollyngiad bach wrth osod neu adluniad.
- Mae `mix(a, b, u)` yn interpolu yn ôl cymhareb. Pan fydd y gymhareb y tu allan i 0 hyd 1, mae'n ymestyn i'r un cyfeiriad.
- Mae `follow(from, to, rate, dt, eps = 0)` yn agosáu'n esbonyddol at y targed yn ôl yr eiliadau a aeth heibio `dt`. Po fwyaf yw'r `rate` positif, cyflymaf y mae'n dilyn. Ar ôl trosglwyddo `eps` positif, os yw'r pellter sy'n weddill yn llai na'r gwerth hwnnw, dychwelir y targed yn syth, sy'n hwyluso stopio diweddaru.
- Mae `TURN` yn cynrychioli un cylch llawn mewn radianau.

Nid yw'r ffwythiannau'n cadw cyflwr chwarae, nid ydynt yn creu amseryddion, ac nid oes angen eu dadlwytho.
