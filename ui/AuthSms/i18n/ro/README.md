# Plugin de autentificare prin telefon și SMS

Plugin independent pentru canalul mobil, destinat [Auth](../Auth/), care injectează la cerere autentificarea prin SMS, autentificarea prin parolă de telefon, trimiterea codului de verificare, resetarea parolei și callback-uri de înregistrare.

## Utilizare

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parametrii se transmit în ordinea specificată: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Când sunt activate simultan autentificarea prin parolă de telefon și cea prin SMS, fila de sus va încărca dinamic, la cerere, [DropChoice](../DropChoice/) pentru comutarea între metodele secundare.
- Dacă se activează doar una dintre metode, `DropChoice` nu va fi încărcat.
- [InputPhone](../InputPhone/) se încarcă dinamic, la cerere, prin `import` doar atunci când se deschide formularul de telefon.
