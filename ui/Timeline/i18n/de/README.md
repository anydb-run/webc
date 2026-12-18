# Zeitleisten-Navigation mit jahresbasiert gruppierten Datums-Karten

Eine jahresweise gruppierte Datums-Kartenliste für Blogartikel-Listen und Versions-Changelogs; auf dem Desktop erscheint sie als fixierte Seitenleiste, auf schmalen Bildschirmen (`<= 860px`) wird sie zu einer normalen Liste mit Seitenbreite. Unterstützt CSR-Rendering und statische Hydratisierung mit SSG.

## Verwendungsbeispiel

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Engine-Release', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Progressives Hydratisieren des statischen DOM (Einblenden des Tags-Dropdown-Filters beim Mounten)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parameter und Exporte

- Standardexport von `Timeline(dom, title, group_li, onPick, extraRender)`: gibt `{ setGroups, setActive, setTitle, unmount }` zurück
- Benannter Export von `timelineHydrate(root)`: hydratisiert das beim SSR direkt ausgegebene `.TagFilter`-Dropdown zu `ui/TagFilter`, verbirgt anhand des `data-tag`-Attributs nicht passende Karten und leere Jahresgruppen und gibt eine De-Mount-Funktion zurück
