# Meni navigacioni anësor me xham mat dhe fiksuar sipër

Panel navigimi i integruar në tavan dhe anash me xham të lëngshëm (pa hije të jashtme), i cili përmes `var(--nav-top, 68px)` lidhet në mënyrë të rrjedhshme me ngjeshjen/shfaqjen e shiritit të sipërm të navigimit, duke pozicionuar dhe kufizuar lartësinë e zonës së dukshme; përfshin vijë ndarëse për titujt, shtresëzim me shumë nivele (`.L3`) dhe shirit tregues blu në anën e majtë për gjendjen aktuale, duke mbështetur renderimin dinamik CSR dhe hidratimin progresiv SSG.

## Shembull përdorimi

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumentacioni',
  [
    ['Fillimi i shpejtë', '#start', true],
    ['Struktura e përmbajtjes', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// DOM i pararenduar statikisht me hidratim progresiv
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametra dhe eksportime

- Eksporti parazgjedhur `Menu(dom, title, item_li, onPick)`: elementet janë `[label, href, active, level]`; kthen `{ setItems, setActive, setTitle, unmount }`
- Eksporti me emër `menuHydrate(root, onPick)`: merr drejtpërdrejt kontrollin mbi nyjen `.Menu` të pararendur; kthen `[setActive, unmount]`
