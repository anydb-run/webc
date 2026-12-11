# Jargrupojita datuma-karta tempolinia navigado

Suprenfiksa jara tempolinia navigado por artikollistoj de blogoj kaj versiaj taglibroj; sur labortablo ĝi montriĝas per likvoglasaj kartoj sen ekstera ombro kaj kun elekta kadro de `3px double`, dum sur porteblaj aparatoj (`<= 860px`) ĝi aŭtomate kunfaldiĝas en horizontalan glitan relon, akompanatan de la `Side`-tuta arkiva treĉo. Ĝi subtenas CSR-randadon kaj SSG-statan hidratadon.

## Ekzemplo de uzo

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blogo',
  [['2026', [['Lanĉo de la motoro', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Progresiva hidratado de statika DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parametroj kaj eksportoj

- Defaŭlta eksporto `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: ĝi redonas `{ setGroups, setActive, setTitle, unmount }`
- Nomite eksportita funkcio `timelineHydrate(root, pop_dom, onPick)`: ĝi centrigas la emfazitan karton sur porteblaj aparatoj kaj alkroĉas la arkivan treĉon al la ekiga butono; ĝi redonas malmuntan funkcion
