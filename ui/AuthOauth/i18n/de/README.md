# Plugin für den Login mit Drittanbieterkonten

Ein eigenständiges Plugin für den Login mit Drittanbieterkonten, das in [Auth](../Auth/) integriert wird. Es fügt bei Bedarf Autorisierungs-Callbacks und eine Plattformliste ein und lädt beim Öffnen des Login-Formulars dynamisch [DropBar](../DropBar/).

## Verwendung

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Die Parameter werden positionsbasiert übergeben: `(authorize, provider_li)`.
- Jeder Eintrag hat das Format `[Anzeigename, CSS-Klasse, numerische Plattform-ID]`. Die ID muss außerhalb des Bereichs `1` bis `8` liegen.
- `provider_li.js` enthält neun gängige Plattformen mit zugehörigen Icon-Stilen. Bei benutzerdefinierten Plattformen kann diese Datei weggelassen werden.
