# Plugin per l'accesso tramite cellulare e SMS

Plugin indipendente per il canale cellulare rivolto a [Auth](../Auth/), che inietta su richiesta l'accesso tramite SMS, l'accesso con password del cellulare, l'invio di codici di verifica, il ripristino della password e il callback di registrazione.

## Utilizzo

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- I parametri vengono passati in base alla posizione: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Quando si abilitano contemporaneamente l'accesso con password del cellulare e l'accesso tramite SMS, le schede in cima verranno caricate dinamicamente su richiesta tramite [DropChoice](../DropChoice/) per consentire il passaggio tra i metodi secondari.
- Se si abilita solo uno dei due metodi, `DropChoice` non verrà caricato.
- [InputPhone](../InputPhone/) viene caricato su richiesta tramite `import` dinamico solo quando si apre il modulo per il cellulare.
