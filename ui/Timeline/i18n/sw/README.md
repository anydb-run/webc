# Urejeaji wa mstari wa wakati wa kadi za tarehe za makundi ya miaka

Urejeaji wa mstari wa wakati wa miaka isokanayo juu, ulengwa kwa orodha ya makala za blogu na kumbukumbu za toleo; kwenye desktop inaonyeshwa kwa kadi za kioo kimiminika bila kivuli cha nje na fremu ya uteuzi ya `3px double`, kwenye vifaa vya mkononi (`<= 860px`) inajikusanya kiotomatiki kuwa reli ya mlalo isokanayo pamoja na ladha ya kihifadhi kamili cha `Side`, ikisaidia urendeshaji wa CSR na uunganishaji wa kimiminika wa SSG.

## Mfano wa matumizi

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blogu',
  [['2026', [['Utoaji wa injini', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Uunganishaji wa kimiminika wa DOM ya utulivu
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Vigezo na uaguzi

- Uaguzi wa chaguo-msingi `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: hurudisha `{ setGroups, setActive, setTitle, unmount }`
- Uaguzi wenye jina `timelineHydrate(root, pop_dom, onPick)`: huweka kadi iliyoangizwa katikati kwenye vifaa vya mkononi na kufunga ladha ya kihifadhi kwenye kitufe cha kufungua; hurudisha utendaji wa kuondoa
