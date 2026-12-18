# Agor y blwch mewngofnodi yn awtomatig pan fydd angen mewngofnodi ar RPC

Rhowch `webc add Auth.hix` i osod [Auth](https://webc.site/zh/ui/Auth) a'r addasydd RPC. Pan fydd [init(url) y API](https://webc.site/zh/ui/api) wedi'i alw ar draws y wefan gyfan, dim ond dechrau reoli cyfrifon a dewis y dull mewngofnodi sydd angen; nid oes angen ail-gysylltu'r blwch pop-up.

## Cysylltu ar wahân

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Canlyniadau ryngwyneb y cyfrif

Mae'r addasydd yn defnyddio [ryngwyneb cyfrif Auth](https://webc.site/zh/ui/Auth) yn uniongyrchol. Ar gyfer RPC a gynhyrchir drwy'r cysylltiad, dyma ganlyniadau pob ffwythiant ar ôl iddo lwyddo.

- Mae `accountLi()` yn dychwelyd array sy'n cynnwys `[uid, name, state, method, account?, avatar?]`; pan fydd y rhestr yn wag, dychwelir `[]`. Ar gyfer cyfrifon trydydd parti, mae `method` yn ID platfform, ac mae enw'r platfform yn cael ei gyfieithu gan y blaen-bennaf. Os yw'n opsiynol, mae `avatar` yn gyfeiriad avatar.
- Mae `loginEmail(email, password)` a `switchAccount(uid)` yn dychwelyd `[uid, name]`. Defnyddir y fformat hwn hefyd ar gyfer cyfrinair ffôn, negesdestun a mewngofnodi trydydd parti.
- Mae `signout(uid)`, `signoutAll()` a `forget(uid)` yn dychwelyd `ACCEPTED` (1). Pan fydd gweithrediad yn cael ei wrthod, dychwelir `REJECTED` (0); pan fydd y cyfrif heb ei gofrestru wrth fewngofnodi, dychwelir `NOT_REGISTERED` (-1). Os oes gwall yn yr ymholiad, caiff ei daflu'n uniongyrchol.

## Blwch pop-up mewngofnodi a'r ymholiad gwreiddiol

- Mae `authHix()` yn rhwymo `authDialog` i RPC. Pan fydd blwch pop-up wedi'i addasu, galwch `init(dialog)`; mae'r ddau ddull yn dychwelyd ffwythiant allgofnodi.
- Mae `dialog()` yn dychwelyd `[result, close]`. Pan fydd mewngofnodi'n llwyddiannus, mae `await result` yn rhoi `[uid, name]`; pan fydd yn cau, mae'n rhoi `false`. Dim ond y rhyngwyneb y mae `close()` yn ei gau; mae'r mewngofnodi a anfonwyd yn parhau i weithredu.
- Pan dderbynnir `NeedSignin`, mae ymholiadau cyfoes yn rhannu un blwch pop-up. Fodd bynnag, mae pob ymholiad yn dal i fethu yn ôl ei gyflwr gwreiddiol; ar ôl mewngofnodi'n llwyddiannus, penderfynir gan y busnes a ddylid ailgeisio. Os nad yw reoli cyfrifon wedi'i dechrau, ni chaiff blwch pop-up ei agor.
- Wrth newid safle, galwch `offDialog()` i gau'r blwch pop-up a dad-rwymo'r cysylltiad, yna galwch `offEmail()`, `offAccounts()` a `offRpc()` i ryddhau'r gosodiadau eraill.
