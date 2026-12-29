# Plugin di accesso tramite autenticazione di terze parti

Plugin indipendente di accesso con account di terze parti per [Auth](../Auth/), che inietta su richiesta le callback di autorizzazione e l'elenco delle piattaforme e carica dinamicamente [DropBar](../DropBar/) all'apertura del modulo di accesso.

## Utilizzo

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- I parametri vengono passati per posizione: `(authorize, provider_li)`.
- Ogni voce segue il formato `[Nome visualizzato, classe CSS, ID numerico della piattaforma]`; l'ID deve evitare l'intervallo da `1` a `8`.
- `provider_li.js` include nove piattaforme di uso comune con i relativi stili per le icone; in caso di piattaforme personalizzate, è possibile non importare questo file.
