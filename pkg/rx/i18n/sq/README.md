# @webc.site/rx

Një bibliotekë e lehtë primalesh reaktive për komponentët funksionalë, e bazuar në kthimin e vlerave në formë vektorësh, jo në instanca klasash.

Ofron një enë gjendjeje të ndryshueshme `val`, vlera të nxjerra nga burime të shumta `calc` dhe lidhje për efekte anësore `bind`; e gjitha përfshihet në vetëm 30 rreshta dhe pa varësi të jashtme.

## Përdorimi

Shembulli vjen nga [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Krijoni vlera reaktive [funksioni i leximit, funksioni i shkrimit, funksioni i abonimit] dhe vlera të nxjerra nga llogaritjet
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Përditësoni gjendjen e burimit, duke nxitur automatikisht rillogaritjen e derivuar dhe thirrjet e lidhjes
countSet(3)

// Pastroni lidhjet e efekteve anësore me dëgjuesit e derivuar
unBind()
stopCalc()
```

## Interfaça

### val

`val(init)` krijon një enë gjendjeje dhe kthen një tresh `[get, set, sub]`:

- `get()`: Lexon vlerën e gjendjes aktuale
- `set(next)`：përmes `Object.is` për të hequr duplikatat; kur vlera ndryshon, njofton të gjithë abonentët dhe kthen vlerën e re
- `sub(fn)`：Regjistrofon funksionin e kthimit ndryshimit `fn(cur)` dhe kthen funksionin e anulimit të abonimit `() => boolean`

### calc

`calc(dep_li, fn)` nxjerr një vlerë reaktive vetëm për lexim bazuar në një varg burimor varësish, duke kthyer një tresh `[get, stop, sub]`:

- `dep_li`：Lista e gjendjeve të varësisë, çdo element është një burim reaktiv në formatin `[get, ..., sub]`
- `fn(...values)`：funksion i pastër që merr vlerat aktuale të secilit varësi dhe llogarit rezultatet e nxjerra
- `stop()`：Njëherësh anulon abonimin për të gjitha varësitë e sipërme; mund të thirret gjatë çmontimit të komponentit.

### bind

`bind(src, fn)` thërret menjëherë një herë `fn(src[0]())` me vlerën aktuale, pastaj abonohet ndaj ndryshimeve të mëvonshme.

Kthen funksionin e anulimit të abonimit, i cili mund të ndërthuret drejtpërdrejt me procesin e pastrimit `unmount()` të komponentit.
