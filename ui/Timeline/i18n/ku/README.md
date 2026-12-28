# Navîgasyona xêz-demê ya kartên dîrokî bi komkirina salan

Lîsteya kartên dîrokê yên bi salan komkirî ji bo lîsteya gotarên blogê û tomarên guhertoyan; li ser maseyê wekî panelê kêlekê yê bi cihmayî tê nîşandan, li ekrana teng (`<= 860px`) dibe lîsteyeke asayî bi firehiya rûpelê, û renderkirina CSR û hîdrasyona statîk a SSG piştgirî dike.

## Xalên girêdanê

Xeta demê lîsteya komikan wekî çavkaniya daneyan bi kar tîne. Piştî ku `onPick(href, name)` tê şandin, sepandin pêvajoya derbasbûnê dike. `init(title, group_li)` sernav, komkirina salan û hejmara giştî bi awayekî hevdem nûve dike. `setActive(indexOrHref)` tenê hêmanê heyî nûve dike. Ji bo rûpelên statîk, tenê `timelineHydrate(root)` bang bikin da ku kontrola parzûna etîketan bigire.

## Mînakên bikaranînê

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Ravekirina motorê', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Hîdrasyona pêşveçûyî ya DOM-a statîk (filtreya kişandinê ya bi etiketa veavakirî)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametre û derxistin

- `Timeline(dom, onPick = null, extraRender = null)` `[init, setActive, unmount]` vedigerîne.
- `init(title, group_li)` sernav, komikan û hejmarê nûve dike. Her komik ji `[sal, lîsteya gotaran]` pêk tê; her gotar jî ji `[sernav, dîrok, girêdan, gelo hatiye hilbijartin, dîroka ISO]` pêk tê. Girêdan bi xweber vala ye, hilbijartin bi xweber false ye, û dema ku dîroka ISO nayê diyarkirin, nivîsa dîrokê ya nîşandan tê bikaranîn.
- `setActive(indexOrHref)` li gorî indeksê ku ji sifirê dest pê dike an jî adresa girêdanê, hêmanê heyî nûve dike. Heke `onPick(href, name)` were şandin, dema ku li kartê tê klikkirin, derbasbûna xwezayî tê astengkirin û fonksiyona paşvevedanê tê bangkirin; piştî vegera wê, sepandin biryara navigasyonê dide.
- `extraRender(act)` di dema sazkirina yekem de girêdana nodê ya herêma çalakiyê werdigire; hûn dikarin bişkojk an pêkhateyan lê zêde bikin û fonksiyonek paqijkirinê vegerînin.
- Derxistina bi nav `timelineHydrate(root)`: `.TagFilter`-a ku rasterast ji SSR hatiye derxistin, wekî `ui/TagFilter` hydrate dike; li gorî `data-tag`-a kartan, kartên ku li hev nayên û salên vala veşêre, û fonksiyonek rakirinê vegerîne.
