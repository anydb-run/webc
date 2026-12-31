# Innskráninguviðbót fyrir þriðja aðila

Sjálfstæð innskráninguviðbót fyrir þriðja aðila sem tengist [Auth](../Auth/). Hún setur heimildarárófur og þjónustaendalista að óskum og hleður [DropBar](../DropBar/) dynamískt þegar innskráningareyðublaðið er opnað.

## Notkun

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Stiklar færist í röð: `(authorize, provider_li)`.
- Hvert atriði skal vera á forminu `[Sýndanafn, CSS-flokkur, stafrænt auðkenni þjónustaenda]`. Auðkennið skal forðast `1` til `8`.
- `provider_li.js` inniheldur níu algenga þjónustaendur ásamt samsvarandi táknstílum; við sérsniðna þjónustaendur er ekki nauðsynlegt að innflytja þessa skrá.
