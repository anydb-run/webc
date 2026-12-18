# Dirisha la kuingia hufunguka kiotomatiki wakati RPC inahitaji kuingia

Endesha `webc add Auth.hix` ili kusakinisha [Auth](https://webc.site/zh/ui/Auth) na adapteri ya RPC. Ikiwa tovuti nzima tayari imeita [init(url) ya api](https://webc.site/zh/ui/api), inatosha kuanzisha usimamizi wa akaunti na kuchagua njia ya kuingia; hakuna haja ya kufunga pop-up tena.

## Uunganishaji pekee

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Thamani inayorudishwa na kiolesura cha akaunti

Adapteri hutumia moja kwa moja [kiolesura cha akaunti cha Auth](https://webc.site/zh/ui/Auth). Wakati wa kuunganisha RPC iliyozalishwa, hizi ndizo matokeo ya kila utendaji baada ya kufanikiwa.

- `accountLi()` hurudisha orodha ya `[uid, name, state, method, account?, avatar?]`; orodha tupu hurudisha `[]`. Kwa akaunti za upande wa tatu, `method` ni utambulisho wa jukwaa, na jina la jukwaa litaandikishwa na sehemu ya mbele. `avatar` ya hiari ni anwani ya picha ya wasifu.
- `loginEmail(email, password)` na `switchAccount(uid)` hurudisha `[uid, name]`. Uingiaji kwa nenosiri la simu, SMS na akaunti za upande wa tatu pia hutumia muundo huu.
- `signout(uid)`, `signoutAll()` na `forget(uid)` hurudisha `ACCEPTED`（1）. Ikiwa hatua imekataliwa, hurudisha `REJECTED`（0）; wakati wa kuingia ikiwa akaunti haijarejeshwa, hurudisha `NOT_REGISTERED`（-1）. Hitilafu za ombi zinatolewa moja kwa moja.

## Dirisha la kuingia na ombi la awali

- `authHix()` hufunga `authDialog` kwa RPC. Wakati wa kutumia dirisha la kuingia lililobinafsishwa, ita `init(dialog)`; njia zote mbili hurudisha utendaji wa kutoka.
- `dialog()` hurudisha `[result, close]`. Ikiwa kuingia kumefanikiwa, `await result` hupata `[uid, name]`; wakati wa kufunga, hupata `false`. `close()` hufunga tu kiolesura, lakini kuingia tayari kulitumwa huendelea kutekelezwa.
- Wakati wa kupokea `NeedSignin`, maombi yanayofanywa kwa wakati mmoja hutumia dirisha moja la kuingia. Kila ombi bado hushindwa kwa hali yake ya awali; baada ya kuingia kufanikiwa, sehemu ya biashara huamua kama itajaribu tena. Usimamizi wa akaunti usipoanzishwa, dirisha halifunguli.
- Wakati wa kubadilisha tovuti, ita `offDialog()` ili kufunga dirisha na kutenga uunganishaji, kisha ita `offEmail()`, `offAccounts()` na `offRpc()` ili kurejesha mipangilio mingine.
