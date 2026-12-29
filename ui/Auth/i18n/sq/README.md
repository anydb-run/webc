# Qarku modular i hyrjes dhe i logarisë

`Auth` mbikëqyr hyrjen, regjistrimin, dialogjet e rivendosjes së fjalëkalimit dhe orkestrimin e rrjedhës së brendshme, pa përmbajtur vetë asnjë implementim të kanalit specifik, platformës së palës së tretë ose listës së llogarive. Menaxhimi i gjendjes, difuzioni dhe konstantet e protokolit ndodhen në modulit e pastër skript [user](../user/), ndërsa aftësitë konkrete rregjistrohen sipas nevojës me `use(...)`:

- [AuthAccount](../AuthAccount/): Lista me shumë llogari, ndërrim, dalje dhe heqje
- [AuthMail](../AuthMail/): Hyrje me email dhe fjalëkalim, regjistrim dhe rivendosje fjalëkalimi
- [AuthSms](../AuthSms/): Hyrje me numër telefoni dhe fjalëkalim, hyrje me kod verifikimi SMS, regjistrim dhe rivendosje fjalëkalimi
- [AuthOauth](../AuthOauth/): Hyrje me mirësim të llogarisë së palës së tretë

Nëse nuk është rregjistruar ose hapi përkatës nuk është hapur, komponentët `InputPhone`, `DropBar`, `DropChoice`, `ManageList`, `Pop`, `Scroll`, `Avatar`, `TabLine`, `InputCode` dhe `BoxMd` nuk ngarkohen; gjatë ngarkimit shfaqet në mënyrë të njëtrajtshme [Load](../Load/).

## Përdorimi bazë

```js
import { init, onAuth, use } from './ui/user/_.js'
import { authOpen } from './ui/Auth/_.js'
import authAccount from './ui/AuthAccount/_.js'
import authMail from './ui/AuthMail/_.js'

init(accountLi, switchAccount, signout, signoutAll, forget, settings, agreementUrl)
use(
  authAccount(),
  authMail(loginEmail, sendEmail, resetEmail, signupEmail)
)
const off = onAuth((uid, rows) => {
  console.log(uid, rows)
})
```

- Kur aktivizohet vetëm një mënyrë hyrjeje (p.sh. rregjistrohet vetëm `AuthMail`), shiriti i ndërrimit `TabLine` në majë nuk shfaqet.
- Nëse për regjistrimin ose rivendosjen e fjalëkalimit ka vetëm një kanal të disponueshëm, pas klikimit shko drejtpërdrejt në formularin përkatës, duke i ikur faqen e zgjedhjes së kanaleve; me dy apo më shumë kanale shfaqet faqe zgjedhjeje dinamike; pa kanale të disponueshme, hyrja fshihet.
- Nëse `AuthAccount` nuk është rregjistruar, pas hapjes shko drejtpërdrejt në formularin e hyrjes, pa shfaqur butonin për kthim te lista e llogarive.
- Për instance të pavarur të izoluar përdoret `authBind()`, i cili kthen `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demonstrimi dhe ndërruesit e aftësive

Faqja demonstruese ofron pesë ndërrues: «Menaxhimi i llogarive», «Email», «Fjalëkalim me telefon», «SMS», «Hyrje me palën e tretë», të cilët thërren `use(...)` në kohë reale për të ndërruar pluginet e rregjistruara, për të verifikuar ndryshimet te shiriti i navigimit, faqja e zgjedhjes së kanaleve për regjistrim/rivendosje dhe lista e llogarive.
