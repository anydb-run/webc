# E-posaanmeldings- en -registrasie-inprop

'n Onafhanklike e-poskanaal-inprop vir [Auth](../Auth/) wat na gelang van die behoeftes e-poswagwoordaanmelding, verifikasiekode-afsending, wagwoordherstel en registrasie-terugskakeling invoeg.

## Gebruik

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parameters word volgens posisie oorgedra: `(login, send?, reset?, signup?)`.
- Wanneer `send` of `signup` weggelaat word, word die registrasie-invoer versteek; wanneer `login`, `send` of `reset` weggelaat word, word die wagwoordherstel-invoer versteek.
- Die e-posinvoervakkomponent [Input](../Input/) word eers wanneer die e-posvorm oopgemaak word, deur dinamiese `import` na gelang van die behoeftes gelaai.
- Roep `off()` aan om hierdie inprop enige tyd af te registreer; die Auth-koppelvlak sal die navigasiebalk en registrasie-/herstel-invoer intyds opdateer.
