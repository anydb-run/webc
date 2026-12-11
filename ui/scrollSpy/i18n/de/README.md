# Verfolgung der Hervorhebung von Scroll-Ankern

Leichtgewichtiger, reiner JS-Scroll-Listener, der in Echtzeit den Index des aktuell gelesenen Titels im Viewport oder Scroll-Container berechnet und die automatische Hervorhebung des Inhaltsverzeichnisses in der Seitenleiste steuert; zusätzlich wird das Tool zur automatischen Titelerkennung `spyScan` bereitgestellt.

## Anwendungsbeispiel

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parameter und Exporte

- Standardexport `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: Lauscht auf Scroll-Ereignisse von `scroll_view`, ruft bei einer Änderung des Indexes des getroffenen Elements `onActive(idx, el)` auf und gibt eine Bereinigungsfunktion `unmount()` zurück
- Benannter Export `spyScan(container, sel = 'h2[id], h3[id]')`: Erkennt Titel-Elemente mit `id` innerhalb des Containers und gibt `[[id, text, level, el], ...]` zurück
