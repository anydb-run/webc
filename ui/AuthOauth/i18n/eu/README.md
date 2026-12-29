# Hirugarrenen baimen-basiako saioa hasteko plugina

[Auth](../Auth/)-rentzako hirugarrenen kontuekin saioa hasteko plugin independentea; beharren arabera injektatzen ditu baimen-erantzunak eta plataformen zerrenda, eta saioa hasteko formularioa irekitzean [DropBar](../DropBar/) dinamikoki kargatzen du.

## Erabilera

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parametroak posizioaren arabera igortzen dira: `(authorize, provider_li)`.
- Elementu bakoitzaren formatua honako hau da: `[erakusteko izena, CSS klasea, plataformaren ID zenbakia]`; IDak ezin du `1`-etik `8`-ra bitarteko baliorik hartu.
- `provider_li.js` fitxategiak bederhi plataforma ohiko eta haietako ikonoen estiloak ditu; plataforma pertsonalizatuak erabiltzean, ez da fitxategi hori inportatu behar.
