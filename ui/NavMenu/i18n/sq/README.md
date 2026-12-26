# NavMenu Meni navigacioni i sipërm i përgjigjshëm

Në desktop, shfaq horizontalisht lidhje navigimi në formë kapsulash xhami, të pavarura nga njëra-tjetra (ripërdor `.BtnP` të `Btn`, me të njëjtën lartësi dhe pamje si `.BtnC` në të djathtë; elementi aktual `.A` shënohet me hije të futur). Kur gjerësia e dritares `<= 700px`, ato shndërrohen automatikisht në një buton hamburgeri të rrumbullakët; me klikimin e parë, ngarkohet sipas nevojës paneli anësor `ui/Side`, dhe mbështetet gjithashtu një listë lidhjesh HTML `<a>` me renderim statik dhe hidratim progresiv.

## Pika kryesore të integrimit

Thirr `NavMenu(dom, pop_dom?, onPick?)` për ta montuar; kthen `[init, setActive, unmount]`. Me `init(items, active?)` caktohen njëkohësisht lidhjet dhe faqja aktuale; çdo element kërkon vetëm `[label, href]`. Faqja aktuale mund të përcaktohet me adresën e lidhjes ose me indeksi duke filluar nga 0; nëse mungon, ruhet zgjedhja e mëparshme. Për të ndryshuar vetëm faqen aktuale, përdor `setActive(key)`.

Navigimi në desktop dhe paneli anësor në celular përdorin të njëjtën funksion opsional `onPick(href, index, label)`, pa nevojë për vlerë kthyese. Kur përcaktohet një thirrje kthimi, aplikacioni trajton kalimin. Për navigimin statik, thirr `navMenuHydrate` për t'i lidhur lidhjet ekzistuese; gjatë çmontimit, thirr funksionin e pastrimit të kthyer.

## Përdorimi

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Renderimi në klient
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Faqja kryesore', '/zh/'],
  ['Dokumentacioni', '/zh/doc/dev'],
  ['Komponentët', '/zh/ui/']
], '/zh/')

// SSG: HTML statik me hidratim progresiv (ruhen etiketat <a> të nxjerra drejtpërdrejt për SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Karakteristikat

- Në desktop, `.NavList > .NavLink.BtnP` dhe në panelin anësor të celularit `.NavDrawer > .NavLink` përdorin të njëjtën gjendje
- Stili i lidhjeve në desktop vjen plotësisht nga `.BtnP`, pa kornizë shtesë; skaji i majtë përputhet me përmbajtjen e faqes `.PageW`, pa nevojë për kompensim me margjinë negative
- Mbështet nxjerrjen e pararenditur drejtpërdrejt me SSG dhe renderimin në klient me Web

## Parametrat dhe eksportet

- Eksporti parazgjedhur është `NavMenu(dom, pop_dom = null, onPick = null)`, i cili kthen `[init, setActive, unmount]`. `pop_dom` është kontejneri ku montohet paneli anësor në celular; nëse mungon, përdoret nyja rrënjë e menysë.
- `init(items, active = zgjedhja e mëparshme)` cakton listën e lidhjeve dhe elementin aktual. Çdo element është `[label, href]`, ndërsa `active` mund të jetë adresa e lidhjes ose indeksi duke filluar nga 0.
- `setActive(indexOrHref)` përditëson elementin aktual dhe e mbyll panelin anësor në celular. `onPick(href, index, label)` aktivizohet kur klikohet në desktop ose në panel; para aktivizimit, elementi aktual është përditësuar tashmë dhe kalimi natyror është ndalur.
- Eksporti me emër `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: merr kontrollin mbi `.NavMenu` të renderuar paraprakisht; `pop_dom` si parazgjedhje është nyja rrënjë e faqes, kthen funksionin e çmontimit. Nëse mungojnë butonat ose lista, kthen një funksion bosh.
