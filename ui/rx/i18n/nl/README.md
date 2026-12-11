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

- `hook(replay = false)`：Maakt een modulaire, op `Set` gebaseerde abonnementsbus `[on, emit]` aan; wanneer `replay` is ingeschakeld, ontvangen latere abonnees onmiddellijk de parameters van de laatst getriggerde gebeurtenis
- `val(init)`: creëert een responsieve waarde en retourneert `[get, set, sub]`; als de waarde onveranderd blijft, worden meldingen automatisch overgeslagen via `Object.is`
- `calc(dep_li, fn)`: berekent een afgeleide waarde op basis van een lijst met afhankelijke signalen en retourneert `[get, unmount, sub]`
- `bind(src, fn)`: voert de callback onmiddellijk één keer uit en abonneert zich op wijzigingen; retourneert een functie om het abonnement te annuleren
