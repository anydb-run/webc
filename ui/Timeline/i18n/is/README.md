# Tímalínustýring með ársflokkuðum dagakortum

Stíflað árs-tímalínustýring fyrir færslulista blogga og útgáfuskrár. Á skjáborði birtist sem vökva-glerkort án skugga með `3px double` valsramma, en á farsíma (`<= 860px`) þjappast sjálfkrafa saman í lárétt, fest slæðibreytu ásamt `Side`-skúffu með öllum gögnum. Styður CSR-vörpun og SSG-stöðugleika.

## Notkunardæmi

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blogg',
  [['2026', [['Hnyllsútgáfa', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Stigvaxandi stöðugleiki stöðugs DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Stiklar og útflutningur

- Sjálfgefinn útflutningur `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: skilar `{ setGroups, setActive, setTitle, unmount }`
- Nafngreindur útflutningur `timelineHydrate(root, pop_dom, onPick)`: miðjuvæðir og lýsir upp korti á farsíma og festir skúffu með gögnum við hnappinn; skilar afritunarfalli
