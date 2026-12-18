# Wanneer RPC aanmelding vereis, moet die aanmeldingskennisgewing outomaties oopgemaak word

Voer `webc add Auth.hix` uit om [Auth](https://webc.site/zh/ui/Auth) en die RPC-aanpasser te installeer. Wanneer [api se init(url)](https://webc.site/zh/ui/api) reeds vir die hele webwerf aangeroep is, hoef jy slegs die rekeningbestuur te initialiseer en 'n aanmeldingsmetode te kies; die aanmeldingskennisgewing hoef nie herhaaldelik gekoppel te word nie.

## Afsonderlike integrasie

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Die teruggawewaarde van die rekeningkoppelvlak

Die aanpasser gebruik direk [Auth se rekeningkoppelvlak](https://webc.site/zh/ui/Auth). Wanneer die gegenereerde RPC geïntegreer word, is die volgende die resultate nadat elke funksie suksesvol voltooi is.

- `accountLi()` gee 'n array `[uid, name, state, method, account?, avatar?]` terug; 'n leë lys gee `[]` terug. Vir derdepartyrekeninge is `method` die platform-ID, en die platformnaam word deur die voorkant vertaal. Die opsionele `avatar` is die profielfoto-adres.
- `loginEmail(email, password)` en `switchAccount(uid)` gee `[uid, name]` terug. Selfoonwagwoord-, SMS- en derdepartyaanmeldings gebruik ook hierdie formaat.
- `signout(uid)`, `signoutAll()` en `forget(uid)` gee `ACCEPTED` (1) terug. As die operasie geweier word, word `REJECTED` (0) teruggegee; as die rekening tydens aanmelding nie geregistreer is nie, word `NOT_REGISTERED` (-1) teruggegee. 'n Versoek met 'n fout word direk gegooi.

## Aanmeldingskennisgewing en die oorspronklike versoek

- `authHix()` koppel `authDialog` aan RPC. Wanneer 'n pasgemaakte kennisgewing gebruik word, roep `init(dialog)` dit aan; albei metodes gee 'n afmeldingsfunksie terug.
- `dialog()` gee `[result, close]` terug. Wanneer aanmelding suksesvol is, lewer `await result` `[uid, name]` op; wanneer dit gesluit word, word `false` teruggegee. `close()` sluit slegs die koppelvlak; reeds ingediende aanmeldings word steeds uitgevoer.
- Wanneer `NeedSignin` ontvang word, deel gelyktydige versoeke dieselfde kennisgewing. Elke versoek misluk steeds met sy oorspronklike status; nadat aanmelding suksesvol voltooi is, besluit die besigheid of dit herprobeer moet word. As rekeningbestuur nie geïnisialiseer is nie, word geen kennisgewing vertoon nie.
- Wanneer die webwerf gewissel word, roep `offDialog()` aan om die kennisgewing te sluit en die koppeling af te meld; roep daarna `offEmail()`, `offAccounts()` en `offRpc()` aan om ander konfigurasies vry te stel.
