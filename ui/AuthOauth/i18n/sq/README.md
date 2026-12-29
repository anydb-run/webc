# Shtojca e hyrjes me autorizim nga palë e tretë

Një shtojcë e pavarur për hyrjen me llogari të palëve të treta, e orientuar ndaj [Auth](../Auth/). Ajo injekton në bazë të nevojave kthimin e autorizimit dhe listën e platformave, si dhe ngarkon dinamikisht [DropBar](../DropBar/) kur hapet formulari i hyrjes.

## Përdorimi

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parametrat kalojnë sipas pozicionit: `(authorize, provider_li)`.
- Cdo element ka format `[emri i shfaqur, emri i klasës CSS, ID-ja numerike e platformës]`; ID-ja duhet të jetë jashtë intervalit nga `1` deri në `8`.
- `provider_li.js` përfshin në mënyrë të integruar nëntë platforma të zakonshme me stilet përkatëse të ikonave; kur përkufizohen platforma të personalizuara, ky skedar mund të mos importohet.
