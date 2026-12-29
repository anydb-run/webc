# Plugin ya kuingia kwa idhini ya nje

Plugin huru ya kuingia kwa akaunti za nje kwa [Auth](../Auth/), inayoingiza kurejea kwa idhini na orodha ya majukwaa kulingana na hitaji, na kupakia [DropBar](../DropBar/) kwa kigeu wakati fomu ya kuingia inapofunguliwa.

## Matumizi

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Vigezo hupitishwa kwa mpangilio: `(authorize, provider_li)`.
- Umbo la kila kipengele ni `[jina la kuonyesha, jina la darasa la CSS, ID ya kidijitali ya jukwaa]`，ID lazima isitumie `1` hadi `8`.
- `provider_li.js` ina majukwaa tisa yanayotumika sana pamoja na mitindo ya alama; wakati wa kutumia jukwaa la kipekee, faili hii haihitaji kuingizwa.
