# Tölvupóstseyðsla fyrir innskráningu og skráningu

Sjálfstæð eyðsla fyrir tölvupóst sem ætluð er fyrir [Auth](../Auth/), sem bætur að þörfum við innskráningu með tölvupósti og lykilorði, sendingu staðfestingarkóða, endurstillingu lykilorðs og afturkalli við skráningu.

## Notkun

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Stiklar sendast inn í ákveðinni röð: `(login, send?, reset?, signup?)`.
- Ef `send` eða `signup` er sleppt verður skráningarinnganga falin; ef `login`, `send` eða `reset` er sleppt verður inngangan að endurstillingu lykilorðs falin.
- Inntaksmóðurinn fyrir tölvupóst [Input](../Input/) er hlaðinn aðeins að þörfum með dynamískum `import` þegar tölvupóstseðillinn er opnaður.
- Með því að kalla `off()` má hætta notkun eyðslunnar hvenær sem er; Auth-sviðið uppfærir leiðslustikuna og inngönguna að skráningu/endurstillingu í rauntíma.
