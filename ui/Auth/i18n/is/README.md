# Innritaðanleg innskráning og reikningsskel

`Auth` sér um innskráningu, skráningu, sprettiglugga til endurstillingar lykilorðs og innfelld ferlaflæði, en inniheldur sjálfur enga ákveðna samskiptaleið, þriðja aðila vettvang eða útfærslu á reikningslista. Ástandsstýring, útsendingar og fasta samskiptareglur eru í hreinum skjalamódlum [user](../user/), en ákveðnir eiginleikar eru skráðir að þörfum með `use(...)`:

- [AuthAccount](../AuthAccount/): listi yfir marga reikninga, skipting, útskráning og fjarlæging
- [AuthMail](../AuthMail/): innskráning með tölvupósti og lykilorði, skráning og endurstilling lykilorðs
- [AuthSms](../AuthSms/): innskráning með símalykilorði, innskráning með SMS-staðfestingarkóða, skráning og endurstilling lykilorðs
- [AuthOauth](../AuthOauth/): innskráning með heimild þriðja aðila reiknings

## Hleðsla og skipting

- Þegar opnað er eru aðgangarupplýsingar og hleðslusnið lesin samhliða. Ef skotmynd af aðgangi er fyrir er farið beint í viðeigandi skref.
- Flögsval, undirvalmyndir og inntaksreitir núverandi skrefs eru hlaðnir samhliða og deila einu [Load](../Load/). Þegar skipt er um innskráningaraðferð er hægt enn að nota hlaðna flögsvalið; eftir að farið er úr skrefinu eru seinkuð svör hunsað.
- Þegar innskráning með þriðja aðila er virkjuð eru heimildarhnappur og innskráningareyðublað hlaðin samhliða. Þegar eyðublaðið er tiltækt má byrja að fylla út í það; ef hleðsla heimildarhnappsins mistekst má reyna aftur aðeins um hann. Aðeins þegar innskráning með þriðja aðila er eini aðgengilega aðferðin sýnir hún hleðslutilkynningu.
- Landakódi farsíma, staðfestingarkóði og efni samningsins eru hlaðnir að þörfum. Þegar skipt er aftur um innskráningaraðferð sem þegar er hlaðin er vistuð geymsla notuð beint.

## Grunnnotkun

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

- Þegar aðeins ein innskráningaraðferð er virkjuð (til dæmis aðeins `AuthMail` skráð) er `TabLine`-skiptistikan ekki sýnd efst.
- Þegar aðeins ein samskiptaleið er tiltæk við skráningu eða endurstillingu lykilorðs er farið beint á viðeigandi eyðublað þegar smellt er á hana, án þess að fara yfir valsíðu samskiptaleiða; þegar tvær eða fleiri leiðir eru tiltækar er sýnd kvik valsíða; þegar engar leiðir eru tiltækar er aðgangurinn falið.
- Þegar `AuthAccount` hefur ekki verið skráð fer beint á innskráningareyðublaðið þegar það er opnað, án þess að sýna afturhnapp á reikningslistann.
- Staðgengil einangruð eining notar `authBind()` og skilar `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Dæmi og stýrivölur fyrir eiginleika

Sýnikvæðisíðan býður upp á fimm stýrivölur: „Reikningsstýring“, „Tölvupóstur“, „Símalykilorð“, „SMS“ og „Innskráning þriðja aðila“. Þær kalla í rauntíma á `use(...)` til að skipta um skráðar viðbætur, til að sannreyna breytingar á leiðslustikunni, valsíðu samskiptaleiða við skráningu/endurstillingu og reikningslistanum.
