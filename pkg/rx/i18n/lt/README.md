# @webc.site/rx

Lengva reaktivinių primityvų biblioteka funkciniams komponentams, grindžiama masyvų grąžinimu, o ne klasių instancijomis.

Siūlo kintamosios būsenos konteinerį `val`, iš kelių šaltinių išvestiną vertę `calc` ir šalutinių poveikių susiejimą `bind`; visa biblioteka – vos 30 eilučių be išorinių priklausomybių.

## Naudojimas

Pavyzdys iš [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Sukuriama reaktyvioji vertė [skaitymo funkcija, rašymo funkcija, prenumeratos funkcija] ir išvestinė apskaičiuojama vertė
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Atnaujinus šaltinio būseną, automatiškai perskaičiuojamos išvestinės vertės ir suaktyvinami susietų funkcijų skambučiai
countSet(3)

// Išvalomi šalutinių poveikių susiejimai ir išvestinių stebėjimai
unBind()
stopCalc()
```

## Sąsajos

### val

`val(init)` sukuria būsenos konteinerį ir grąžina trejetą `[get, set, sub]`:

- `get()`: perskaito dabartinę būsenos vertę
- `set(next)`: palygina su esama verte naudodamas `Object.is`; jei vertė pasikeitė, praneša visiems prenumeratoriams ir grąžina naują vertę
- `sub(fn)`: registruoja pakeitimo skambutį `fn(cur)` ir grąžina prenumeratos nutraukimo funkciją `() => boolean`

### calc

`calc(dep_li, fn)` iš šaltinių priklausomybių masyvo išveda tik skaitymui skirtą reaktyviąją vertę ir grąžina trejetą `[get, stop, sub]`:

- `dep_li`: priklausomybių būsenų sąrašas, kur kiekvienas elementas yra reaktyviojo šaltinio formatu `[get, ..., sub]`
- `fn(...values)`: grynoji funkcija, gaunanti dabartines visų priklausomybių vertes ir apskaičiuojanti išvestinį rezultatą
- `stop()`: vienkartinis visų aukščiau esančių priklausomybių prenumeratų nutraukimas; jį galima iškviekti komponentui atliekant unmount

### bind

`bind(src, fn)` nedelsdamas vieną kartą iškviečia `fn(src[0]())` su dabartine verte, o paskui prenumeruoja tolesnius pakeitimus.

Grąžina prenumeratos nutraukimo funkciją, kurią galima tiesiogiai sujungti su komponento `unmount()` išvalymo procesu.
