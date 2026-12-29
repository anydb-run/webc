# Plugin pentru autentificare și înregistrare prin e-mail

Plugin independent pentru canalul de e-mail, destinat [Auth](../Auth/), care injectează la cerere autentificarea cu parolă prin e-mail, trimiterea codurilor de verificare, resetarea parolei și callback-urile de înregistrare.

## Utilizare

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parametrii se transmit în ordinea pozițiilor: `(login, send?, reset?, signup?)`.
- Dacă se omite `send` sau `signup`, intrarea de înregistrare este ascunsă; dacă se omite `login`, `send` sau `reset`, intrarea de resetare a parolei este ascunsă.
- Componenta câmpului de introducere a e-mailului [Input](../Input/) se încarcă la cerere, prin `import` dinamic, doar atunci când se deschide formularul de e-mail.
- Apelarea `off()` poate dezactiva oricând acest plugin, iar interfața Auth va actualiza în timp real bara de navigare și intrările de înregistrare/resetare.
