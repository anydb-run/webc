# Minimalistisk responsiv verdikontainer med deriverte abonnementer

Responsiv signalkontainer med null avhengigheter og rene funksjoner, som tilbyr tilstandskontainere, deriverte beregninger og binding for sideeffekter.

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

- `hook(replay = false)` returnerer `[on, emit]`. Når samme tilbakekallabonnent registreres igjen, registreres den kun én gang. Når `replay` er slått på, mottar nye abonnenter umiddelbart parameterne fra den siste utløsningen
- `val(init)`: Oppretter en responsiv verdi og returnerer `[get, set, sub]`. Hvis verdien ikke endres, utelates varsling automatisk ved hjelp av `Object.is`
- `calc(dep_li, fn)`: Beregner en derivert verdi basert på en liste over avhengige signaler og returnerer `[get, unmount, sub]`
- `bind(src, fn)`: Kaller tilbakefunksjonen én gang umiddelbart og abonnerer på endringer, returnerer en funksjon for å avbryte abonnementet

## Registrering og avregistrering av valgfrie tilbakekall

`setter(apply)` oppretter en registreringsfunksjon for ett alternativ eller en gruppe tilbakekall som erstattes samlet, for eksempel `let onError` og `const setOnError = setter((fn) => (onError = fn))`. Når `setOnError(fn)` kalles, returneres avregistreringsfunksjonen for denne registreringen. Dersom samme funksjon angis på nytt, fjerner ikke den gamle avregistreringsfunksjonen den nye registreringen. `setOnError(null)` tømmer tilbakekallet. Ved registrering med flere parametre mottar `apply` alle parametrene i opprinnelig rekkefølge, og ved avregistrering tømmes hele gruppen.

## Alternativer for enkeltkall

`optionsNew(define, defaults)` oppretter uavhengige alternativer for hvert kall. `define(update)` returnerer en gruppe navngitte innstillingsmetoder, der `update` oppdaterer den aktuelle instansen og returnerer den. Se bruken i [Markdown-gjengivning](https://webc.site/zh/ui/markdown).

## Kringkasting mellom faner

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` bruker nettleserens innebygde `BroadcastChannel`. `post(data)` sender meldinger til andre instanser på samme opphav og med samme kanalnavn. Denne instansen mottar ikke meldinger den selv har sendt. `on(fn)` returnerer en funksjon for å fjerne lytteren, og `close()` lukker kanalen.
