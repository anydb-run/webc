# Kur RPC-ja kërkon hyrje, hap automatikisht dritaren e hyrjes

Ekzekuto `webc add Auth.hix` për të instaluar [Auth](https://webc.site/zh/ui/Auth) dhe përshtatësin e RPC-së. Kur [api-ja init(url)](https://webc.site/zh/ui/api) është thirrur në të gjithë faqen, mjafton të inicializohet menaxhimi i llogarive dhe të zgjidhet mënyra e hyrjes, pa pasur nevojë të lidhet përsëri dritarja pop-up.

## Lidhje e veçantë

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Vlerat e kthyera nga interfaci i llogarisë

Përshtatësi përdor drejtpërdrejt [interfacin e llogarisë të Auth-it](https://webc.site/zh/ui/Auth). Kur lidhet RPC-ja e gjeneruar, më poshtë paraqiten rezultatet pas suksesit të çdo funksioni.

- `accountLi()` kthen një vektor të përbërë nga `[uid, name, state, method, account?, avatar?]`; lista e bosh kthen `[]`. Për llogaritë e palëve të treta, `method` është ID-ja e platformës, ndërsa emri i platformës përkthehet nga fronti. `avatar`-i opsional është adresa e avatarit.
- `loginEmail(email, password)` dhe `switchAccount(uid)` kthejnë `[uid, name]`. Hyrja me fjalëkalim celular, SMS dhe llogaritë e palëve të treta përdorin gjithashtu këtë format.
- `signout(uid)`, `signoutAll()` dhe `forget(uid)` kthejnë `ACCEPTED`（1）。Nëse veprimi refuzohet, kthehet `REJECTED`（0）; nëse llogaria nuk është regjistruar gjatë hyrjes, kthehet `NOT_REGISTERED`（-1）. Përjashtimet e kërkesës hidhen drejtpërdrejt.

## Dritarja e hyrjes dhe kërkesa fillestare

- `authHix()` e lidh `authDialog` me RPC-në. Kur përdoret një dritare e personalizuar, thirret `init(dialog)`; të dyja mënyrat kthejnë funksionin e çlidhjes.
- `dialog()` kthen `[result, close]`. Kur hyrja kryhet me sukses, `await result` jep `[uid, name]`; kur mbyllet, jep `false`. `close()` mbyll vetëm ndërfaqen, ndërsa hyrja e dërguar vazhdon të ekzekutohet.
- Kur merret `NeedSignin`, kërkesat paralele përdorin të njëjtën dritare. Çdo kërkesë dështon ende sipas gjendjes së saj fillestare; pas hyrjes së suksesshme, logjika e biznesit vendos nëse do ta përsërisë kërkesën. Nëse menaxhimi i llogarive nuk është inicializuar, dritarja nuk hapet.
- Kur ndërrohet faqja, thirret `offDialog()` për të mbyllur dritaren dhe për të çlidhur lidhjen; më pas thirren `offEmail()`, `offAccounts()` dhe `offRpc()` për të çliruar konfigurimet e tjera.
