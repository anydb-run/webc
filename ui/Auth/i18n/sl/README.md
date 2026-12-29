# Vtipljivi vmesnik za prijavo in lupina za račune

`Auth` obravnava prijavo, registracijo, pogovorna okna za ponastavitev gesla ter vgrajeno orkestracijo postopkov, sam pa ne vsebuje nobene konkretne implementacije kanala, zunanje platforme ali seznama računov. Upravljanje stanja, širjenje sporočil in konstante protokolov so v čistem skriptnem modulu [user](../user/), konkretne zmogljivosti pa se po potrebi registrirajo prek `use(...)`:

- [AuthAccount](../AuthAccount/): seznam več računov, preklapljanje, odjava in odstranjevanje
- [AuthMail](../AuthMail/): prijava z e-poštnim geslom, registracija in ponastavitev gesla
- [AuthSms](../AuthSms/): prijava s mobilnim geslom, prijava s potrditveno kodo po SMS-u, registracija in ponastavitev gesla
- [AuthOauth](../AuthOauth/): prijava z avtorizacijo zunanjega računa

Če ustrezen korak ni registriran ali ni vklopljen, se ne naložijo `InputPhone`, `DropBar`, `DropChoice`, `ManageList`, `Pop`, `Scroll`, `Avatar`, `TabLine`, `InputCode` in `BoxMd`; med nalaganjem se dosledno prikaže [Load](../Load/).

## Osnovna uporaba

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

- Če je omogočen le en način prijave (npr. registriran je samo `AuthMail`), se zgoraj ne prikaže vrstica za preklapljanje `TabLine`.
- Če je za registracijo ali ponastavitev gesla na voljo le en kanal, se po kliku neposredno odpre ustrezen obrazec in se stran za izbiro kanala izpusti; če sta na voljo dva ali več kanala, se prikaže dinamična stran za izbiro; če noben kanal ni na voljo, se vhodna povezava skrije.
- Če `AuthAccount` ni registriran, se ob odprtju neposredno odpre prijavni obrazec in ne prikaže se gumb za vrnitev na seznam računov.
- Za neodvisne izolirane instance se uporabi `authBind()`, ki vrne `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demonstracija in preklopniki zmogljivosti

Na demonstracijski strani je na voljo pet preklopnikov — »Upravljanje računov«, »E-pošta«, »Mobilno geslo«, »SMS« in »Prijava prek zunanjega računa« — ki v realnem času kličejo `use(...)` in s tem preklapljajo registrirane vtičnike, kar omogoča preverjanje sprememb v navigacijski vrstici, na straneh za izbiro kanala za registracijo/ponastavitev ter v seznamu računov.
