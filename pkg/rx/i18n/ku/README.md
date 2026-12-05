# @webc.site/rx

Pirtûkxaneyeke sivik a prîmîvên reaktîf ji bo pêkhateyên fonksiyonel e ku li ser vegerandina rêzikeyan bingeh e, ne li ser nimûneyên klaseyan.

Konteynerek rewşa guhêrbar `val`, nirxên derîvekirî yên çavkaniyên pir `calc` û girêdana bandorên alî `bind` pêşkêş dike; hemû bi hev re tenê 30 rêz in û tu girêdayîbûna derveyî tune.

## Bikaranîn

Nimûne ji [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js) hatiye:

```js
import { bind, calc, val } from '@webc.site/rx'

// Nirxek reaktîf [fonksiyona xwendinê, fonksiyona nivîsandinê, fonksiyona aboneyî] û nirxek hesabkirî yê derîvekirî biafirînin
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Rewşa çavkaniyê nû bikin; hesabkirina ji nû ve ya derîvekirî û paşvebixweyên girêdayî bixweber tên tetbîqkirin
countSet(3)

// Girêdana bandorên alî û guhertina derîvekirî paqij bikin
unBind()
stopCalc()
```

## Navrû

### val

`val(init)` konteynerek rewşê diafirîne û sêyemiyek `[get, set, sub]` vedigerîne:

- `get()`: Nirxa niha ya rewşê dixwîne
- `set(next)`: Bi berawirdkirina `Object.is` dubarebûnê kêm dike; dema nirx diguhere, hemû aboneyan agahdar dike û nirxa nû vedigerîne
- `sub(fn)`: Paşvebixweya guhertinê `fn(cur)` qeyd dike û fonksiyona betalkirina aboneyiyê `() => boolean` vedigerîne

### calc

`calc(dep_li, fn)` li ser bingeha rêzikeke çavkaniyên girêdayî nirxek reaktîf yê tenê-xwendinê derîve dike û sêyemiyek `[get, stop, sub]` vedigerîne:

- `dep_li`: Lîsteya rewşên girêdayî ye; her yek bi şêwaza `[get, ..., sub]` çavkaniyeke reaktîf e
- `fn(...values)`: Fonksiyoneke paqij e ku nirxên niha yên hemû girêdayiyan werdigire û encama derîvekirî hesab dike
- `stop()`: Aboneyiya hemû çavkaniyên jorîn carekê betal dike; dikare dema rakirina pêkhateyê bê gazîkirin

### bind

`bind(src, fn)` yekcar bi nirxa niha `fn(src[0]())` gazî dike, paşê jî guhertinên paşerojê abone dibe.

Fonksiyona betalkirina aboneyiyê vedigerîne, ku rasterast bi pêvajoya paqijkirinê ya `unmount()` a pêkhateyê re tê kombînekirin.
