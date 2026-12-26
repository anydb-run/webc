# Leughadh is sgrìobhadh iuchair-luach seasmhach ionadail

Tha e a' cuairteachadh gu sàbhailte leughadh is sgrìobhadh sreathan `localStorage` a' bhrobhsair, co-chòrdail ri SSR no ri àrainneachd gun chead stòraidh.

## Prìomh phuingean ceangail

Thoir a-steach iuchair stòraidh nach eil fhalamh agus sreath luach. Tilleas `storeRead(key)` sreath fhalamh nuair nach eil clàr ann no nach eil an stòr ri fhaighinn. Nuair a dh'fheumar dàta structarail a shàbhaladh, taghaidh an neach-gairm an dòigh chòdachaidh. Cleachd iuchraichean fa leth airson diofar cho-phàirtean gus nach cuir iad às do roghainnean a chèile.

## Eisimpleir cleachdaidh

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Eadar-aghaidhean air an cur a-mach

- `storeRead(key)`：A' leughadh luach iuchair mar shreath; ma tha an àrainneachd gun stòras no ma tha an luach falamh, thilleadh sreath fhalamh
- `storeWrite(key, val)`：A' sgrìobhadh luach iuchair mar shreath; ma tha `key` falamh no mura b' urrainn don àrainneachd taic a thoirt, leig seachad gu sàmhach
