# Qelibê bûyer û hesabê yê vebijînî

`Auth` berpirsiyariya bûyer, nîşankirin, dîalogê resetkirina şîfrê û rêzkirina pêvajoya navxweyî digire; bi xwe ji berhevkirina kanalek taybet, platforma sêyem an lîsteya hesaban nîne. Rêxistina rewşan, weşandin û neguherên protokolê di modûla skriptê saf [user](../user/) de cih digirin; karûbarên taybet bi `use(...)` li gorî hewezê tên tomarkirin:

- [AuthAccount](../AuthAccount/)：Lîsteya pir-hesaban, guheztin, derketin û jêbirin
- [AuthMail](../AuthMail/): navxistina bi e-name û şifê, qaydkirin û nûkirina şifê
- [AuthSms](../AuthSms/): navxistina bi hejmarê û şifê, navxistina bi koda piştrastkirina SMS, qaydkirin û nûkirina şifê
- [AuthOauth](../AuthOauth/): navxistina bi destûra hesaba sêyem

## Barandin û guherandin

- Dema vekirinê, hesab û naskirina barandinê bi awayekî paralel tên xwendin. Ger snapşoteke hesabê hebe, rasterast têne qonaxa têkildar.
- Tabl, menûyên bin û qadên têketinê yên qonaxa heyî bi awayekî paralel tên barandin û hemû ji heman [Load](../Load/) sûd werdigirin. Dema awayê têketinê tê guhertin, tablê ku berê hatiye barandin hîn jî dikare were bikaranîn; piştî derketina ji qonaxê, encamên derengmayî tên paşguhkirin.
- Dema têketina aliyê sêyemîn tê çalakirin, bişkoka destûrdayînê û forma têketinê bi awayekî paralel tên barandin. Piştî ku form amade bû, agahî tê têketin; heke barandina bişkoka destûrdayînê têk biçe, tenê wê ji nû ve biceribînî. Tenê dema têketina aliyê sêyemîn berdest be, ew pêşandana barandinê nîşan dide.
- Koda herêma telefonê, koda piştrastkirinê û naveroka peymanê li gorî pêdiviyê tên barandin. Dema awayekî têketinê ku berê hatiye barandin ji nû ve tê hilbijartin, depoya berê rasterast tê bikaranîn.

## Bikaranîna bingehîn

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

- Gava tenê awayekî daneyînê yek hatî çalakkirin (mînak, tenê `AuthMail` hatiye tomemarkkirin), rêza guherînê ya `TabLine` li ser nayê nîşandan.
- Gava tomemarkkirin an nûestandina peyva serêxwe tenê kanalekê ya guncaw hebe, piştî klîkê rasterast diçe formê ya têkildar, rûpeya hilbijartina kanalê tê derbas kirin; du an zêdetir kanal hebin, rûpeya hilbijartina dinamîk tê nîşandan; kanalekê ya guncaw tune be, têketin vediqet.
- Gava `AuthAccount` nehatiye tomemarkkirin, piştî vekirinê rasterast diçe formê daneyînê, pirtika vegerandina lîsteya hesabê nayê nîşandan.
- Mînakên serbixwe yên veqetandî `authBind()` bikar tînin, vegeriya `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]` vedide.

## Demo û peldankên gûnavekirinê

Rûpeya demo pênc peldank dide: 「Berdewariya hesabê」, 「Emaylê」, 「Peyva serêxwe ya telefonê」, 「SMS」, 「Daneyîna aliyê sêyemîn」, rêkûpêk `use(...)` dibirîje ji bo guherandina modûlên tomemarkkirî, ji bo piştrastkirina guherînên rêza rêberinê, rûpeya hilbijartina kanala tomemarkkirin/nûestandinê û lîsteya hesaban.
