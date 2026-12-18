# Urejeaji wa mstari wa wakati wa kadi za tarehe za makundi ya miaka

Orodha ya kadi za tarehe zilizogawanywa kwa mwaka kwa ajili ya orodha ya makala za blogu na rekodi za toleo; kwenye kompyuta huwa safu ya pembeni inayobaki juu, huku kwenye skrini nyembamba (`<= 860px`) ikigeuzwa kuwa orodha ya kawaida yenye upana wa ukurasa, na inaunga mkono uandikaji wa CSR pamoja na kuunganishwa kwa statiki kwa SSG.

## Mfano wa matumizi

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blogu',
  [['2026', [['Utoaji wa injini', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Kuunganisha DOM ya statiki hatua kwa hatua (kuchuja kwa orodha inayopunguzwa ya lebo)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Vigezo na uaguzi

- Mzao wa chaguo-msingi `Timeline(dom, title, group_li, onPick, extraRender)`: hurejesha `{ setGroups, setActive, setTitle, unmount }`
- Mzao wenye jina `timelineHydrate(root)`: huunganisha `.TagFilter` inayopunguzwa iliyotolewa moja kwa moja na SSR kuwa `ui/TagFilter`, huficha kadi zisizolingana na miaka isiyokuwepo kulingana na `data-tag` ya kadi, na hurejesha utendaji wa kuondoa
