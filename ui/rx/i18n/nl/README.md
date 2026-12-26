# Minimalistische responsieve waardecontainer en afgeleide abonnementen

Responsieve signaalcontainer met pure functies zonder afhankelijkheden, die een statecontainer, afgeleide berekeningen en binding voor neveneffecten biedt.

## Gebruiksvoorbeelden

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Geëxporteerde interfaces

- `hook(replay = false)` geeft `[on, emit]` terug. Als dezelfde callback meerdere malen wordt abonneerd, wordt deze slechts één keer geregistreerd. Wanneer `replay` is ingeschakeld, ontvangt een nieuwe abonnee onmiddellijk de parameters van de meest recente trigger
- `val(init)`: creëert een responsieve waarde en retourneert `[get, set, sub]`; als de waarde onveranderd blijft, worden meldingen automatisch overgeslagen via `Object.is`
- `calc(dep_li, fn)`: berekent een afgeleide waarde op basis van een lijst met afhankelijke signalen en retourneert `[get, unmount, sub]`
- `bind(src, fn)`: voert de callback onmiddellijk één keer uit en abonneert zich op wijzigingen; retourneert een functie om het abonnement te annuleren

## Registratie en annulering van optionele callbacks

`setter(apply)` creëert een registratiefunctie voor één optie of een groep callbacks die samen worden vervangen, bijvoorbeeld `let onError` en `const setOnError = setter((fn) => (onError = fn))`. Het aanroepen van `setOnError(fn)` geeft de annuleringsfunctie van de huidige registratie terug. Als dezelfde functie herhaaldelijk wordt ingesteld, wist de oude annuleringsfunctie niet de nieuwe registratie. `setOnError(null)` leegt de callback. Bij registratie met meerdere parameters ontvangt `apply` alle parameters in de oorspronkelijke volgorde; bij annulering wordt de hele groep gewist.

## Opties voor eenmalige aanroepen

`optionsNew(define, defaults)` creëert per aanroep onafhankelijke opties. `define(update)` geeft een reeks benoemde instellingsmethoden terug; `update` werkt de huidige instantie bij en geeft deze terug. Zie voor het gebruik [Markdown-rendering](https://webc.site/zh/ui/markdown).

## Broadcast over tabbladen

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` gebruikt de native `BroadcastChannel` van de browser. `post(data)` stuurt een bericht naar andere instanties op het kanaal met dezelfde naam en oorsprong. Deze instantie ontvangt berichten die het zelf verzendt niet. `on(fn)` geeft een ontbindingsfunctie terug; `close()` sluit het kanaal.
