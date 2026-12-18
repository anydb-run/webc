# Navigační časová osa s kartami dat srovanými podle let

Seznam karet s daty seskupených podle roku pro výpis blogových článků a verzijní protokoly; na plochých zařízeních se zobrazuje jako přichycený postranní panel, na úzkých obrazovkách (`<= 860px`) se degraduje na běžný seznam o šířce stránky. Podporuje renderování CSR i statickou hydrataci SSG.

## Příklad použití

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Vydání enginu', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Progresivní hydratace statického DOM (rozbalovací filtr podle tagů)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametry a exporty

- Výchozí export `Timeline(dom, title, group_li, onPick, extraRender)` vrací `{ setGroups, setActive, setTitle, unmount }`
- Namenoovaný export `timelineHydrate(root)`: hydratuje rozbalovací filtr `.TagFilter` vyrenderovaný přímo serverem (SSR) na `ui/TagFilter`, podle `data-tag` karty skryje neshodující se karty i prázdné roční skupiny a vrátí funkci pro odmontování
