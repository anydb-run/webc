# Quan RPC requereix iniciar sessió, s'obre automàticament el quadre de diàleg d'inici de sessió

Executeu `webc add Auth.hix` per instal·lar [Auth](https://webc.site/zh/ui/Auth) i l'adaptador de RPC. Quan tot el lloc ja hagi cridat [init(url) de l'api](https://webc.site/zh/ui/api), només cal inicialitzar la gestió de comptes i seleccionar el mètode d'inici de sessió; no cal tornar a enllaçar el quadre emergent.

## Connexió independent

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Valor retornat per la interfície de comptes

L'adaptador utilitza directament [la interfície de comptes d'Auth](https://webc.site/zh/ui/Auth). En connectar el RPC generat, a continuació es mostren els resultats de cada funció després d'executar-se correctament.

- `accountLi()` retorna una matriu formada per `[uid, name, state, method, account?, avatar?]`; si la llista està buida, retorna `[]`. En els comptes de tercers, el `method` és l'ID de la plataforma, i el nom de la plataforma el tradueix el front-end. L'`avatar` opcional és l'adreça de l'avatar.
- `loginEmail(email, password)` i `switchAccount(uid)` retornen `[uid, name]`. La contrasenya mòbil, el missatge de text i l'inici de sessió amb tercers també utilitzen aquest format.
- `signout(uid)`, `signoutAll()` i `forget(uid)` retornen `ACCEPTED` (1). Si l'operació es rebutja, es retorna `REJECTED` (0); si durant l'inici de sessió el compte no està registrat, es retorna `NOT_REGISTERED` (-1). En cas d'excepció en la sol·licitud, es llança directament.

## Quadre emergent d'inici de sessió i sol·licitud original

- `authHix()` vincula `authDialog` al RPC. Per personalitzar el quadre emergent, crideu `init(dialog)`; ambdós mètodes retornen una funció de desvinculació.
- `dialog()` retorna `[result, close]`. Quan l'inici de sessió té èxit, `await result` proporciona `[uid, name]`; en tancar-lo, proporciona `false`. `close()` només tanca la interfície; l'inici de sessió ja enviat continua executant-se.
- Quan es rep `NeedSignin`, les sol·licituds concurrents comparteixen un únic quadre emergent. Cada sol·licitud continua fallant amb l'estat original; després d'un inici de sessió reeixit, la lògica de negoci decideix si repetir la sol·licitud. Si la gestió de comptes no s'ha inicialitzat, no es mostra cap quadre emergent.
- En canviar de lloc, crideu `offDialog()` per tancar el quadre emergent i desvincular-lo; a continuació, crideu `offEmail()`, `offAccounts()` i `offRpc()` per alliberar la resta de configuracions.
