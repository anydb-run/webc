# Meni navigacioni anësor me xham mat dhe fiksuar sipër

Panel navigimi i integruar në tavan dhe anash me xham të lëngshëm (pa hije të jashtme), i cili përmes `var(--nav-top, 68px)` lidhet në mënyrë të rrjedhshme me ngjeshjen/shfaqjen e shiritit të sipërm të navigimit, duke pozicionuar dhe kufizuar lartësinë e zonës së dukshme; përfshin vijë ndarëse për titujt, shtresëzim me shumë nivele (`.L3`) dhe shirit tregues blu në anën e majtë për gjendjen aktuale, duke mbështetur renderimin dinamik CSR dhe hidratimin progresiv SSG.

## Pika kryesore për integrimin

Mjafton të kaloni listën `[label, href, active, level]` për të ruajtur sjelljen origjinale të lidhjeve. Kur nevojitet navigimi brenda faqes, kaloni `onPick(href, index, label)`; elementi i përzgjedhur përditësohet i pari. Menutë statike ekzistuese mund të lidhen drejtpërdrejt me `menuHydrate`. Gjatë çinstalimit, thirrni funksionin përkatës të pastrimit.

## Shembull përdorimi

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokumentet', [
  ['Fillimi i shpejtë', '#start', true],
  ['Struktura e përmbajtjes', '#tree', false, 3]
])

// DOM i pararenduar statikisht me hidratim progresiv
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametra dhe eksportime

- `Menu(dom, onPick = null, cls = '')` ngarkon shiritin anësor dhe kthen `{ root, init, setActive, unmount }`. `cls` shtohet te emrat e klasave të nyjës rrënjë.
- `init(title, item_li)` përditëson sinkronisht titullin dhe listën e lidhjeve. Çdo element është `[label, href, active?, level?]`; kur `level` është më i madh se 2, përdoren klasa indentimi si `.L3`. Nëse lëhet bosh, trajtohet si element i nivelit të parë. Kur titulli është varg bosh, shiriti i titullit fshehet.
- `setActive(indexOrHref)` përditëson elementin aktual sipas indeksit që fillon nga zero ose sipas adresës së lidhjes dhe rrëshqet në pozicionin e dukshëm.
- Pasi të kalohet `onPick(href, index, label)`, përpara klikimit të lidhjes përditësohet elementi aktual, ndalet kalimi origjinal dhe thirret thirrja e kthimit; pas përfundimit të thirrjes, aplikacioni vendos nëse do të navigojë.
- Eksportimi me emërtim `menuHydrate(root, onPick = null)`: merr drejtpërdrejt kontrollin mbi nyjen `.Menu` të renderuar paraprakisht dhe kthen `[setActive, unmount]`. Nëse nyja nuk përmban `.MenuList`, kthen një funksion pa veprim.
