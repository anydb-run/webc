# @webc.site/rx

Et lettvektsbibliotek for reaktive primitiver for funksjonelle komponenter, basert på array-tilbakemeldinger i stedet for klasseinstanser.

Tilbyr en beholder for muterbar tilstand `val`, avledde verdier fra flere kilder `calc` og binding for sideeffekter `bind` – alt pakket inn i bare 30 linjer uten eksterne avhengigheter.

## Bruk

Eksempel fra [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Opprett reaktiv verdi [lesefunksjon, skrivefunksjon, abonnementsfunksjon] og avledet beregnet verdi
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Oppdater kildestatusen, utløser automatisk beregning av avledede verdier og bindingens tilbakekall
countSet(3)

// Rydd opp i bindinger med sideeffekter og avledede lyttere
unBind()
stopCalc()
```

## Grensesnitt

### val

`val(init)` oppretter en tilstandsbeholder og returnerer en trippel `[get, set, sub]`:

- `get()`：Les inn den aktuelle statusverdien
- `set(next)`：Bruker `Object.is` til å sammenligne og fjerne duplikater; ved endring av verdien varsles alle abonnenter, og den nye verdien returneres
- `sub(fn)` registrerer endringscallbacken `fn(cur)` og returnerer en funksjon for å avregistrere seg `() => boolean`

### calc

`calc(dep_li, fn)` avleder en skrivverdig reaktiv verdi fra en kildearray med avhengigheter og returnerer trippelen `[get, stop, sub]`:

- `dep_li`: Avhengighetsstatusliste, hvor hver post er en responsiv kilde i formen `[get, ..., sub]`
- `fn(...values)`: Ren funksjon som mottar gjeldende verdi for hver avhengighet og beregner det deriverte resultatet
- `stop()`: Avbryter abonnementet på alle oppstrømsavhengigheter ved én gang, kan kalles ved avlasting av komponenten

### bind

`bind(src, fn)` kaller umiddelbart `fn(src[0]())` én gang med gjeldende verdi, deretter abonnerer den på videre endringer.

Returnerer en avbrytelsesfunksjon for abonnementet, som kan kombineres direkte med komponentens `unmount()`-ryddingsprosess.
