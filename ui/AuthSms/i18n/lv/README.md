# Mobilā tālruņa un īsziņu pieteikšanās spraudnis

Neatkarīgs mobilā tālruņa kanāla spraudnis, kas paredzēts [Auth](../Auth/), un pēc vajadzības ievieto īsziņu pieteikšanos, pieteikšanos ar mobilā tālruņa paroli, pārbaudes kodu sūtīšanu, paroles atiestatīšanu un reģistrācijas atgriezenisko saiti.

## Lietošana

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parametri tiek pārraidīti pēc pozīcijas: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Kad vienlaikus ir iespējota pieteikšanās ar mobilā tālruņa paroli un īsziņu pieteikšanās, augšējās cilnes pēc vajadzības dinamiski ielādē [DropChoice](../DropChoice/), lai nodrošinātu apakšmetožu pārslēgšanu.
- Ja iespējota tikai viena no šīm metodēm, `DropChoice` netiek ielādēts.
- [InputPhone](../InputPhone/) tiek ielādēts pēc vajadzības, izmantojot dinamisku `import`, tikai tad, kad tiek atvērta mobilā tālruņa veidlapa.
