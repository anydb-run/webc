# Навигација временске линије са датумским картама по групама година

Листа карата са датумима, груписаних по годинама, за приказ листа чланака блога и евиденције верзија; на десктопу се приказује као фиксна бочна трака, а на ужим екранима (`<= 860px`) се враћа на обичну листу ширине стране; подржава CSR рендеровање и SSG статичку хидратацију.

## Пример употребе

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Блог',
  [['2026', [['Објављивање енџина', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Постепена хидратација статичког DOM-а (постављање отворне листе за филтрирање ознака)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Параметри и извози

- Подразумеван извоз `Timeline(dom, title, group_li, onPick, extraRender)`: враћа `{ setGroups, setActive, setTitle, unmount }`
- Именован извоз `timelineHydrate(root)`: хидрира SSR директно изведену отворну листу `.TagFilter` у `ui/TagFilter`, према `data-tag` картице скрива неподносне картице и празне године, и враћа функцију за уклањање
