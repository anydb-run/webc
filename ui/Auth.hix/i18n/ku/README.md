# Dema ku ji bo RPC-ê têketin pêwîst be, çerxa têketinê bixweber vebe

`webc add Auth.hix` bimeşîne da ku [Auth](https://webc.site/zh/ui/Auth) û adapteyera RPC-ê were saz kirin. Heke li seranserê malperê [init(url) ya api](https://webc.site/zh/ui/api) hate gazîkirin, tenê rêveberiya hesabê dest pê bike û awayê têketinê hilbijêre; ne hewce ye ku deriyê têketinê careke din were girêdan.

## Girêdana tenê

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Nirxa vegerandina navgîniya hesabê

Adapteyer rasterast [navgîniya hesabê ya Auth](https://webc.site/zh/ui/Auth) bi kar tîne. Dema ku RPC-ê ji bo girêdanê tê çêkirin, encamên her fonksiyonê piştî serkeftinê wiha ne.

- `accountLi()` rêzikekê vedigerîne ku ji `[uid, name, state, method, account?, avatar?]` pêk tê; heke lîste vala be, `[]` vedigerîne. Ji bo hesabên aliyê sêyem, `method` nasnameya platformê ye û navê platformê ji aliyê pêşveber ve tê wergerandin. `avatar` ya vebijarkî navnîşana wêneyê profîlê ye.
- `loginEmail(email, password)` û `switchAccount(uid)` `[uid, name]` vedigerînin. Têketina bi şîfreya telefonê, peyama kurt û hesabên aliyê sêyem jî heman formê bi kar tînin.
- `signout(uid)`、`signoutAll()` û `forget(uid)` `ACCEPTED` (1) vedigerînin. Heke operasyon were redkirin, `REJECTED` (0) vedigerînin; heke hesab di dema têketinê de nehatibe qeydkirin, `NOT_REGISTERED` (-1) vedigerînin. Di dema xeletiya daxwazê de, xeletî rasterast tê avêtin.

## Deriyê têketinê û daxwaza orîjînal

- `authHix()` `authDialog` bi RPC-ê ve girêdide. Dema ku deriyek taybet tê çêkirin, `init(dialog)` gazî bike; her du awayan jî fonksiyona derketinê vedigerînin.
- `dialog()` `[result, close]` vedigerîne. Dema têketin serkeftî be, `await result` `[uid, name]` dide; dema derî tê girtin, `false` dide. `close()` tenê rûpelê digire; têketina ku berê hatiye şandin hîn jî berdewam dike.
- Dema `NeedSignin` tê wergirtin, daxwazên hevdem heman deriyê bi hev re bi kar tînin. Her daxwaz hîn jî bi rewşa xwe ya berê têk diçe; piştî têketina serkeftî, karûbar biryar dide ka divê careke din were ceribandin an na. Heke rêveberiya hesabê nehatibe destpêkirin, derî nayê vekirin.
- Dema malper tê guhertin, `offDialog()` gazî bike da ku derî bigire û girêdanê betal bike; paşê `offEmail()`、`offAccounts()` û `offRpc()` gazî bike da ku mîhengên din berdin.
