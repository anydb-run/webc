# Nawigacja po spisie treści artykułu

Prawostronny, pływający komponent spisu treści oparty na połączeniu `Menu` i `scrollSpy`, który automatycznie skanuje nagłówki z atrybutem `id` w kontenerze artykułu, synchronizuje podświetlenie podczas przewijania oraz umożliwia bezpośrednią hydratację statycznego spisu treści w trybie SSG.

## Przykłady użycia

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Automatyczne skanowanie i renderowanie w trybie CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Spis treści', spyScan(article_el))

// Hydratacja statycznego spisu treści w trybie SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametry i eksporty

- Eksport domyślny `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` to zawsze tablica w formacie `[[id, label, level, el?], ...]`, zgodna z wyjściem `spyScan`; zwraca `[setSource, setTitle, unmount]`; w przypadku konieczności przeskanowania kontenera należy najpierw wywołać `spyScan(container)`
- Eksport nazwany `tocHydrate(root, scroll_view = window, offset = 110)`: przejmuje statycznie renderowane węzły `.Menu.Toc` i wiąże je z podświetlaniem podczas przewijania, zwraca funkcję odinstalowującą
