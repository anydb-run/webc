# Shtojca për hyrjen me celular dhe SMS

Shtojcë e pavarur për kanalin e celularit, e orientuar ndaj [Auth](../Auth/), e cila, sipas nevojës, injekton hyrjen me SMS, hyrjen me fjalëkalim celular, dërgimin e kodit të verifikimit, rivendosjen e fjalëkalimit dhe kthimin e regjistrimit.

## Përdorimi

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parametrat kalojnë sipas pozicionit: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Kur aktivizohen njëkohësisht hyrja me fjalëkalim celular dhe hyrja me SMS, tabet e sipërme do të ngarkojnë dinamikisht, sipas nevojës, [DropChoice](../DropChoice/) për të ofruar ndërprerjen mes mënyrave nën.
- Kur aktivizohet vetëm njëra nga mënyrat, `DropChoice` nuk ngarkohet.
- [InputPhone](../InputPhone/) ngarkohet sipas nevojës vetëm kur hapet formulari i celularit, përmes `import`-it dinamik.
