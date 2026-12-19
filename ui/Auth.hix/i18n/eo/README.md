# Kiam RPC postulas ensaluton, aŭtomate malfermu la ensalutfenestron

Rulu `webc add Auth.hix` por instali [Auth](https://webc.site/zh/ui/Auth) kaj la RPC-adaptilon. Kiam la tuta retejo jam alvokis [api init(url)](https://webc.site/zh/ui/api), sufiĉas inicialigi la kontadministradon kaj elekti la ensalutmanieron; ne necesas plurfoje ligi per ŝprucfenestro.

## Individua konekto

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## La revenvaloroj de la konto-interfaco

La adaptilo rekte uzas [la konto-interfacon de Auth](https://webc.site/zh/ui/Auth). Kiam oni konektas al la generita RPC, jen la rezultoj de ĉiu funkcio post sukceso.

- `accountLi()` revenas kiel vektoro konsistanta el `[uid, name, state, method, account?, avatar?]`; malplena listo revenas kiel `[]`. Ĉe triapartaj kontoj, `method` estas la platforma identigilo, kaj la platformnomo estas tradukata de la frontfino. La opcia `avatar` estas la adreso de la profilbildo.
- `loginEmail(email, password)` kaj `switchAccount(uid)` returnas `[uid, name]`. Telefonaj pasvortoj, SMS-oj kaj aliancaj ensalutoj ankaŭ uzas ĉi tiun formaton.
- `signout(uid)`, `signoutAll()` kaj `forget(uid)` returnas `ACCEPTED` (1). Se la operacio estas rifuzita, oni returnas `REJECTED` (0); se dum ensaluto la konto ne estas registrita, oni returnas `NOT_REGISTERED` (-1). Petaj esceptoj estas rekte ĵetitaj.

## Ensaluta popa fenestro kaj originala peto

- `authHix()` ligas `authDialog` al RPC. Por uzi adaptan popan fenestron, alvoku `init(dialog)`; ambaŭ metodoj returnas rezigan funkcion.
- `dialog()` returnas `[result, close]`. Post sukcesa ensaluto, `await result` donas `[uid, name]`; post fermo, ĝi donas `false`. `close()` nur fermas la interfacon; jam sendita ensaluto plu plenumiĝas.
- Kiam oni ricevas `NeedSignin`, samtempaj petoj kune uzas unu popan fenestron. Ĉiu peto ankoraŭ malsukcesas laŭ sia originala stato; post sukcesa ensaluto, la komerca logiko decidas, ĉu oni ripetu la peton. Se la konta administrado ne estas inicialigita, neniu popa fenestro aperas.
- Kiam oni ŝanĝas retejon, alvoku `offDialog()` por fermi la popan fenestron kaj rezigi la ligon, poste alvoku `offEmail()`, `offAccounts()` kaj `offRpc()` por liberigi la aliajn agordojn.
