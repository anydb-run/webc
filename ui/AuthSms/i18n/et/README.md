# Mobiili- ja SMS-sisselogimise pistikprogramm

[Auth](../Auth/)-ile mõeldud eraldiseisev mobiilkanali pistikprogramm, mis vajaduse korral süstitab SMS-sisselogimise, mobiiliparooliga sisselogimise, kontrollkoodi saatmise, parooli lähtestamise ja registreerimise tagasiside.

## Kasutamine

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parameetrid antakse positsiooni järgi: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Kui mobiiliparooliga sisselogimine ja SMS-sisselogimine on korraga lubatud, laeb ülemine vahekaart vajaduse korral dünaamiliselt [DropChoice](../DropChoice/), et võimaldada aluviiside vahetamist.
- Kui on lubatud ainult üks viis, `DropChoice`-i ei laadita.
- [InputPhone](../InputPhone/) laaditakse dünaamilise `import`-iga vajaduse korral alles siis, kui avatakse mobiilivorm.
