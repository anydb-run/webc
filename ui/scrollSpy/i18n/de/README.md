# Verfolgung der Hervorhebung von Scroll-Ankern

Leichtgewichtiger, reiner JS-Scroll-Listener, der in Echtzeit den Index des aktuell gelesenen Titels im Viewport oder Scroll-Container berechnet und die automatische Hervorhebung des Inhaltsverzeichnisses in der Seitenleiste steuert; zusätzlich wird das Tool zur automatischen Titelerkennung `spyScan` bereitgestellt.

## Wichtige Punkte zur Anbindung

Übergeben Sie die in Lesereihenfolge angeordneten Titelknoten sowie `onActive(index, el)`. Bei der Bindung wird der aktuelle Eintrag sofort synchronisiert; danach wird der Callback nur dann aufgerufen, wenn sich der aktuell aktivierte Eintrag ändert. Nach dem Neuaufbau des Haupttextes werden zunächst die alten Listener entfernt und anschließend mit der neuen Titelliste erneut gebunden.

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

- Standardmäßig wird `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)` exportiert: `target_li` ist fest als Array von Elementen definiert, es wird das Scroll-Ereignis von `scroll_view` überwacht, und bei einer Änderung des Index des getroffenen Elements wird `onActive(idx, el)` aufgerufen. Es wird eine Bereinigungsfunktion `unmount()` zurückgegeben.
- Benannter Export `spyScan(container, sel = 'h2[id], h3[id]')`: Erkennt Titel-Elemente mit `id` innerhalb des Containers und gibt `[[id, text, level, el], ...]` zurück
