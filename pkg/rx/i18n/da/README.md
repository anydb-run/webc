# @webc.site/rx

Letvægts-bibliotek for reaktive primitive til funktionelle komponenter, baseret på array-returneringer i stedet for klasseinstanser.

Tilbyder mutabel tilstandscontainer `val`, afledte værdier fra flere kildepunkter `calc` og sideeffekt-binding `bind`; hele pakken er kun 30 linjer og har ingen eksterne afhængigheder.

## Brug

Eksempel fra [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Opret reaktiv værdi [læse-, skrive- og abonnementsfunktion] og afledet beregnet værdi
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Opdater kilde-tilstanden; udløser automatisk genberegning af afledte værdier og binding-kald
countSet(3)

// Rydder op i sideeffekt-bindinger og afledte lyttere
unBind()
stopCalc()
```

## Grænseflade

### val

`val(init)` opretter en tilstandscontainer og returnerer tuppelen `[get, set, sub]`:

- `get()`: Læser den aktuelle tilstandsværdi
- `set(next)`: Fjerner duplikater via `Object.is`-sammenligning; ved værdiskift noteres alle abonnenter og den nye værdi returneres
- `sub(fn)`: Registrerer ændringskaldet `fn(cur)` og returnerer en afmeldefunktion `() => boolean`

### calc

`calc(dep_li, fn)` afleder en læsebeskyttet reaktiv værdi ud fra et array med afhængighedskilder og returnerer tuppelen `[get, stop, sub]`:

- `dep_li`: Liste over afhængige tilstande, hvor hver post er en reaktiv kilde i `[get, ..., sub]`-format
- `fn(...values)`: Ren funktion, der modtager de aktuelle værdier fra hver afhængighed og beregner resultatet
- `stop()`: Afbryder alle abonnementer på opstrøms-afhængigheder engangsvis; kan kaldes ved komponentens unmount

### bind

`bind(src, fn)`: Kaldes straks én gang med den aktuelle værdi via `fn(src[0]())` og abonnerer herefter på yderligere ændringer.

Returnerer en afmeldefunktion, der kan kombineres direkte med komponentens `unmount()`-rengøringsproces.
