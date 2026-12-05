# @webc.site/rx

Kerge reaktiivsete praimitiivide raamatukogu funktsionaalsete komponentide jaoks, mis põhineb massiivide tagastamisel, mitte klassiinstantsidel.

Pakub muutuva olekukonteinerit `val`, mitmeallikaga tuletatud väärtust `calc` ja kõrvalmõju sidet `bind`. Kogu paket on vaid 30 rida pikk ning ei sisalda väliseid sõltuvusi.

## Kasutamine

Näide pärineb [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Loo reaktiivne väärtus [lugemine, kirjutamine, tellimine] ja tuletatud arvutusväärtus
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Uuenda algolekut, mis automaatselt käivitab tuletatud väärtuste uuesti arvutamise ja sidete tagasilülitused
countSet(3)

// Kõrvalmõjude sidemete ja tuletatud kuulajate puhastamine
unBind()
stopCalc()
```

## Liides

### val

`val(init)` loob olekukonteineri ja tagastab kolmik `[get, set, sub]`:

- `get()`：lugeb praeguse oleku väärtuse
- `set(next)`：kasutab võrdlemiseks `Object.is`-i, et eemaldada dubleeritud väärtused; väärtuse muutumisel teavitab kõiki tellijaid ja tagastab uue väärtuse
- `sub(fn)`: registreerib muudatuste tagasiside `fn(cur)` ja tagastab tellimuse tühistamise funktsiooni `() => boolean`

### calc

`calc(dep_li, fn)` tuletab sõltuvusallika massiivi põhjal ainult lugemisvõimalusega reaktiivse väärtuse ning tagastab kolmikväärtuse `[get, stop, sub]`:

- dep_li: sõltuvuste olekute loend, iga element on reaktiivne allikas vormingus `[get, ..., sub]`
- fn(...values): puhas funktsioon, mis võtab vastu iga sõltuvuse hetkeväärtused ja arvutab tuletatud tulemuse
- `stop()`：tühistab korraga tellimused kõigi ülemvoolu sõltuvuste suhtes; seda saab kutsuda komponendi eemaldamisel

### bind

`bind(src, fn)` kutsub kohe `fn(src[0]())` praeguse väärtusega ning hakkab seejärel jälgima järgnevaid muudatusi.

tagastab tellimuse tühistamise funktsiooni, mille saab otse ühendada komponendi `unmount()` puhastusprotsessiga.
