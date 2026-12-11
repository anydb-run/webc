# Navîgasyona xêz-demê ya kartên dîrokî bi komkirina salan

Navîgasyona xêz-demê ya salan a ku li jorê rûpelê disekine, ji bo lîsteyên gotarên blogê û tomarên guhertoyan hatiye çêkirin. Li ser maseyê bi kartên camê şil ên bêsiya derve û çarçoveya hilbijartinê ya `3px double` tê pêşkêşkirin; li ser mobîlan (`<= 860px`) bi awayekî xweber dibe rêleyek asoyî ya zeliqandî û bi dolabê arşîvê yê tam ê `Side` re tê bikaranîn. Renderkirina CSR û hîdrasyona statîk a SSG piştgirî dike.

## Mînakên bikaranînê

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Rilêza motorê', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Hîdrasyona gav-bi-gav a DOM-a statîk
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parametre û derxistin

- Derxistina standard `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: `{ setGroups, setActive, setTitle, unmount }` vedigerîne
- Derxistina bi nav `timelineHydrate(root, pop_dom, onPick)`: li ser mobîlan karta ronîkirî navendê dike û dolabê arşîvê ji bo bişkoka tetijkerê ve girêdide; fonksiyona rakirinê vedigerîne
