# Navigačná časová os s ročníkovými dátumovými kartami

Zoznam dátových kariet zoskupených podľa roka, určený pre zoznam blogových článkov a verzné denníky; na stolných zariadeniach sa zobrazuje ako pripevnený bočný panel, na úzkych obrazovkách (`<= 860px`) sa prechádza na bežný zoznam s plnou šírkou stránky; podporuje CSR renderovanie aj statickú hydratáciu SSG.

## Príklad použitia

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Vydanie enginu', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Postupná hydratácia statického DOM (pripojenie rozsúvacieho menu s tagmi)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametre a exporty

- Predvolený export `Timeline(dom, title, group_li, onPick, extraRender)`: vracia `{ setGroups, setActive, setTitle, unmount }`
- Menovaný export `timelineHydrate(root)`: hydratuje rozsúvacie menu `.TagFilter` vygenerované priamo v SSR do komponentu `ui/TagFilter`, podľa atribútu `data-tag` kariet skryje neshodujúce sa karty aj prázdne roky a vráti funkciu na odmontovanie
