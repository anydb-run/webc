# Pléascán logála isteach trí údarú tríú páirtí

Pléascán neamhspleách logála isteach trí chuntas tríú páirtí do [Auth](../Auth/), a chuireann cúlchomhad údaraithe agus liosta ardán isteach de réir mar is gá, agus a luchtóidh [DropBar](../DropBar/) go dinimiciúil nuair a osclaítear foirm logála isteach.

## Úsáid

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Cuir na paraiméadair isteach de réir suímh: `(authorize, provider_li)`.
- Formáid gach eilimint: `[ainm taispeántais, ainm rang CSS, ID uimhriúil ardáin]`; níor cheart go mbeadh an t-ID sa raon `1` go `8`.
- Tá naoi n-ardán coitianta agus stíleanna deilbhíní comhfhreagracha ionsuite in `provider_li.js`; nuair a chruthaítear ardán saincheaptha, ní gá an comhad seo a allmhairiú.
