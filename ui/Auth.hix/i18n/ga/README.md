# Nuair a theastaíonn logáil isteach le haghaidh an RPC, oscailtear an bhosca logála isteach go huathoibríoch

Rith `webc add Auth.hix` chun [Auth](https://webc.site/zh/ui/Auth) agus oiriúnaitheoir RPC a chuiteáil. Nuair atá an suíomh ar fad ag glair ar [init(url) den API](https://webc.site/zh/ui/api), ní gá ach an bainistiú cuntas a thosú agus modh logála isteach a roghnú, gan an fhuinneog pop-up a cheangal arís.

## Cúpláil aonair

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## An luach a fhilltear ón interfíse cuntas

Úsáideann an t-oiriúnaitheoir [interfíse cuntas Auth](https://webc.site/zh/ui/Auth) go díreach. Ag ceangal an RPC a rinneadh, seo thíos torthaí gach feidhmis tar éis rath.

- Filleann `accountLi()` aruitheach comhdhéanta de `[uid, name, state, method, account?, avatar?]`; ar `[]` a fhaigheann nuair atá an liosta folamh. Is é ID an phláta é `method` do chuntais treise, a aistrítear ag an mBord. Is é seoladh na híomhá phearsanta é `avatar` (roghnach).
- `loginEmail(email, password)` agus `switchAccount(uid)` iníonn `[uid, name]`. Úsáideann logáil isteach le pasfhocal fón, le teachtaireacht ghearr agus céitiú páirtí an formáid chéanna freisin.
- `signout(uid)`, `signoutAll()` agus `forget(uid)` iníonn `ACCEPTED` (1). Má ghearrtar an t-oirbhíocht, iníonn `REJECTED` (0); má níl an cuntas cláraithe ag logáil isteach, iníonn `NOT_REGISTERED` (-1). Tugtar earráid iarratais ar an gcustaim ar feadh díreach.

## Bosca logála isteach agus an t-iarratas bunaidh

- `authHix()` ceanglaíonn `authDialog` le RPC. Nuair a fhoirgnítear fuinneog saincheaptha, glaoitear ar `init(dialog)`; tugann an dá bhealach ar ais feidhm dheimhniúcháin.
- Tugann `dialog()` `[result, close]` ar ais. Nuair a rathaíonn an logáil isteach, faightear `[uid, name]` ó `await result`; faightear `false` nuair a dhúnfar í. Ní dhúnann `close()` ach an comhéadan; leanann an logáil a cuireadh isteach ar aghaidh a rith.
- Nuair a fhaightear `NeedSignin`, roinneann iarratais chomhthrátha fuinneog amháin. Fágann gach iarratas fós i staid bhainte amach; tar éis logáil rathúil, cinneann an gnó an ndéanfar iarracht arís. Mura bhfuil bainistiú cuntas tionscanta, ní thaispeántar aon fhuinneog.
- Nuair a athraítear suíomh, glaoitear ar `offDialog()` chun an fhuinneog a dhúnadh agus an ceangal a chealú, ansin glaoitear ar `offEmail()`, `offAccounts()` agus `offRpc()` chun na socruithe eile a scaoileadh.
