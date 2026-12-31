# Trečiųjų šalių autorizacijos prisijungimo papildinys

Nepriklausomas trečiųjų šalių paskyrų prisijungimo papildinys, skirtas [Auth](../Auth/). Pagal poreikį įterpia autorizacijos grįžtamąjį skambutį ir platformų sąrašą, o atidarant prisijungimo formą dinamiškai įkelia [DropBar](../DropBar/).

## Naudojimas

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parametrai perduodami pozicine tvarka: `(authorize, provider_li)`.
- Kiekvieno elemento formatas: `[rodomas pavadinimas, CSS klasė, platformos skaitmeninis ID]`. ID turi būti kitas nei `1`–`8`.
- Failas `provider_li.js` apima devynias dažniausiai naudojamas platformas ir joms pritaikytas piktogramų stilius; kuriant savas platformas, šio failo importuoti nebūtina.
