# Gada grupēšanas datu karšu laika līnijas navigācija

Gada grupējuma datumu karšu saraksts, paredzēts emuāra rakstu sarakstiem un versiju žurnāliem; darbvirsmas versijā — piespraužams sānu panelis, šaurākos ekrānos (`<= 860px`) reducēts par parastu sarakstu ar lapas platumu, ar atbalstu CSR renderēšanai un SSG statiskai hidratācijai.

## Lietošanas piemērs

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Emuārs',
  [['2026', [['Dzinēja izlaidums', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Pakāpenīga statiskā DOM hidratācija (piestiprinot atzīmju izvēlni)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametri un eksportēšana

- Pēc noklusējuma eksportē `Timeline(dom, title, group_li, onPick, extraRender)`: atgriež `{ setGroups, setActive, setTitle, unmount }`
- Nosaukts eksports `timelineHydrate(root)`: hidratē SSR tieši renderēto `.TagFilter` izvēlni par `ui/TagFilter`, slēpj neatbilstošās kartes un tukšus gadus, pamatojoties uz karšu `data-tag`, atgriež atinstalēšanas funkciju.
