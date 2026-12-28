# Inhaltsverzeichnis-Navigation des Artikels

Eine rechts schwebende Inhaltsverzeichniskomponente auf Basis der Kombination aus `Menu` und `scrollSpy`, die die automatische Erfassung von Überschriften mit `id` aus dem Artikelcontainer, eine synchrone Hervorhebung beim Scrollen sowie die direkte Hydratisierung statischer Verzeichnisse bei SSG unterstützt。

## Wichtige Punkte zur Integration

Zuerst den Haupttext einbinden und dann das Ergebnis von `spyScan(article)` an das Inhaltsverzeichnis übergeben. Nach dem Wechseln des Artikels `init(title, src)` aufrufen; die Komponente ersetzt dabei den alten Scroll-Listener. Bei einem benutzerdefinierten Scroll-Container denselben Container an das Inhaltsverzeichnis übergeben. Beim Aushängen `unmount()` aufrufen.

## Anwendungsbeispiel

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Automatische Erfassung und Rendern bei CSR
const [init, unmount] = Toc(aside)
init('Inhaltsverzeichnis', spyScan(article_el))

// Statische Hydratisierung bei SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parameter und Exporte

- `Toc(dom, scroll_view = window, offset = 110)` gibt `[init, unmount]` zurück.
- `init(title, src)` aktualisiert Titel und Inhaltsverzeichnis synchron. `src` ist ein Array der Form `[[id, label, level, el?], ...]`, das mit der Ausgabe von `spyScan` übereinstimmt.
- Benannter Export `tocHydrate(root, scroll_view = window, offset = 110)`：Übernimmt statisch gerenderte `.Menu.Toc`-Knoten und bindet die Scroll-Hervorhebung ein, gibt eine Funktion zum Entfernen der Bindung zurück
