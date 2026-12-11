# Stikiga frostigita flankpaneleja navigmenuo

Senfunda suprenflanka navigacia panelo el likva vitro (sen ekstera ombro), kiu per `var(--nav-top, 68px)` glate kunmoviĝas kun la supra naviga bendo por kaŝiĝi aŭ aperi, samtempe poziciigante sin kaj limigante la videblan alton; ĝi enhavas titolan dividlinion, plurnivelan enpaĵon (`.L3`) kaj bluan maldekstran indikilon por la aktiva stato, kaj subtenas dinamikan rendadon per CSR kaj progresivan hidratigon per SSG.

## Ekzemplo de uzo

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumento',
  [
    ['Rapida komenco', '#start', true],
    ['Direktoria strukturo', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Progresiva hidratado: statika rendado de DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametroj kaj eksportoj

- Defaŭlta eksporto `Menu(dom, title, item_li, onPick)`: la elementoj estas `[label, href, active, level]`, rezultas en `{ setItems, setActive, setTitle, unmount }`
- Nomita eksporto `menuHydrate(root, onPick)`: rekte transprenas la antaŭrenditan nodon `.Menu` kaj rezultas en `[setActive, unmount]`
