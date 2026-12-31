# Plugin til login med tredjepartsautorisering

Et selvstændigt plugin til login med tredjepartskonti, der er bygget oven på [Auth](../Auth/). Det injicerer efter behov autorisations-callbacks og en liste over platforme samt indlæser dynamisk [DropBar](../DropBar/), når loginformularen åbnes.

## Brug

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parametrene overføres i den angivne rækkefølge: `(authorize, provider_li)`.
- Hvert element skal have formatet `[visningsnavn, CSS-klassename, numerisk platform-ID]`. ID'et må ikke ligge mellem `1` og `8`.
- `provider_li.js` indeholder ni almindeligt anvendte platforme med tilhørende ikonstile. Ved brug af brugerdefinerede platforme er det ikke nødvendigt at importere denne fil.
