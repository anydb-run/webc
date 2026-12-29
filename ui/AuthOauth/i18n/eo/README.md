# Kromfirmaa aŭtoriza ensaluta kromprogramo

Sendependa kromfirmaa konto-ensaluta kromprogramo, celita al [Auth](../Auth/), kiu laŭbezone enigas aŭtorizajn revenkriojn kaj liston de platformoj, kaj dinamike ŝargas [DropBar](../DropBar/) kiam la ensaluta formularo estas malfermita.

## Uzo

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- La parametroj estas transdonataj laŭ pozicio: `(authorize, provider_li)`.
- Ĉiu elemento havas la formaton `[montra nomo, CSS-klason, ciferecan platforman ID]`; la ID devas eviti la nombrojn `1` ĝis `8`.
- `provider_li.js` enhavas naŭ ofte uzatajn platformojn kun koncernaj ikon-stiloj; por propraj platformoj, oni ne bezonas importi tiun dosieron.
