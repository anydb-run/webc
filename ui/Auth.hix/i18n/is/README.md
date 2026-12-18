# Opna innskráningarglugga sjálfkrafa þegar RPC krefst innskráningar

Keyrðu `webc add Auth.hix` til að setja upp [Auth](https://webc.site/zh/ui/Auth) og RPC-adapterinn. Þegar [init(url) í api](https://webc.site/zh/ui/api) hefur verið kallað á allri síðunni þarf aðeins að frumstilla reikningsstjórnun og velja innskráningaraðferð; ekki þarf að endurtaka bindingu sprettigluggans.

## Tenging ein og sér

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Afturköllunargildi reikningsviðmótsins

Adapterinn notar beint [reikningsviðmót Auth](https://webc.site/zh/ui/Auth). Þegar RPC er búið til með tengingunni eru eftirfarandi niðurstöður hvers falls eftir að það tekst.

- `accountLi()` skilar fylki sem samanstendur af `[uid, name, state, method, account?, avatar?]`; tómur listi skilar `[]`. Fyrir reikninga þriðju aðila er `method` vettvangsauðkennið, en framendinn þýðir nafn vettvangsins. Valfrjálsa `avatar` er slóð að notendamynd.
- `loginEmail(email, password)` og `switchAccount(uid)` skila `[uid, name]`. Símanúmer með lykilorði, SMS og innskráning þriðja aðila nota sama snið.
- `signout(uid)`, `signoutAll()` og `forget(uid)` skila `ACCEPTED` (1). Ef aðgerð er hafnað skilar hún `REJECTED` (0); ef reikningur er ekki skráður við innskráningu skilar hún `NOT_REGISTERED` (-1). Ef beiðni veldur undantekningu er henni kastað beint.

## Innskráningargluggi og upprunaleg beiðni

- `authHix()` bindur `authDialog` við RPC. Þegar sérsniðinn gluggi er notaður skal kalla `init(dialog)`; báðar aðferðir skila afskráningarfalli.
- `dialog()` skilar `[result, close]`. Þegar innskráning tekst gefur `await result` `[uid, name]`; þegar glugganum er lokað gefur það `false`. `close()` lokar aðeins viðmótinu; innskráningin sem þegar hefur verið send heldur áfram.
- Þegar `NeedSignin` berst nota samhliða beiðnir sama glugga. Hver beiðni mistekst samt með upprunalegu stöðunni; eftir velgengna innskráningu ákveður viðskiptahugbúnaðurinn hvort endurtaka skuli hana. Ef reikningsstjórnun hefur ekki verið frumstillt opnast enginn gluggi.
- Þegar skipt er um vettvang skal kalla `offDialog()` til að loka glugganum og afnema bindingu, og síðan kalla `offEmail()`, `offAccounts()` og `offRpc()` til að losa aðrar stillingar.
