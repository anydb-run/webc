# Når RPC krever innlogging, åpnes innloggingsvinduet automatisk

Kjør `webc add Auth.hix` for å installere [Auth](https://webc.site/zh/ui/Auth) og RPC-adapteren. Når [api.init(url)](https://webc.site/zh/ui/api) allerede er kalt på hele nettstedet, trenger du bare å initialisere kontoadministrasjonen og velge innloggingsmetode. Du trenger ikke å binde popupvinduet på nytt.

## Egen integrasjon

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Tilbakeverdien fra konto-grensesnittet

Adapteren bruker [Auths konto-grensesnitt](https://webc.site/zh/ui/Auth) direkte. Når RPC genereres for integrasjonen, er resultatene for hver funksjon etter vellykket utførelse som følger.

- `accountLi()` returnerer en array bestående av `[uid, name, state, method, account?, avatar?]`. En tom liste returneres som `[]`. For tredjepartskontoer er `method` plattform-ID-en, og plattformnavnet oversettes av frontend. Den valgfrie `avatar`-verdien er adressen til profilbildet.
- `loginEmail(email, password)` og `switchAccount(uid)` returnerer `[uid, name]`. Passord for mobiltelefon, SMS og innlogging med tredjepartstjenester bruker også dette formatet.
- `signout(uid)`, `signoutAll()` og `forget(uid)` returnerer `ACCEPTED` (1). Dersom operasjonen avslås, returneres `REJECTED` (0). Dersom kontoen ikke er registrert under innlogging, returneres `NOT_REGISTERED` (-1). Unntak under forespørselen kastes direkte.

## Innloggingspopup og opprinnelig forespørsel

- `authHix()` binder `authDialog` til RPC. Ved tilpasset popupvindu kalles `init(dialog)`. Begge metodene returnerer en utloggingsfunksjon.
- `dialog()` returnerer `[result, close]`. Ved vellykket innlogging gir `await result` `[uid, name]`, og ved lukking returneres `false`. `close()` lukker bare grensesnittet; den allerede sendte innloggingen fortsetter å bli utført.
- Når `NeedSignin` mottas, deles ett popupvindu mellom samtidige forespørsler. Hver forespørsel feiler fortsatt med sin opprinnelige status, og etter vellykket innlogging avgjør forretningslogikken om den skal prøves på nytt. Dersom kontoadministrasjonen ikke er initialisert, vises ikke popupvinduet.
- Når nettsted skiftes, kalles `offDialog()` for å lukke popupvinduet og oppheve bindingen. Deretter kalles `offEmail()`, `offAccounts()` og `offRpc()` for å frigjøre øvrige konfigurasjoner.
