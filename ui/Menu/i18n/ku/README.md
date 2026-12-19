# Menûya navigasyonê ya panela alî ya mat a li serî

Panela navigasyonê ya serjorî û kêlekî ya şûşeya şil a bêkêmasî (bê siya derve), bi `var(--nav-top, 68px)` re bi panela navigasyonê ya jorîn re bi awayekî nerm digunce/dixuye, cihê xwe bi awayekî hevaheng destnîşan dike û bilindahiya herêma dîtinê sînordar dike; xeta veqetandina sernavê, qatên çendastî yên hundurxistî (`.L3`) û şûna nîşander a şîn a çepê ya rewşa heyî tê de hene; renderkirina dînamîk a CSR û hîdrasyona pêşveçûyî ya SSG piştgirî dike.

## Xalên girêdanê

Lîsteya `[label, href, active, level]` veguhezînin da ku tevgera xwerû ya girêdanê biparêzî. Dema ku navigasyona hundirê malperê pêwîst be, `onPick(href, index, label)` veguhezînin; hêmanê hilbijartî pêşî tê nûkirin. Hûn dikarin ji bo menûyên statîk ên heyî rasterast `menuHydrate` bi kar bînin da ku wan girêdin. Dema rakirinê, fonksiyona paqijkirinê ya têkildar bang bikin.

## Mînaka bikaranînê

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokûman', [
  ['Destpêka bilez', '#start', true],
  ['Avahiya katalogê', '#tree', false, 3]
])

// DOM-a statîk a bi hîdrasyona gav-bi-gav
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametre û derxistin

- `Menu(dom, onPick = null, cls = '')` panelê kêlekî saz dike û `{ root, init, setActive, unmount }` vedigerîne. `cls` li navên klasiyên girêka bingehîn tê zêdekirin.
- `init(title, item_li)` sernav û lîsteya girêdanan bi awayekî hevdem nû dike. Her hêman ji `[label, href, active?, level?]` pêk tê; heke `level` ji 2 mezintir be, klasiyên cihgirtinê yên wekî `.L3` tên bikaranîn, û heke neyê diyarkirin, wekî hêmana asta yekem tê hesibandin. Heke sernav rêzek vala be, stûna sernavê tê veşartin.
- `setActive(indexOrHref)` li gorî îndeksa ku ji sifirê dest pê dike an jî adresa girêdanê, hêmana heyî nû dike û ber bi cihê dîtinbar ve dişewitîne.
- Piştî ku `onPick(href, index, label)` tê veguheztin, berî ku li girêdanê were klîckkirin, hêmana heyî tê nûkirin, derbasbûna xwerû tê astengkirin û fonksiyona paşvevedanê tê bangkirin; piştî vegera paşvevedanê, sepandin biryara navigasyonê dide.
- Derxistina bi nav `menuHydrate(root, onPick = null)`: rasterast girêkên `.Menu` yên pêş-derxistî kontrol dike û `[setActive, unmount]` vedigerîne. Heke di girêkê de `.MenuList` tune be, fonksiyoneke vala ya operasyonê vedigerîne.
