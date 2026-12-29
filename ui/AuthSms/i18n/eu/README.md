# Mugikorreko eta SMS bidezko saio-hasteko plugina

[Auth](../Auth/)-rako mugikorreko kanal independentearen plugina; behar denean SMS bidezko saio-hastea, mugikorreko pasahitz bidezko saio-hastea, egiaztapen-kodeak bidaltzea, pasahitza berrezartzea eta erregistroaren atzeraezpenerako deialdiak txertatzen ditu.

## Erabilera

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parametroak posizioaren arabera pasatzen dira: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Mugikorreko pasahitz bidezko saio-hastea eta SMS bidezko saio-hastea aldi berean aktibatzen direnean, goiko orri-kartelek behar denean [DropChoice](../DropChoice/) dinamikoan kargatuko du, azpimoduen artean txandakatzeko.
- Moduetako bat bakarrik aktibatzen denean, `DropChoice` ez da kargatuko.
- [InputPhone](../InputPhone/) mugikorreko formularioa irekitzean bakarrik kargatzen da, `import` dinamiko baten bidez eta behar denean.
