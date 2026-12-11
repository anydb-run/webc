# Навигација временске линије са датумским картама по групама година

Временска линија по годинама која се прикаче на врх странице, намењена листи чланака блога и евиденцији верзија. На десктопу се приказује као карата са ефектом течности без спољашње сенке и изабраним оквиром `3px double`; на мобилном (`<= 860px`) аутоматски се скупља у хоризонталну прилепљену клизну траку уз фиоку за комплетну архиву `Side`. Подржава CSR рендеровање и SSG статичку хидратацију.

## Пример употребе

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Блог',
  [['2026', [['Објављивање енџина', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Постепена хидратација статичког DOM-а
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Параметри и извози

- Подразумевани извоз `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)` враћа `{ setGroups, setActive, setTitle, unmount }`
- Именовани извоз `timelineHydrate(root, pop_dom, onPick)` центрира истакнуту карту на мобилном и прикаче фиоку за архиву на дугме за покретање, враћајући функцију за уклањање
