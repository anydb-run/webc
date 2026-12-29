# Sgeallta logadh a-steach agus còmhdach cunntais

Tha `Auth` a' dèiligeadh ri logadh a-steach, clàradh, modalan ath-dhèanamh facal-faire agus rèiteachadh phròiseasan amalaichte; chan eil co-dhiù aon chanal sònraichte, àrd-ùrlar treas-phàrtaidh no cur an gnìomh liosta cunntasan ann fhèin. Tha stiùireadh staid, craoladh agus cunbhalachaidhean pròtacail ann am modail sgriobt glan [user](../user/), agus thathar a' clàradh comasan a rèir feum tro `use(...)`:

- [AuthAccount](../AuthAccount/): liosta ioma-chunntasan, eadar-ghluasad, falbh agus toirt air falbh
- [AuthMail](../AuthMail/): logadh a-steach le facal-faire post-d, clàradh agus ath-dhèanamh facal-faire
- [AuthSms](../AuthSms/): logadh a-steach le facal-faire fòn-làimhe, logadh a-steach le còd dearbhaidh SMS, clàradh agus ath-dhèanamh facal-faire
- [AuthOauth](../AuthOauth/): logadh a-steach le ùghdarrasachadh cunntas treas-phàrtaidh

Nuair nach eil clàraichte no nach eil an ceum iomchaidh air a chur air, cha tèid `InputPhone`, `DropBar`, `DropChoice`, `ManageList`, `Pop`, `Scroll`, `Avatar`, `TabLine`, `InputCode` no `BoxMd` a luchdadh; rè an luchdachaidh, thèid [Load](../Load/) a shealltainn anns gach cùis.

## Cleachdadh bunaiteach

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

- Nuair nach eil ach aon dhòigh logadh a-steach air a comasachadh (mar eisimpleir, dìreach `AuthMail` air a chlàradh), cha tèid bàr eadar-ghluasaid `TabLine` a shealltainn aig a' mhullach.
- Nuair nach eil ach aon chanal rim faighinn airson clàradh no ath-dhèanamh facal-faire, thèid a dhol dìreach chun an fhoirm iomchaidh nuair a bhruitear, a' seachnadh duilleag taghadh chanal; ma tha dà chanal no barrachd rim faighinn, thèid duilleag taghadh dinimigeach a shealltainn; mura h-eil co-dhiù aon chanal rim faighinn, thèid an inntrig a falach.
- Nuair nach eil `AuthAccount` air a chlàradh, thèid a dhol dìreach chun fhoirm logadh a-steach nuair a thèid a fosgladh, gun a bhith a' sealltainn putan tilleadh gu liosta nan cunntasan.
- Airson instais neo-eisimeileach air an sgaradh, cleachd `authBind()`, a' tilleadh `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Deuchainn agus suidsean comas

Tha còig suidsean air an duilleag-deuchainn —「Stiùireadh cunntasan」「Post-d」「Fòn-làimhe le facal-faire」「SMS」agus「Logadh a-steach treas-phàrtaidh」— a ghairm `use(...)` ann an àm fìor gus na plugaichean clàraichte atharrachadh, airson atharrachaidhean air bàr seòladaireachd, duilleag taghadh chanal airson clàradh/ath-dhèanamh facal-faire agus liosta nan cunntasan a dhearbhadh.
