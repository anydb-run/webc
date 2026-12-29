# Plag-in logadh a-steach le ùghdarrasachd treas-phàrtaidh

Plag-in logadh a-steach fa leth airson cunntasan treas-phàrtaidh, ag amas air [Auth](../Auth/), a' cur a-steach ath-fhreagairtean ùghdarrasachaidh agus liosta àrd-ùrlaran a rèir feuma, agus a' luchdadh [DropBar](../DropBar/) gu dinimigeach nuair a thèid foirm-logaidh a-steach fhosgladh。

## Cleachdadh

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Tha paramadairean air an dèanamh a-steach a rèir an àite: `(authorize, provider_li)`。
- Tha cruth gach eileamaid mar seo: `[ainm-taisbeanaidh, ainm-clasa CSS, ID àireamhach an àrd-ùrlair]`; feumar na IDan `1` gu `8` a sheachnadh。
- `provider_li.js` a' toirt a-steach naoi àrd-ùrlaran cumanta còmhla ri stoidhlichean ìomhaighean co-fhreagarrach; nuair a thathar a' cleachdadh àrd-ùrlaran sònraichte, chan eil feum air a' sgrìobhainn seo a thoirt a-steach。
