# Trešo pušu autorizētas pieteikšanās spraudnis

Neatkarīgs trešo pušu kontu pieteikšanās spraudnis, kas paredzēts [Auth](../Auth/). Tā pēc vajadzības ievieto autorizācijas atgriezeniskās saites un platformu sarakstu, kā arī dinamiski ielādē [DropBar](../DropBar/), kad tiek atvērta pieteikšanās veidlapa.

## Lietošana

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parametri tiek pārraidīti pozīcijas secībā: `(authorize, provider_li)`.
- Katrs ieraksts ir formātā `[parādāmais nosaukums, CSS klase, platformas skaitliskais ID]`. ID nedrīkst būt no `1` līdz `8`.
- `provider_li.js` ietver deviņas biežāk izmantotas platformas un tām atbilstošus ikonu stilus; izveidojot pielāgotas platformas, šo failu nav obligāti jāimportē.
