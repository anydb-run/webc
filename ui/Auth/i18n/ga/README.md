# Clog logála agus cuntas plugáilte

Tá `Auth` i ngleac le logáil isteach, clárú, pópáiste athshocrú pasfhocal agus eagrú sreabhadh imbreáite; níl aon chanáil ar leith, aon ardán amlabhairt ná liosta cuntas á chur i gcrích sa chlog seo féin. Tá bainistíocht stáit, brath agus tairisigh comhshocraíodh suite i módúil script gánbhua [user](../user/), agus cláraítear cumas ar leith trí `use(...)` de réir riachtanais:

- [AuthAccount](../AuthAccount/): liosta ilchuntas, aistriú, as-logáil agus baint
- [AuthMail](../AuthMail/): logáil isteach le ríomhphost agus pasfhocal, clárú agus athshocrú pasfhocal
- [AuthSms](../AuthSms/): logáil isteach le pasfhocal fón, logáil isteach le cód dearctha SMS, clárú agus athshocrú pasfhocal
- [AuthOauth](../AuthOauth/): logáil isteach le ceadú cuntas amlabhairt

## Luchtú agus malartú

- Ar oscailt, léitear na cuntais agus luchtúitear an comhéadan go comhthráthach. Má tá snipéad cuntais ann cheana, téitear díreach chuig an gcéim chomhfhreagrach.
- Luchtúitear barra cluaisíní, fo-roghnanna agus boscaí ionchuir na céime reatha go comhthráthach; roinneann siad aon [Load](../Load/) amháin. Nuair a dhéantar modh logála isteach a athrú, fanann na cluaisíní a luchtúadh cheana inúsáidte, agus déantar neamhaird ar thoradh moillitheach tar éis na céime a fhágáil.
- Nuair a chumasaítear logáil isteach trí pháirtí tríú, luchtúitear an cnaipe údaraithe agus an fhoirm logála isteach go comhthráthach. Is féidir sonraí a iontráil a luaithe a bheidh an fhoirm inúsáidte; mura n-éiríonn leis an gcnaipe údaraithe a luchtú, is féidir triail a dhéanamh arís air go neamhspleách. Nuair a bhíonn logáil isteach trí pháirtí tríú inúsáidte amháin, taispeánfaidh sé fógra luchtaithe.
- Luchtúitear réigiún fóin, cód fíoraithe agus ábhar an chomhaontaithe ar éileamh. Nuair a dhéanar athrú arís ar modh logála isteach a luchtúadh cheana, athúsáidtear an taisceadh go díreach.

## Úsáid bhunúsach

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

- Má chuirtear modh logála amháin ar feidhmiú (mar shampla má chláraítear `AuthMail` amháin), ní taispeántar an `TabLine` (bár aistrimh) ag an mbarr.
- Má tá canáil in úsáid amháin ar fáil do chláráil nó do athshocrú pasfhocal, tar éis cliobadh téitear go díreach isteach sa fhoirm chomhfreagrach agus léimtear an leathanach rogha canála; má tá dhá chanáil nó níos mó ar fáil, taispeántar leathanach rogha dinimiciúil; mura bhfuil aon chanáil in úsáid ar fáil, falaightear an t-iontas.
- Mura gcláraítear `AuthAccount`, tar éis oscailte téitear go díreach isteach sa fhoirm logála, agus ní taispeántar cnaipe athimpoirt chuig liosta cuntas.
- Úsáideann sampla neamhspleách dhíleáite `authBind()`, a fhilleann `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Taispeántas agus scagairí cumas

Tugann an leathanach taispeántais cúig scagair – 「Bainistiú cuntas」「Ríomhphost」「Pasfhocal fón」「Teacht ghearr」「Logáil amlabhairt」 – agus glaochann sé `use(...)` i gceann an ama chun na bplúgáin chláraithe a chur ar an eitleán, chun na hathruithe ar an mbarra treoraithe, ar an leathanach rogha canála chláraithe/athshocraithe agus ar an liosta cuntas a dheimhniú.
