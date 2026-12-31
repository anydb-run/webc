# Interŝovebla ensalono kaj konta ŝelo

`Auth` responde pri ensalono, registrado, pasvorto-reagorda popfenestro kaj eneigita flu-ordo; mem ĝi ne enhavas iun ajn specifan kanalon, trian partan platformon aŭ konta-listan realigon. Stata administrado, dissendo kaj protokolaj konstantoj situas en la pura skriptmodulo [user](../user/); specifaj kapabloj registriĝas laŭ bezono per `use(...)`:

- [AuthAccount](../AuthAccount/): plura konta listo, ŝaltilo, eligo kaj forigo
- [AuthMail](../AuthMail/): ret-poŝta pasvorto-ensalono, registrado kaj pasvorto-reagordo
- [AuthSms](../AuthSms/): poŝtelefona pasvorto-ensalono, SMS-verifika-kodo-ensalono, registrado kaj pasvorto-reagordo
- [AuthOauth](../AuthOauth/): tria parta konta permesa ensalono

## Ŝarĝado kaj ŝanĝado

- Ĉe malfermo, la kontoj kaj la ŝarĝa interfaco paralele estas legataj. Se jam ekzistas konto-ekbrido, oni tuj pasas al la koncerna paŝo.
- La etikedbendo, submenuo kaj eniga kampo de la nuna paŝo paralele estas ŝarĝataj kaj komune uzas unu [Load](../Load/). Ŝanĝe de ensalutmaniero, la jam ŝarĝita etikedbendo restas uzebla; post foriro de la paŝo, malfruaj rezultoj estas ignorataj.
- Ebliginte ensaluton per tria parto, la rajtigo-buto kaj la ensaluta formularo paralele estas ŝarĝataj. Tuj kiam la formularo fariĝas disponebla, enigo eblas; se la ŝarĝo de la rajtigo-buto fiaskas, ĝin oni aparte povas repovi. Nur kiam ensaluto per tria parto estas la sola ebla, montras ĝi la ŝarĝan indikon.
- La regionkodo de la telefono, la konfirmkodo kaj la enhavo de la interkonsento estas ŝarĝataj laŭbezone. Repetante ŝanĝon al jam ŝarĝita ensalutmaniero, la kaŝmemoro rekte estas reuzata.

## Bazaj uzoj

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

- Kiam nur unu ensalona maniero ebligita (ekz. nur registri `AuthMail`), supre ne montriĝas la `TabLine`-ŝaltilbendo.
- Kiam registrado aŭ pasvorto-reagordo havas nur unu uzeblan kanalon, post alklako oni rekte eniras la korespondan formularon, saltante la kanalan elektpaĝon; du aŭ pli da kanaloj montras dinamikan elektpaĝon; sen iu uzebla kanalo la eniro kaŝiĝas.
- Kiam `AuthAccount` ne registrita, post malfermo oni rekte eniras la ensalan formularon, ne montrante la butonon por reiri al la konta listo.
- Sendepaj izolitaj ekzempleroj uzas `authBind()`, kio revenigas `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demonstroj kaj kapablecoŝaltiloj

La demo-paĝo ofertas kvin ŝaltilojn: «Konta administrado», «Ret-poŝto», «Poŝtelefona pasvorto», «SMS», «Tria parta ensalono», kiuj en reala tempo vokas `use(...)` por ŝalti la registritajn kromprogramojn, uzatajn por verifiki ŝanĝojn en la navigbendo, la registro-/reagorda kanala elektpaĝo kaj la konta listo.
