# Farseðla- og SMS-innskráningarútfærsla

Sjálfstætt farseðlavétt-útfærsla fyrir [Auth](../Auth/) sem bætir að beiðni við SMS-innskráningu, innskráningu með farseðlanúmeri og lykilorði, sendingu staðfestingarkóða, endurstillingu lykilorðs og afturkalli við skráningu.

## Notkun

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Færibreyturnar eru sendar í staðbundinni röð: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Þegar bæði innskráning með farseðlanúmeri og lykilorði og SMS-innskráning eru virkjuð, hlaða fliparnir efst [DropChoice](../DropChoice/) dynamískt að beiðni og bjóða upp á skipti milli undiraðferða.
- Þegar aðeins ein aðferð er virkjuð er `DropChoice` ekki hlaðið.
- [InputPhone](../InputPhone/) er aðeins hlaðið að beiðni með dynamískum `import` þegar farseðlaskjal er opnað.
