# Containeir beag dà-chrìoch airson sreathan-sgrolachaidh firtuail a chur os cionn a chèile

Falach na bàraichean-sgrolaidh thùsail agus tarraingeadh sleamhainn a tharraing air an dà aghaidh, a’ co-chòrdadh ri `scroll-view` ann an Web agus Lynx.

## Eisimpleir cleachdaidh

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Paramadairean agus luachan tilleadh

- `dom`：nòd-àrd-ùidh taobh a-muigh le àirde no leud stèidhichte
- `axis`: stiùireadh sgrolaidh, `‘v’` (inghearach) no `‘h’` (còmhnard)
- `cls`: ainm clasa stoidhle a chur ris
- `[inner, unmount, sync]` a thilleadh: comh-phàirt-inntrigidh, gnìomh-sguabadh agus gnìomh ath-rèiteachaidh meud
