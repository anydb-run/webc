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

- `hook(replay = false)` inarudisha `[on, emit]`. Iki callback ileile inajiandikisha tena, inasajiliwa mara moja tu. Baada ya kuwasha `replay`, wajiandikisha wapya watapokea mara moja vigezo vya kile kilichogushwa hivi karibuni
- `val(init)`: Huanzisha thamani yenye mwitikio na kurudisha `[get, set, sub]`; ikiwa thamani haibadiliki, taarifa hupitwa kiotomatiki kwa `Object.is`
- `calc(dep_li, fn)`: Hukokotoa thamani inayotokana na orodha ya ishara tegemezi, kisha hurudisha `[get, unmount, sub]`
- `bind(src, fn)`: Huitimisha mara moja kazi ya kurejea na kujisajili kwa mabadiliko, kisha hurudisha kazi ya kufuta usajili

## Usajili na kufuta usajili wa callback za chaguo

`setter(apply)` huunda utendaji wa usajili kwa ajili ya chaguo moja au kundi la callback zinazobadilishwa pamoja, kwa mfano `let onError` na `const setOnError = setter((fn) => (onError = fn))`. Kuita `setOnError(fn)` kunarudisha utendaji wa kufuta usajili wa safari hii. Iki utendaji uleule unawekwa tena, utendaji wa zamani wa kufuta usajili haufutwi na usajili mpya. `setOnError(null)` hufuta callback. Katika usajili wenye vigezo vingi, `apply` hupokea vigezo vyote kwa mpangilio wa awali, na wakati wa kufuta usajili, kundi lote hufutwa.

## Chaguo za kuita mara moja

`optionsNew(define, defaults)` huunda chaguo tofauti kwa kila kuita. `define(update)` inarudisha seti ya mbinu za kuweka zenye majina, na `update` hajasasisha mfano wa sasa na kuurudisha. Matumizi yake yanaonekana katika [Uchoraji wa Markdown](https://webc.site/zh/ui/markdown).

## Utangazaji kati ya tab

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` hutumia `BroadcastChannel` ya asili ya kivinjari. `post(data)` huutumia ujumbe kwa mifano mingine ya chaneli yenye asili na jina lilelile. Mfano huu haupokei ujumbe uliotumwa na yenyewe. `on(fn)` inarudisha utendaji wa kuondoa uhusiano, na `close()` hufunga chaneli.
