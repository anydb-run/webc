# Plugin for innlogging med tredjepartsautorisering

Et frittstående plugin for innlogging med tredjepartskontoer, rettet mot [Auth](../Auth/). Det injiserer autoriseringsreturkall og plattformliste etter behov, og laster dynamisk inn [DropBar](../DropBar/) når innloggingskjemaet åpnes.

## Bruk

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parametrene overføres i posisjonsordre: `(authorize, provider_li)`.
- Hvert element har formatet `[visningsnavn, CSS-klassename, plattform-ID]`. ID-en må unngå `1` til `8`.
- `provider_li.js` har ni vanlige plattformer og tilhørende ikonstiler innebygd. Ved tilpassede plattformer kan denne filen utelates.
