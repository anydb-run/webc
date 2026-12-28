# Urejeaji wa mstari wa wakati wa kadi za tarehe za makundi ya miaka

Orodha ya kadi za tarehe zilizogawanywa kwa mwaka kwa ajili ya orodha ya makala za blogu na rekodi za toleo; kwenye kompyuta huwa safu ya pembeni inayobaki juu, huku kwenye skrini nyembamba (`<= 860px`) ikigeuzwa kuwa orodha ya kawaida yenye upana wa ukurasa, na inaunga mkono uandikaji wa CSR pamoja na kuunganishwa kwa statiki kwa SSG.

## Vihakiki Muhimu vya Muunganisho

Mstari wa muda hutumia orodha iliyogawanywa kama chanzo cha data. Baada ya kuingiza `onPick(href, name)`, programu huendesha usafirishaji. `init(title, group_li)` inasasisha kichwa, kundi la mwaka, na jumla kwa wakati mmoja. `setActive(indexOrHref)` husasisha kipengele cha sasa pekee. Ukurasa thabiti unahitaji tu kutuma `timelineHydrate(root)` ili kuchukua uchujaji wa lebo.

## Mfano wa matumizi

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Utoaji wa Enjin', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Kuunganisha DOM ya statiki hatua kwa hatua (kuchuja kwa orodha inayopunguzwa ya lebo)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Vigezo na uaguzi

- `Timeline(dom, onPick = null, extraRender = null)` inarudisha `[init, setActive, unmount]`.
- `init(title, group_li)` inasasisha kichwa, vikundi, na idadi. Kila kundi ni `[mwaka, orodha ya makala]`, kila makala ni `[kichwa, tarehe, kiungo, ikiwa imechaguliwa, tarehe ISO]`; kiungo kwa chaguo-msingi ni nuru tupu, uchaguzi kwa chaguo-msingi ni false, na tarehe ISO inapokataliwa, matumizi ya maandishi ya tarehe inayoonyeshwa.
- `setActive(indexOrHref)` inasasisha kipengele cha sasa kwa kutumia namba kuanzia sifuri au eneo la kiungo. Baada ya kuingiza `onPick(href, name)`, kuketi kadi huzuia usafirishaji wa asili na kutoridesha; baada ya kutoridesha kurudi, programu ndiyo inayotambua njia ya usafirishaji.
- `extraRender(act)` hupokea nodi ya eneo la vitendo wakati wa kuunganisha kwa kwanza, inaweza kuongeza kitufe au sehemu na kutoridesha kazi ya kusafisha.
- Utoaji wa jina `timelineHydrate(root)`: husogeza `.TagFilter` iliyotoka moja kwa moja kutoka SSR kuwa `ui/TagFilter`, hujicha kadi zisizo na uolingano na miaka tupu kulingana na `data-tag` ya kadi, inarudisha kazi ya kutenganisha.
