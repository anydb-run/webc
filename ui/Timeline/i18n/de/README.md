# Zeitleisten-Navigation mit jahresbasiert gruppierten Datums-Karten

Klebrige Jahres-Zeitleisten-Navigation für Blog-Artikellisten und Changelogs – auf Desktop als flüssig-glassige Karten ohne äußeren Schatten mit `3px double`-Auswahlrahmen, auf Mobile (`<= 860px`) automatisch in eine horizontale klebrige Schiene zusammengeklappt und mit einem `Side`-Vollarchiv-Drawer kombiniert. Unterstützt CSR-Rendering und SSG-Statikhydratation.

## Verwendungsbeispiel

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Engine-Release', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Statisches DOM mit progressiver Hydratation
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parameter und Exporte

- Standard-Export `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: gibt `{ setGroups, setActive, setTitle, unmount }` zurück
- Benannter Export `timelineHydrate(root, pop_dom, onPick)`: zentriert die hervorgehobene Mobile-Karte und bindet den Archiv-Drawer an den Auslösebutton; gibt die Unmount-Funktion zurück
