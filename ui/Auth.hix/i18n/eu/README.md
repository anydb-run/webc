# RPC-k sarrera behar badu, sarrera-leioa automatikoki ireki

Exekutu `webc add Auth.hix` [Auth](https://webc.site/zh/ui/Auth) eta RPC egokigailua instalatzeko. Gune osoak [apiaren init(url)](https://webc.site/zh/ui/api) deitu badu, kontu-kudeaketa hasi eta sarrera-modua aukeratu besterik ez da behar; ez da pop-upa berriro lotu behar.

## Bakarka integratzea

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Kontu-interfazearen itzulerak

Egokigailuak zuzenean erabiltzen du [Auth-en kontu-interfazea](https://webc.site/zh/ui/Auth). Sortutako RPC integratzean, honako hauek dira funtzio bakoitzaren emaitzak arrakastaz amaitu ondoren.

- `accountLi()`-k `[uid, name, state, method, account?, avatar?]` osatutako taula itzultzen du; zerrenda hutsa bada, `[]` itzultzen du. Hirugarrenen kontuen `method` plataforma-IDa da, eta plataforma-izena aurrealdeak itzultzen du. Aukerako `avatar` profila-irudiaren helbidea da.
- `loginEmail(email, password)` eta `switchAccount(uid)` funtzioek `[uid, name]` itzultzen dute. Telefonoaren pasahitzarekin, SMSarekin eta hirugarrenen bidezko sarrera ere formatu hori erabiltzen dute.
- `signout(uid)`, `signoutAll()` eta `forget(uid)` funtzioek `ACCEPTED` (1) itzultzen dute. Eragiketa baztertua bada, `REJECTED` (0) itzultzen da; sarrerakoan kontua erregistratu gabe badago, `NOT_REGISTERED` (-1) itzultzen da. Eskaerak akatsa gertatzen bada, zuzenean salbuespena jaurtitzen da.

## Sarrera-pop-upa eta jatorrizko eskaera

- `authHix()`-k `authDialog` RPCra lotzen du. Pop-upa pertsonalizatzeko, deitu `init(dialog)`; bi moduek deslotzeko funtzioa itzultzen dute.
- `dialog()`-k `[result, close]` itzultzen du. Sarrera arrakastaz gertatzen bada, `await result`-rek `[uid, name]` ematen du; ixten bada, `false` ematen du. `close()`-k interfazea bakarrik ixten du; bidalitako sarrerak bere bidea egiten du.
- `NeedSignin` jasotzean, aldi bereko eskaerek pop-up bera partekatzen dute. Eskaera bakoitzak jatorrizko egoerarekin porrot egiten jarraitzen du; sarrera arrakastaz gertatu ondoren, negozioak erabakitzen du berriro saiatu behar den ala ez. Kontu-kudeaketa hasi gabe badago, ez da pop-upik erakusten.
- Gunea aldatzean, deitu `offDialog()` pop-upa ixteko eta lotura desegiteko; ondoren, deitu `offEmail()`, `offAccounts()` eta `offRpc()` gainerako konfigurazioak askatzeko.
