# @webc.site/rx

Léttvigt, viðbragðskennd frumefnasafn fyrir föllhlutabundið forritun, sem byggist á að skila út færum í stað flokkaatriða.

Veitir stöðubundna geymslu `val`, margupprunalegt útreiknað gildi `calc` og aukaverkunatengingu `bind` — allt saman aðeins 30 línur og engin ytri háð.

## Notkun

Sýnishermur úr [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Búa til viðbragðsvirði [lesifall, skriffall, áskriftarfall] og afleidd reiknivirði
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Uppfærðu upprunastöðuna, þetta kallar sjálfkrafa af stað endurreikningi afleiddra gilda og bindiendurkalla
countSet(3)

// Hreinsað er fyrir side-effect binding og afleidda hlustun
unBind()
stopCalc()
```

## Viðmót

### val

`val(init)` býr til ástandsgeyma og skilar þríverunni `[get, set, sub]`:

- `get()`：lesa núverandi stöðugildi
- `set(next)`：Fjarlægir tvítekningar með því að bera saman með `Object.is`; þegar gildi breytist eru allir áskrifendur tilkynntir og nýtt gildi skilað
- `sub(fn)`：skráir breytingar-tilbakaferil `fn(cur)` og skilar falli til að aflétta skráningu `() => boolean`

### calc

`calc(dep_li, fn)` leitt af lesihliðstæðu virði af hávaða af hávaðagrunni og skilar þrenningu `[get, stop, sub]`:

- `dep_li`: listi yfir háðanir, þar sem hver liður er viðbragðsvæn uppspretta á sniðinu `[get, ..., sub]`
- `fn(...values)`：hrein fall sem tekur við núverandi gildi hvers háðs og reiknar út afleidd útkomu
- `stop()`：Hættir á einu augnabliki öllum áskriftum að frumhengdum ferlum og má kalla þegar íhlutur er eytt.

### bind

`bind(src, fn)` kallar `fn(src[0]())` strax einu sinni með núverandi gildi og áskrifir sér síðan að eftirfarandi breytingum.

Skila afturköllunarfalli fyrir áskriftir, beint samþætt hreinsunarferli viðmótsins `unmount()`.
