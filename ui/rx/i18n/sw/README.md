# Kikoa cha thamani chenye mwitikio cha rahisi zaidi na usajili wa thamani zinazotokana nayo

Bikoa cha ishara chenye mwitikio kilichoundwa kwa vitendaji safi bila utegemezi wowote, kinachotoa kikoa cha hali, ukokotoaji wa thamani zinazotokana nayo na uunganishaji wa athari za pembeni.

## Mifano ya matumizi

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Vifungo vinavyotolewa

- `hook(replay = false)`：unda busi ya kiholela ya usajili inayotegemea `Set` `[on, emit]`；`replay` inapowashwa, wasajili wanaojiunga baadaye hupokea mara moja vigezo vya ukishikizaji wa mwisho
- `val(init)`: Huanzisha thamani yenye mwitikio na kurudisha `[get, set, sub]`; ikiwa thamani haibadiliki, taarifa hupitwa kiotomatiki kwa `Object.is`
- `calc(dep_li, fn)`: Hukokotoa thamani inayotokana na orodha ya ishara tegemezi, kisha hurudisha `[get, unmount, sub]`
- `bind(src, fn)`: Huitimisha mara moja kazi ya kurejea na kujisajili kwa mabadiliko, kisha hurudisha kazi ya kufuta usajili
