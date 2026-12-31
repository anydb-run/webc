# Sgêl logi a chyfrif modiwlaidd

Mae `Auth` yn gyfrifol am logi, cofrestru, ffenestri pobo i ailgychwyn cyfrinair, a threfnu llifo mewnfanol, heb unrhyw weithrediad penodol o siantell, platfform ran trydydd na rhestr cyfrif. Mae rheoli sefyllfa, lledaenu a chynsonion protocol wedi'u lleoli yn y modiwle sgript glân [user](../user/), ac mae moduron penodol yn cael eu cofrestru yn ôl anghenion drwy `use(...)`:

- [AuthAccount](../AuthAccount/): rhestr aml-gyfrif, newid, allgofnodi a tynnu
- [AuthMail](../AuthMail/): logi e-bost a chyfrinair, cofrestru a ailgychwyn cyfrinair
- [AuthSms](../AuthSms/): logi ffon a chyfrinair, logi cod dilysu SMS, cofrestru a ailgychwyn cyfrinair
- [AuthOauth](../AuthOauth/): logi trwy awdurdod cyfrif ran trydydd

## Llwytho a Newid

- Pan agorir, darllenir cyfrifon a llwythir y rhyngwyneb yn gyfochrog. Os oes snapshot cyfrif eisoes, mynnir yn syth at y cam cyfatebol.
- Llwythir y bar tabiau, y is-ddewisleni a'r blychau mewnbwn ar gyfer y cam cyfredol yn gyfochrog, gan ddefnyddio un [Load](../Load/) gyffredin. Pan newidir dull mewngofnodi, gall y bar tabiau sydd eisoes wedi'i lwytho barhau i fod yn weithredol; ar ôl gadael y cam, anwybyddir canlyniadau oediadol.
- Pan alluogir mewngofnodi trydydd parti, llwythir y botwm awdurdod a'r ffurflen mewngofnodi yn gyfochrog. Unwaith y bydd y ffurflen ar gael, gellir dechrau mewnbwn; os methir llwytho'r botwm awdurdod, gellir ailgeisio'n annibynnol. Dim ond pan fydd mewngofnodi trydydd parti yn ymddiriedadwy y dangosir y neges lwytho ganddo ef.
- Llwythir cod ardal y ffôn symudol, y cod dilyswch a chynnwys y cytundeb wrth angynio. Pan newidir dull mewngofnodi sydd eisoes wedi'i lwytho droeon, defnyddir y storfa yn uniongyrchol.

## Defnydd sylfaenol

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

- Pryd mae dim ond un dull logi wedi'i alluogoli (er enghraifft, dim ond cofrestru `AuthMail`), ni weldir bar newid `TabLine` ar y brig.
- Pryd mae dim ond un sianel ar gael ar gyfer cofrestru neu ailgychwyn cyfrinair, mynedir y ffurflen gyfatebol yn uniongyrchol ar glicio, gan sychu tudalen dewis sianel; pan fo ddau neu fwy o siantellau, arddangosir tudalen dewis ddeinamig; pan nad oes sianel ar gael, cuddir y mynediad.
- Pryd nad yw `AuthAccount` wedi'i gofrestru, ar agor myndir yn uniongyrchol at y ffurflen logi, heb ddangos y botwm dychwelyd i'r rhestr cyfrif.
- Mae enghreifftiau annibynnol ar wahân yn defnyddio `authBind()`, gan ddychwelyd `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demonstrad a throswyddion moduron

Mae'r dudalen ddangos yn darparu pump o droswyddion: "Rheol Cyfrif", "E-bost", "Ffon a Chyfrinair", "SMS", "Logi Ran Trydydd", gan alw `use(...)` yn darol i newid pluginau wedi'u cofrestru, ar gyfer cadarnhau newidiadau yn y bar llywio, tudalen dewis sianel cofrestru/ailgychwyn a rhestr cyfrif.
