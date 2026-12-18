# Navigacijska časovna os z letniki za kartice datumov

Seznam kartic z datumom, razporejenih po letih, namenjen seznamu blogovskih objav in dnevniku različic; na namizju je prikazan kot prilepljena stranska vrstica, na ozkih zaslonih (`<= 860px`) pa se preoblikuje v običajen seznam polne širine strani. Podpira CSR upodabljanje in statično hidracijo SSG.

## Primer uporabe

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Izdaja pogonskega sistema', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Postopna hidracija statičnega DOM-a (spustni meni za filtriranje z oznakami)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametri in izvozi

- Privzeto izvaža `Timeline(dom, title, group_li, onPick, extraRender)`: vrne `{ setGroups, setActive, setTitle, unmount }`
- Imenovano izvaža `timelineHydrate(root)`: hidrira spustni meni `.TagFilter`, izdan neposredno s SSR-jem, v `ui/TagFilter`; na podlagi `data-tag` kartice skriva neustrezne kartice in prazna leta ter vrne funkcijo za razmontiranje.
