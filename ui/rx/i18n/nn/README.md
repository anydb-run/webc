# Minimal responsiv verdikontainer og avleide abonnement

Responsiv signalkontainer på reine funksjonar utan avhengnader, som gjev tilstandskontainarar, avleide utrekningar og binding av sideeffektar.

## Bruksempel

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Eksporterte grensesnitt

- `hook(replay = false)` returnerer `[on, emit]`. Dersom same tilbakekallingsfunksjon blir abonnert på fleire gonger, blir han berre registrert éin gong. Når `replay` er aktivert, får nye abonnentar straks parametrane frå den siste utløysinga
- `val(init)`: Opprettar ein responsiv verdi og returnerar `[get, set, sub]`, dersom verdien ikkje endrar seg blir varselet automatisk hoppa over ved hjelp av `Object.is`
- `calc(dep_li, fn)`: Utreknar ein avleidd verdi ut frå ei liste over avhengnadssignal og returnerar `[get, unmount, sub]`
- `bind(src, fn)`: Kallar callbacken med ein gong og abonnerer på endringar, returnerer ein funksjon for å avmelde abonnementet

## Registrering og avregistrering av valfrie tilbakekallingsfunksjonar

`setter(apply)` opprettar ein registreringsfunksjon for eitt alternativ eller ei gruppe tilbakekallingsfunksjonar som skal bytast ut samla, til dømes `let onError` og `const setOnError = setter((fn) => (onError = fn))`. Når du kallar `setOnError(fn)`, returnerer han avregistreringsfunksjonen for denne registreringa. Dersom same funksjon blir sett fleire gonger, blir den gamle avregistreringsfunksjonen ikkje fjert når den nye blir registrert. `setOnError(null)` tømmer tilbakekallingsfunksjonen. Ved registrering med fleire parametrar tek `apply` imot alle parametrane i opphavleg rekkjefølgje, og ved avregistrering blir heile gruppa tømd.

## Alternativ for éin enkeltkall

`optionsNew(define, defaults)` opprettar separate alternativ for kvar kall. `define(update)` returnerer ei gruppe namngjevne metodar for innstillingar, og `update` oppdaterer den gjeldande instansen og returnerer han. Sjå [Markdown-gjengiving](https://webc.site/zh/ui/markdown) for bruk.

## Kringkasting mellom flikar

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` nyttar nettlesaren sin innebygde `BroadcastChannel`. `post(data)` sender meldingar til andre instansar på same opphav og same kanal. Denne instansen tek ikkje imot meldingar han sjølv sender. `on(fn)` returnerer ein funksjon for å fjerne tilkoplinga, og `close()` stengjer kanalen.
