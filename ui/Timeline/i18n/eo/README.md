# Jargrupojita datuma-karta tempolinia navigado

Listo de datumbuloj grupigitaj laŭ jaro por blogaj artikolloj kaj versia ĵurnalo; sur labortabla ekrano ĝi estas fiksita flanka panelo, dum sur malvasta ekrano (`<= 860px`) ĝi degeneras al ordinara listo laŭ paĝlarĝo; subtenas CSR-renderadon kaj SSG-statan hidratadon.

## Ekzemplo de uzo

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blogo',
  [['2026', [['Lanĉo de la motoro', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Progresiva hidratado de statika DOM (pendanta etikedfiltrilo)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametroj kaj eksportoj

- Defaŭlte eksportas `Timeline(dom, title, group_li, onPick, extraRender)`: redonas `{ setGroups, setActive, setTitle, unmount }`
- Nome eksportas `timelineHydrate(root)`: hidratas la per SSR rekte eldonitan penden `.TagFilter` al `ui/TagFilter`, kaŝas nesamajn kartojn kaj malplenajn jarojn laŭ la `data-tag` de la kartoj, kaj redonas malmuntan funkcion.
