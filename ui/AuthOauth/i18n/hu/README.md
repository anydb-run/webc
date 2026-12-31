# Harmadik féltől származó hitelesítési bejelentkezési bővítmény

Az [Auth](../Auth/) rendszerhez készült, önálló harmadik féltől származó fiókbejelentkezési bővítmény, amely igény szerint beilleszti a hitelesítési visszahívást és a platformlistát, majd a bejelentkezési űrlap megnyitásakor dinamikusan betölti a [DropBar](../DropBar/) komponenst.

## Használat

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- A paramétereket pozíció szerint kell átadni: `(authorize, provider_li)`.
- Minden bejegyzés formátuma: `[Megjelenítendő név, CSS-osztálynév, platform számszerű azonosítója]`; az azonosító ne essen `1` és `8` közé.
- A `provider_li.js` fájlba beépítve található kilenc gyakori platform és a hozzájuk tartozó ikonstílus; egyéni platformok esetén ez a fájl nem szükséges betölteni.
