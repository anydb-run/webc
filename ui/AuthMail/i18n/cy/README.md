# Plwgin mewngofnodi a chofrestru drwy e-bost

Plwgin sianel e-bost annibynnol ar gyfer [Auth](../Auth/), sy'n chwistrellu'n ôl angen mewngofnodi gyda chyfrinair e-bost, anfon codau cadarnhau, ailosod cyfrineiriau a galwadau ôl cofrestru.

## Defnydd

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Caiff y paramedrau eu pasio yn ôl eu safle: `(login, send?, reset?, signup?)`.
- Pan fydd `send` neu `signup` yn cael eu heithrio, cuddir y mynediad cofrestru; pan fydd `login`, `send` neu `reset` yn cael eu heithrio, cuddir y mynediad i ailosod cyfrinair.
- Dim ond pan fydd y ffurflen e-bost yn cael ei hagor y llwythir cydran y blwch mewnbwn e-bost [Input](../Input/) yn ôl angen drwy `import` deinamig.
- Gallir dadgoelio'r plwgin ar unrhyw adeg drwy alw `off()`; bydd rhyngwyneb Auth yn diweddaru'r bar llywio a'r mynediadau cofrestru/ailosod ar unwaith.
