# Tímalínustýring með ársflokkuðum dagakortum

Listi af dagsedlarþýðum kortum, flokkuð eftir ári, fyrir færslulista bloggs og útgáfuskrár. Á skjáborðstölum er hann fastur hliðarstikill; á þröngum skjám (`<= 860px`) breytist hann í venjulegan lista með fullri breidd síðunnar. Styður CSR-vörpun og stöðuga vatnsetningu SSG.

## Notkunardæmi

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blogg',
  [['2026', [['Hnyllsútgáfa', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Stigvaxandi vatnsetning stöðugs DOM (festir festingartákn-fellusíu)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Stiklar og útflutningur

- Sjálfgefinn útflutningur: `Timeline(dom, title, group_li, onPick, extraRender)`: skilar `{ setGroups, setActive, setTitle, unmount }`
- Nafngreindur útflutningur: `timelineHydrate(root)`: vatnsetur `.TagFilter`-fellusíuna sem SSR varpaði beint í `ui/TagFilter`, feli kort sem ekki samsvara `data-tag`-gildi kortar og tóm árstölur, skilar eyðingarfalli.
