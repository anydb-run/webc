# Shtojca për hyrjen dhe regjistrimin me email

Shtojcë e pavarur e kanalit të email-it për [Auth](../Auth/), e cila, sipas nevojës, injekton hyrjen me fjalëkalim të email-it, dërgimin e kodit të verifikimit, rikthimin e fjalëkalimit dhe thirrjen e regjistrimit.

## Përdorimi

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parametrat kalojnë sipas pozicionit: `(login, send?, reset?, signup?)`.
- Kur `send` ose `signup` lihen mënjanë, hyrja në regjim fshehet; kur `login`, `send` ose `reset` lihen mënjanë, hyrja në rikthim të fjalëkalimit fshehet.
- Përbërësi i fushës së email-it [Input](../Input/) ngarkohet sipas nevojës vetëm kur hapet formulari i email-it, përmes `import`-it dinamik.
- Me thirrjen e `off()` mund ta çregjistrosh shtojcën në çdo kohë; ndërfaqja e Auth-it përditëson menjëherë shiritin e navigimit dhe hyrrjet e regjistrimit/rikthimit.
