# @webc.site/rx

Leabharlann gèur de phrìomh-fhograman freagairteach airson toraidhean gnìomhach, stèidhichte air toraidhean liostaichean seach eiseimpleatan clas.

A' cur cùis staid atharrachaidh `val`, luach deilbhichte ioma-thùis `calc` is ceangal buaidh-taoibheach `bind` ri fhaighinn, is e 30 sreath a-mhàin an t-uile phacaid gun dleastanasach eachdraidh.

## Cleachdadh

Sealltainn bho [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Cruthaich luach freagairteach [gnìomh leughaidh, gnìomh sgrìobhaidh, gnìomh clàraidh] is luach àireamhach deilbhichte
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Ùraidh an staid thùis, agus bheir e buaidh-tùs air ùrachadh deilbhichte is cùl-ghnìomh ceangailte gu fèin-ghnìomhach
countSet(3)

// Glanadh nan ceanglaichean buaidh-taoibheach is nan luchd-fasg deilbhichte
unBind()
stopCalc()
```

## Eadar-aghaidh

### val

`val(init)` a' cruthachadh cùis staid is a' tilleadh tairm-triù `[get, set, sub]`:

- `get()`: a' leughadh luach staid làithreach
- `set(next)`: a' dèanamh coimeas le `Object.is` airson dùblachadh a sheachnadh; nuair a dh'atharraicheas an luach, thèid gach neach-clàraidh a choimhead is an luach ùr a thilleadh
- `sub(fn)`: a' clàradh cùl-ghnìomh atharrachaidh `fn(cur)`, a' tilleadh gnìomh fùgail a' chlàraidh `() => boolean`

### calc

`calc(dep_li, fn)` a' deilbhith luach freagairteach a-mhàin-leughaidh stèidhichte air liosta tùsan dleastanais, a' tilleadh tairm-triù `[get, stop, sub]`:

- `dep_li`: liosta staid dleastanais, gach fear ann an cruth `[get, ..., sub]` mar thùs freagairteach
- `fn(...values)`: gnìomh glan a ghabhas luachan làithreach gach dleastanas is a dhèanamh àireamhaidh toradh deilbhichte
- `stop()`: a' fualach clàradh aig a h-uile dleastanas suas-am aon uair, faodar a ghairm nuair a thèid toradh a dhì-structadh

### bind

`bind(src, fn)` a' gairm `fn(src[0]())` aon uair sa bhad le an luach làithreach, an uair sin a' clàradh atharrachaidhean leantainneach.

A' tilleadh gnìomh fùgail a' chlàraidh, a' cur an còrd gu feumail le pròiseas glanadh `unmount()` an toraidh.
