# @webc.site/rx

Viegla reaktīvo primitīvu bibliotēka funkcionālajiem komponentiem, kas atgriež masīvus, nevis izmanto klases instancijas.

Piedāvā maināma stāvokļa konteineri `val`, no vairākiem avotiem atvasinātu vērtību `calc` un blakusefektu piesaisti `bind`; visa bibliotēka sastāv tikai no 30 rindām un nav atkarīga no ārējiem resursiem.

## Izmantojot

Demonstrācija no [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Izveidojiet reaktīvu vērtību [lasīšanas funkcija, rakstīšanas funkcija, abonēšanas funkcija] un atvasinātas aprēķinātās vērtības
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Atjauniniet avota stāvokli, automātiski izraisot atvasināto vērtību pārrēķināšanu un saistīto atgriezenisko saucienu izpildi
countSet(3)

// Tīrīt blakusefektu saistības un atvasinātos klausītājus
unBind()
stopCalc()
```

## Interfeiss

### val

`val(init)` izveido stāvokļa konteineru un atgriež trijnieku `[get, set, sub]`:

- `get()`: Izlasīt pašreizējo stāvokļa vērtību
- `set(next)`: Dublikātu noņemšana ar `Object.is` salīdzināšanu; vērtības maiņas gadījumā paziņo visiem abonentiem un atgriež jauno vērtību
- `sub(fn)`: Reģistrē maiņas atpakaļizsaukumu `fn(cur)`, atgriež abonēšanas atcelšanas funkciju `() => boolean`

### calc

`calc(dep_li, fn)` – balstoties uz atkarību avotu masīvu, izved tikai lasāmu reaktīvu vērtību, atgriež trīskāršu `[get, stop, sub]`:

- `dep_li`: Atkarību stāvokļu saraksts, kur katrs elements ir reaktīvs avots `[get, ..., sub]` formātā
- `fn(...values)`: Tīra funkcija, kas saņem visu atkarību pašreizējās vērtības un aprēķina atvasināto rezultātu
- `stop()`: Vienreizēja abonēšanas atcelšana visiem augšstrāvas atkarīgajiem avotiem; var izsaukt komponentes atvienošanas brīdī

### bind

`bind(src, fn)` – tūlīt izsauc `fn(src[0]())` ar pašreizējo vērtību, pēc tam abonē turpmākās maiņas.

Atgriež abonēšanas atcelšanas funkciju, kas tieši kombinē ar komponentes `unmount()` tīrīšanas plūsmu.
