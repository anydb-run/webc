# Navigacija vremenskom linijom s karticama datuma grupiranih po godinama

Navigacija vremenskom linijom s godinama koja se pričvršćuje na vrh, namijenjena popisu blog članaka i evidenciji verzija; na stolnim uređajima prikazuje se kroz tekuće staklene kartice bez vanjske sjene i s okvirom `3px double` za odabir, dok se na mobilnim uređajima (`<= 860px`) automatski sažima u vodoravnu kliznu traku s prianjanjem, uz ladicu `Side` za potpuni arhiv; podržava CSR renderiranje i SSG statičku hidratizaciju.

## Primjer uporabe

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Izdanje mehanizma', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Postupna hidratizacija statičkog DOM-a
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parametri i izvozi

- Zadani izvoz `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: vraća `{ setGroups, setActive, setTitle, unmount }`
- Imenovani izvoz `timelineHydrate(root, pop_dom, onPick)`: centrira istaknutu karticu na mobilnim uređajima i na gumb okidača pričvršćuje ladicu s arhivom, vraća funkciju za uklanjanje
