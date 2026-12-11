# Навигатсияи хатти замонии кортҳои санаи гурӯҳбандишуда аз рӯйи сол

Навигатсияи хатти замонии соли ба боло часпондашуда барои рӯйхати мақолаҳои блог ва сабтҳои версия; дар версияи рӯйи миз бо кортҳои шишаи моеъи бе соя ва чорчӯбаи интихоби `3px double` нишон дода мешавад, дар версияи мобилӣ (`<= 860px`) бо таври худкор ба тасмаи уфуқии часпондашуда ҷамъ шуда, бо ҷевони пурраи бастакунии `Side` ҳамроҳ мешавад; рендеринги CSR ва гидрататсияи статикӣ-SSG-ро дастгирӣ мекунад.

## Мисоли истифода

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Блог',
  [['2026', [['Барориши муҳаррик', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Гидрататсияи тадриҷии DOM-и статикӣ
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Параметрҳо ва содирот

- Содироти пешфарз `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: қайтарандаи `{ setGroups, setActive, setTitle, unmount }`
- Содироти номгузорӣ `timelineHydrate(root, pop_dom, onPick)`: корти ҳолоб дар версияи мобилиро дар марказ ҷойгир карда, ҷевони бастакуниро ба тугмаи фаъолкунанда пайваст мекунад; функсияи беҳдоштро қайтаронад
