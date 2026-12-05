# @webc.site/rx

Ľahká reaktívna primitívna knižnica pre funkčné komponenty, založená na návrate polí namiesto inštancií tried.

Ponúka kontajner pre meniteľný stav `val`, odvodené hodnoty z viacerých zdrojov `calc` a väzbu vedľajších účinkov `bind`; celý balík má iba 30 riadkov a žiadne externé závislosti.

## Použitie

Ukážka pochádza z [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Vytvorenie reaktívnej hodnoty [funkcia čítania, funkcia zápisu, funkcia odberu] a odvodených vypočítaných hodnôt
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Aktualizovať stav zdroja, automaticky spustiť prepočítanie odvodených hodnôt a volanie spätnej väzby
countSet(3)

// Vyčistite väzby vedľajších účinkov a odvodené odpočúvanie
unBind()
stopCalc()
```

## Rozhranie

### val

`val(init)` vytvorí kontajner stavu a vráti trojicu `[get, set, sub]`:

- `get()`：Prečíta aktuálnu hodnotu stavu
- `set(next)`：Pomocou `Object.is` porovnáva hodnoty a odstraňuje duplikáty; pri zmene hodnoty upozorní všetkých odberateľov a vráti novú hodnotu
- `sub(fn)`：zaregistruje volanie späť `fn(cur)` pri zmene a vráti funkciu na odhlásenie `() => boolean`

### calc

Vytvorí čitateľnú reaktívnu hodnotu na základe poľa zdrojových závislostí a vráti trojicu `[get, stop, sub]`:

- `dep_li`: Zoznam stavov závislostí, kde každá položka predstavuje reaktívny zdroj vo formáte `[get, ..., sub]`
- `fn(...values)`: čistá funkcia, ktorá prijíma aktuálne hodnoty jednotlivých závislostí a vypočítava odvodené výsledky
- `stop()`：Jednorazovo zruší odber všetkých závislostí vyššieho rádu a možno ho zavolať pri odstraňovaní komponentu.

### bind

`bind(src, fn)` okamžite raz zavolá `fn(src[0]())` s aktuálnou hodnotou a následne sa prihlási na odber ďalších zmien.

Vráti funkciu na odhlásenie, ktorá sa priamo skombinuje s procesom čistenia komponentu `unmount()`.
