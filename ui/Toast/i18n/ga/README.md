# Barra beag fógraíochta carntha (tacaíonn le gnáthstaid agus staid earráide)

Taispeánann sé barraí fógraí atá carntha ar an gcearnóg thuas ar dheis den scáileán, ar féidir a dhúnadh go láimh nó a imíonn go huathoibríoch, agus tá sé comhoiriúnach le Web agus Lynx.

## Sampla úsáide

```js
import { toast, toastErr } from './Toast/_.js'

toast('Athruithe sábháilte', 3)
toastErr('The network request failed')
```

## Paraiméadair agus aschur

- taispeánann barra fógra agus tugann sé ar ais an fheidhm dhúnaithe `close()`, ní dhúnfar go huathoibríoch é nuair atá `timeout_s = 0`
- taispeánann barra fógra le stíl earráide dearga
- an t-asmhallartóir réamhshocraithe mar an gcéanna le `toast`
