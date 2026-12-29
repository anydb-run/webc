# Matkapuhelin- ja tekstiviestilogintuplugin

[Auth](../Auth/):lle suunnattu itsenäinen matkapuhelinkanavan plugin, joka liittää tarpeen mukaan tekstiviestiloginin, matkapuhelinsalasanaloginin, vahvistuskoodin lähetyksen, salasanan nollauksen ja rekisteröitymistakaisinkutsun.

## Käyttö

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parametrit syötetään asemien mukaan: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Kun sekä matkapuhelinsalasanalogint että tekstiviestilogint on käytössä, yläreunan välilehdet lataavat tarpeen mukaan dynaamisesti [DropChoice](../DropChoice/)-komponentin alakohtien vaihtamiseen.
- Jos on käytössä vain toinen näistä tavoista, `DropChoice`-komponenttia ei ladata.
- [InputPhone](../InputPhone/) ladataan dynaamisella `import`-kutsulla vasta, kun matkapuhelimen lomake avataan.
