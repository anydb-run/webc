# Einfalt viðbragðsvætt gildisgeymir og afleidd áskrift

Hreinfallur viðbragðsvætt merki án háðlegra, með ástandsgeyma, afleiddum útreikningum og bindingu við aukáhrif.

## Notkunardæmi

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Útflutt viðmót

- `hook(replay = false)` skilar `[on, emit]`. Þegar sama afturkallið er áskráð ítrekað er það aðeins skráð einu sinni. Þegar `replay` er virkjað fá nýir áskrifendur samstundis gildin sem voru send síðast.
- `val(init)`：Setur upp viðbragðsvætt gildi og skilar `[get, set, sub]`; ef gildið breytist ekki er tilkynning sjálfkrafa sleppt með `Object.is`
- `calc(dep_li, fn)`：Útiréknar afleitt gildi út frá list yfir háð merki og skilar `[get, unmount, sub]`
- `bind(src, fn)`：Keyrir afturkall einu sinni samstundis og skráir sig fyrir breytingum; skilar falli til að hætta áskriftinni

## Skráning og afskráning valfrjágra afturkalla

`setter(apply)` býr til skráningarfall fyrir einn valkost eða hóp afturkalla sem skiptast út saman, til dæmis `let onError` og `const setOnError = setter((fn) => (onError = fn))`. Að kalla `setOnError(fn)` skilar afskráningarfalli fyrir þessa skráningu. Ef sama fallið er stillt ítrekað er gömla afskráningarfallinu ekki eytt og nýja skráningin helst. `setOnError(null)` eyðir afturkallinu. Við skráningu með mörgum gildum tekur `apply` við öllum gildunum í upprunalegri röð og við afskráningu er allur hópurinn eyddur í einu.

## Valkostir fyrir eina köllun

`optionsNew(define, defaults)` býr til sjálfstæða valkosti fyrir hverja köllun. `define(update)` skilar hóp nefndra stillingarára; `update` uppfærir núverandi útgáfu og skilar henni. Sjá [Markdown-vörpun](https://webc.site/zh/ui/markdown) fyrir dæmi um notkun.

## Útsending milli vaða

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` notar innbyggða `BroadcastChannel` vafrans. `post(data)` sendir skilaboð til annarra útgáfa á rás með sama uppruna og sama nafni. Núverandi útgáfa tekur ekki við skilaboðum sem hún sendi sjálf. `on(fn)` skilar falli til að losa sambandið og `close()` lokar rásinni.
