# Inhaltsverzeichnis-Navigation des Artikels

Eine rechts schwebende Inhaltsverzeichniskomponente auf Basis der Kombination aus `Menu` und `scrollSpy`, die die automatische Erfassung von Überschriften mit `id` aus dem Artikelcontainer, eine synchrone Hervorhebung beim Scrollen sowie die direkte Hydratisierung statischer Verzeichnisse bei SSG unterstützt。

## Anwendungsbeispiel

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Automatische Erfassung und Rendern bei CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Inhaltsverzeichnis', spyScan(article_el))

// Statische Hydratisierung bei SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parameter und Exporte

- Default-Export `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` ist ein festes Array im Format `[[id, label, level, el?], ...]`, identisch mit der Ausgabe von `spyScan`; Rückgabe ist `[setSource, setTitle, unmount]`. Für einen Container-Scan zuerst `spyScan(container)` aufrufen.
- Benannter Export `tocHydrate(root, scroll_view = window, offset = 110)`：Übernimmt statisch gerenderte `.Menu.Toc`-Knoten und bindet die Scroll-Hervorhebung ein, gibt eine Funktion zum Entfernen der Bindung zurück
