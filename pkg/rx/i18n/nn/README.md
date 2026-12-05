# @webc.site/rx

Eit lette bibliotek med reaktive primitive for funksjonelle komponentar, basert på returnerte arrayar i staden for klassinstansar.

Biar variabel tilstandscontainer `val`, fleirkjelda avleidd verdi `calc` og sideverknadbinding `bind`. Heile pakka er berre 30 linjer og har ingen eksterne avheng.

## Bruk

Demonstrasjon frå [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Oppretter reaktiv verdi [les-funksjon, skrive-funksjon, abonneringsfunksjon] og avleidd rekna verdi
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Oppdaterar kjeldetilstanden, utløyser automatsk omrekning av avleide verdiar og bundne tilbakekall
countSet(3)

// Ryddar opp i sideverknadbindingar og avleide lyttarar
unBind()
stopCalc()
```

## Interfeis

### val

`val(init)` oppretter ein tilstandscontainer og returnerer trippelen `[get, set, sub]`:

- `get()`: les inn gjeldande tilstandsverdi
- `set(next)`: fjernar duplikat ved `Object.is`-samanlikning; ved endring varsle alle abonnentar og returner den nye verdien
- `sub(fn)`: registrer endringstilbakekall `fn(cur)`, returnerer avmeldefunksjon `() => boolean`

### calc

`calc(dep_li, fn)` avleier ein berre-les reaktiv verdi basert på avheng-kjeldearray, returnerer trippelen `[get, stop, sub]`:

- `dep_li`: liste over avheng tilstandar, kvar er eit reaktivt kjeldeskjem i formatet `[get, ..., sub]`
- `fn(...values)`: rein funksjon som tek imot kvar avheng si gjeldande verdi og rekner ut det avleide resultatet
- `stop()`: engangsavmelding frå alle oppstrems-avheng, kan kallas ved avmontering av komponent

### bind

`bind(src, fn)` kallar straks `fn(src[0]())` eine gong med gjeldande verdi, og abonnerer deretter på vidare endringar.

Returnerer avmeldefunksjon som kan kombinerast direkte med avmonteringsprosessen i komponent si `unmount()`.
