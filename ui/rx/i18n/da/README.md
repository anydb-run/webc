# Minimalistisk responsiv værdikontainer og afledte abonnementer

Responsiv signalkontainer med rene funktioner uden afhængigheder, der tilbyder tilstandskontainere, afledte beregninger og binding af sideeffekter.

## Brugseksempel

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Eksporterede grænseflader

- `hook(replay = false)` returnerer `[on, emit]`. Hvis den samme callback registreres flere gange, registreres den kun én gang. Når `replay` aktiveres, modtager nye abonnenter straks parametrene fra den seneste udløsning
- `val(init)`: Opret en responsiv værdi og returnér `[get, set, sub]`, hvorpå notifikation automatisk springes over via `Object.is`, når værdien ikke ændres
- `calc(dep_li, fn)`: Beregn en afledt værdi ud fra listen over afhængige signaler og returnér `[get, unmount, sub]`
- `bind(src, fn)`: Udfør callback'en én gang med det samme og abonner på ændringer, og returnér en funktion til at opsige abonnementet

## Registrering og fjernelse af valgfrie callbacks

`setter(apply)` opretter en registreringsfunktion til et valg eller en gruppe callbacks, der udskiftes samlet, f.eks. `let onError` og `const setOnError = setter((fn) => (onError = fn))`. Et kald af `setOnError(fn)` returnerer afinregistreringsfunktionen for denne registrering. Hvis den samme funktion indstilles gentagne gange, fjerner den gamle afinregistreringsfunktion ikke den nye registrering. `setOnError(null)` fjerner callback'en. Ved registrering med flere parametre modtager `apply` alle parametre i den oprindelige rækkefølge, og ved afinregistrering fjernes hele gruppen.

## Indstillinger for enkeltkald

`optionsNew(define, defaults)` opretter separate indstillinger for hvert kald. `define(update)` returnerer en gruppe navngivne indstillingsmetoder, hvor `update` opdaterer den aktuelle instans og returnerer den. Se [Markdown-gengivelse](https://webc.site/zh/ui/markdown) for brug.

## Broadcast på tværs af faner

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` bruger browserens indbyggede `BroadcastChannel`. `post(data)` sender meddelelser til andre instanser på kanalen med samme navn og oprindelse. Denne instans modtager ikke meddelelser, som den selv sender. `on(fn)` returnerer en afinbindingsfunktion, og `close()` lukker kanalen.
