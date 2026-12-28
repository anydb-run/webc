# Nawigacja po spisie treści artykułu

Prawostronny, pływający komponent spisu treści oparty na połączeniu `Menu` i `scrollSpy`, który automatycznie skanuje nagłówki z atrybutem `id` w kontenerze artykułu, synchronizuje podświetlenie podczas przewijania oraz umożliwia bezpośrednią hydratację statycznego spisu treści w trybie SSG.

## Kluczowe punkty integracji

Najpierw zamontuj treść główną, a następnie przekaż wynik `spyScan(article)` do spisu treści. Po przełączeniu artykułu wywołaj `init(title, src)`, a komponent zastąpi poprzedni nasłuch przewijania. W przypadku użycia niestandardowego kontenera przewijania przekaż ten sam kontener do spisu treści. Podczas odmontowywania wywołaj `unmount()`.

## Przykłady użycia

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Automatyczne skanowanie i renderowanie w trybie CSR
const [init, unmount] = Toc(aside)
init('Spis treści', spyScan(article_el))

// Hydratacja statycznego spisu treści w trybie SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametry i eksporty

- `Toc(dom, scroll_view = window, offset = 110)` zwraca `[init, unmount]`.
- `init(title, src)` synchronicznie aktualizuje tytuł i spis treści. `src` to tablica w formacie `[[id, label, level, el?], ...]`, zgodna z wyjściem `spyScan`.
- Eksport nazwany `tocHydrate(root, scroll_view = window, offset = 110)`: przejmuje statycznie renderowane węzły `.Menu.Toc` i wiąże je z podświetlaniem podczas przewijania, zwraca funkcję odinstalowującą
