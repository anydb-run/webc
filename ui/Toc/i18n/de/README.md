# Inhaltsverzeichnis-Navigation des Artikels

Eine rechts schwebende Inhaltsverzeichniskomponente auf Basis der Kombination aus `Menu` und `scrollSpy`, die die automatische Erfassung von Überschriften mit `id` aus dem Artikelcontainer, eine synchrone Hervorhebung beim Scrollen sowie die direkte Hydratisierung statischer Verzeichnisse bei SSG unterstützt。

## Anwendungsbeispiel

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// Automatische Erfassung und Rendern bei CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Inhaltsverzeichnis', article_el)

// Statische Hydratisierung bei SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parameter und Exporte

- Standardexport `Toc(dom, title, src, scroll_view = window, offset = 110)`：Für `src` werden ein Container-Element oder das Format `[[label, id, level], ...]` unterstützt, Rückgabewert ist `[setSource, setTitle, unmount]`
- Benannter Export `tocHydrate(root, scroll_view = window, offset = 110)`：Übernimmt statisch gerenderte `.Menu.Toc`-Knoten und bindet die Scroll-Hervorhebung ein, gibt eine Funktion zum Entfernen der Bindung zurück
