# Sgeallta logadh a-steach agus còmhdach cunntais

Tha `Auth` a' dèiligeadh ri logadh a-steach, clàradh, modalan ath-dhèanamh facal-faire agus rèiteachadh phròiseasan amalaichte; chan eil co-dhiù aon chanal sònraichte, àrd-ùrlar treas-phàrtaidh no cur an gnìomh liosta cunntasan ann fhèin. Tha stiùireadh staid, craoladh agus cunbhalachaidhean pròtacail ann am modail sgriobt glan [user](../user/), agus thathar a' clàradh comasan a rèir feum tro `use(...)`:

- [AuthAccount](../AuthAccount/): liosta ioma-chunntasan, eadar-ghluasad, falbh agus toirt air falbh
- [AuthMail](../AuthMail/): logadh a-steach le facal-faire post-d, clàradh agus ath-dhèanamh facal-faire
- [AuthSms](../AuthSms/): logadh a-steach le facal-faire fòn-làimhe, logadh a-steach le còd dearbhaidh SMS, clàradh agus ath-dhèanamh facal-faire
- [AuthOauth](../AuthOauth/): logadh a-steach le ùghdarrasachadh cunntas treas-phàrtaidh

## Luchdadh is Sùbadh

- Air fosgladh, leughar cunntasan is eadar-aghaidh luchdaidh aon-uid. Nuair a tha snàthaid chunntais ann, fàg air adhart gu an ceum co-fhreagarrach.
- Luchdaichidh a' bhàr chluisean, na fo-thagarraichean is na boghaichean ionnsaigh an ceum làithreach aon-uid, a' roinn aon [Load](../Load/). Nuair a thathar a' sùbadh dòigh-loidhnte, faodar a' bhàr chluisean a chaidh a luchdadh a chleachdadh fhathast; an dèidh an ceum a fhàgail, dhìon na toraidhean a thàinig fadal.
- Nuair a chaidh logadh a-steach aon-phasg eile a chur an comas, luchdaichidh am putan ceadachaidh is an fòram logaidh a-steach aon-uid. Faodar a sgrìobhadh sa bhad nuair a tha am fòram rim faighinn; ma thearraidh am putan ceadachaidh a bhith air a luchdadh, ghabhar e ris a-rèir a dhèidh. Nuair nach eil ach logadh a-steach aon-phasg eile rim faighinn, seallaidh e an comharra luchdaidh.
- Luchdaichidh rànach teleoin, còd dearbhaidh is susbaint a' cho-aontair a rèir feum. Nuair a thathar a' sùbadh a-rithist dòigh-loidhnte a chaidh a luchdadh, cleachdaidh an tasgadh gu dìreach.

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
