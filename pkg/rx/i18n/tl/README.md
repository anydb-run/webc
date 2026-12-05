# @webc.site/rx

Magaan na reactive primitive library para sa mga functional component, na nakabatay sa pagbabalik ng array sa halip na class instance.

Naglalaan ng mutable state container na `val`, multi-source derived value na `calc`, at side-effect binding na `bind`; ang buong package ay 30 linya lamang at walang external dependency.

## Paggamit

Mula sa demo ng [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Lumilikha ng reactive value [read function, write function, subscribe function] at derived computed value
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Kapag na-update ang source state, awtomatikong mag-trigger ng recomputation ng mga derived value at ng mga bound callback
countSet(3)

// Linisin ang side-effect bindings at mga derived listeners
unBind()
stopCalc()
```

## Interface

### val

Ang `val(init)` ay lumilikha ng state container at nagbabalik ng triple na `[get, set, sub]`:

- `get()`: Binabasa ang kasalukuyang state value
- `set(next)`: Ikinukumpara gamit ang `Object.is` para maiwasan ang pagkakadoble; kapag nagbago ang value, iniuulat sa lahat ng subscriber at ibinabalik ang bagong value
- `sub(fn)`: Nagrerehistro ng change callback na `fn(cur)`; nagbabalik ng unsubscribe function na `() => boolean`

### calc

Ang `calc(dep_li, fn)` ay lumilikha ng read-only reactive value batay sa array ng mga dependency source, at nagbabalik ng triple na `[get, stop, sub]`:

- `dep_li`: Listahan ng mga dependency state; bawat item ay isang reactive source sa format na `[get, ..., sub]`
- `fn(...values)`: Isang pure function na tumatanggap ng kasalukuyang value ng bawat dependency at kinakalkula ang derived result
- `stop()`: Isang beses na pag-cancel ng subscription sa lahat ng upstream dependency; maaaring tawagin sa pag-unmount ng component

### bind

Ang `bind(src, fn)` ay agad na tumatawag nang isang beses sa `fn(src[0]())` gamit ang kasalukuyang value, at pagkatapos ay nag-susubscribe sa mga susunod na pagbabago.

Nagbabalik ng unsubscribe function na direktang maaaring isama sa cleanup flow ng `unmount()` ng component.
