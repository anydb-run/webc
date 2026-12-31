# Plugin per il login e la registrazione via email

Plugin indipendente per il canale email rivolto a [Auth](../Auth/), che inietta su richiesta il login con email e password, l'invio di codici di verifica, il ripristino della password e il callback di registrazione.

## Utilizzo

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- I parametri vengono passati in ordine posizionale: `(login, send?, reset?, signup?)`.
- Omettendo `send` o `signup` si nasconde l'accesso alla registrazione; omettendo `login`, `send` o `reset` si nasconde l'accesso al ripristino della password.
- Il componente input per l'email [Input](../Input/) viene caricato su richiesta tramite `import` dinamico solo all'apertura del modulo email.
- Chiamando `off()` è possibile disiscrivere il plugin in qualsiasi momento; l'interfaccia Auth aggiornerà in tempo reale la barra di navigazione e le voci di accesso per registrazione/ripristino.
