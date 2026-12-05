# Co-phàirt putan lethbhreac le aon bhriogadh (le fiosrachadh staid soirbheachais agus ath-shuidheachadh fèin-obrachail)

Smachd-copachaidh ioma-àrd, a’ ruith fo Web agus Lynx leis an aon sheata de phrìomh-fhianaisean gnìomhach.

## Eisimpleir cleachdaidh

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Mìneachadh nam paramadairean

- `dom`: an nód targaid airson a cheangal
- an gnìomh a leughas an teacsa a thèid a chopaigeadh nuair a chlàicheadhar air a chopaigeadh `() => string`
- `unmount()` - gnìomh glanaidh, a’ sgrios thachartasan is fo-sgrìobhaidhean cànanach
