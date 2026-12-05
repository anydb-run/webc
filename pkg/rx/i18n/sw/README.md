# @webc.site/rx

Maktaba nyepesi ya primativi zinazotegemea mabadiliko kwa vijenzi vya kifunksional, inayotumia kurudisha mfululizo badala ya mifano ya aina.

Hutoa chombo cha hali inayobadilika `val`, thamani zinazotokana na vyanzo vingi `calc`, na uunganishaji wa athari mbali mbali `bind`; yote pamoja yana mistari 30 tu na hayana utegemezi wowote wa nje.

## Kutumia

Onyesho limetoka [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Unda thamani inayozitolea [funti ya kusoma, funti ya kuandika, funti ya kujiandikisha] pamoja na thamani zinazotokana na hesabu
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Sasisha hali ya chanzo, kisha kizindua kiotomatiki ukokotoaji wa matokeo yanayotokana nayo na kuita kazi za kufunga
countSet(3)

// Safisha uunganishaji wa athari za pembeni na usikilizaji uliotokana nayo
unBind()
stopCalc()
```

## Kiolesura

### val

`val(init)` huunda chombo cha hali na kurudisha tripla `[get, set, sub]`:

- `get()`：Kusoma thamani ya hali ya sasa
- `set(next)`：Kupitia `Object.is` kulinganisha ili kuondoa marudio; thamani inapobadilika, wafuasi wote hujulishwa na thamani mpya hurudishwa
- `sub(fn)`：jaza kifuniko cha mabadiliko `fn(cur)`, rudia kifuniko cha kughairi usajili `() => boolean`

### calc

`calc(dep_li, fn)` hutumia array ya vyanzo vya utegemezi kuzalisha thamani inayobadilika ya kusoma tu, na kurudisha tuple ya vitu vitatu `[get, stop, sub]`:

- `dep_li`：Orodha ya hali za utegemezi, kila kipengele ni chanzo chenye uwezo wa kujibadilisha kilicho katika muundo wa `[get, ..., sub]`
- `fn(...values)`: funksi safi inayopokea thamani za sasa za kila utegemezi na kukokotoa matokeo yanayotokana nazo
- `stop()`：inaondoa kwa mara moja usajili kwa tegemeo zote za juu, na inaweza kuitwa wakati kipengele kinapoondolewa

### bind

`bind(src, fn)` inaita `fn(src[0]())` mara moja kwa thamani ya sasa, kisha inajisajili kwa mabadiliko yanayofuata.

rudisha utendaji wa kughairi usajili, ukiunganisha moja kwa moja na mchakato wa usafishaji wa `unmount()` wa kipengele.
