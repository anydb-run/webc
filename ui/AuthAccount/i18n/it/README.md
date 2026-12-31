# Plugin per la gestione di account multipli

Un plugin indipendente per l'elenco e il cambio di account rivolto a [Auth](../Auth/); in assenza di registrazione, non carica [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) e [Scroll](../Scroll/).

## Utilizzo

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Il parametro opzionale `renderAvatar(dom, avatar)` consente di personalizzare il rendering degli avatar; se omesso, si utilizza di default [Avatar](../Avatar/).
- L'azione di riaccesso per gli account già disconnessi nell'elenco è determinata dinamicamente dai canali attualmente registrati e dai plugin di terze parti.
- Se questo plugin non è registrato, `Auth` accede direttamente al modulo di login, senza mostrare l'elenco degli account né il pulsante per tornare all'elenco.
