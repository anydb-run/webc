# Navigačná časová os s ročníkovými dátumovými kartami

Navigačná časová os s ročníkovými kartami, ktorá sa pripevňuje na vrch a slúži pre zoznamy blogových článkov aj záznamy o verziách. Na stolných zariadeniach sa zobrazuje ako karty tekutého skla bez vonkajšieho tieňa s výberovým rámikom `3px double`; na mobilných zariadeniach (`<= 860px`) sa automaticky zbalí do horizontálnej prilepenej posuvnej lišty a doplní o archívny posuvník `Side`. Podporuje renderovanie CSR aj statickú hydratáciu SSG.

## Príklad použitia

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Vydanie enginu', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Postupná hydratácia statického DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parametre a exporty

- Predvolaný export `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)` – vracia `{ setGroups, setActive, setTitle, unmount }`
- Názvový export `timelineHydrate(root, pop_dom, onPick)` – zarovná zvýraznenú kartu na mobilných zariadeniach do stredu a pripojí archívny posuvník k spúšťaciemu tlačidlu; vracia funkciu na odmontovanie
