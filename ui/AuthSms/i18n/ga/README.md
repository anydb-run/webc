# Plagán Logála le Fóin phóca agus Teachtaireachtaí Téacs

Plagán neamhspleách cainéil fóin phóca do [Auth](../Auth/), a chuireann logáil trí theachtaireacht téacs, logáil le pasfhocal fóin phóca, seoladh cód fíoraithe, athshocrú pasfhocail agus cúlghabháil clárúcháin isteach de réir mar is gá.

## Úsáid

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Cuirtear na paraiméadair isteach de réir suímh: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Nuair a chuirtear logáil le pasfhocal fóin phóca agus logáil trí theachtaireacht téacs ar siúl ag an am céanna, luchtófar [DropChoice](../DropChoice/) go dinimiciúil sna cluaisíní uachtair de réir mar is gá chun modhanna fo-roghanna a chur ar fáil.
- Nuair nach gcuirtear ach ceann amháin de na modhanna ar siúl, ní luchtófar `DropChoice`.
- Ní luchtófar [InputPhone](../InputPhone/) ach de réir mar is gá trí `import` dinimiciúil nuair a osclaítear foirm an fhóin phóca.
