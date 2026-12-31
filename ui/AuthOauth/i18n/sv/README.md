# Plugin för inloggning via tredjepartsautentisering

Ett fristående plugin för inloggning med tredjepartskonton riktat mot [Auth](../Auth/). Det injicerar vid behov auktoriseringsåterkallelser och en lista över plattformar, samt laddar dynamiskt [DropBar](../DropBar/) när inloggningsformuläret öppnas.

## Användning

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parametrarna skickas positionellt: `(authorize, provider_li)`.
- Varje post ska ha formatet `[visningsnamn, CSS-klassnamn, plattformens numeriska ID]`. ID:t får inte vara `1` till `8`.
- `provider_li.js` innehåller nio vanliga plattformar med tillhörande ikonstilar. Vid anpassade plattformar behöver filen inte importeras.
