# Wtyczka logowania za pomocą telefonu i SMS

Samodzielna wtyczka kanału telefonicznego dla [Auth](../Auth/), wstrzykiwana na żądanie w celu umożliwienia logowania przez SMS, logowania hasłem telefonicznym, wysyłania kodów weryfikacyjnych, resetowania hasła oraz obsługi zwrotów wywołań rejestracji.

## Sposób użycia

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parametry przekazywane są w określonej kolejności: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Gdy jednocześnie włączone są logowanie hasłem telefonicznym i logowanie przez SMS, górne karty będą dynamicznie ładować [DropChoice](../DropChoice/), umożliwiając przełączanie między podmetodami w zależności od potrzeb.
- Jeśli włączona zostanie tylko jedna z metod, `DropChoice` nie zostanie załadowane.
- [InputPhone](../InputPhone/) jest ładowane na żądanie za pomocą dynamicznego `import` dopiero po otwarciu formularza telefonicznego.
