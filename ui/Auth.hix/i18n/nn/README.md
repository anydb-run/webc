# Når RPC krev innlogging, skal innloggingsvindauget opnast automatisk

Køyr `webc add Auth.hix` for å installere [Auth](https://webc.site/zh/ui/Auth) og RPC-adapteren. Når [api sin init(url)](https://webc.site/zh/ui/api) allereie er kalla på heile nettstaden, treng du berre å initiera kontostyringa og velje innloggingsmåte, utan å binde pop-up-vindauget på nytt.

## Einskild tilkopling

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Tilbakeverdien frå konto-grensesnittet

Adapteren nyttar direkte [Auth sitt konto-grensesnitt](https://webc.site/zh/ui/Auth). Når du koplar inn den genererte RPC-en, er resultata etter at kvar funksjon har lukkast, som følgjer.

- `accountLi()` returnerer ei liste med `[uid, name, state, method, account?, avatar?]`. Ei tom liste gjev `[]`. For tredjepartskontoar er `method` plattform-ID-en, medan plattformnamnet blir omsett av frontend. Den valfrie `avatar`-verdien er adressa til profilbiletet.
- `loginEmail(email, password)` og `switchAccount(uid)` returnerer `[uid, name]`. Passord for mobiltelefon, SMS og tredjepartsinnlogging nyttar òg dette formatet.
- `signout(uid)`, `signoutAll()` og `forget(uid)` returnerer `ACCEPTED` (1). Dersom operasjonen blir avvist, returnerer dei `REJECTED` (0). Dersom kontoen ikkje er registrert ved innlogging, returnerer dei `NOT_REGISTERED` (-1). Feil i førespurnaden blir kasta direkte.

## Innloggingsvindauget og den opphavlege førespurnaden

- `authHix()` bindar `authDialog` til RPC. Ved ein tilpassa dialogg kallar ein `init(dialog)`; begge metodane returnerar ein avbindingsfunksjon.
- `dialog()` returnerar `[result, close]`. Ved vellykka pålogging gjev `await result` `[uid, name]`, ved stenging gjev han `false`. `close()` stengjer berre interfacet; ein allereie innsendt pålogging hal fram.
- Når ein mottar `NeedSignin`, deler samtidige førespurningar ein felles dialogg. Kvart førespurning feilslår likevel med opphavleg status, og det er forretningslogikken som avgjer om ein skal prøve att etter pålogging. Dialogg vert ikkje vist når kontostyring ikkje er initialisert.
- Ved stadeskifte kallar ein `offDialog()` for å stengje dialogg og avregistre bindinga, deretter `offEmail()`, `offAccounts()` og `offRpc()` for å frigje dei øvrigaste oppsetjingane.
