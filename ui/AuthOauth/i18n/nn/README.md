# Plugin for innlogging med tredjepartsautorisering

Eit frittståande plugin for tredjepartsinnlogging retta mot [Auth](../Auth/), som ved behov injiserer autoriseringsreturkall og plattformliste, og som lastar [DropBar](../DropBar/) dynamisk når innloggingskjemaet blir opna.

## Bruk

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parametrane blir sende inn i rekkjefølgje: `(authorize, provider_li)`.
- Kvar oppføring skal ha formatet `[visingsnamn, CSS-klassename, plattform-ID]`. ID-en må ikkje vere mellom `1` og `8`.
- `provider_li.js` inneheld ni vanlege plattformer med høyrande ikonstilar. Ved eigne plattformer treng ein ikkje importere denne fila.
