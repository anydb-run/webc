# Dodatak za prijavu putem mobitela i SMS-a

Samostalan dodatak za mobilni kanal namijenjen [Auth](../Auth/), koji po potrebi ubrizgava prijavu SMS-om, prijavu lozinkom za mobitel, slanje potvrdnih kodova, resetiranje lozinke i povratne pozive za registraciju.

## Upotreba

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parametri se proslijeđuju po položaju: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Kada su istodobno omogućene prijava lozinkom za mobitel i prijava SMS-om, gornje kartice po potrebi dinamički učitavaju [DropChoice](../DropChoice/) kako bi omogućile prebacivanje između podnačina.
- Kada je omogućen samo jedan od tih načina, `DropChoice` se ne učitava.
- [InputPhone](../InputPhone/) učitava se po potrebi putem dinamičkog `import` tek kada se otvori obrazac za mobitel.
