# Metų grupių datų kortelių laiko juostos navigacija

Viršuje fiksuojama metų laiko juostos navigacija, skirta tinklaraščių įrašų sąrašams ir versijų žurnalams. Darbalaukyje atvaizduojama be išorinių šešėlių skysčio tipo stiklo kortelėmis ir `3px double` pasirinkimo rėmeliu, mobiliesiems (`<= 860px`) automatiškai susitraukia į horizontalią prilipdančią slenkančią juostą kartu su visiško archyvo stalčiumi `Side`. Palaikomas CSR atvaizdavimas ir SSG statinis hidratavimas.

## Naudojimo pavyzdys

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Tinklaraštis',
  [['2026', [['Variklio leidimas', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Progresyvus statinio DOM hidratavimas
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parametrai ir eksportas

- Numatytasis eksportas `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: grąžina `{ setGroups, setActive, setTitle, unmount }`
- Vardinis eksportas `timelineHydrate(root, pop_dom, onPick)`: centruoja mobiliojoje platformoje pažymėtą kortelę ir prie paspaudimo mygtuko prijungia archyvo stalčių, grąžina naikintuvo funkciją
