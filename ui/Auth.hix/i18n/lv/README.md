# RPC automātiski atver pieteikšanās logu, ja nepieciešama autentifikācija

Izpildiet `webc add Auth.hix`, lai instalētu [Auth](https://webc.site/zh/ui/Auth) un RPC adaptoru. Ja visā vietnē jau ir izsaukta [api `init(url)`](https://webc.site/zh/ui/api), pietiek ar konta pārvaldības inicializēšanu un pieteikšanās metodes izvēli — nav nepieciešams atkārtoti saistīt dialogu.

## Neatkarīga integrācija

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Konta interfeisa atgrieztās vērtības

Adaptors izmanto tieši [Auth konta interfeisu](https://webc.site/zh/ui/Auth). Integrējot ģenerēto RPC, zemāk ir norādīta katra funkcijas atgrieztā vērtība pie veiksmīgas izpildes.

- `accountLi()` atgriež masīvu `[uid, name, state, method, account?, avatar?]`; tukšam sarakstam atgriež `[]`. Trešās puses kontam `method` ir platformas ID, platformas nosaukumu tulko front-end. Neobligais `avatar` ir profila attēla adrese.
- `loginEmail(email, password)` un `switchAccount(uid)` atgriež `[uid, name]`. Tādu pašu formātu lieto arī telefona numura parole, SMS un trešās puses pieteikšanās.
- `signout(uid)`, `signoutAll()` un `forget(uid)` atgriež `ACCEPTED` (1). Ja darbība noraidīta, atgriež `REJECTED` (0); pieteikšanās laikā neareģētam kontam — `NOT_REGISTERED` (-1). Pieprasījuma izņēmums tiek tieši izraisīts.

## Pieteikšanās dialogs un sākotnējais pieprasījums

- `authHix()` saista `authDialog` ar RPC. Pielāgota dialoga gadījumā izsaukiet `init(dialog)`; abas metodes atgriež atreģistrēšanas funkciju.
- `dialog()` atgriež `[result, close]`. Veiksmīgas pieteikšanās gadījumā `await result` dod `[uid, name]`; aizverot — `false`. `close()` slēdz tikai interfeisu, jau iesniegtā pieteikšanās turpina izpildīties.
- Saņemot `NeedSignin`, paralēlie pieprasījumi koplieto vienu dialogu. Katrs pieprasījums joprojām beidzas ar sākotnējo statusu; pēc veiksmīgas pieteikšanās biznesas lapa lemt par atkārtotu mēģinājumu. Ja konta pārvaldība nav inicializēta, dialogs netiek rādīts.
- Pārslēdzot vietni, izsauciet `offDialog()`, lai aizvērtu dialogu un atceltu saisti, tad izsauciet `offEmail()`, `offAccounts()` un `offRpc()`, lai atbrīvotu pārējos iestatījumus.
