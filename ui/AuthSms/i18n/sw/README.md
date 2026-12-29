# Kiungo cha Uingizi wa Simu na Ujumbe

Kiungo huru cha njia ya simu kinacholenga [Auth](../Auth/), kinachoingiza kulingana na hitaji uingizi kwa ujumbe, uingizi kwa nenosiri la simu, kutuma msimbo wa uthibitishaji, kurejesha nenosiri na kukumbusha kwa usajili.

## Matumizi

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parameta hupitishwa kwa mpangilio: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Wakati uingizi kwa nenosiri la simu na uingizi kwa ujumbe vinapowashwa kwa pamoja, tabu ya juu hutapakia kulingana na hitaji kwa njia ya kigeu [DropChoice](../DropChoice/) ili kuruhusu kubadilishwa kwa njia ndogo.
- Wakati njia moja tu inapowashwa, `DropChoice` haitapakia.
- [InputPhone](../InputPhone/) hutapakia kulingana na hitaji kupitia `import` ya kigeu tu wakati fomu ya simu inapofunguliwa.
