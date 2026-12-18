# Aastate kaupa jaotatud kuupäevakaartide ajajoone navigatsioon

Blogipostituste loendi ja versiooniloogu jaoks mõeldud aastate kaupa grupeeritud kuupäevakaartide loend; lauaarvutil on see külgsamba külge kinnituv menüü, kitsamal ekraanil (`<= 860px`) lihtsustub lehe laiusega tavaliseks loendiks ning toetab CSR-renderdamist ja SSG-staatilist hüdratatsiooni.

## Kasutusnäide

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blogi',
  [['2026', [['Mootori väljaandmine', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Järk-järguline staatilise DOM-i hüdratatsioon (paigaldab sildi allahelivaliku)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parameetrid ja eksport

- Vaikimisi eksport `Timeline(dom, title, group_li, onPick, extraRender)`: tagastab `{ setGroups, setActive, setTitle, unmount }`
- Nimetatud eksport `timelineHydrate(root)`: hüdrateerib SSR-ga otse väljastatud `.TagFilter` allahelivaliku `ui/TagFilter`-iks, peidab `data-tag` alusel mittesobivad kaardid ja tühjad aastad ning tagastab desinstallimise funktsiooni
