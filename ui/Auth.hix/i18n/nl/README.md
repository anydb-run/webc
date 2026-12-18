# Automatisch het inlogvenster openen wanneer RPC inloggen vereist is

Voer `webc add Auth.hix` uit om [Auth](https://webc.site/zh/ui/Auth) en de RPC-adapter te installeren. Als [api init(url)](https://webc.site/zh/ui/api) al voor de hele site is aangeroepen, hoeft u alleen het accountbeheer te initialiseren en een inlogmethode te selecteren; een herkoppeling van het pop-upvenster is niet nodig.

## Afzonderlijke integratie

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Terugwaarde van de accountinterface

De adapter gebruikt rechtstreeks [de accountinterface van Auth](https://webc.site/zh/ui/Auth). Bij integratie van de gegenereerde RPC zijn hieronder de resultaten weergegeven na een geslaagde aanroep van de verschillende functies.

- `accountLi()` geeft een array terug bestaande uit `[uid, name, state, method, account?, avatar?]`. Een lege lijst wordt teruggegeven als `[]`. Voor accounts van derden is `method` de platform-ID; de platformnaam wordt door de frontend vertaald. De optionele `avatar` is het adres van de profielfoto.
- `loginEmail(email, password)` en `switchAccount(uid)` geven `[uid, name]` terug. Wachtwoordinloggen via telefoon, sms en inloggen via derden gebruiken eveneens dit formaat.
- `signout(uid)`, `signoutAll()` en `forget(uid)` geven `ACCEPTED` (1) terug. Als de operatie wordt geweigerd, wordt `REJECTED` (0) teruggegeven; als het account bij het inloggen niet is geregistreerd, wordt `NOT_REGISTERED` (-1) teruggegeven. Een uitzondering in het verzoek wordt direct gegooid.

## Inlogpop-up en oorspronkelijk verzoek

- `authHix()` koppelt `authDialog` aan de RPC. Bij een aangepast pop-upvenster roept u `init(dialog)` aan; beide manieren geven een afkoppelingsfunctie terug.
- `dialog()` geeft `[result, close]` terug. Bij succesvol inloggen levert `await result` `[uid, name]` op; bij sluiten wordt `false` teruggegeven. `close()` sluit alleen de interface; een reeds ingediende inlogactie wordt verder uitgevoerd.
- Wanneer `NeedSignin` wordt ontvangen, delen gelijktijdige verzoeken één pop-upvenster. Elk verzoek faalt nog steeds met de oorspronkelijke status; na succesvol inloggen beslist de businesslogica of het verzoek opnieuw wordt geprobeerd. Als het accountbeheer niet is geïnitialiseerd, wordt geen pop-upvenster getoond.
- Bij het wisselen van site roept u `offDialog()` aan om het pop-upvenster te sluiten en de koppeling te verbreken. Roep vervolgens `offEmail()`, `offAccounts()` en `offRpc()` aan om de overige configuraties vrij te geven.
